import { readFileSync } from 'node:fs';
import path from 'node:path';
import { first } from './lib/general';
import { first3, isMin3, mapMin3, Min3, multiply3, reverseMin3, sortMin3 } from './lib/min3';

type CountEntry = [id: number, count: number];

function parse(filePath: string): Min3<CountEntry> {
  const result = Array.from(
    readFileSync(filePath, 'utf8')
      .split('\n')
      .map(Number)
      .reduce<Map<number, number>>((counts, id) => {
        counts.set(id, (counts.get(id) ?? 0) + 1);
        return counts;
      }, new Map()),
  );
  if (isMin3(result)) return result;
  throw new Error('no');
}

function main() {
  const sorted = sortMin3(
    parse(path.resolve(__dirname, '..', 'data', 'input.txt')),
    ([, a], [, b]) => b - a,
  );

  console.log('part 1', multiply3(mapMin3<CountEntry, number>(first3(sorted), first)));
  console.log('part 2', multiply3(mapMin3<CountEntry, number>(first3(reverseMin3(sorted)), first)));
}

main();
