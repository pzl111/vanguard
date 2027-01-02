import {
  BEHIND_CIRCLE,
  FRONT_OF_CIRCLE,
  getCardDef,
  getFieldUnitIds,
  getRearguardIds,
  getVanguard,
  opponentOf,
} from './state.ts';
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
    case 'OPPONENT_DAMAGE_AT_LEAST':
      return state.players[opponentOf(card.ownerId)].damage.length >= condition.count;
    case 'OPPONENT_FACEUP_DAMAGE_AT_LEAST':
      return (
        state.players[opponentOf(card.ownerId)].damage.filter((id) => state.cards[id]?.faceUp)
          .length >= condition.count
      );
    case 'SOUL_CONTAINS_NAME':
      return owner.soul.some((id) => {
        const inst = state.cards[id];
        return inst && getCardDef(registry, inst).name === condition.cardName;
      });
    case 'NOT_SOUL_CONTAINS_NAME':
      return !owner.soul.some((id) => {
        const inst = state.cards[id];
        return inst && getCardDef(registry, inst).name === condition.cardName;
      });
    case 'SOUL_CONTAINS_ALL_NAMES':
      return condition.cardNames.every((name) =>
        owner.soul.some((id) => {
          const inst = state.cards[id];
          return inst && getCardDef(registry, inst).name === name;
        })
      );
    case 'SOUL_CLAN_AT_LEAST': {
      const count = owner.soul.filter((id) => {
        const inst = state.cards[id];
        return inst && getCardDef(registry, inst).clan === condition.clan;
      }).length;
      return count >= condition.count;
    }
    case 'SOUL_CLAN_NAME_CONTAINS_AT_LEAST': {
      const sub = condition.substring.toLowerCase();
      const count = owner.soul.filter((id) => {
        const inst = state.cards[id];
        if (!inst) return false;
        const d = getCardDef(registry, inst);
        return d.clan === condition.clan && d.name.toLowerCase().includes(sub);
      }).length;
      return count >= condition.count;
    }
    case 'SOUL_AT_MOST':
      return owner.soul.length <= condition.count;
    case 'BIND_COUNT_EXACT':
      return owner.bind.length === condition.count;
    case 'NO_OTHER_CLAN_IN_SAME_COLUMN': {
      if (!card.circleId) return false;
      const otherCircle =
        card.circleId === 'FL' || card.circleId === 'VC' || card.circleId === 'FR'
          ? BEHIND_CIRCLE[card.circleId]
          : FRONT_OF_CIRCLE[card.circleId];
      const otherId = owner.circles[otherCircle];
      if (!otherId) return true;
      return getCardDef(registry, state.cards[otherId]).clan !== condition.clan;
    }
    case 'OTHER_ALLY_RG_CLAN_AT_LEAST': {
      const count = getRearguardIds(state, card.ownerId).filter(
        (id) => id !== sourceInstanceId && getCardDef(registry, state.cards[id]).clan === condition.clan
      ).length;
      return count >= condition.count;
    }
    case 'RODE_BY_CLAN_MIN_GRADE': {
      if (!context.newVanguardId) return false;
      const newVg = state.cards[context.newVanguardId];
      if (!newVg) return false;
      const d = getCardDef(registry, newVg);
      return d.clan === condition.clan && d.grade >= condition.minGrade;
    }
    case 'PLACED_UNIT_CLAN_GRADE': {
      if (!context.placedUnitId) return false;
      const placed = state.cards[context.placedUnitId];
      if (!placed) return false;
      const d = getCardDef(registry, placed);
      return d.clan === condition.clan && d.grade === condition.grade;
    }
    case 'HAND_AT_LEAST':
      return owner.hand.length >= condition.count;
    case 'HAND_EXACT':
      return owner.hand.length === condition.count;
    case 'HAND_GREATER_THAN_OPPONENT':
      return owner.hand.length > state.players[opponentOf(card.ownerId)].hand.length;
    case 'HAND_LESS_THAN_OPPONENT':
      return owner.hand.length < state.players[opponentOf(card.ownerId)].hand.length;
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
    case 'VG_GRADE_AT_LEAST': {
      const vg = getVanguard(state, card.ownerId);
      if (!vg) return false;
      return getCardDef(registry, vg).grade >= condition.grade;
    }
    case 'VG_GRADE_AT_MOST': {
      const vg = getVanguard(state, card.ownerId);
      if (!vg) return false;
      return getCardDef(registry, vg).grade <= condition.grade;
    }
    case 'OPPONENT_VG_GRADE_AT_LEAST': {
      const oppVg = getVanguard(state, opponentOf(card.ownerId));
      if (!oppVg) return false;
      return getCardDef(registry, oppVg).grade >= condition.grade;
    }
    case 'NO_OTHER_SAME_CLAN_UNIT': {
      const otherSameClan = getFieldUnitIds(state, card.ownerId).some((id) => {
        if (id === sourceInstanceId) return false;
        return getCardDef(registry, state.cards[id]).clan === sourceDef.clan;
      });
      return !otherSameClan;
    }
    case 'NO_OTHER_NAME_CONTAINS_UNIT': {
      const sub = condition.substring.toLowerCase();
      const otherMatching = getFieldUnitIds(state, card.ownerId).some((id) => {
        if (id === sourceInstanceId) return false;
        return getCardDef(registry, state.cards[id]).name.toLowerCase().includes(sub);
      });
      return !otherMatching;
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
    case 'ALLY_RG_COUNT_EXACT':
      return getRearguardIds(state, card.ownerId).length === condition.count;
    case 'ALLY_RG_CLAN_AT_LEAST': {
      const count = getRearguardIds(state, card.ownerId).filter(
        (id) => getCardDef(registry, state.cards[id]).clan === condition.clan
      ).length;
      return count >= condition.count;
    }
    case 'ALLY_RG_NAME_CONTAINS_AT_LEAST': {
      const count = getRearguardIds(state, card.ownerId).filter((id) =>
        getCardDef(registry, state.cards[id]).name.includes(condition.substring)
      ).length;
      return count >= condition.count;
    }
    case 'OTHER_ALLY_RC_HAS_EXACT_NAME': {
      return getRearguardIds(state, card.ownerId).some(
        (id) => id !== sourceInstanceId && getCardDef(registry, state.cards[id]).name === condition.cardName
      );
    }
    case 'ALLY_CLAN_RETIRED_THIS_TURN':
      return state.retiredClanThisTurn.includes(`${card.ownerId}:${condition.clan}`);
    case 'BATTLE_OPPONENT_POWER_AT_MOST': {
      if (!state.battle) return false;
      const oppUnitId =
        state.battle.attackerId === sourceInstanceId || state.battle.boosterId === sourceInstanceId
          ? state.battle.targetId
          : state.battle.attackerId;
      if (!oppUnitId || !state.cards[oppUnitId]) return false;
      return getEffectiveStats(state, registry, oppUnitId).power <= condition.power;
    }
    case 'ALLY_UNIT_CLAN_AT_LEAST': {
      const count = getFieldUnitIds(state, card.ownerId).filter(
        (id) => getCardDef(registry, state.cards[id]).clan === condition.clan
      ).length;
      return count >= condition.count;
    }
    case 'MORE_RGS_THAN_OPPONENT':
      return (
        getRearguardIds(state, card.ownerId).length >
        getRearguardIds(state, opponentOf(card.ownerId)).length
      );
    case 'OPPONENT_RG_AT_MOST': {
      const oppRgs = getRearguardIds(state, opponentOf(card.ownerId)).length;
      return oppRgs <= condition.count;
    }
    case 'ALL_OPPONENT_UNITS_RESTED': {
      const oppUnits = getFieldUnitIds(state, opponentOf(card.ownerId));
      return oppUnits.length > 0 && oppUnits.every((id) => state.cards[id].orientation === 'REST');
    }
    case 'BACK_ROW_SAME_COLUMN_NAME': {
      if (!card.circleId) return false;
      if (card.circleId !== 'FL' && card.circleId !== 'VC' && card.circleId !== 'FR') return false;
      const backCircle = BEHIND_CIRCLE[card.circleId];
      const backId = owner.circles[backCircle];
      if (!backId) return false;
      return getCardDef(registry, state.cards[backId]).name === condition.cardName;
    }
    case 'ALLY_RC_HAS_NAME': {
      return getRearguardIds(state, card.ownerId).some(
        (id) => getCardDef(registry, state.cards[id]).name === condition.cardName
      );
    }
    case 'CIRCLE_AND_OTHER_CIRCLE_NAME': {
      if (card.circleId !== condition.selfCircle) return false;
      const otherId = owner.circles[condition.otherCircle];
      if (!otherId) return false;
      return getCardDef(registry, state.cards[otherId]).name === condition.otherName;
    }
    case 'DROP_CONTAINS_NAME': {
      return owner.drop.some((id) => {
        const inst = state.cards[id];
        return inst && getCardDef(registry, inst).name === condition.cardName;
      });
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
    case 'RETIRED_UNIT_IS_CLAN': {
      if (!context.retiredUnitId) return false;
      const ret = state.cards[context.retiredUnitId];
      return !!ret && getCardDef(registry, ret).clan === condition.clan;
    }
    case 'RESTED_UNIT_IS_CLAN': {
      if (!context.restedUnitId) return false;
      const rst = state.cards[context.restedUnitId];
      return !!rst && getCardDef(registry, rst).clan === condition.clan;
    }
    case 'ATTACKER_IS_CLAN': {
      const atkId = context.attackerUnitId ?? state.battle?.attackerId;
      if (!atkId) return false;
      const atk = state.cards[atkId];
      return !!atk && getCardDef(registry, atk).clan === condition.clan;
    }
    case 'ATTACKER_IS_VG_MAX_GRADE': {
      const atkId = context.attackerUnitId ?? state.battle?.attackerId;
      if (!atkId) return false;
      const atk = state.cards[atkId];
      if (!atk || atk.zone !== 'VC') return false;
      return getCardDef(registry, atk).grade <= condition.maxGrade;
    }
    case 'ATTACKED_UNIT_IS_CLAN': {
      const attackedId = context.attackedUnitId ?? state.battle?.targetId;
      if (!attackedId) return false;
      const tgt = state.cards[attackedId];
      return !!tgt && getCardDef(registry, tgt).clan === condition.clan;
    }
    case 'ATTACKED_UNIT_IS_SELF': {
      const attackedId = context.attackedUnitId ?? state.battle?.targetId;
      return attackedId === sourceInstanceId;
    }
    case 'NO_BOOSTER_IN_BATTLE':
      return !!state.battle && !state.battle.boosterId;
    case 'HAS_RESTRAINT': {
      const hasRemove = state.modifiers.some(
        (m) => m.targetInstanceId === sourceInstanceId && m.stat === 'REMOVE_RESTRAINT' && m.value === true
      );
      if (hasRemove) return false;
      return sourceDef.abilities.some(
        (a) =>
          a.type === 'CONT' &&
          a.zones.includes(card.zone as 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP' | 'SOUL' | 'DAMAGE') &&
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
    case 'RODE_BY_CLAN_NOT_NAME': {
      if (!context.newVanguardId) return false;
      const newVg = state.cards[context.newVanguardId];
      if (!newVg) return false;
      const d = getCardDef(registry, newVg);
      return d.clan === condition.clan && d.name !== condition.excludeName;
    }
    case 'RODE_OVER_CLAN': {
      if (!context.previousVanguardId) return false;
      const prevVg = state.cards[context.previousVanguardId];
      return !!prevVg && getCardDef(registry, prevVg).clan === condition.clan;
    }
    case 'REVEALED_CARD_CLAN': {
      if (!context.revealedCardId) return false;
      const rev = state.cards[context.revealedCardId];
      if (!rev) return false;
      const d = getCardDef(registry, rev);
      if (d.clan !== condition.clan) return false;
      if (condition.grade !== undefined && d.grade !== condition.grade) return false;
      return true;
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
    case 'IS_OPPONENT_TURN':
      return state.activePlayer !== card.ownerId;
    case 'BATTLE_COUNT_EXACT':
      return state.battlesThisTurn === condition.count;
    case 'BATTLE_COUNT_AT_LEAST':
      return state.battlesThisTurn >= condition.count;
    case 'DAMAGE_AT_LEAST_OPPONENT':
      return owner.damage.length >= state.players[opponentOf(card.ownerId)].damage.length;
    case 'DAMAGE_CONTAINS_NAME':
      return owner.damage.some(
        (id) => state.cards[id] && getCardDef(registry, state.cards[id]).name === condition.cardName
      );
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
  cannotAttackRg: boolean;
  cannotBoostRg: boolean;
  cannotBoostMaxGrade2: boolean;
  canIntercept: boolean;
  canInterceptFromBackRow: boolean;
  cannotInterceptOpponent: boolean;
  cannotGuardGrade0: boolean;
  cannotNormalCallGuard: boolean;
  cannotCallG1OrHigherGuard: boolean;
  doesNotDealDamage: boolean;
  cannotStandNextStandPhase: boolean;
  canAttackBackRow: boolean;
  attackAllFrontRow: boolean;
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
  let grantIntercept = false;
  let cannotInterceptSelf = false;
  let canInterceptFromBackRow = false;
  let cannotInterceptOpponent = false;
  let cannotGuardGrade0 = false;
  let cannotNormalCallGuard = false;
  let cannotCallG1OrHigherGuard = false;
  let doesNotDealDamage = false;
  let cannotStandNextStandPhase = false;
  let canAttackBackRow = false;
  let cannotAttackFlag = false;
  let cannotAttackRg = false;
  let cannotBoostRg = false;
  let cannotBoostMaxGrade2 = false;
  let attackAllFrontRow = false;
  let hasRestraint = false;
  let removeRestraint = false;
  const contLost = state.modifiers.some(
    (m) => m.targetInstanceId === instanceId && m.stat === 'LOSE_CONT_ABILITIES' && m.value === true
  );

  // 1. Evaluate active CONT abilities on this card (and granted CONT abilities)
  const allAbilities = [
    ...def.abilities,
    ...state.grantedAbilities
      .filter((g) => g.targetInstanceId === instanceId)
      .map((g) => g.ability),
  ];
  for (const ab of allAbilities) {
    if (contLost) break;
    if (ab.type !== 'CONT' || !ab.contModifiers) continue;
    if (!ab.zones.includes(inst.zone as 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP' | 'SOUL' | 'DAMAGE'))
      continue;
    if (!checkAllConditions(state, registry, instanceId, ab.id, ab.conditions)) continue;

    for (const mod of ab.contModifiers) {
      if (mod.stat === 'POWER' && typeof mod.value === 'number') power += mod.value;
      if (mod.stat === 'POWER_PER_ALLY_RG' && typeof mod.value === 'number') {
        const allyRgCount = getRearguardIds(state, inst.ownerId).filter(
          (id) => getCardDef(registry, state.cards[id]).clan === def.clan
        ).length;
        power += mod.value * allyRgCount;
      }
      if (mod.stat === 'POWER_PER_OTHER_SAME_NAME' && typeof mod.value === 'number') {
        const otherCount = getFieldUnitIds(state, inst.ownerId).filter(
          (id) => id !== instanceId && getCardDef(registry, state.cards[id]).name === def.name
        ).length;
        power += mod.value * otherCount;
      }
      if (mod.stat === 'POWER_PER_ALLY_SNOGAL_BRUGAL' && typeof mod.value === 'number') {
        const dogCount = getRearguardIds(state, inst.ownerId).filter((id) => {
          const n = getCardDef(registry, state.cards[id]).name;
          return n === 'Snogal' || n === 'Brugal';
        }).length;
        power += mod.value * dogCount;
      }
      if (mod.stat === 'POWER_PER_SOUL_CLAN' && typeof mod.value === 'number') {
        const soulClanCount = state.players[inst.ownerId].soul.filter(
          (id) => state.cards[id] && getCardDef(registry, state.cards[id]).clan === def.clan
        ).length;
        power += mod.value * soulClanCount;
      }
      if (mod.stat === 'POWER_PER_SOUL_NAME_CONTAINS' && typeof mod.value === 'number') {
        // Used by Perfect Raizer (+3000 per "Raizer" in soul, case-insensitive for Battleraizer)
        const soulMatchCount = state.players[inst.ownerId].soul.filter(
          (id) => state.cards[id] && getCardDef(registry, state.cards[id]).name.toLowerCase().includes('raizer')
        ).length;
        power += mod.value * soulMatchCount;
      }
      if (mod.stat === 'POWER_PER_SOUL_EXACT_NAME' && typeof mod.value === 'number') {
        const soulMatchCount = state.players[inst.ownerId].soul.filter(
          (id) => state.cards[id] && getCardDef(registry, state.cards[id]).name === def.name
        ).length;
        power += mod.value * soulMatchCount;
      }
      if (mod.stat === 'CRITICAL' && typeof mod.value === 'number') critical += mod.value;
      if (mod.stat === 'SHIELD' && typeof mod.value === 'number') shield += mod.value;
      if (mod.stat === 'GRADE' && typeof mod.value === 'number') grade += mod.value;
      if (mod.stat === 'DRIVE_COUNT' && typeof mod.value === 'number') driveCount += mod.value;
      if (mod.stat === 'CANNOT_HIT' && typeof mod.value === 'boolean') cannotHit = cannotHit || mod.value;
      if (mod.stat === 'CANNOT_BE_BOOSTED' && typeof mod.value === 'boolean') {
        cannotBeBoosted = cannotBeBoosted || mod.value;
      }
      if (mod.stat === 'CANNOT_INTERCEPT_OPPONENT' && typeof mod.value === 'boolean') {
        cannotInterceptOpponent = cannotInterceptOpponent || mod.value;
      }
      if (mod.stat === 'GRANT_INTERCEPT' && typeof mod.value === 'boolean') {
        grantIntercept = grantIntercept || mod.value;
      }
      if (mod.stat === 'CANNOT_INTERCEPT_SELF' && typeof mod.value === 'boolean') {
        cannotInterceptSelf = cannotInterceptSelf || mod.value;
      }
      if (mod.stat === 'CAN_INTERCEPT_FROM_BACK_ROW' && typeof mod.value === 'boolean') {
        canInterceptFromBackRow = canInterceptFromBackRow || mod.value;
      }
      if (mod.stat === 'CANNOT_GUARD_GRADE_0' && typeof mod.value === 'boolean') {
        cannotGuardGrade0 = cannotGuardGrade0 || mod.value;
      }
      if (mod.stat === 'CAN_ATTACK_BACK_ROW' && typeof mod.value === 'boolean') {
        canAttackBackRow = canAttackBackRow || mod.value;
      }
      if (mod.stat === 'CANNOT_ATTACK' && typeof mod.value === 'boolean') {
        cannotAttackFlag = cannotAttackFlag || mod.value;
      }
      if (mod.stat === 'CANNOT_ATTACK_RG' && typeof mod.value === 'boolean') {
        cannotAttackRg = cannotAttackRg || mod.value;
      }
      if (mod.stat === 'CANNOT_BOOST_RG' && typeof mod.value === 'boolean') {
        cannotBoostRg = cannotBoostRg || mod.value;
      }
      if (mod.stat === 'CANNOT_BOOST_MAX_GRADE_2' && typeof mod.value === 'boolean') {
        cannotBoostMaxGrade2 = cannotBoostMaxGrade2 || mod.value;
      }
      if (mod.stat === 'ATTACK_ALL_FRONT_ROW' && typeof mod.value === 'boolean') {
        attackAllFrontRow = attackAllFrontRow || mod.value;
      }
      if (mod.stat === 'RESTRAINT' && typeof mod.value === 'boolean') {
        hasRestraint = hasRestraint || mod.value;
      }
      if (mod.stat === 'REMOVE_RESTRAINT' && typeof mod.value === 'boolean') {
        removeRestraint = removeRestraint || mod.value;
      }
    }
  }

  // 1b. Front-row ally RG aura & Arboros same-name aura from owner's Vanguard
  if (inst.zone === 'VC' || inst.zone === 'RC') {
    const vg = getVanguard(state, inst.ownerId);
    if (vg) {
      const vgDef = getCardDef(registry, vg);
      if (vgDef.clan === def.clan) {
        for (const ab of vgDef.abilities) {
          if (ab.type !== 'CONT' || !ab.contModifiers || !ab.zones.includes('VC')) continue;
          if (!checkAllConditions(state, registry, vg.instanceId, ab.id, ab.conditions)) continue;
          for (const mod of ab.contModifiers) {
            if (
              mod.stat === 'FRONT_ROW_ALLY_RG_POWER' &&
              typeof mod.value === 'number' &&
              inst.zone === 'RC' &&
              (inst.circleId === 'FL' || inst.circleId === 'FR')
            ) {
              power += mod.value;
            }
            if (
              mod.stat === 'ARBOROS_SAME_NAME_AURA' &&
              typeof mod.value === 'number' &&
              state.activePlayer === inst.ownerId
            ) {
              const hasOtherSameName = getFieldUnitIds(state, inst.ownerId).some(
                (id) => id !== instanceId && getCardDef(registry, state.cards[id]).name === def.name
              );
              if (hasOtherSameName) power += mod.value;
            }
          }
        }
      }
    }
  }

  // 2. Apply active timed modifiers targeting this card
  for (const mod of state.modifiers) {
    if (mod.targetInstanceId !== instanceId) continue;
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
    if (mod.stat === 'CANNOT_INTERCEPT_OPPONENT' && typeof mod.value === 'boolean') {
      cannotInterceptOpponent = cannotInterceptOpponent || mod.value;
    }
    if (mod.stat === 'GRANT_INTERCEPT' && typeof mod.value === 'boolean') {
      grantIntercept = grantIntercept || mod.value;
    }
    if (mod.stat === 'CANNOT_INTERCEPT_SELF' && typeof mod.value === 'boolean') {
      cannotInterceptSelf = cannotInterceptSelf || mod.value;
    }
    if (mod.stat === 'CAN_INTERCEPT_FROM_BACK_ROW' && typeof mod.value === 'boolean') {
      canInterceptFromBackRow = canInterceptFromBackRow || mod.value;
    }
    if (mod.stat === 'CANNOT_GUARD_GRADE_0' && typeof mod.value === 'boolean') {
      cannotGuardGrade0 = cannotGuardGrade0 || mod.value;
    }
    if (mod.stat === 'CANNOT_NORMAL_CALL_GUARD' && typeof mod.value === 'boolean') {
      cannotNormalCallGuard = cannotNormalCallGuard || mod.value;
    }
    if (mod.stat === 'CANNOT_CALL_G1_OR_HIGHER_GUARD' && typeof mod.value === 'boolean') {
      cannotCallG1OrHigherGuard = cannotCallG1OrHigherGuard || mod.value;
    }
    if (mod.stat === 'LOSE_TWIN_DRIVE' && mod.value === true) {
      driveCount = Math.min(driveCount, 1);
    }
    if (mod.stat === 'DOES_NOT_DEAL_DAMAGE' && typeof mod.value === 'boolean') {
      doesNotDealDamage = doesNotDealDamage || mod.value;
    }
    if (mod.stat === 'CANNOT_STAND_NEXT_STAND_PHASE' && typeof mod.value === 'boolean') {
      cannotStandNextStandPhase = cannotStandNextStandPhase || mod.value;
    }
    if (mod.stat === 'CAN_ATTACK_BACK_ROW' && typeof mod.value === 'boolean') {
      canAttackBackRow = canAttackBackRow || mod.value;
    }
    if (mod.stat === 'CANNOT_ATTACK' && typeof mod.value === 'boolean') {
      cannotAttackFlag = cannotAttackFlag || mod.value;
    }
    if (mod.stat === 'ATTACK_ALL_FRONT_ROW' && typeof mod.value === 'boolean') {
      attackAllFrontRow = attackAllFrontRow || mod.value;
    }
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
    cannotAttack: (hasRestraint && !removeRestraint) || cannotAttackFlag,
    cannotAttackRg,
    cannotBoostRg,
    cannotBoostMaxGrade2,
    canIntercept: (def.skillIcon === 'INTERCEPT' || grantIntercept) && !cannotInterceptSelf,
    canInterceptFromBackRow,
    cannotInterceptOpponent,
    cannotGuardGrade0,
    cannotNormalCallGuard,
    cannotCallG1OrHigherGuard,
    doesNotDealDamage,
    cannotStandNextStandPhase,
    canAttackBackRow,
    attackAllFrontRow,
  };
}
