# muzzies

Watch videos together, like watch2gether. A static site with no backend of its own.

- **Rooms**: create one (you're its host) or join with a code or invite link. The code is the part
  after `#` in the address, so only people with the link get in.
- **Chat**, a **queue** of YouTube videos anyone can add to, and a **player** kept in step for
  everyone, all the time: play, pause and jumps by anyone move the whole room. The chat and the
  queue are tabs beside the player, as tall as it (the Chat tab counts new messages while closed).
- **The main video**: the host can also share one video file (up to 10 GB). It's prepared in their
  browser first, then the host names it and queues it between YouTube videos; everyone watches it in a
  normal video player, fetched from the host. Others choose to **start syncing** it, and then the room
  sees how much each of them has loaded ("Bo 61 s ready").
- **Subtitles** for the main video: the host adds one `.srt` file (one language) next to it. It's
  read into WebVTT in their browser (UTF-8 or the old Windows encoding) and kept in the room with the
  main video, so everyone gets it; they show from the start, and each viewer turns them off with CC.
  Sharing another video drops them.
- **Movie proposals**, by theme: a second page in the room (tabs: Watch / Proposals; the chat stays
  beside it, and the player keeps playing). Anyone makes a theme ("Horror night") and proposes movies
  in it: a title, a YouTube trailer (its picture on the card; click to watch it in a modal, just
  you, not the room's player) and links (IMDb…; a YouTube one can go straight into the queue). Everyone
  likes or dislikes each (one vote, click again to take it back) and comments; best liked first.
  ＋ Propose a movie and ✎ open the same form in a modal: anyone can edit a proposal (title, links, theme), and the card says who did last.
  Who made something, or the host, can remove it.
- **Chat only**: a switch that hides the player, for chatting on a phone while the video is on another
  screen (the phone is a person of its own, for now). It has the same Chat and Queue tabs.
- **Reactions**: tap an emoji (the bar's, or ＋ for all of them) and a burst of it (15 over 1.5 s)
  floats up over everyone's player. The bar keeps its order: only a new emoji from ＋ joins it, in
  front. They show in fullscreen too (it takes the whole player frame: the video's own fullscreen
  would hide them).
- **The player** for the main video is a plain `<video>` with our own controls, built from
  [Media Chrome](https://github.com/muxinc/media-chrome)'s elements (`player/VideoBar.svelte`): a seek
  bar showing what's loaded, play, volume, time, picture-in-picture, fullscreen; keyboard shortcuts;
  they hide while the mouse rests. Loaded only when a video file plays. In a VR headset's browser (Meta Quest,
  Pico, Wolvic: `device.js`) it's the browser's own player instead, which behaves better there. YouTube's player can't be
  changed: it keeps its own controls, and gets a strip of ours under it (`player/Screen.svelte`) with
  the reactions, fullscreen, and a button to hide the strip (remembered in this browser). On a phone the picker is a sheet along the bottom, and the
  chat has no emoji button (the keyboard has emoji); on a computer the chat gets one.
- **One room per browser**, in one tab: a second tab offers to take the room over. Going to another
  room deletes the old one's copy from this browser (the room itself lives on with its members).
- **Getting in**: joining a room means knocking. Members see "Bo wants to join" (with Bo's safety
  code) in the chat, and any of them can let Bo in or turn him away. Nobody answers in 2 minutes:
  Bo is dropped and can knock again. Until someone lets you in, nobody sends you anything.
  After 100 people turned away the room locks down: only members get in.
- **People** have a tiny profile (name, emoji, color) and a key pair made in their browser. The
  "safety code" (a fingerprint of the public key) can be compared over a call or a message to check
  you're really talking to each other.

## How it works

- **The room is one shared object**: a [Yjs](https://yjs.dev) document with the members, chat,
  playlist and player state (`src/room/doc.js`). Every browser keeps a copy in IndexedDB, and copies
  merge whenever two browsers meet. So the room's history survives reloads and lives on with
  whoever is in it.
- **Keeping copies in step** (`src/room/sync.js`): Yjs's own sync protocol (`y-protocols`, as in
  y-webrtc), over our link and only once someone is let in. Each hello says what that copy has; the
  member who lets them in answers with just what they lack (coming back after a day: that day's
  changes), then every change goes out as it happens. Binary, in 64 kB pieces, so a big room's first
  sync fits the data channel's message limit and doesn't hold up play / pause behind it.
- **Finding each other**: every browser in a room announces the same made-up torrent to public
  WebTorrent trackers, which pass WebRTC offers and answers between them. After that, browsers talk
  directly over a data channel (`src/network/link.js`). The Yjs updates travel over it.
- **Identity** (`src/people/identity.js`): an ECDSA P-256 key pair in localStorage. On connecting,
  each side sends a hello signed for that one connection, which proves it holds the key. Profiles in
  the room are signed too, so nobody can change someone else's. Not meant to be very secure.
- **Admission**: the room's doc lists `members` (and who let each one in) and `rejected`. A new
  connection only exchanges signed hellos; `link.js` sends nothing else (chat, doc updates, video)
  to a peer until `admit(peer)`, and the room ignores whatever a non-admitted peer sends. Someone who
  was turned away is dropped, and their connection is ignored for the rest of their visit.
  `VITE_KNOCK_WAIT_MS=20000 npm run build` shortens the 2-minute wait, for trying it out.
  Once `rejected` holds 100 entries (`src/admission/rules.js`), nobody new is let in or remembered.
- **Playback sync** (`src/player/`): the doc's `player` map says what's on, whether it plays, and the
  position at a moment (`at`, `setAt`, written by `by`). `playback.js` reads it as "where we should be
  now", correcting `setAt` by the writer's clock offset (`src/network/clock.js`, an NTP-like ping
  between members). `follow.js` checks the player every second: far off → seek; a little off → play
  5% faster or slower (files only; YouTube seeks); a jump or play/pause here → written to the doc.
  The same pings (every 10 s) show each person's round trip in the people list, or "no answer".
- **One room**: a Web Lock (`src/room/single.js`, `OneTab`) keeps the room in one tab; opening a room
  deletes every other `muzzies-room-*` IndexedDB database (`src/room/doc.js`).
- **File sharing** (`src/sharing/`): the host picks a file and their browser _prepares_ it: converts it
  into a fragmented MP4 every browser can play (copied as is when the codecs already work, re-encoded
  with WebCodecs otherwise, via [Mediabunny](https://mediabunny.dev)), kept in the browser's private
  storage (OPFS). Only one prepared video at a time, up to 10 GB. While preparing, it notes where each
  fragment starts and its time. Viewers ask the host for byte ranges over the data channel and feed
  them to a `<video>` through Media Source Extensions, about a minute ahead of where they are; a jump
  fetches from the fragment there. Requests are at most 4 MB: a bigger fragment (a copied video keeps
  its own key frames, maybe 10 s apart) comes in pieces, each appended as it arrives. Re-encoded videos
  get a key frame every 2 s, so their fragments stay small. Play / pause / jumps go through the room's player state, like YouTube.
  The doc's `main` map describes it (name, duration, host); the queue holds `{ kind: 'main' }` entries.
  Syncing viewers report their buffer every 2 s (`buffers.svelte.js`).

```
src/
  App.svelte          lobby or room
  lobby/              Lobby: create a room, or join one
  room/               Room (opens the doc, wires the parts), RoomHeader (+ the profile editor), RoomFull
                      (the main layout: PageTabs, Watch / Proposals), SidePanel (chat and queue tabs,
                      beside the page or in ChatOnly),
                      connection.svelte.js (the link + who gets through), doc.js (the Yjs doc), sync.js (keeping copies in step),
                      codes.js (room codes), live.svelte.js (Yjs types as Svelte state), flag.svelte.js,
                      single.js + OneTab (one tab per browser)
  admission/          knocking: JoinRequest (the card in the chat), Waiting (the newcomer's screen),
                      rules.js + LockedNotice (the lockdown), decide.js (let in / turn away)
  people/             identity.js (key pair, safety codes), profile.js, roster.svelte.js (who's in), Avatar,
                      ProfileEditor, People, Ping
  chat/               Chat, Message, messages.svelte.js (messages + knocks)
  playlist/           Playlist, QueueItem, queue.svelte.js
  proposals/          proposals.svelte.js (themes, proposals, votes, comments in the doc), links.js,
                      ProposalsPage, ThemeBar, ProposalCard, ProposalForm (propose / edit, in a
                      modal), Trailer (picture + player modal), Links, Comments
  ui/                 Modal (a <dialog>: focus inside, Escape or a click outside closes it)
  player/             Player (picks one of:) YouTubePlayer, SyncedVideo (+ VideoBar, media-chrome.js: its controls);
                      Screen (the frame: reactions, fullscreen); playback.js (the room's player state),
                      follow.js (keeping in step), NowPlaying (chat only), youtube.js
  sharing/            the host's file: prepare.js (convert), store.js (OPFS), transfer.js (pieces over the link),
                      feed.js (viewers' player, Media Source Extensions), Preparing (progress),
                      share.svelte.js (the main video, this browser's side), main.js + MainVideo, Buffers,
                      PickFile, MainName, buffers.svelte.js (viewers' buffers), subtitles.js +
                      Subtitles (SRT → WebVTT, the card's subtitles row)
  reactions/          reactions.svelte.js (send / receive, recent), Floaters, ReactionBar, EmojiButton,
                      EmojiPicker (emoji-picker-element, its data served from this site)
  device.js           phone or computer      paint.js  data-driven styles (no inline styles)
  network/            link.js: trackers + WebRTC, admission enforced here; clock.svelte.js (clock offsets, pings)
```

## Develop

```sh
./run-dev.sh       # https://localhost:5173, and on the local network (the "Network" address it prints)
```

It's open to the local network so you can try it on a phone on the same Wi-Fi, over HTTPS with a
self-signed certificate: accept the browser's warning once. (Plain `http://<ip>` wouldn't work: it's
not a secure context, and the app needs one for its keys, the video storage and the one-tab lock.)
To be two people on one computer, use a normal window and a private window.

```sh
npm run lint       # ESLint (eslint.config.js, the house rules from gestiona-calc)
npm run format     # Prettier (.prettierrc.json)
```

The servers listen on IPv4 (`0.0.0.0` for the dev server, `127.0.0.1` for `npx vite preview`), not
`[::1]`: Firefox finds no WebRTC addresses in a page served from IPv6 loopback, so it couldn't join
rooms. (localhost works either way.)

## Deploy

```sh
./build.sh         # writes docs/: the whole site, static files only
```

Serve `docs/` with any static host (Netlify, Cloudflare Pages, a plain web server…), from any
folder: the build uses relative paths. To try it locally: `npx vite preview` (http://127.0.0.1:4173).
On GitHub Pages: commit `docs/`, then Settings → Pages → "Deploy from a branch", pick the branch and
the `/docs` folder.
