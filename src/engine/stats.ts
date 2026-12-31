import { getCardDef, getFieldUnitIds, getRearguardIds, getVanguard, opponentOf } from './state.ts';
import { AbilityContext, CardDefinition, ConditionDef, GameState } from './types.ts';

export function checkCondition(
  state: GameState,
  registry: Record<string, CardDefinition>,
  sourceInstanceId: string,
  abilityId: string,
  condition: ConditionDef,
  context: AbilityContext = {}
): boolean {
  const card = state.cards[sourceInstanceId];
  if (!card) return false;
  const owner = state.players[card.ownerId];
  const sourceDef = getCardDef(registry, card);

  switch (condition.type) {
    case 'DAMAGE_AT_LEAST':
      return owner.damage.length >= condition.count;
    case 'SOUL_CONTAINS_NAME':
      return owner.soul.some((id) => {
        const inst = state.cards[id];
        return inst && getCardDef(registry, inst).name === condition.cardName;
      });
    case 'SOUL_CLAN_AT_LEAST': {
      const count = owner.soul.filter((id) => {
        const inst = state.cards[id];
        return inst && getCardDef(registry, inst).clan === condition.clan;
      }).length;
      return count >= condition.count;
    }
    case 'VG_NAME_CONTAINS': {
      const vg = getVanguard(state, card.ownerId);
      if (!vg) return false;
      return getCardDef(registry, vg).name.includes(condition.substring);
    }
    case 'VG_NAME_NOT_IN': {
      const vg = getVanguard(state, card.ownerId);
      if (!vg) return true;
      return !condition.cardNames.includes(getCardDef(registry, vg).name);
    }
    case 'VG_CLAN': {
      const vg = getVanguard(state, card.ownerId);
      if (!vg) return false;
      return getCardDef(registry, vg).clan === condition.clan;
    }
    case 'VG_GRADE_EXACT': {
      const vg = getVanguard(state, card.ownerId);
      if (!vg) return false;
      return getCardDef(registry, vg).grade === condition.grade;
    }
    case 'NO_OTHER_SAME_CLAN_UNIT': {
      const otherSameClan = getFieldUnitIds(state, card.ownerId).some((id) => {
        if (id === sourceInstanceId) return false;
        return getCardDef(registry, state.cards[id]).clan === sourceDef.clan;
      });
      return !otherSameClan;
    }
    case 'HAS_NON_CLAN_UNIT': {
      return getFieldUnitIds(state, card.ownerId).some(
        (id) => getCardDef(registry, state.cards[id]).clan !== condition.clan
      );
    }
    case 'ALLY_GRADE_CLAN_AT_LEAST': {
      const matching = getFieldUnitIds(state, card.ownerId).filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return d.grade === condition.grade && d.clan === condition.clan;
      }).length;
      return matching >= condition.count;
    }
    case 'OPPONENT_RG_AT_MOST': {
      const oppRgs = getRearguardIds(state, opponentOf(card.ownerId)).length;
      return oppRgs <= condition.count;
    }
    case 'BOOSTED_UNIT_NAME_CONTAINS': {
      const boostedId =
        context.boostedUnitId ??
        (state.battle && state.battle.boosterId === sourceInstanceId
          ? state.battle.attackerId
          : undefined);
      if (!boostedId) return false;
      const atk = state.cards[boostedId];
      return !!atk && getCardDef(registry, atk).name.includes(condition.substring);
    }
    case 'BOOSTED_UNIT_EXACT_NAME': {
      const boostedId =
        context.boostedUnitId ??
        (state.battle && state.battle.boosterId === sourceInstanceId
          ? state.battle.attackerId
          : undefined);
      if (!boostedId) return false;
      const atk = state.cards[boostedId];
      return !!atk && getCardDef(registry, atk).name === condition.cardName;
    }
    case 'BOOSTED_UNIT_IS_CLAN': {
      const boostedId =
        context.boostedUnitId ??
        (state.battle && state.battle.boosterId === sourceInstanceId
          ? state.battle.attackerId
          : undefined);
      if (!boostedId) return false;
      const atk = state.cards[boostedId];
      if (!atk) return false;
      if (getCardDef(registry, atk).clan !== condition.clan) return false;
      if (condition.isVanguard && atk.zone !== 'VC') return false;
      return true;
    }
    case 'BOOSTER_IS_CLAN': {
      const boosterId =
        context.boosterUnitId ??
        (state.battle && state.battle.attackerId === sourceInstanceId
          ? state.battle.boosterId
          : undefined);
      if (!boosterId) return false;
      const b = state.cards[boosterId];
      return !!b && getCardDef(registry, b).clan === condition.clan;
    }
    case 'PLACED_UNIT_IS_CLAN': {
      if (!context.placedUnitId) return false;
      const placed = state.cards[context.placedUnitId];
      return !!placed && getCardDef(registry, placed).clan === condition.clan;
    }
    case 'ATTACKED_UNIT_IS_CLAN': {
      const attackedId = context.attackedUnitId ?? state.battle?.targetId;
      if (!attackedId) return false;
      const tgt = state.cards[attackedId];
      return !!tgt && getCardDef(registry, tgt).clan === condition.clan;
    }
    case 'HAS_RESTRAINT': {
      const hasRemove = state.modifiers.some(
        (m) => m.targetInstanceId === sourceInstanceId && m.stat === 'REMOVE_RESTRAINT' && m.value === true
      );
      if (hasRemove) return false;
      return sourceDef.abilities.some(
        (a) =>
          a.type === 'CONT' &&
          a.zones.includes(card.zone as 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP') &&
          a.contModifiers?.some((cm) => cm.stat === 'RESTRAINT' && cm.value === true)
      );
    }
    case 'RODE_BY_NAME': {
      if (!context.newVanguardId) return false;
      const newVg = state.cards[context.newVanguardId];
      return !!newVg && getCardDef(registry, newVg).name === condition.cardName;
    }
    case 'RODE_BY_CLAN': {
      if (!context.newVanguardId) return false;
      const newVg = state.cards[context.newVanguardId];
      return !!newVg && getCardDef(registry, newVg).clan === condition.clan;
    }
    case 'REVEALED_CARD_CLAN': {
      if (!context.revealedCardId) return false;
      const rev = state.cards[context.revealedCardId];
      return !!rev && getCardDef(registry, rev).clan === condition.clan;
    }
    case 'SELF_POWER_AT_LEAST':
      return getEffectiveStats(state, registry, sourceInstanceId).power >= condition.power;
    case 'IN_ZONE':
      return card.zone === condition.zone;
    case 'IN_PHASE':
      return state.phase === condition.phase;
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
  conditions?: ConditionDef[],
  context: AbilityContext = {}
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((c) =>
    checkCondition(state, registry, sourceInstanceId, abilityId, c, context)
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
  cannotAttack: boolean;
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
  let hasRestraint = false;
  let removeRestraint = false;

  // 1. Evaluate active CONT abilities on this card
  for (const ab of def.abilities) {
    if (ab.type !== 'CONT' || !ab.contModifiers) continue;
    if (!ab.zones.includes(inst.zone as 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP')) continue;
    if (!checkAllConditions(state, registry, instanceId, ab.id, ab.conditions)) continue;

    for (const mod of ab.contModifiers) {
      if (mod.stat === 'POWER' && typeof mod.value === 'number') power += mod.value;
      if (mod.stat === 'POWER_PER_ALLY_RG' && typeof mod.value === 'number') {
        const allyRgCount = getRearguardIds(state, inst.ownerId).filter(
          (id) => getCardDef(registry, state.cards[id]).clan === def.clan
        ).length;
        power += mod.value * allyRgCount;
      }
      if (mod.stat === 'POWER_PER_SOUL_CLAN' && typeof mod.value === 'number') {
        const soulClanCount = state.players[inst.ownerId].soul.filter(
          (id) => state.cards[id] && getCardDef(registry, state.cards[id]).clan === def.clan
        ).length;
        power += mod.value * soulClanCount;
      }
      if (mod.stat === 'CRITICAL' && typeof mod.value === 'number') critical += mod.value;
      if (mod.stat === 'SHIELD' && typeof mod.value === 'number') shield += mod.value;
      if (mod.stat === 'GRADE' && typeof mod.value === 'number') grade += mod.value;
      if (mod.stat === 'DRIVE_COUNT' && typeof mod.value === 'number') driveCount += mod.value;
      if (mod.stat === 'CANNOT_HIT' && typeof mod.value === 'boolean') cannotHit = cannotHit || mod.value;
      if (mod.stat === 'CANNOT_BE_BOOSTED' && typeof mod.value === 'boolean') {
        cannotBeBoosted = cannotBeBoosted || mod.value;
      }
      if (mod.stat === 'RESTRAINT' && typeof mod.value === 'boolean') {
        hasRestraint = hasRestraint || mod.value;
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
    if (mod.stat === 'RESTRAINT' && typeof mod.value === 'boolean') hasRestraint = hasRestraint || mod.value;
    if (mod.stat === 'REMOVE_RESTRAINT' && typeof mod.value === 'boolean') {
      removeRestraint = removeRestraint || mod.value;
    }
  }

  return {
    power: Math.max(0, power),
    critical: Math.max(0, critical),
    shield: Math.max(0, shield),
    grade: Math.max(0, grade),
    driveCount: Math.max(0, driveCount),
    cannotHit,
    cannotBeBoosted,
    cannotAttack: hasRestraint && !removeRestraint,
  };
}
