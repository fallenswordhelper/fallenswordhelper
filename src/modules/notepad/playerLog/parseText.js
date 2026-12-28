import {
  arenaUrl,
  cmdUrl,
  composingUrl,
  guildViewUrl,
  playerIdUrl,
} from '../../support/constants';
import { ARENA, COMBAT, GUILD, PLAYER, POTION } from './attachmentTypes';

const tagRe = /(<link=a\d+>|<\/link>|<\/?b>)/;
const overallRe = /(?<=from being the )(overall victor)\b/;
const outcomeRe = /^(You were )(victorious|defeated)\b/;

export const combatHref = (id) => `${cmdUrl}combat&subcmd=view&combat_id=${id}`;

const hrefs = {
  [ARENA]: (id) => `${arenaUrl}results&pvp_id=${id}`,
  [COMBAT]: combatHref,
  [GUILD]: ({ id }) => `${guildViewUrl}${id}`,
  [PLAYER]: ({ id }) => `${playerIdUrl}${id}`,
  [POTION]: () => composingUrl,
};

function toLink(attachment, text) {
  return {
    href: hrefs[attachment?.type]?.(attachment.data),
    player: attachment?.type === PLAYER ? attachment.data : null,
    text: text || (attachment?.data?.name ?? ''),
  };
}

function splitOutcome(segment) {
  const match = outcomeRe.exec(segment.text);
  if (!match) return [segment];
  const [all, before, outcome] = match;
  return [
    { text: before },
    { outcome, text: outcome },
    { text: segment.text.slice(all.length) },
  ];
}

// Winning a whole tournament, as opposed to one fight in it
function splitOverall(segment) {
  if (segment.href || !overallRe.test(segment.text)) return [segment];
  return segment.text
    .split(overallRe)
    .map((text) => ({ ...segment, overall: text === 'overall victor', text }));
}

// Turns '<link=a0></link> sent you <b>this</b>' into a list of segments to
// render. Only these tags are recognised, so nothing else in a message is
// treated as HTML.
export default function parseText({ attachments, text }) {
  const segments = [];
  let bold = false;
  let link = null;
  text.split(tagRe).forEach((chunk) => {
    if (chunk === '<b>' || chunk === '</b>') {
      bold = chunk === '<b>';
    } else if (chunk.startsWith('<link=a') && tagRe.test(chunk)) {
      link = { bold, index: Number(chunk.slice(7, -1)), text: '' };
    } else if (chunk === '</link>') {
      if (link) {
        segments.push({
          bold: link.bold,
          ...toLink(attachments?.[link.index], link.text),
        });
      }
      link = null;
    } else if (link) {
      link.text += chunk;
    } else if (chunk) {
      segments.push({ bold, text: chunk });
    }
  });
  return segments
    .flatMap((segment, i) => (i === 0 ? splitOutcome(segment) : [segment]))
    .flatMap(splitOverall);
}
