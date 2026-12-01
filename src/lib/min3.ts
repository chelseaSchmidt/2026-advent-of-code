export type Min3<T> = [T, T, T, ...T[]];

export const isMin3 = <T>(arr: T[]): arr is Min3<T> => arr.length >= 3;

export const sortMin3 = <T>(arr: Min3<T>, cb: (a: T, b: T) => number): Min3<T> => arr.sort(cb);

export const multiply3 = ([a, b, c]: Min3<number>) => a * b * c;

export const first3 = <T>(arr: Min3<T>): [T, T, T] => [arr[0], arr[1], arr[2]];

export const mapMin3 = <T, M>(arr: Min3<T>, cb: (v: T) => M): Min3<M> => {
  const mapped = arr.map(cb);
  if (isMin3(mapped)) return mapped;
  throw new Error('map error');
};

export const reverseMin3 = <T>(arr: Min3<T>): Min3<T> => {
  const reversed = [...arr].reverse();
  if (isMin3(reversed)) return reversed;
  throw new Error('reversal error');
};
