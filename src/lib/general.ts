export const first = <F, T extends [F, ...unknown[]]>([id]: T): F => id;
