import { CardDefinition } from '../engine/types.ts';

export interface DeckConfig {
  starter: string;
  deck: string[];
}

export interface DeckValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateDeck(
  starterDefId: string,
  deckDefIds: string[],
  registry: Record<string, CardDefinition>
): DeckValidationResult {
  const errors: string[] = [];
  const allIds = [starterDefId, ...deckDefIds];

  if (allIds.length !== 50) {
    errors.push(`Deck must contain exactly 50 cards (including starter); found ${allIds.length}.`);
  }

  const starter = registry[starterDefId];
  if (!starter) {
    errors.push(`Unknown starter card: ${starterDefId}`);
  } else if (starter.grade !== 0) {
    errors.push(`Starting Vanguard must be Grade 0; got Grade ${starter.grade}.`);
  }

  let triggerCount = 0;
  let healCount = 0;
  let sentinelCount = 0;
  const nameCounts: Record<string, number> = {};

  for (const id of allIds) {
    const def = registry[id];
    if (!def) {
      errors.push(`Unknown card ID: ${id}`);
      continue;
    }
    nameCounts[def.name] = (nameCounts[def.name] ?? 0) + 1;
    if (def.triggerType) {
      triggerCount++;
      if (def.triggerType === 'HEAL') healCount++;
    }
    if (def.tags?.includes('SENTINEL')) {
      sentinelCount++;
    }
  }

  if (triggerCount !== 16) {
    errors.push(`Deck must contain exactly 16 Trigger units; found ${triggerCount}.`);
  }
  if (healCount > 4) {
    errors.push(`Deck can contain at most 4 Heal triggers; found ${healCount}.`);
  }
  if (sentinelCount > 4) {
    errors.push(`Deck can contain at most 4 Sentinel units; found ${sentinelCount}.`);
  }

  for (const [name, count] of Object.entries(nameCounts)) {
    if (count > 4) {
      errors.push(`Max 4 copies allowed for "${name}"; found ${count}.`);
    }
  }

  return { valid: errors.length === 0, errors };
}
