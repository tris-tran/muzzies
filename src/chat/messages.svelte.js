// What the chat shows: the room's messages, with knocks (people asking to get in) mixed in by time.
//   const chat = chatMessages({ room, state, me, person, knocks })   knocks(): see room/connection
//   chat.list   chat.say(text)   chat.letIn(user) / chat.turnAway(user): answer a knock
import { letIn, turnAway } from "../admission/decide.js";
import { newId } from "../room/doc.js";

export function chatMessages({ room, state, me, person, knocks }) {
  function knockStatus(k) {
    const yes = state.members.value[k.user];
    const no = state.rejected.value[k.user];
    if (yes) return { status: "in", by: person(yes.by).name };
    if (no) return { status: "out", by: person(no.by).name };
    return { status: k.status };
  }
  const said = (m) => ({ ...person(m.from), kind: "say", id: m.id, text: m.text, mine: m.from === me.id, at: m.at });
  const knocked = (k) => ({ ...k, kind: "knock", id: `knock-${k.user}`, ...knockStatus(k) });
  const list = $derived([...state.chat.value.map(said), ...Object.values(knocks()).map(knocked)].sort((a, b) => a.at - b.at));

  return {
    get list() {
      return list;
    },
    letIn: (user) => letIn(room, me, user),
    turnAway: (user) => turnAway(room, me, user),
    say: (text) => room.chat.push([{ id: newId(), from: me.id, text, at: Date.now() }]),
  };
}
