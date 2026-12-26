export default function normalise(name) {
  return name
    .replace(/[\u2018\u2019]/gu, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
