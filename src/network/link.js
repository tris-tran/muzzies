// The room's connection to the other people in it. No server of our own.
//
// Everyone announces the same made-up torrent (SHA-1 of the room key) to public WebTorrent
// trackers over WebSocket. Each announce carries a couple of WebRTC offers; the tracker gives them
// to others in the room and relays their answers back. Then the browsers talk over a data channel:
// JSON messages, and binary ones (a small JSON header plus bytes) for sending a file's pieces.
//
// Admission: a new connection is closed to everything but greet() until admit(peer). post() and
// sendBytes() only ever reach admitted peers; that's the one place this is enforced.
//
//   const link = await connect({ room, onPeers, onMessage })
//   link.id                         this browser's peer id (changes on every visit)
//   link.greet(peer, value)         the one message allowed before admission (the signed hello)
//   link.admit(peer)                from now on, `peer` gets posts and bytes
//   link.drop(peer)                 close the connection to `peer`, and don't connect to them again
//                                   (a peer id lasts one visit, so this is "until they come back fresh")
//   link.post(value, to?)           JSON to every admitted peer (or just `to`, if admitted)
//   await link.sendBytes(peer, header, bytes)   header + bytes to one admitted peer; waits while
//                                   the channel is full, so a big file doesn't pile up in memory
//   await link.postBytes(header, bytes)          the same, to every admitted peer
//   link.close()
// onPeers(ids), onMessage(peer, value, bytes?)   (bytes: a Uint8Array, for binary messages)

const TRACKERS = ["wss://tracker.openwebtorrent.com", "wss://tracker.webtorrent.dev", "wss://tracker.novage.com.ua"];
const ICE = [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }];
const OFFER_COUNT = 2;
const EVERY = 30_000; // re-announce with fresh offers, so latecomers are found
const ICE_TIMEOUT = 2500;
const DROP_AFTER_MS = 8000; // "disconnected" this long: give up and find them again
const FULL = 4 * 1024 * 1024; // bytes waiting in a channel before sendBytes() waits
const ROOMY = 1024 * 1024; // ... until it's down to this

function randomText(n) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  return [...crypto.getRandomValues(new Uint8Array(n))].map((b) => abc[b % abc.length]).join("");
}

async function sha1Binary(text) {
  const buf = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => String.fromCharCode(b)).join("");
}

/**
 * Sets pc's local description (create: makes the offer or answer) and returns it with the addresses
 * found by then. Not trickled: one message each way, so we wait for the browser to look (up to
 * ICE_TIMEOUT). Chrome writes addresses into the description as it finds them; Firefox only once
 * it's done looking, which a slow STUN server delays past the timeout: so we add the ones found.
 */
async function describe(pc, create) {
  const found = [];
  pc.onicecandidate = (e) => e.candidate?.candidate && found.push(e.candidate.candidate);
  await pc.setLocalDescription(await create());
  if (pc.iceGatheringState !== "complete") {
    await new Promise((done) => {
      const t = setTimeout(done, ICE_TIMEOUT);
      pc.onicegatheringstatechange = () => pc.iceGatheringState === "complete" && (clearTimeout(t), done());
    });
  }
  const { type, sdp } = pc.localDescription;
  const address = (c) => ` ${c.split(" ").slice(4, 6).join(" ")} `; // " ip port "
  const missing = found.filter((c) => !sdp.includes(address(c))).map((c) => `a=${c}\r\n`);
  return { type, sdp: `${sdp.replace(/(\r\n)?$/, "\r\n")}${missing.join("")}` }; // one media section (the data channel): it ends the SDP
}

function pack(header, bytes) {
  const head = new TextEncoder().encode(JSON.stringify(header));
  const out = new Uint8Array(4 + head.length + bytes.length);
  new DataView(out.buffer).setUint32(0, head.length);
  out.set(head, 4);
  out.set(bytes, 4 + head.length);
  return out;
}
function unpack(buffer) {
  const n = new DataView(buffer).getUint32(0);
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, n)));
  return [header, new Uint8Array(buffer, 4 + n)];
}

export async function connect({ room, onPeers, onMessage, onLog }) {
  const infoHash = await sha1Binary(room);
  const self = `-MZ0003-${randomText(12)}`;
  const peers = new Map(); // peer -> { pc, dc, admitted, gone }
  const myOffers = new Map(); // offer id -> { pc, dc }
  const dropped = new Set(); // peers we closed on purpose: ignore them from now on
  const sockets = [];
  let done = false;

  const peersChanged = () => onPeers([...peers.keys()]);
  const sendTo = (p, value) => p.dc.readyState === "open" && p.dc.send(JSON.stringify(value));

  // --- One connection, whichever side started it ------------------------------------------------
  function hook(peer, pc, dc) {
    const p = { pc, dc, admitted: false };
    dc.binaryType = "arraybuffer";
    dc.bufferedAmountLowThreshold = ROOMY;
    dc.onopen = () => {
      if (done || peers.has(peer) || dropped.has(peer)) return pc.close();
      peers.set(peer, p);
      peersChanged();
    };
    dc.onmessage = (e) => {
      try {
        if (typeof e.data === "string") onMessage(peer, JSON.parse(e.data));
        else onMessage(peer, ...unpack(e.data));
      } catch {
        /* not something we understand */
      }
    };
    // Gone on its own: forget them and announce straight away, so if they're still around we find
    // them fast. Dropped on purpose: don't
    let dropTimer;
    const gone = (lookAgain) => {
      clearTimeout(dropTimer);
      if (peers.get(peer) !== p) return;
      peers.delete(peer);
      pc.close();
      peersChanged();
      if (!done && lookAgain) sockets.forEach((ws) => sendAnnounce(ws, {}));
    };
    p.gone = gone;
    dc.onclose = () => gone(true);
    pc.onconnectionstatechange = () => {
      clearTimeout(dropTimer);
      if (pc.connectionState === "failed" || pc.connectionState === "closed") gone(true);
      else if (pc.connectionState === "disconnected") dropTimer = setTimeout(gone, DROP_AFTER_MS);
    };
  }

  // --- Trackers --------------------------------------------------------------------------------
  async function sendAnnounce(ws, extra) {
    if (done || ws.readyState !== 1) return;
    const offers = [];
    for (let i = 0; i < OFFER_COUNT; i++) {
      const pc = new RTCPeerConnection({ iceServers: ICE });
      const dc = pc.createDataChannel("room");
      const offer = await describe(pc, () => pc.createOffer());
      const offer_id = randomText(20);
      myOffers.set(offer_id, { pc, dc });
      setTimeout(() => myOffers.get(offer_id)?.pc === pc && (myOffers.delete(offer_id), pc.close()), EVERY * 2);
      offers.push({ offer_id, offer });
    }
    if (ws.readyState !== 1) return;
    ws.send(
      JSON.stringify({
        action: "announce",
        info_hash: infoHash,
        peer_id: self,
        numwant: OFFER_COUNT,
        uploaded: 0,
        downloaded: 0,
        left: 0,
        offers,
        ...extra,
      }),
    );
  }

  async function fromTracker(ws, m) {
    if (m.info_hash !== infoHash || !m.peer_id || m.peer_id === self || dropped.has(m.peer_id)) return;
    const peer = m.peer_id;
    if (m.offer && !peers.has(peer)) {
      const pc = new RTCPeerConnection({ iceServers: ICE });
      pc.ondatachannel = (e) => hook(peer, pc, e.channel);
      await pc.setRemoteDescription(m.offer);
      const answer = await describe(pc, () => pc.createAnswer());
      if (ws.readyState !== 1) return pc.close();
      ws.send(JSON.stringify({ action: "announce", info_hash: infoHash, peer_id: self, to_peer_id: peer, offer_id: m.offer_id, answer }));
    }
    if (m.answer && myOffers.has(m.offer_id)) {
      const { pc, dc } = myOffers.get(m.offer_id);
      myOffers.delete(m.offer_id);
      if (peers.has(peer)) return pc.close();
      hook(peer, pc, dc);
      await pc.setRemoteDescription(m.answer);
    }
  }

  function open(url) {
    if (done) return;
    const ws = new WebSocket(url);
    sockets.push(ws);
    ws.onopen = () => sendAnnounce(ws, { event: "started" });
    ws.onmessage = (e) => {
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      fromTracker(ws, m).catch((err) => onLog(err.message));
    };
    ws.onclose = () => {
      sockets.splice(sockets.indexOf(ws), 1);
      if (!done) setTimeout(() => open(url), 5000);
    };
  }

  TRACKERS.forEach(open);

  // Back online (Wi-Fi came back, laptop woke up): reopen trackers that are down, announce now
  const online = () => {
    for (const url of TRACKERS) if (!sockets.some((ws) => ws.url.startsWith(url))) open(url);
    sockets.forEach((ws) => sendAnnounce(ws, {}));
  };
  addEventListener("online", online);
  const timer = setInterval(() => sockets.forEach((ws) => sendAnnounce(ws, {})), EVERY);

  return {
    id: self,
    greet(peer, value) {
      const p = peers.get(peer);
      if (p) sendTo(p, value);
    },
    admit(peer) {
      const p = peers.get(peer);
      if (p) p.admitted = true;
    },
    drop(peer) {
      dropped.add(peer);
      peers.get(peer)?.gone(false);
    },
    post(value, to) {
      for (const [id, p] of peers) if (p.admitted && (!to || id === to)) sendTo(p, value);
    },
    async sendBytes(peer, header, bytes) {
      const p = peers.get(peer);
      if (!p?.admitted) return false;
      while (p.dc.readyState === "open" && p.dc.bufferedAmount > FULL) {
        await new Promise((roomy) => p.dc.addEventListener("bufferedamountlow", roomy, { once: true }));
      }
      if (p.dc.readyState !== "open" || peers.get(peer) !== p) return false;
      p.dc.send(pack(header, bytes));
      return true;
    },
    async postBytes(header, bytes) {
      await Promise.all([...peers.keys()].map((peer) => this.sendBytes(peer, header, bytes)));
    },
    close() {
      done = true;
      clearInterval(timer);
      removeEventListener("online", online);
      for (const ws of sockets) {
        if (ws.readyState === 1) {
          ws.send(
            JSON.stringify({
              action: "announce",
              info_hash: infoHash,
              peer_id: self,
              numwant: 0,
              uploaded: 0,
              downloaded: 0,
              left: 0,
              event: "stopped",
              offers: [],
            }),
          );
        }
        ws.close();
      }
      for (const { pc } of myOffers.values()) pc.close();
      for (const { pc } of peers.values()) pc.close();
      myOffers.clear();
      peers.clear();
    },
  };
}
