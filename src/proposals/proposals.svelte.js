// Movie proposals, by theme: anyone in the room makes a theme ("Horror night") and proposes movies
// in it: a title, a YouTube trailer and some links. Anyone can edit a proposal (who did it last shows). Everyone likes or dislikes each one (one vote each, click again to
// take it back) and comments on it. Who made something, or the host, can remove it (with what's in it).
// In the room's doc: themes, proposals, votes, comments (see room/doc.js).
//
//   const p = createProposals({ room, state, me, person })
//   p.themes   [{ id, name, from, at, by, count, removable }]   (oldest first; by: the person; count: proposals)
//   (removable: we made it, or we're the host)
//   p.inTheme(id)   [{ id, theme, title, trailer (a YouTube video id, or ''), links, by, edited ({ by, at } or null), likes, dislikes, vote (ours: 1, -1, 0), comments, removable }]
//                   (best liked first)   comments: [{ id, text, at, by, removable }]
//   p.addTheme(name)   p.removeTheme(id)   p.propose(fields)   p.edit(id, fields)   p.removeProposal(id)
//     fields: { theme, title, trailer (a YouTube link), links (text with the addresses) }
//   p.vote(id, 1 | -1)   p.comment(id, text)   p.removeComment(id)
import { youtubeId } from "../player/youtube.js";
import { newId } from "../room/doc.js";
import { linksIn, safeLink, trailerId } from "./links.js";

const byAt = (a, b) => a.at - b.at;

export function createProposals({ room, state, me, person }) {
  const host = $derived(state.meta.value.host);
  const canRemove = (from) => from === me.id || me.id === host;
  const entries = (map) => Object.entries(map).map(([id, v]) => ({ id, ...v }));

  const comments = $derived.by(() => {
    const by = {};
    for (const c of entries(state.comments.value).sort(byAt)) {
      (by[c.proposal] ??= []).push({ id: c.id, text: c.text, at: c.at, by: person(c.from), removable: canRemove(c.from) });
    }
    return by;
  });
  const proposals = $derived.by(() => {
    const votes = Object.values(state.votes.value);
    return entries(state.proposals.value).map((p) => {
      const its = votes.filter((v) => v.proposal === p.id);
      const count = (vote) => its.filter((v) => v.vote === vote).length;
      const ours = its.find((v) => v.user === me.id)?.vote ?? 0;
      const links = ((Array.isArray(p.links) && p.links) || []).filter(safeLink);
      return {
        ...p,
        links,
        trailer: trailerId(p.trailer),
        by: person(p.from),
        edited: (p.edited && { by: person(p.edited.by), at: p.edited.at }) || null,
        likes: count(1),
        dislikes: count(-1),
        vote: ours,
        comments: comments[p.id] ?? [],
        removable: canRemove(p.from),
      };
    });
  });
  const themes = $derived(
    entries(state.themes.value)
      .sort(byAt)
      .map((t) => ({ ...t, by: person(t.from), count: proposals.filter((p) => p.theme === t.id).length, removable: canRemove(t.from) })),
  );
  const score = (p) => p.likes - p.dislikes;

  /** What the form says, as it's kept in the doc */
  const written = ({ theme, title, trailer, links }) => ({
    theme,
    title: title.trim().slice(0, 120),
    trailer: trailerId(youtubeId(trailer)),
    links: linksIn(links),
  });

  /** Takes a proposal away, with its votes and comments */
  function dropProposal(id) {
    room.proposals.delete(id);
    for (const [key, v] of room.votes.entries()) if (v.proposal === id) room.votes.delete(key);
    for (const [key, c] of room.comments.entries()) if (c.proposal === id) room.comments.delete(key);
  }

  return {
    get themes() {
      return themes;
    },
    inTheme: (theme) => proposals.filter((p) => p.theme === theme).sort((a, b) => score(b) - score(a) || a.at - b.at),
    addTheme(name) {
      const id = newId();
      room.themes.set(id, { name: name.trim().slice(0, 60), from: me.id, at: Date.now() });
      return id;
    },
    removeTheme(id) {
      room.doc.transact(() => {
        room.themes.delete(id);
        for (const [key, p] of room.proposals.entries()) if (p.theme === id) dropProposal(key);
      });
    },
    propose(fields) {
      if (!fields.title.trim()) return;
      room.proposals.set(newId(), { ...written(fields), from: me.id, at: Date.now() });
    },
    edit(id, fields) {
      const p = room.proposals.get(id);
      if (!p || !fields.title.trim()) return;
      const theme = (room.themes.has(fields.theme) && fields.theme) || p.theme;
      room.proposals.set(id, { ...p, ...written(fields), theme, edited: { by: me.id, at: Date.now() } });
    },
    removeProposal: (id) => room.doc.transact(() => dropProposal(id)),
    vote(id, vote) {
      const key = `${id}:${me.id}`;
      if (room.votes.get(key)?.vote === vote) room.votes.delete(key);
      else room.votes.set(key, { proposal: id, user: me.id, vote });
    },
    comment(id, text) {
      room.comments.set(newId(), { proposal: id, from: me.id, text: text.trim().slice(0, 500), at: Date.now() });
    },
    removeComment: (id) => room.comments.delete(id),
  };
}
