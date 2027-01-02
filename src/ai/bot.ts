import { canActivateAct, canUnitIntercept } from '../engine/engine.ts';
import {
  BEHIND_CIRCLE,
  FRONT_CIRCLES,
  getCardDef,
  getVanguard,
  opponentOf,
} from '../engine/state.ts';
import { getEffectiveStats } from '../engine/stats.ts';
import {
  BackCircleId,
  CardDefinition,
  FrontCircleId,
  GameState,
  PlayerId,
  PlayerInput,
  RearguardCircleId,
} from '../engine/types.ts';

function getAttackTotals(state: GameState, registry: Record<string, CardDefinition>) {
  const b = state.battle!;
  const atkStats = getEffectiveStats(state, registry, b.attackerId);
  const boostPwr = b.boosterId
    ? getEffectiveStats(state, registry, b.boosterId).power
    : 0;
  const tgtStats = getEffectiveStats(state, registry, b.targetId);
  const shieldSum = b.guardIds.reduce(
    (s, id) => s + getEffectiveStats(state, registry, id).shield,
    0
  );
  return {
    totalAtk: atkStats.power + boostPwr,
    totalDef: tgtStats.power + shieldSum,
    cannotHit: tgtStats.cannotHit,
    isVgTarget: b.targetCircle === 'VC',
  };
}

export function chooseBotInput(
  state: GameState,
  registry: Record<string, CardDefinition>,
  botId: PlayerId
): PlayerInput | null {
  if (state.phase === 'GAME_OVER') return null;

  const bot = state.players[botId];
  const opp = state.players[opponentOf(botId)];
  const prompt = state.prompt;

  // 1. Handle active prompts addressed to the bot
  if (prompt) {
    if (prompt.playerId !== botId) return null;

    if (prompt.type === 'REDRAW') {
      // Keep 1 Grade 1, 1 Grade 2, and 1 Grade 3 if possible; return the rest
      const keptGrades = new Set<number>();
      const returnCardIds: string[] = [];
      for (const id of bot.hand) {
        const def = getCardDef(registry, state.cards[id]);
        if (def.grade >= 1 && def.grade <= 3 && !keptGrades.has(def.grade)) {
          keptGrades.add(def.grade);
        } else {
          returnCardIds.push(id);
        }
      }
      return { type: 'REDRAW', playerId: botId, returnCardIds };
    }

    if (prompt.type === 'GUARD_ACTION') {
      const { totalAtk, totalDef, cannotHit, isVgTarget } = getAttackTotals(state, registry);
      if (cannotHit || totalDef > totalAtk) {
        return { type: 'PASS_GUARD', playerId: botId };
      }

      const botVg = getVanguard(state, botId);
      const botVgGrade = botVg ? getEffectiveStats(state, registry, botVg.instanceId).grade : 0;
      const needed = totalAtk - totalDef + 5000; // aim for at least 1-to-pass
      const isLethal = isVgTarget && bot.damage.length >= 5;

      // Use Perfect Guard if lethal or big attack on VG (must be <= VG grade)
      if (isVgTarget && (isLethal || needed >= 15000)) {
        const pgId = bot.hand.find((id) => {
          const def = getCardDef(registry, state.cards[id]);
          if (def.grade > botVgGrade) return false;
          if (!def.tags?.includes('SENTINEL')) return false;
          // Ensure another same-clan card is available to discard
          return bot.hand.some(
            (other) =>
              other !== id && getCardDef(registry, state.cards[other]).clan === def.clan
          );
        });
        if (pgId) {
          return { type: 'CALL_GUARD', playerId: botId, cardInstanceId: pgId };
        }
      }

      // Only guard non-lethal attacks if defending VG and cost is reasonable, or always try if lethal
      if (isVgTarget && (isLethal || (bot.damage.length >= 3 && needed <= 15000))) {
        const atkStats = state.battle
          ? getEffectiveStats(state, registry, state.battle.attackerId)
          : null;
        // Prefer Intercept first (front-row first, then any back-row special interceptors)
        for (const c of ['FL', 'FR', 'BL', 'BC', 'BR'] as const) {
          if (canUnitIntercept(state, registry, botId, c)) {
            return { type: 'INTERCEPT', playerId: botId, circleId: c };
          }
        }
        // Otherwise use highest-shield non-sentinel card from hand (must be <= VG grade, respecting Silent Tom)
        const guardCandidates = bot.hand
          .map((id) => ({ id, def: getCardDef(registry, state.cards[id]) }))
          .filter(
            (c) =>
              c.def.baseShield > 0 &&
              c.def.grade <= botVgGrade &&
              !(atkStats?.cannotGuardGrade0 && c.def.grade === 0)
          )
          .sort((a, b) => b.def.baseShield - a.def.baseShield);

        if (guardCandidates.length > 0) {
          return {
            type: 'CALL_GUARD',
            playerId: botId,
            cardInstanceId: guardCandidates[0].id,
          };
        }
      }

      return { type: 'PASS_GUARD', playerId: botId };
    }

    if (prompt.type === 'TRIGGER_POWER_TARGET') {
      // Give +5000 to Vanguard if defending, or to a standing front-row unit / VG if attacking
      const standingFront = FRONT_CIRCLES.map((c) => bot.circles[c]).find(
        (id) => id && state.cards[id].orientation === 'STAND' && prompt.validTargetIds.includes(id)
      );
      const targetId =
        standingFront ??
        (bot.circles.VC && prompt.validTargetIds.includes(bot.circles.VC)
          ? bot.circles.VC
          : prompt.validTargetIds[0]);
      return { type: 'RESPOND_PROMPT', playerId: botId, selectedIds: [targetId] };
    }

    if (prompt.type === 'TRIGGER_EFFECT_TARGET') {
      if (prompt.triggerType === 'HEAL') {
        // Prefer healing a face-down (Counter Blasted) damage card first
        const faceDown = prompt.validTargetIds.find((id) => !state.cards[id].faceUp);
        return {
          type: 'RESPOND_PROMPT',
          playerId: botId,
          selectedIds: [faceDown ?? prompt.validTargetIds[0]],
        };
      }
      if (prompt.triggerType === 'STAND') {
        // Stand highest-power rested rear-guard
        const best = [...prompt.validTargetIds].sort(
          (a, b) =>
            getEffectiveStats(state, registry, b).power -
            getEffectiveStats(state, registry, a).power
        )[0];
        return { type: 'RESPOND_PROMPT', playerId: botId, selectedIds: [best] };
      }
      // CRITICAL -> give to VG if valid, else first
      const vgId = bot.circles.VC;
      const targetId =
        vgId && prompt.validTargetIds.includes(vgId) ? vgId : prompt.validTargetIds[0];
      return { type: 'RESPOND_PROMPT', playerId: botId, selectedIds: [targetId] };
    }

    if (prompt.type === 'ABILITY_CONFIRM') {
      return { type: 'RESPOND_PROMPT', playerId: botId, accept: true };
    }

    if (prompt.type === 'CHOOSE_CIRCLE') {
      const preferred: RearguardCircleId[] = ['BC', 'BL', 'BR', 'FL', 'FR'];
      const chosen = preferred.find((c) => prompt.validCircles.includes(c)) ?? prompt.validCircles[0];
      return { type: 'RESPOND_PROMPT', playerId: botId, selectedCircle: chosen };
    }

    if (prompt.type === 'CHOOSE_CARD') {
      const step = state.pendingEffect?.step;
      // 1. Forced ride from soul (Stil Vampir): pick highest grade & power
      if (step === 'SELECT_FORCED_RIDE_FROM_SOUL') {
        const sorted = [...prompt.validCardIds].sort((a, b) => {
          const da = getCardDef(registry, state.cards[a]);
          const db = getCardDef(registry, state.cards[b]);
          return db.grade - da.grade || db.basePower - da.basePower;
        });
        return {
          type: 'RESPOND_PROMPT',
          playerId: botId,
          selectedIds: sorted.slice(0, prompt.min),
        };
      }
      // 2. Soul Blast: avoid blasting key soul cards (Blaster Blade, Overlord, PBD, Werwolf Sieger, G3s)
      if (step === 'PAY_SOUL_BLAST') {
        const keepNames = new Set([
          'Blaster Blade',
          'Dragonic Overlord',
          'Phantom Blaster Dragon',
          'Werwolf Sieger',
          'Amber Dragon, Dusk',
          'Blaster Dark',
        ]);
        const sorted = [...prompt.validCardIds].sort((a, b) => {
          const da = getCardDef(registry, state.cards[a]);
          const db = getCardDef(registry, state.cards[b]);
          const ka = keepNames.has(da.name) ? 1 : 0;
          const kb = keepNames.has(db.name) ? 1 : 0;
          return ka - kb || da.grade - db.grade;
        });
        return {
          type: 'RESPOND_PROMPT',
          playerId: botId,
          selectedIds: sorted.slice(0, prompt.min),
        };
      }
      // 3. Deck search / deck call: prefer Sentinel for search, highest power for call
      if (step === 'SELECT_SEARCH_DECK_TO_HAND' || step === 'SELECT_CALL_CARD_FROM_DECK') {
        const sorted = [...prompt.validCardIds].sort((a, b) => {
          const da = getCardDef(registry, state.cards[a]);
          const db = getCardDef(registry, state.cards[b]);
          if (step === 'SELECT_SEARCH_DECK_TO_HAND') {
            const sa = da.tags?.includes('SENTINEL') ? 1 : 0;
            const sb = db.tags?.includes('SENTINEL') ? 1 : 0;
            if (sa !== sb) return sb - sa;
          }
          return db.basePower - da.basePower;
        });
        return {
          type: 'RESPOND_PROMPT',
          playerId: botId,
          selectedIds: sorted.slice(0, prompt.max),
        };
      }
      // 3b. Calling a unit from hand to RC: pick highest-power non-sentinel/non-trigger
      if (step === 'SELECT_CALL_CARD_FROM_HAND') {
        const sorted = [...prompt.validCardIds].sort((a, b) => {
          const da = getCardDef(registry, state.cards[a]);
          const db = getCardDef(registry, state.cards[b]);
          const aKeep = da.tags?.includes('SENTINEL') || da.triggerType ? 1 : 0;
          const bKeep = db.tags?.includes('SENTINEL') || db.triggerType ? 1 : 0;
          return aKeep - bKeep || db.basePower - da.basePower;
        });
        return {
          type: 'RESPOND_PROMPT',
          playerId: botId,
          selectedIds: sorted.slice(0, prompt.max),
        };
      }
      // 4. Retiring / sacrificing own RGs (or Stil Vampir picking weakest opp RG): pick lowest power
      if (
        step === 'PAY_RETIRE_ALLY_RG' ||
        step === 'PAY_PUT_ALLY_RG_TO_SOUL' ||
        step === 'SELECT_OPPONENT_OWN_RETIRE' ||
        step === 'SELECT_STIL_VAMPIR_TARGET'
      ) {
        const sorted = [...prompt.validCardIds].sort(
          (a, b) =>
            getEffectiveStats(state, registry, a).power -
            getEffectiveStats(state, registry, b).power
        );
        return {
          type: 'RESPOND_PROMPT',
          playerId: botId,
          selectedIds: sorted.slice(0, prompt.min),
        };
      }
      // 5. Choosing from hand (discard / put to soul): pick lowest shield
      const inHand = prompt.validCardIds.every((id) => bot.hand.includes(id));
      if (inHand) {
        const sorted = [...prompt.validCardIds].sort((a, b) => {
          const da = getCardDef(registry, state.cards[a]);
          const db = getCardDef(registry, state.cards[b]);
          return da.baseShield - db.baseShield;
        });
        return {
          type: 'RESPOND_PROMPT',
          playerId: botId,
          selectedIds: sorted.slice(0, prompt.min),
        };
      }
      // 6. Otherwise choosing field targets (retire opponent RGs or buff ally RGs): pick up to max highest-power units
      const sorted = [...prompt.validCardIds].sort(
        (a, b) =>
          getEffectiveStats(state, registry, b).power -
          getEffectiveStats(state, registry, a).power
      );
      return {
        type: 'RESPOND_PROMPT',
        playerId: botId,
        selectedIds: sorted.slice(0, prompt.max),
      };
    }

    return null;
  }

  // 2. Active turn decisions
  if (state.activePlayer !== botId) return null;

  const vg = getVanguard(state, botId);
  const vgGrade = vg ? getEffectiveStats(state, registry, vg.instanceId).grade : 0;
  const vgDef = vg ? getCardDef(registry, vg) : null;

  if (state.phase === 'RIDE') {
    if (state.cannotNormalRideThisTurn.includes(botId)) {
      return { type: 'SKIP_RIDE', playerId: botId };
    }

    // Prefer +1 Grade ride
    const nextGradeCandidates = bot.hand
      .map((id) => ({ id, def: getCardDef(registry, state.cards[id]) }))
      .filter((c) => c.def.grade === vgGrade + 1);

    if (nextGradeCandidates.length > 0) {
      // Prefer Break Ride or base Overlord first when hitting Grade 3
      nextGradeCandidates.sort((a, b) => {
        const aPref = a.def.tags?.includes('BREAK_RIDE') || a.def.id === 'kg_g3_overlord' ? 1 : 0;
        const bPref = b.def.tags?.includes('BREAK_RIDE') || b.def.id === 'kg_g3_overlord' ? 1 : 0;
        return bPref - aPref || b.def.basePower - a.def.basePower;
      });
      return { type: 'RIDE', playerId: botId, cardInstanceId: nextGradeCandidates[0].id };
    }

    // At Grade 3, re-ride for Crossride (DOTE over Overlord) or Break Ride at 4+ damage
    if (vgGrade === 3 && vgDef) {
      const reRide = bot.hand.find((id) => {
        const def = getCardDef(registry, state.cards[id]);
        if (def.grade !== 3) return false;
        if (vgDef.tags?.includes('BREAK_RIDE') && bot.damage.length >= 4) return true;
        if (vgDef.name === 'Dragonic Overlord' && def.tags?.includes('CROSSRIDE')) return true;
        return false;
      });
      if (reRide) {
        return { type: 'RIDE', playerId: botId, cardInstanceId: reRide };
      }
    }

    return { type: 'SKIP_RIDE', playerId: botId };
  }

  if (state.phase === 'MAIN') {
    // 2a. Activate any usable ACT abilities on field, drop zone, damage zone, soul, or hand
    const actCandidateIds: string[] = [
      ...(Object.values(bot.circles).filter(Boolean) as string[]),
      ...bot.drop,
      ...bot.damage,
      ...bot.soul,
      ...bot.hand,
    ];
    for (const cardId of actCandidateIds) {
      const card = state.cards[cardId];
      if (!card) continue;
      const def = getCardDef(registry, card);
      const allAbilities = [
        ...def.abilities,
        ...state.grantedAbilities
          .filter((g) => g.targetInstanceId === card.instanceId)
          .map((g) => g.ability),
      ];
      for (const ab of allAbilities) {
        if (ab.type !== 'ACT') continue;
        if (ab.costs?.some((c) => c.type === 'REST_SELF' || c.type === 'PUT_SELF_TO_SOUL')) continue;
        if (canActivateAct(state, registry, botId, card.instanceId, ab.id)) {
          return {
            type: 'ACTIVATE_ACT',
            playerId: botId,
            sourceInstanceId: card.instanceId,
            abilityId: ab.id,
          };
        }
      }
    }

    // 2b. Call attackers to empty front-row RCs (leave at least 2 cards in hand for guarding)
    const emptyFront = (['FL', 'FR'] as RearguardCircleId[]).find((c) => !bot.circles[c]);
    if (emptyFront && bot.hand.length > 2) {
      const attacker = bot.hand
        .map((id) => ({ id, def: getCardDef(registry, state.cards[id]) }))
        .filter(
          (c) =>
            c.def.grade <= vgGrade &&
            c.def.grade >= 1 &&
            !c.def.tags?.includes('SENTINEL') &&
            !c.def.triggerType
        )
        .sort((a, b) => b.def.basePower - a.def.basePower)[0];
      if (attacker) {
        return {
          type: 'CALL',
          playerId: botId,
          cardInstanceId: attacker.id,
          circleId: emptyFront,
        };
      }
    }

    // 2c. Call Boosters to empty back-row RCs (prioritize behind VC first, then behind occupied front RCs)
    const backOrder: BackCircleId[] = ['BC', 'BL', 'BR'];
    const emptyBack = backOrder.find((c) => !bot.circles[c]);
    if (emptyBack && bot.hand.length > 2) {
      const booster = bot.hand
        .map((id) => ({ id, def: getCardDef(registry, state.cards[id]) }))
        .filter(
          (c) =>
            c.def.grade <= vgGrade &&
            c.def.skillIcon === 'BOOST' &&
            !c.def.tags?.includes('SENTINEL') &&
            !c.def.triggerType
        )
        .sort((a, b) => b.def.basePower - a.def.basePower)[0];
      if (booster) {
        return {
          type: 'CALL',
          playerId: botId,
          cardInstanceId: booster.id,
          circleId: emptyBack,
        };
      }
    }

    if (state.turnNumber === 1) {
      return { type: 'END_TURN', playerId: botId };
    }
    return { type: 'ENTER_BATTLE', playerId: botId };
  }

  if (state.phase === 'BATTLE' && !state.battle) {
    // Attack with Rear-guards first (so Stand Triggers from VG Drive Check can re-stand them!), then VG
    const attackOrder: FrontCircleId[] = ['FL', 'FR', 'VC'];
    for (const c of attackOrder) {
      const atkId = bot.circles[c];
      if (!atkId || state.cards[atkId].orientation !== 'STAND') continue;
      if (getEffectiveStats(state, registry, atkId).cannotAttack) continue;

      const backId = bot.circles[BEHIND_CIRCLE[c]];
      const canBoost =
        !!backId &&
        state.cards[backId].orientation === 'STAND' &&
        getCardDef(registry, state.cards[backId]).skillIcon === 'BOOST';

      const atkPower =
        getEffectiveStats(state, registry, atkId).power +
        (canBoost && backId ? getEffectiveStats(state, registry, backId).power : 0);

      // Prefer attacking opponent's VC if we can reach it (or if we're the VG for Twin Drive), else hit a front-row RG
      const oppVgId = opp.circles.VC;
      const oppVgPwr = oppVgId ? getEffectiveStats(state, registry, oppVgId).power : 0;

      let targetCircle: FrontCircleId = 'VC';
      if (c !== 'VC' && atkPower < oppVgPwr) {
        const hittableRg = (['FL', 'FR'] as FrontCircleId[]).find((rc) => {
          const id = opp.circles[rc];
          return id && atkPower >= getEffectiveStats(state, registry, id).power;
        });
        if (hittableRg) targetCircle = hittableRg;
        else continue; // don't waste an attack that can't hit anything
      }

      return {
        type: 'DECLARE_ATTACK',
        playerId: botId,
        attackerCircle: c,
        targetCircle,
        boost: canBoost,
      };
    }

    return { type: 'END_BATTLE', playerId: botId };
  }

  return null;
}
