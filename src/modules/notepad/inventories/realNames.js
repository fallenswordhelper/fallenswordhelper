// The export calls every composed potion "Composing Item". The other lists
// have the names that players gave them.
export default function realNames(...lists) {
  return new Map(
    lists
      .flatMap((list) => list ?? [])
      .filter(({ n }) => n)
      .map(({ a, n }) => [a, n]),
  );
}
