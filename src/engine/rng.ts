/**
 * Mulberry32 deterministic PRNG so every game can be replayed identically from seed + inputs.
 */
export function nextRandom(rngState: number): { value: number; nextState: number } {
  let t = (rngState + 0x6d2b79f5) | 0;
  const nextState = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { value, nextState };
}

export function shuffleArray<T>(
  items: T[],
  rngState: number
): { shuffled: T[]; nextState: number } {
  const result = [...items];
  let state = rngState;
  for (let i = result.length - 1; i > 0; i--) {
    const r = nextRandom(state);
    state = r.nextState;
    const j = Math.floor(r.value * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return { shuffled: result, nextState: state };
}
