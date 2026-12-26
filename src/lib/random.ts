/** Small deterministic RNG so an "order" card stays shuffled while you think. */
function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let value = seed;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWith<T>(items: readonly T[], random: () => number): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

/** True random shuffle for building a fresh round. */
export function shuffle<T>(items: readonly T[]): T[] {
  return shuffleWith(items, Math.random);
}

/** Stable shuffle for a specific order card + session seed. */
export function stableShuffle<T>(items: readonly T[], seed: string): T[] {
  if (items.length < 2) return [...items];
  const random = mulberry32(hashString(seed));
  let next = shuffleWith(items, random);

  // Never hand the learner an already-solved ordering.
  const isSame = next.every((item, index) => item === items[index]);
  if (isSame) next = [...next.slice(1), next[0]];
  return next;
}
