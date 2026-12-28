import { getCardDef, getRearguardIds, getVanguard } from './state.ts';
import { CardDefinition, ConditionDef, GameState } from './types.ts';

export function checkCondition(
  state: GameState,
  registry: Record<string, CardDefinition>,
  sourceInstanceId: string,
  abilityId: string,
  condition: ConditionDef
): boolean {
  const card = state.cards[sourceInstanceId];
  if (!card) return false;
  const owner = state.players[card.ownerId];

  switch (condition.type) {
    case 'DAMAGE_AT_LEAST':
      return owner.damage.length >= condition.count;
    case 'SOUL_CONTAINS_NAME':
      return owner.soul.some((id) => {
        const inst = state.cards[id];
        return inst && getCardDef(registry, inst).name === condition.cardName;
      });
    case 'VG_NAME_CONTAINS': {
      const vg = getVanguard(state, card.ownerId);
      if (!vg) return false;
      return getCardDef(registry, vg).name.includes(condition.substring);
    }
    case 'BOOSTED_UNIT_NAME_CONTAINS': {
      if (!state.battle || state.battle.boosterId !== sourceInstanceId) return false;
      const atk = state.cards[state.battle.attackerId];
      return !!atk && getCardDef(registry, atk).name.includes(condition.substring);
    }
    case 'IN_ZONE':
      return card.zone === condition.zone;
    case 'IS_STANDING':
      return card.orientation === 'STAND';
    case 'ONCE_PER_TURN':
      return !state.usedOncePerTurn.includes(`${sourceInstanceId}:${abilityId}`);
    case 'IS_YOUR_TURN':
      return state.activePlayer === card.ownerId;
  }
}

export function checkAllConditions(
  state: GameState,
  registry: Record<string, CardDefinition>,
  sourceInstanceId: string,
  abilityId: string,
  conditions?: ConditionDef[]
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((c) =>
    checkCondition(state, registry, sourceInstanceId, abilityId, c)
  );
}

export interface ComputedStats {
  power: number;
  critical: number;
  shield: number;
  grade: number;
  driveCount: number;
  cannotHit: boolean;
  cannotBeBoosted: boolean;
}

export function getEffectiveStats(
  state: GameState,
  registry: Record<string, CardDefinition>,
  instanceId: string
): ComputedStats {
  const inst = state.cards[instanceId];
  if (!inst) {
    throw new Error(`Unknown card instance: ${instanceId}`);
  }
  const def = getCardDef(registry, inst);

  let power = def.basePower;
  let critical = def.baseCritical;
  let shield = def.baseShield;
  let grade: number = def.grade;
  let driveCount = def.skillIcon === 'TWIN_DRIVE' ? 2 : 1;
  let cannotHit = false;
  let cannotBeBoosted = false;

  // 1. Evaluate active CONT abilities on this card
  for (const ab of def.abilities) {
    if (ab.type !== 'CONT' || !ab.contModifiers) continue;
    if (!ab.zones.includes(inst.zone as 'VC' | 'RC' | 'GC')) continue;
    if (!checkAllConditions(state, registry, instanceId, ab.id, ab.conditions)) continue;

    for (const mod of ab.contModifiers) {
      if (mod.stat === 'POWER' && typeof mod.value === 'number') power += mod.value;
      if (mod.stat === 'POWER_PER_ALLY_RG' && typeof mod.value === 'number') {
        const allyRgCount = getRearguardIds(state, inst.ownerId).filter(
          (id) => getCardDef(registry, state.cards[id]).clan === def.clan
        ).length;
        power += mod.value * allyRgCount;
      }
      if (mod.stat === 'CRITICAL' && typeof mod.value === 'number') critical += mod.value;
      if (mod.stat === 'SHIELD' && typeof mod.value === 'number') shield += mod.value;
      if (mod.stat === 'GRADE' && typeof mod.value === 'number') grade += mod.value;
      if (mod.stat === 'DRIVE_COUNT' && typeof mod.value === 'number') driveCount += mod.value;
      if (mod.stat === 'CANNOT_HIT' && typeof mod.value === 'boolean') cannotHit = cannotHit || mod.value;
      if (mod.stat === 'CANNOT_BE_BOOSTED' && typeof mod.value === 'boolean') {
        cannotBeBoosted = cannotBeBoosted || mod.value;
      }
    }
  }

  // 2. Apply active timed modifiers targeting this card
  for (const mod of state.modifiers) {
    if (mod.targetInstanceId !== instanceId) continue;
    if (mod.stat === 'POWER' && typeof mod.value === 'number') power += mod.value;
    if (mod.stat === 'CRITICAL' && typeof mod.value === 'number') critical += mod.value;
    if (mod.stat === 'SHIELD' && typeof mod.value === 'number') shield += mod.value;
    if (mod.stat === 'GRADE' && typeof mod.value === 'number') grade += mod.value;
    if (mod.stat === 'DRIVE_COUNT' && typeof mod.value === 'number') driveCount += mod.value;
    if (mod.stat === 'CANNOT_HIT' && typeof mod.value === 'boolean') cannotHit = cannotHit || mod.value;
  }

  return {
    power: Math.max(0, power),
    critical: Math.max(0, critical),
    shield: Math.max(0, shield),
    grade: Math.max(0, grade),
    driveCount: Math.max(0, driveCount),
    cannotHit,
    cannotBeBoosted,
  };
}
