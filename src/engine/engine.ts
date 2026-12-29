import { shuffleArray } from './rng.ts';
import {
  ALL_CIRCLES,
  BEHIND_CIRCLE,
  cloneState,
  getCardDef,
  getFieldUnitIds,
  getRearguardIds,
  getVanguard,
  opponentOf,
} from './state.ts';
import { checkAllConditions, getEffectiveStats } from './stats.ts';
import {
  AbilityDef,
  CardDefinition,
  CardInstance,
  CircleId,
  CostDef,
  EffectDef,
  FrontCircleId,
  GameEvent,
  GameEventType,
  GameState,
  PlayerId,
  PlayerInput,
  RearguardCircleId,
  StepResult,
  TriggerEventName,
} from './types.ts';

export interface CreateGameOptions {
  seed?: number;
  p1Name?: string;
  p2Name?: string;
  p1StarterDefId: string;
  p1DeckDefIds: string[]; // 49 cards (excluding starter)
  p2StarterDefId: string;
  p2DeckDefIds: string[]; // 49 cards (excluding starter)
  registry: Record<string, CardDefinition>;
}

function emit(
  state: GameState,
  events: GameEvent[],
  type: GameEventType,
  playerId: PlayerId | undefined,
  payload: Record<string, unknown> = {}
): void {
  state.eventSeq += 1;
  events.push({ seq: state.eventSeq, type, playerId, payload });
}

function createEmptyCircles(): Record<CircleId, string | null> {
  return { FL: null, VC: null, FR: null, BL: null, BC: null, BR: null };
}

export function createInitialState(opts: CreateGameOptions): StepResult {
  const seed = opts.seed ?? 1337;
  let rngState = seed;
  const cards: Record<string, CardInstance> = {};
  let nextId = 1;

  const makeCard = (
    cardDefId: string,
    ownerId: PlayerId,
    zone: CardInstance['zone'],
    faceUp = true,
    circleId?: CircleId
  ): string => {
    const instanceId = `c${nextId++}`;
    cards[instanceId] = {
      instanceId,
      cardDefId,
      ownerId,
      zone,
      circleId,
      orientation: 'STAND',
      faceUp,
    };
    return instanceId;
  };

  const setupPlayer = (
    id: PlayerId,
    name: string,
    starterDefId: string,
    deckDefIds: string[]
  ) => {
    const starterId = makeCard(starterDefId, id, 'VC', false, 'VC');
    const deckIds = deckDefIds.map((defId) => makeCard(defId, id, 'DECK', false));
    const shuf = shuffleArray(deckIds, rngState);
    rngState = shuf.nextState;

    const hand = shuf.shuffled.slice(0, 5);
    const deck = shuf.shuffled.slice(5);
    for (const hId of hand) {
      cards[hId].zone = 'HAND';
      cards[hId].faceUp = true;
    }

    const circles = createEmptyCircles();
    circles.VC = starterId;

    return {
      id,
      name,
      deck,
      hand,
      circles,
      soul: [],
      damage: [],
      drop: [],
      bind: [],
      redrawDone: false,
    };
  };

  const p1 = setupPlayer(
    'P1',
    opts.p1Name ?? 'Player 1',
    opts.p1StarterDefId,
    opts.p1DeckDefIds
  );
  const p2 = setupPlayer(
    'P2',
    opts.p2Name ?? 'Player 2',
    opts.p2StarterDefId,
    opts.p2DeckDefIds
  );

  const state: GameState = {
    seed,
    rngState,
    turnNumber: 1,
    activePlayer: 'P1',
    phase: 'SETUP',
    winner: null,
    winReason: null,
    players: { P1: p1, P2: p2 },
    cards,
    modifiers: [],
    battle: null,
    pendingAutos: [],
    pendingTrigger: null,
    pendingEffect: null,
    usedOncePerTurn: [],
    prompt: { type: 'REDRAW', playerId: 'P1' },
    eventSeq: 0,
  };

  const events: GameEvent[] = [];
  emit(state, events, 'GAME_STARTED', undefined, { seed });
  return { state, events };
}

function checkRuleActions(state: GameState, events: GameEvent[]): boolean {
  if (state.phase === 'GAME_OVER') return true;

  // Don't check 6-damage loss while a damage trigger (like a 6th-damage Heal!) is still resolving
  if (!state.pendingTrigger) {
    for (const pid of ['P1', 'P2'] as PlayerId[]) {
      if (state.players[pid].damage.length >= 6) {
        state.phase = 'GAME_OVER';
        state.winner = opponentOf(pid);
        state.winReason = `${state.players[pid].name} reached 6 damage`;
        state.prompt = null;
        emit(state, events, 'GAME_OVER', state.winner, { reason: state.winReason });
        return true;
      }
    }
  }

  for (const pid of ['P1', 'P2'] as PlayerId[]) {
    if (state.players[pid].deck.length === 0) {
      state.phase = 'GAME_OVER';
      state.winner = opponentOf(pid);
      state.winReason = `${state.players[pid].name} decked out`;
      state.prompt = null;
      emit(state, events, 'GAME_OVER', state.winner, { reason: state.winReason });
      return true;
    }
  }

  return false;
}

function drawCards(
  state: GameState,
  events: GameEvent[],
  playerId: PlayerId,
  count: number
): void {
  const player = state.players[playerId];
  for (let i = 0; i < count; i++) {
    const topId = player.deck.shift();
    if (!topId) break;
    const card = state.cards[topId];
    card.zone = 'HAND';
    card.faceUp = true;
    player.hand.push(topId);
    emit(state, events, 'CARD_DRAWN', playerId, { cardInstanceId: topId });
  }
}

function retireUnit(
  state: GameState,
  events: GameEvent[],
  instanceId: string
): void {
  const card = state.cards[instanceId];
  if (!card || !card.circleId) return;
  const owner = state.players[card.ownerId];
  owner.circles[card.circleId] = null;
  card.circleId = undefined;
  card.zone = 'DROP';
  card.orientation = 'STAND';
  card.faceUp = true;
  owner.drop.push(instanceId);
  // Remove modifiers targeting this card when it leaves the field
  state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== instanceId);
  emit(state, events, 'UNIT_RETIRED', card.ownerId, { cardInstanceId: instanceId });
}

function canResolveAbilityEffects(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  sourceInstanceId: string,
  ability: AbilityDef
): boolean {
  const effects = ability.effects ?? [];
  if (effects.length === 0) return true;
  const player = state.players[playerId];
  const opp = opponentOf(playerId);

  for (const eff of effects) {
    if (eff.type === 'RETIRE_OPPONENT_RG') {
      const hasTarget = getRearguardIds(state, opp).some((id) => {
        const g = getEffectiveStats(state, registry, id).grade;
        if (eff.maxGrade !== undefined && g > eff.maxGrade) return false;
        if (eff.minGrade !== undefined && g < eff.minGrade) return false;
        return true;
      });
      if (!hasTarget) return false;
    } else if (eff.type === 'SUPERIOR_CALL_FROM_DECK') {
      const hasOpenCircle = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).some(
        (c) => !player.circles[c]
      );
      const hasUnit = player.deck.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return d.grade <= eff.maxGrade && !d.triggerType;
      });
      if (!hasOpenCircle || !hasUnit) return false;
    } else if (eff.type === 'SEARCH_DECK_TO_HAND') {
      const hasMatch = player.deck.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        return true;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'MOVE_SELF_TO_RC') {
      const hasOpenCircle = (['BC', 'BL', 'BR', 'FL', 'FR'] as RearguardCircleId[]).some(
        (c) => !player.circles[c]
      );
      if (!hasOpenCircle) return false;
    }
  }

  // Single-effect no-op guards
  if (effects.length === 1) {
    const only = effects[0];
    if (only.type === 'COUNTER_CHARGE') {
      if (!player.damage.some((id) => !state.cards[id].faceUp)) return false;
    } else if (only.type === 'STAND_SELF') {
      if (state.cards[sourceInstanceId]?.orientation !== 'REST') return false;
    } else if (only.type === 'DRAW' || only.type === 'SOUL_CHARGE') {
      if (player.deck.length === 0) return false;
    }
  }

  return true;
}

export function canActivateAct(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  sourceInstanceId: string,
  abilityId: string
): boolean {
  if (state.phase !== 'MAIN' || state.activePlayer !== playerId || state.prompt) return false;
  const card = state.cards[sourceInstanceId];
  if (!card || card.ownerId !== playerId) return false;
  const def = getCardDef(registry, card);
  const ab = def.abilities.find((a) => a.id === abilityId && a.type === 'ACT');
  if (!ab) return false;
  if (!ab.zones.includes(card.zone as 'VC' | 'RC' | 'GC')) return false;
  if (!checkAllConditions(state, registry, card.instanceId, ab.id, ab.conditions)) return false;
  if (!canPayCosts(state, registry, playerId, card.instanceId, ab.costs)) return false;
  if (!canResolveAbilityEffects(state, registry, playerId, card.instanceId, ab)) return false;

  return true;
}

function canPayCosts(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  sourceInstanceId: string,
  costs?: CostDef[]
): boolean {
  if (!costs || costs.length === 0) return true;
  const player = state.players[playerId];
  const sourceCard = state.cards[sourceInstanceId];
  const sourceDef = getCardDef(registry, sourceCard);

  for (const cost of costs) {
    switch (cost.type) {
      case 'COUNTER_BLAST': {
        const faceUpDamage = player.damage.filter((id) => state.cards[id].faceUp).length;
        if (faceUpDamage < cost.count) return false;
        break;
      }
      case 'SOUL_BLAST': {
        if (player.soul.length < cost.count) return false;
        break;
      }
      case 'REST_SELF': {
        if (sourceCard.orientation !== 'STAND') return false;
        break;
      }
      case 'PUT_SELF_TO_SOUL':
      case 'RETIRE_SELF': {
        if (!sourceCard.circleId) return false;
        break;
      }
      case 'DISCARD_HAND': {
        const eligible = player.hand.filter((id) => {
          const def = getCardDef(registry, state.cards[id]);
          if (cost.exactName && def.name !== cost.exactName) return false;
          if (cost.sameClan && def.clan !== sourceDef.clan) return false;
          return true;
        });
        if (eligible.length < cost.count) return false;
        break;
      }
    }
  }
  return true;
}

function queueAutoAbilities(
  state: GameState,
  registry: Record<string, CardDefinition>,
  trigger: TriggerEventName,
  sourceInstanceId: string,
  context: { newVanguardId?: string; attackedUnitId?: string } = {}
): void {
  const card = state.cards[sourceInstanceId];
  if (!card) return;
  const def = getCardDef(registry, card);

  for (const ab of def.abilities) {
    if (ab.type !== 'AUTO' || ab.trigger !== trigger) continue;
    // For CARD_RODE_OVER_SELF, the card just moved to SOUL from VC, so allow VC trigger
    const validZone =
      trigger === 'CARD_RODE_OVER_SELF'
        ? ab.zones.includes('VC')
        : ab.zones.includes(card.zone as 'VC' | 'RC' | 'GC');
    if (!validZone) continue;
    if (!checkAllConditions(state, registry, sourceInstanceId, ab.id, ab.conditions)) continue;
    if (!canPayCosts(state, registry, card.ownerId, sourceInstanceId, ab.costs)) continue;
    if (!canResolveAbilityEffects(state, registry, card.ownerId, sourceInstanceId, ab)) continue;

    state.pendingAutos.push({
      id: `${sourceInstanceId}:${ab.id}:${state.eventSeq}`,
      playerId: card.ownerId,
      sourceInstanceId,
      ability: ab,
      context,
    });
  }
}

function beginEffectResolution(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[],
  playerId: PlayerId,
  sourceInstanceId: string,
  ability: AbilityDef,
  context: { newVanguardId?: string; attackedUnitId?: string },
  skipConfirm = false
): void {
  if (ability.optional && !skipConfirm) {
    state.pendingEffect = {
      playerId,
      sourceInstanceId,
      ability,
      context,
      step: 'CONFIRM',
      remainingCosts: [...(ability.costs ?? [])],
      remainingEffects: [...(ability.effects ?? [])],
    };
    state.prompt = {
      type: 'ABILITY_CONFIRM',
      playerId,
      sourceInstanceId,
      abilityId: ability.id,
      description: ability.description,
    };
    return;
  }

  state.pendingEffect = {
    playerId,
    sourceInstanceId,
    ability,
    context,
    step: 'CONFIRM',
    remainingCosts: [...(ability.costs ?? [])],
    remainingEffects: [...(ability.effects ?? [])],
  };

  continueEffectResolution(state, registry, events);
}

function continueEffectResolution(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[]
): void {
  const pe = state.pendingEffect;
  if (!pe) return;
  const player = state.players[pe.playerId];
  const sourceDef = getCardDef(registry, state.cards[pe.sourceInstanceId]);

  // 1. Pay remaining costs
  while (pe.remainingCosts.length > 0) {
    const cost = pe.remainingCosts.shift()!;
    if (cost.type === 'COUNTER_BLAST') {
      let remaining = cost.count;
      for (const dmgId of player.damage) {
        if (remaining <= 0) break;
        if (state.cards[dmgId].faceUp) {
          state.cards[dmgId].faceUp = false;
          remaining--;
        }
      }
    } else if (cost.type === 'SOUL_BLAST') {
      for (let i = 0; i < cost.count; i++) {
        const sId = player.soul.pop();
        if (sId) {
          state.cards[sId].zone = 'DROP';
          state.cards[sId].faceUp = true;
          player.drop.push(sId);
        }
      }
    } else if (cost.type === 'REST_SELF') {
      state.cards[pe.sourceInstanceId].orientation = 'REST';
    } else if (cost.type === 'PUT_SELF_TO_SOUL') {
      const c = state.cards[pe.sourceInstanceId];
      if (c.circleId) {
        player.circles[c.circleId] = null;
        c.circleId = undefined;
      }
      c.zone = 'SOUL';
      c.orientation = 'STAND';
      c.faceUp = true;
      player.soul.push(c.instanceId);
    } else if (cost.type === 'RETIRE_SELF') {
      retireUnit(state, events, pe.sourceInstanceId);
    } else if (cost.type === 'DISCARD_HAND') {
      const validIds = player.hand.filter((id) => {
        const def = getCardDef(registry, state.cards[id]);
        if (cost.exactName && def.name !== cost.exactName) return false;
        if (cost.sameClan && def.clan !== sourceDef.clan) return false;
        return true;
      });
      // Auto-resolve when there is only one possible choice
      if (validIds.length === cost.count) {
        for (const id of validIds) {
          const idx = player.hand.indexOf(id);
          if (idx !== -1) player.hand.splice(idx, 1);
          state.cards[id].zone = 'DROP';
          state.cards[id].faceUp = true;
          player.drop.push(id);
        }
        continue;
      }
      pe.step = 'PAY_DISCARD';
      pe.discardCount = cost.count;
      pe.discardSameClan = cost.sameClan ? sourceDef.clan : undefined;
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Discard ${cost.count} card(s)${cost.exactName ? ` named "${cost.exactName}"` : cost.sameClan ? ` (${sourceDef.clan})` : ''}`,
        validCardIds: validIds,
        min: cost.count,
        max: cost.count,
      };
      return;
    }
  }

  // Mark ONCE_PER_TURN if applicable
  if (pe.ability.conditions?.some((c) => c.type === 'ONCE_PER_TURN')) {
    const key = `${pe.sourceInstanceId}:${pe.ability.id}`;
    if (!state.usedOncePerTurn.includes(key)) {
      state.usedOncePerTurn.push(key);
    }
  }

  if (!pe.announced) {
    pe.announced = true;
    emit(state, events, 'ABILITY_ACTIVATED', pe.playerId, {
      sourceInstanceId: pe.sourceInstanceId,
      abilityId: pe.ability.id,
      description: pe.ability.description,
    });
  }

  // Lock guard card if an ability on GC (like Perfect Guard) was activated
  if (state.battle && state.battle.guardIds.includes(pe.sourceInstanceId)) {
    state.battle.lockedGuardIds = state.battle.lockedGuardIds ?? [];
    if (!state.battle.lockedGuardIds.includes(pe.sourceInstanceId)) {
      state.battle.lockedGuardIds.push(pe.sourceInstanceId);
    }
  }

  // 2. Execute remaining effects
  while (pe.remainingEffects.length > 0) {
    const eff: EffectDef = pe.remainingEffects.shift()!;
    if (eff.type === 'ADD_MODIFIER') {
      let targetId = pe.sourceInstanceId;
      if (eff.target === 'NEW_VANGUARD' && pe.context.newVanguardId) {
        targetId = pe.context.newVanguardId;
      } else if (eff.target === 'ATTACKED_UNIT' && pe.context.attackedUnitId) {
        targetId = pe.context.attackedUnitId;
      } else if (eff.target === 'VANGUARD') {
        const vg = getVanguard(state, pe.playerId);
        if (vg) targetId = vg.instanceId;
      }
      const modId = `m${state.eventSeq}_${state.modifiers.length + 1}`;
      state.modifiers.push({
        id: modId,
        sourceInstanceId: pe.sourceInstanceId,
        targetInstanceId: targetId,
        stat: eff.stat,
        value: eff.value,
        duration: eff.duration,
      });
      emit(state, events, 'MODIFIER_ADDED', pe.playerId, {
        targetId,
        stat: eff.stat,
        value: eff.value,
        duration: eff.duration,
      });

      // When a Perfect Guard (CANNOT_HIT) resolves, return all other unused (unlocked) guard cards
      // back to hand or their original Intercept RC so the player doesn't waste them.
      if (eff.stat === 'CANNOT_HIT' && state.battle) {
        const b = state.battle;
        const defender = state.players[pe.playerId];
        const locked = new Set(b.lockedGuardIds ?? []);
        const kept: string[] = [];
        for (const gId of b.guardIds) {
          if (locked.has(gId) || gId === pe.sourceInstanceId) {
            kept.push(gId);
            continue;
          }
          const gCard = state.cards[gId];
          const originCircle = b.interceptOrigins?.[gId];
          if (originCircle) {
            delete b.interceptOrigins![gId];
            gCard.zone = 'RC';
            gCard.circleId = originCircle;
            defender.circles[originCircle] = gId;
          } else {
            gCard.zone = 'HAND';
            gCard.circleId = undefined;
            defender.hand.push(gId);
          }
        }
        b.guardIds = kept;
      }
    } else if (eff.type === 'DRAW') {
      drawCards(state, events, pe.playerId, eff.count);
    } else if (eff.type === 'SOUL_CHARGE') {
      for (let i = 0; i < eff.count; i++) {
        const top = player.deck.shift();
        if (!top) break;
        state.cards[top].zone = 'SOUL';
        state.cards[top].faceUp = true;
        player.soul.push(top);
      }
    } else if (eff.type === 'COUNTER_CHARGE') {
      let remaining = eff.count;
      for (const dmgId of player.damage) {
        if (remaining <= 0) break;
        if (!state.cards[dmgId].faceUp) {
          state.cards[dmgId].faceUp = true;
          remaining--;
        }
      }
    } else if (eff.type === 'MOVE_SELF_TO_RC') {
      // Forerunner: move starter from Soul to a player-chosen open RC (auto-place only if 1 open circle)
      const selfCard = state.cards[pe.sourceInstanceId];
      const openCircles = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).filter(
        (c) => !player.circles[c]
      );
      if (selfCard && openCircles.length === 1) {
        const chosenCircle = openCircles[0];
        const sIdx = player.soul.indexOf(selfCard.instanceId);
        if (sIdx !== -1) player.soul.splice(sIdx, 1);
        selfCard.zone = 'RC';
        selfCard.circleId = chosenCircle;
        selfCard.orientation = 'STAND';
        selfCard.faceUp = true;
        player.circles[chosenCircle] = selfCard.instanceId;
        emit(state, events, 'UNIT_CALLED', pe.playerId, {
          cardInstanceId: selfCard.instanceId,
          circleId: chosenCircle,
          cardName: sourceDef.name,
        });
      } else if (selfCard && openCircles.length > 1) {
        pe.step = 'SELECT_CIRCLE';
        state.prompt = {
          type: 'CHOOSE_CIRCLE',
          playerId: pe.playerId,
          reason: `Choose a Rear-guard circle to call ${sourceDef.name}`,
          validCircles: openCircles,
        };
        return;
      }
    } else if (eff.type === 'SUPERIOR_CALL_FROM_DECK') {
      const openCircle = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).find(
        (c) => !player.circles[c]
      );
      const foundId = player.deck.find((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return d.grade <= eff.maxGrade && !d.triggerType;
      });
      if (openCircle && foundId) {
        player.deck = player.deck.filter((id) => id !== foundId);
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
        const c = state.cards[foundId];
        c.zone = 'RC';
        c.circleId = openCircle;
        c.orientation = 'STAND';
        c.faceUp = true;
        player.circles[openCircle] = foundId;
        emit(state, events, 'UNIT_CALLED', pe.playerId, {
          cardInstanceId: foundId,
          circleId: openCircle,
          cardName: getCardDef(registry, c).name,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', foundId);
      }
    } else if (eff.type === 'SEARCH_DECK_TO_HAND') {
      const matches = (id: string) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        return true;
      };
      const foundId =
        player.deck.find((id) => matches(id) && getCardDef(registry, state.cards[id]).tags?.includes('SENTINEL')) ??
        player.deck.find(matches);
      if (foundId) {
        player.deck = player.deck.filter((id) => id !== foundId);
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
        const c = state.cards[foundId];
        c.zone = 'HAND';
        c.faceUp = true;
        player.hand.push(foundId);
        emit(state, events, 'CARD_DRAWN', pe.playerId, { cardInstanceId: foundId });
      }
    } else if (eff.type === 'STAND_SELF') {
      const selfCard = state.cards[pe.sourceInstanceId];
      if (selfCard && selfCard.orientation === 'REST') {
        selfCard.orientation = 'STAND';
        emit(state, events, 'UNIT_STOOD', pe.playerId, {
          cardInstanceId: pe.sourceInstanceId,
        });
      }
    } else if (eff.type === 'RETIRE_OPPONENT_RG') {
      const opp = opponentOf(pe.playerId);
      const validTargets = getRearguardIds(state, opp).filter((id) => {
        const g = getEffectiveStats(state, registry, id).grade;
        if (eff.maxGrade !== undefined && g > eff.maxGrade) return false;
        if (eff.minGrade !== undefined && g < eff.minGrade) return false;
        return true;
      });
      if (validTargets.length > 0) {
        if (validTargets.length <= eff.count) {
          for (const id of validTargets) {
            retireUnit(state, events, id);
          }
          continue;
        }
        pe.step = 'SELECT_RETIRE_TARGET';
        pe.retireMaxGrade = eff.maxGrade;
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose an opponent's Rear-guard to retire`,
          validCardIds: validTargets,
          min: 1,
          max: Math.min(eff.count, validTargets.length),
        };
        return;
      }
    }
  }

  // Done with this ability
  state.pendingEffect = null;
  state.prompt = null;
}

function advanceTriggerPrompt(state: GameState, events: GameEvent[]): boolean {
  const pt = state.pendingTrigger;
  if (!pt) return false;

  const owner = state.players[pt.playerId];
  const opp = state.players[opponentOf(pt.playerId)];

  // Step 1: +5000 Power assignment (auto-assign if only 1 unit on field)
  if (!pt.powerAssigned) {
    const fieldIds = getFieldUnitIds(state, pt.playerId);
    if (fieldIds.length === 0) {
      pt.powerAssigned = true;
    } else if (fieldIds.length === 1) {
      const targetId = fieldIds[0];
      state.modifiers.push({
        id: `trig_pwr_${state.eventSeq}_${state.modifiers.length}`,
        sourceInstanceId: pt.triggerCardId,
        targetInstanceId: targetId,
        stat: 'POWER',
        value: 5000,
        duration: 'UNTIL_END_OF_TURN',
      });
      emit(state, events, 'MODIFIER_ADDED', pt.playerId, {
        targetId,
        stat: 'POWER',
        value: 5000,
        duration: 'UNTIL_END_OF_TURN',
      });
      pt.powerAssigned = true;
    } else {
      state.prompt = {
        type: 'TRIGGER_POWER_TARGET',
        playerId: pt.playerId,
        triggerCardId: pt.triggerCardId,
        triggerType: pt.triggerType,
        validTargetIds: fieldIds,
      };
      return true;
    }
  }

  // Step 2: Trigger Icon Effect (auto-resolve whenever only 1 valid target exists)
  if (!pt.effectResolved) {
    if (pt.triggerType === 'DRAW') {
      drawCards(state, events, pt.playerId, 1);
      pt.effectResolved = true;
    } else if (pt.triggerType === 'CRITICAL') {
      const fieldIds = getFieldUnitIds(state, pt.playerId);
      if (fieldIds.length === 0) {
        pt.effectResolved = true;
      } else if (fieldIds.length === 1) {
        const targetId = fieldIds[0];
        state.modifiers.push({
          id: `trig_crit_${state.eventSeq}_${state.modifiers.length}`,
          sourceInstanceId: pt.triggerCardId,
          targetInstanceId: targetId,
          stat: 'CRITICAL',
          value: 1,
          duration: 'UNTIL_END_OF_TURN',
        });
        emit(state, events, 'MODIFIER_ADDED', pt.playerId, {
          targetId,
          stat: 'CRITICAL',
          value: 1,
          duration: 'UNTIL_END_OF_TURN',
        });
        pt.effectResolved = true;
      } else {
        state.prompt = {
          type: 'TRIGGER_EFFECT_TARGET',
          playerId: pt.playerId,
          triggerCardId: pt.triggerCardId,
          triggerType: 'CRITICAL',
          validTargetIds: fieldIds,
        };
        return true;
      }
    } else if (pt.triggerType === 'STAND') {
      const restedRgs = getRearguardIds(state, pt.playerId).filter(
        (id) => state.cards[id].orientation === 'REST'
      );
      if (restedRgs.length === 0) {
        pt.effectResolved = true;
      } else if (restedRgs.length === 1) {
        const targetId = restedRgs[0];
        state.cards[targetId].orientation = 'STAND';
        emit(state, events, 'UNIT_STOOD', pt.playerId, { cardInstanceId: targetId });
        pt.effectResolved = true;
      } else {
        state.prompt = {
          type: 'TRIGGER_EFFECT_TARGET',
          playerId: pt.playerId,
          triggerCardId: pt.triggerCardId,
          triggerType: 'STAND',
          validTargetIds: restedRgs,
        };
        return true;
      }
    } else if (pt.triggerType === 'HEAL') {
      const healableDamage = owner.damage.filter((id) => id !== pt.triggerCardId);
      if (healableDamage.length >= opp.damage.length && healableDamage.length > 0) {
        if (healableDamage.length === 1) {
          const targetId = healableDamage[0];
          owner.damage.splice(owner.damage.indexOf(targetId), 1);
          state.cards[targetId].zone = 'DROP';
          state.cards[targetId].faceUp = true;
          owner.drop.push(targetId);
          emit(state, events, 'DAMAGE_HEALED', pt.playerId, { cardInstanceId: targetId });
          pt.effectResolved = true;
        } else {
          state.prompt = {
            type: 'TRIGGER_EFFECT_TARGET',
            playerId: pt.playerId,
            triggerCardId: pt.triggerCardId,
            triggerType: 'HEAL',
            validTargetIds: healableDamage,
          };
          return true;
        }
      } else {
        pt.effectResolved = true;
      }
    }
  }

  state.pendingTrigger = null;
  state.prompt = null;
  return false;
}

function advanceGame(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[]
): void {
  // Safety guard against infinite loops
  for (let iter = 0; iter < 50; iter++) {
    if (checkRuleActions(state, events)) return;

    // 1. Finish any in-progress trigger prompt
    if (state.pendingTrigger) {
      if (advanceTriggerPrompt(state, events)) return;
      continue;
    }

    // 2. Finish any in-progress multi-step ability prompt
    if (state.pendingEffect) {
      if (state.prompt) return;
      continueEffectResolution(state, registry, events);
      if (state.prompt) return;
      continue;
    }

    // 3. Process pending AUTO abilities (Check Timing: active player first)
    if (state.pendingAutos.length > 0) {
      const idx = state.pendingAutos.findIndex((a) => a.playerId === state.activePlayer);
      const nextIdx = idx >= 0 ? idx : 0;
      const auto = state.pendingAutos.splice(nextIdx, 1)[0];
      if (
        checkAllConditions(state, registry, auto.sourceInstanceId, auto.ability.id, auto.ability.conditions) &&
        canPayCosts(state, registry, auto.playerId, auto.sourceInstanceId, auto.ability.costs) &&
        canResolveAbilityEffects(state, registry, auto.playerId, auto.sourceInstanceId, auto.ability)
      ) {
        beginEffectResolution(
          state,
          registry,
          events,
          auto.playerId,
          auto.sourceInstanceId,
          auto.ability,
          auto.context
        );
        if (state.prompt) return;
      }
      continue;
    }

    // 4. Automatic phase progression
    if (state.phase === 'STAND') {
      const active = state.players[state.activePlayer];
      for (const c of ALL_CIRCLES) {
        const id = active.circles[c];
        if (id && state.cards[id].orientation === 'REST') {
          state.cards[id].orientation = 'STAND';
          emit(state, events, 'UNIT_STOOD', state.activePlayer, { cardInstanceId: id });
        }
      }
      state.phase = 'DRAW';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'DRAW' });
      continue;
    }

    if (state.phase === 'DRAW') {
      drawCards(state, events, state.activePlayer, 1);
      if (checkRuleActions(state, events)) return;
      state.phase = 'RIDE';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'RIDE' });
      return;
    }

    if (state.phase === 'END') {
      // Expire end-of-turn modifiers & reset once-per-turn tracker
      state.modifiers = state.modifiers.filter((m) => m.duration !== 'UNTIL_END_OF_TURN');
      state.usedOncePerTurn = [];
      state.activePlayer = opponentOf(state.activePlayer);
      state.turnNumber += 1;
      state.phase = 'STAND';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, {
        phase: 'STAND',
        turnNumber: state.turnNumber,
      });
      continue;
    }

    // 5. Automatic Battle Step progression
    if (state.phase === 'BATTLE' && state.battle) {
      const battle = state.battle;
      const attackerPlayer = state.activePlayer;
      const defenderPlayer = opponentOf(attackerPlayer);

      if (battle.step === 'GUARD') {
        state.prompt = {
          type: 'GUARD_ACTION',
          playerId: defenderPlayer,
          attackerId: battle.attackerId,
          targetId: battle.targetId,
        };
        return;
      }

      if (battle.step === 'DRIVE') {
        if (battle.remainingDrives > 0) {
          battle.remainingDrives -= 1;
          const atkOwner = state.players[attackerPlayer];
          const topId = atkOwner.deck.shift();
          if (!topId) {
            checkRuleActions(state, events);
            return;
          }
          const card = state.cards[topId];
          const def = getCardDef(registry, card);
          card.zone = 'HAND';
          card.faceUp = true;
          atkOwner.hand.push(topId);

          emit(state, events, 'DRIVE_CHECKED', attackerPlayer, {
            cardInstanceId: topId,
            cardName: def.name,
            triggerType: def.triggerType ?? null,
          });

          if (def.triggerType) {
            emit(state, events, 'TRIGGER_ACTIVATED', attackerPlayer, {
              cardInstanceId: topId,
              triggerType: def.triggerType,
              source: 'DRIVE',
            });
            state.pendingTrigger = {
              playerId: attackerPlayer,
              triggerCardId: topId,
              triggerType: def.triggerType,
              powerAssigned: false,
              effectResolved: false,
            };
          }
          continue;
        }

        // Done with drives -> Damage Step
        battle.step = 'DAMAGE';
        continue;
      }

      if (battle.step === 'DAMAGE') {
        if (battle.didHit === undefined) {
          const atkStats = getEffectiveStats(state, registry, battle.attackerId);
          const boostPower = battle.boosterId
            ? getEffectiveStats(state, registry, battle.boosterId).power
            : 0;
          const totalAtk = atkStats.power + boostPower;

          const defStats = getEffectiveStats(state, registry, battle.targetId);
          const totalShield = battle.guardIds.reduce(
            (sum, gId) => sum + getEffectiveStats(state, registry, gId).shield,
            0
          );
          const totalDef = defStats.power + totalShield;

          battle.didHit = !defStats.cannotHit && totalAtk >= totalDef;

          if (!battle.didHit) {
            emit(state, events, 'ATTACK_MISSED', attackerPlayer, {
              attackerId: battle.attackerId,
              targetId: battle.targetId,
              totalAtk,
              totalDef,
              cannotHit: defStats.cannotHit,
            });
            battle.step = 'CLOSE';
            continue;
          }

          emit(state, events, 'ATTACK_HIT', attackerPlayer, {
            attackerId: battle.attackerId,
            targetId: battle.targetId,
            totalAtk,
            totalDef,
          });

          queueAutoAbilities(state, registry, 'ATTACK_HIT', battle.attackerId);
          if (battle.targetCircle === 'VC') {
            queueAutoAbilities(state, registry, 'ATTACK_HIT_VG', battle.attackerId);
          }
          if (battle.boosterId) {
            queueAutoAbilities(state, registry, 'BOOSTED_ATTACK_HIT', battle.boosterId);
          }

          if (battle.targetCircle !== 'VC') {
            retireUnit(state, events, battle.targetId);
            battle.step = 'CLOSE';
            continue;
          } else {
            battle.remainingDamage = atkStats.critical;
            continue;
          }
        }

        if (battle.remainingDamage > 0) {
          battle.remainingDamage -= 1;
          const defOwner = state.players[defenderPlayer];
          const topId = defOwner.deck.shift();
          if (!topId) {
            checkRuleActions(state, events);
            return;
          }
          const card = state.cards[topId];
          const def = getCardDef(registry, card);

          if (def.triggerType) {
            card.zone = 'DAMAGE';
            card.faceUp = true;
            defOwner.damage.push(topId);

            emit(state, events, 'DAMAGE_CHECKED', defenderPlayer, {
              cardInstanceId: topId,
              cardName: def.name,
              triggerType: def.triggerType,
            });
            emit(state, events, 'TRIGGER_ACTIVATED', defenderPlayer, {
              cardInstanceId: topId,
              triggerType: def.triggerType,
              source: 'DAMAGE',
            });
            emit(state, events, 'DAMAGE_PLACED', defenderPlayer, {
              cardInstanceId: topId,
              damageCount: defOwner.damage.length,
            });
            state.pendingTrigger = {
              playerId: defenderPlayer,
              triggerCardId: topId,
              triggerType: def.triggerType,
              powerAssigned: false,
              effectResolved: false,
            };
          } else {
            card.zone = 'DAMAGE';
            card.faceUp = true;
            defOwner.damage.push(topId);

            emit(state, events, 'DAMAGE_CHECKED', defenderPlayer, {
              cardInstanceId: topId,
              cardName: def.name,
              triggerType: null,
            });
            emit(state, events, 'DAMAGE_PLACED', defenderPlayer, {
              cardInstanceId: topId,
              damageCount: defOwner.damage.length,
            });
          }
          continue;
        }

        battle.step = 'CLOSE';
        continue;
      }

      if (battle.step === 'CLOSE') {
        const defOwner = state.players[defenderPlayer];
        for (const gId of battle.guardIds) {
          const gCard = state.cards[gId];
          gCard.zone = 'DROP';
          gCard.faceUp = true;
          defOwner.drop.push(gId);
        }
        state.modifiers = state.modifiers.filter((m) => m.duration !== 'UNTIL_END_OF_BATTLE');
        state.battle = null;
        state.prompt = null;
        return;
      }
    }

    return;
  }
}

export function applyInput(
  prevState: GameState,
  registry: Record<string, CardDefinition>,
  input: PlayerInput
): StepResult {
  const state = cloneState(prevState);
  const events: GameEvent[] = [];

  if (state.phase === 'GAME_OVER') {
    return { state, events, error: 'Game is already over.' };
  }

  const fail = (error: string): StepResult => ({ state: prevState, events: [], error });

  // Handle active prompts first
  if (state.prompt) {
    if (state.prompt.playerId !== input.playerId) {
      return fail(`Waiting for ${state.prompt.playerId} to respond to ${state.prompt.type}.`);
    }

    if (state.prompt.type === 'REDRAW') {
      if (input.type !== 'REDRAW') return fail('Expected REDRAW input.');
      const player = state.players[input.playerId];
      for (const cId of input.returnCardIds) {
        if (!player.hand.includes(cId)) return fail(`Card ${cId} is not in hand.`);
      }
      const returnedCount = input.returnCardIds.length;
      if (returnedCount > 0) {
        player.hand = player.hand.filter((id) => !input.returnCardIds.includes(id));
        for (const cId of input.returnCardIds) {
          state.cards[cId].zone = 'DECK';
          state.cards[cId].faceUp = false;
          player.deck.push(cId);
        }
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
        drawCards(state, events, input.playerId, returnedCount);
      }
      player.redrawDone = true;
      emit(state, events, 'REDRAW_DONE', input.playerId, { returnedCount });

      if (!state.players.P2.redrawDone) {
        state.prompt = { type: 'REDRAW', playerId: 'P2' };
      } else {
        // Stand Up! Vanguard!
        for (const pid of ['P1', 'P2'] as PlayerId[]) {
          const vgId = state.players[pid].circles.VC;
          if (vgId) state.cards[vgId].faceUp = true;
        }
        state.prompt = null;
        state.phase = 'STAND';
        emit(state, events, 'PHASE_CHANGED', 'P1', { phase: 'STAND', turnNumber: 1 });
        advanceGame(state, registry, events);
      }
      return { state, events };
    }

    if (state.prompt.type === 'GUARD_ACTION') {
      const battle = state.battle;
      if (!battle || battle.step !== 'GUARD') return fail('Not in Guard Step.');
      const defender = state.players[input.playerId];

      if (input.type === 'CALL_GUARD') {
        const idx = defender.hand.indexOf(input.cardInstanceId);
        if (idx === -1) return fail('Card is not in your hand.');
        const card = state.cards[input.cardInstanceId];
        const def = getCardDef(registry, card);
        const vg = getVanguard(state, input.playerId);
        const vgGrade = vg ? getEffectiveStats(state, registry, vg.instanceId).grade : 0;
        if (def.grade > vgGrade) {
          return fail(
            `Cannot guard with Grade ${def.grade} when your Vanguard is Grade ${vgGrade}.`
          );
        }
        if (def.grade === 3 && def.baseShield === 0 && !def.tags?.includes('SENTINEL')) {
          return fail('Grade 3 units cannot be called to the Guardian Circle.');
        }
        defender.hand.splice(idx, 1);
        card.zone = 'GC';
        card.faceUp = true;
        battle.guardIds.push(card.instanceId);
        emit(state, events, 'GUARD_CALLED', input.playerId, {
          cardInstanceId: card.instanceId,
          shield: getEffectiveStats(state, registry, card.instanceId).shield,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED_ON_GC', card.instanceId, {
          attackedUnitId: battle.targetId,
        });
        advanceGame(state, registry, events);
        return { state, events };
      }

      if (input.type === 'REMOVE_GUARD') {
        const gIdx = battle.guardIds.indexOf(input.cardInstanceId);
        if (gIdx === -1) return fail('That card is not on the Guardian Circle.');
        if (battle.lockedGuardIds?.includes(input.cardInstanceId)) {
          return fail('Cannot take back a Guardian whose skill already activated.');
        }
        battle.guardIds.splice(gIdx, 1);
        const card = state.cards[input.cardInstanceId];
        const originCircle = battle.interceptOrigins?.[input.cardInstanceId];
        if (originCircle) {
          delete battle.interceptOrigins![input.cardInstanceId];
          card.zone = 'RC';
          card.circleId = originCircle;
          defender.circles[originCircle] = card.instanceId;
        } else {
          card.zone = 'HAND';
          card.circleId = undefined;
          defender.hand.push(card.instanceId);
        }
        return { state, events };
      }

      if (input.type === 'INTERCEPT') {
        const unitId = defender.circles[input.circleId];
        if (!unitId) return fail(`No unit on ${input.circleId} to intercept.`);
        const card = state.cards[unitId];
        const def = getCardDef(registry, card);
        if (def.skillIcon !== 'INTERCEPT') {
          return fail(`${def.name} does not have Intercept.`);
        }
        defender.circles[input.circleId] = null;
        card.circleId = undefined;
        card.zone = 'GC';
        card.orientation = 'STAND';
        battle.guardIds.push(unitId);
        battle.interceptOrigins = battle.interceptOrigins ?? {};
        battle.interceptOrigins[unitId] = input.circleId;
        emit(state, events, 'INTERCEPTED', input.playerId, {
          cardInstanceId: unitId,
          fromCircle: input.circleId,
        });
        advanceGame(state, registry, events);
        return { state, events };
      }

      if (input.type === 'PASS_GUARD') {
        state.prompt = null;
        battle.step = 'DRIVE';
        if (battle.attackerCircle === 'VC') {
          battle.remainingDrives = getEffectiveStats(state, registry, battle.attackerId).driveCount;
        } else {
          battle.remainingDrives = 0;
        }
        advanceGame(state, registry, events);
        return { state, events };
      }

      return fail('Expected CALL_GUARD, INTERCEPT, or PASS_GUARD.');
    }

    if (input.type !== 'RESPOND_PROMPT') {
      return fail(`Expected RESPOND_PROMPT for ${state.prompt.type}.`);
    }

    if (state.prompt.type === 'TRIGGER_POWER_TARGET') {
      const targetId = input.selectedIds?.[0];
      if (!targetId || !state.prompt.validTargetIds.includes(targetId)) {
        return fail('Invalid trigger power target.');
      }
      state.modifiers.push({
        id: `trig_pwr_${state.eventSeq}_${state.modifiers.length}`,
        sourceInstanceId: state.prompt.triggerCardId,
        targetInstanceId: targetId,
        stat: 'POWER',
        value: 5000,
        duration: 'UNTIL_END_OF_TURN',
      });
      emit(state, events, 'MODIFIER_ADDED', input.playerId, {
        targetId,
        stat: 'POWER',
        value: 5000,
        duration: 'UNTIL_END_OF_TURN',
      });
      if (state.pendingTrigger) state.pendingTrigger.powerAssigned = true;
      state.prompt = null;
      advanceGame(state, registry, events);
      return { state, events };
    }

    if (state.prompt.type === 'TRIGGER_EFFECT_TARGET') {
      const targetId = input.selectedIds?.[0];
      if (!targetId || !state.prompt.validTargetIds.includes(targetId)) {
        return fail('Invalid trigger effect target.');
      }
      if (state.prompt.triggerType === 'CRITICAL') {
        state.modifiers.push({
          id: `trig_crit_${state.eventSeq}_${state.modifiers.length}`,
          sourceInstanceId: state.prompt.triggerCardId,
          targetInstanceId: targetId,
          stat: 'CRITICAL',
          value: 1,
          duration: 'UNTIL_END_OF_TURN',
        });
        emit(state, events, 'MODIFIER_ADDED', input.playerId, {
          targetId,
          stat: 'CRITICAL',
          value: 1,
          duration: 'UNTIL_END_OF_TURN',
        });
      } else if (state.prompt.triggerType === 'STAND') {
        state.cards[targetId].orientation = 'STAND';
        emit(state, events, 'UNIT_STOOD', input.playerId, { cardInstanceId: targetId });
      } else if (state.prompt.triggerType === 'HEAL') {
        const owner = state.players[input.playerId];
        const idx = owner.damage.indexOf(targetId);
        if (idx !== -1) {
          owner.damage.splice(idx, 1);
          state.cards[targetId].zone = 'DROP';
          state.cards[targetId].faceUp = true;
          owner.drop.push(targetId);
          emit(state, events, 'DAMAGE_HEALED', input.playerId, { cardInstanceId: targetId });
        }
      }
      if (state.pendingTrigger) state.pendingTrigger.effectResolved = true;
      state.prompt = null;
      advanceGame(state, registry, events);
      return { state, events };
    }

    if (state.prompt.type === 'ABILITY_CONFIRM') {
      const pe = state.pendingEffect;
      if (!pe) return fail('No pending effect.');
      state.prompt = null;
      if (!input.accept) {
        state.pendingEffect = null;
      } else {
        continueEffectResolution(state, registry, events);
      }
      advanceGame(state, registry, events);
      return { state, events };
    }

    if (state.prompt.type === 'CHOOSE_CARD') {
      const pe = state.pendingEffect;
      if (!pe) return fail('No pending effect.');
      const chosen = input.selectedIds ?? [];
      if (chosen.length < state.prompt.min || chosen.length > state.prompt.max) {
        return fail(`Must select between ${state.prompt.min} and ${state.prompt.max} cards.`);
      }
      for (const id of chosen) {
        if (!state.prompt.validCardIds.includes(id)) {
          return fail(`Invalid card choice: ${id}`);
        }
      }

      if (pe.step === 'PAY_DISCARD') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const idx = player.hand.indexOf(id);
          if (idx !== -1) player.hand.splice(idx, 1);
          state.cards[id].zone = 'DROP';
          state.cards[id].faceUp = true;
          player.drop.push(id);
        }
      } else if (pe.step === 'SELECT_RETIRE_TARGET') {
        for (const id of chosen) {
          retireUnit(state, events, id);
        }
      }

      state.prompt = null;
      continueEffectResolution(state, registry, events);
      advanceGame(state, registry, events);
      return { state, events };
    }

    if (state.prompt.type === 'CHOOSE_CIRCLE') {
      const pe = state.pendingEffect;
      if (!pe) return fail('No pending effect.');
      const chosenCircle = input.selectedCircle;
      if (!chosenCircle || !state.prompt.validCircles.includes(chosenCircle)) {
        return fail('Please choose a valid Rear-guard circle.');
      }
      if (pe.step === 'SELECT_CIRCLE') {
        const player = state.players[input.playerId];
        const selfCard = state.cards[pe.sourceInstanceId];
        const sourceDef = getCardDef(registry, selfCard);
        const sIdx = player.soul.indexOf(selfCard.instanceId);
        if (sIdx !== -1) player.soul.splice(sIdx, 1);
        selfCard.zone = 'RC';
        selfCard.circleId = chosenCircle;
        selfCard.orientation = 'STAND';
        selfCard.faceUp = true;
        player.circles[chosenCircle] = selfCard.instanceId;
        emit(state, events, 'UNIT_CALLED', pe.playerId, {
          cardInstanceId: selfCard.instanceId,
          circleId: chosenCircle,
          cardName: sourceDef.name,
        });
      }
      state.prompt = null;
      continueEffectResolution(state, registry, events);
      advanceGame(state, registry, events);
      return { state, events };
    }
  }

  // No prompt active -> must be activePlayer's turn action
  if (input.playerId !== state.activePlayer) {
    return fail(`It is ${state.activePlayer}'s turn.`);
  }

  const player = state.players[state.activePlayer];

  if (state.phase === 'RIDE') {
    if (input.type === 'SKIP_RIDE') {
      state.phase = 'MAIN';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'MAIN' });
      return { state, events };
    }
    if (input.type === 'RIDE') {
      const handIdx = player.hand.indexOf(input.cardInstanceId);
      if (handIdx === -1) return fail('Card is not in your hand.');
      const newCard = state.cards[input.cardInstanceId];
      const newDef = getCardDef(registry, newCard);
      const currentVg = getVanguard(state, state.activePlayer);
      if (!currentVg) return fail('No current Vanguard.');
      const currentGrade = getEffectiveStats(state, registry, currentVg.instanceId).grade;

      if (newDef.grade !== currentGrade && newDef.grade !== currentGrade + 1) {
        return fail(
          `Cannot ride Grade ${newDef.grade} over Grade ${currentGrade} (must be same grade or +1).`
        );
      }

      // Move old VG to Soul
      player.hand.splice(handIdx, 1);
      currentVg.zone = 'SOUL';
      currentVg.circleId = undefined;
      currentVg.orientation = 'STAND';
      player.soul.push(currentVg.instanceId);

      // Place new VG on VC
      newCard.zone = 'VC';
      newCard.circleId = 'VC';
      newCard.orientation = 'STAND';
      newCard.faceUp = true;
      player.circles.VC = newCard.instanceId;

      emit(state, events, 'CARD_RODE', state.activePlayer, {
        newVanguardId: newCard.instanceId,
        previousVanguardId: currentVg.instanceId,
        cardName: newDef.name,
        grade: newDef.grade,
      });

      // Trigger Forerunner / Break Ride / on-rode-over AUTO abilities + UNIT_PLACED on new VG!
      queueAutoAbilities(state, registry, 'CARD_RODE_OVER_SELF', currentVg.instanceId, {
        newVanguardId: newCard.instanceId,
      });
      queueAutoAbilities(state, registry, 'UNIT_PLACED', newCard.instanceId);

      state.phase = 'MAIN';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'MAIN' });
      advanceGame(state, registry, events);
      return { state, events };
    }
    return fail('In RIDE phase: expected RIDE or SKIP_RIDE.');
  }

  if (state.phase === 'MAIN') {
    if (input.type === 'CALL') {
      const handIdx = player.hand.indexOf(input.cardInstanceId);
      if (handIdx === -1) return fail('Card is not in your hand.');
      const card = state.cards[input.cardInstanceId];
      const def = getCardDef(registry, card);
      const vg = getVanguard(state, state.activePlayer);
      if (!vg) return fail('No Vanguard.');
      const vgGrade = getEffectiveStats(state, registry, vg.instanceId).grade;

      if (def.grade > vgGrade) {
        return fail(`Cannot call Grade ${def.grade} when your Vanguard is Grade ${vgGrade}.`);
      }

      const circle: RearguardCircleId = input.circleId;
      const existingId = player.circles[circle];
      if (existingId) {
        retireUnit(state, events, existingId);
      }

      player.hand.splice(handIdx, 1);
      card.zone = 'RC';
      card.circleId = circle;
      card.orientation = 'STAND';
      card.faceUp = true;
      player.circles[circle] = card.instanceId;

      emit(state, events, 'UNIT_CALLED', state.activePlayer, {
        cardInstanceId: card.instanceId,
        circleId: circle,
        cardName: def.name,
      });
      queueAutoAbilities(state, registry, 'UNIT_PLACED', card.instanceId);
      advanceGame(state, registry, events);
      return { state, events };
    }

    if (input.type === 'SWAP_COLUMN') {
      const front: FrontCircleId = input.frontCircle;
      if ((front as CircleId) === 'VC') {
        return fail('Cannot move or swap units on the Vanguard circle.');
      }
      const back = BEHIND_CIRCLE[front];
      const frontId = player.circles[front];
      const backId = player.circles[back];
      if (!frontId && !backId) return fail('Both circles in that column are empty.');

      player.circles[front] = backId;
      player.circles[back] = frontId;
      if (backId) state.cards[backId].circleId = front;
      if (frontId) state.cards[frontId].circleId = back;

      emit(state, events, 'UNITS_SWAPPED', state.activePlayer, { front, back });
      return { state, events };
    }

    if (input.type === 'ACTIVATE_ACT') {
      const card = state.cards[input.sourceInstanceId];
      if (!card || card.ownerId !== state.activePlayer) {
        return fail('Invalid source unit.');
      }
      const def = getCardDef(registry, card);
      const ab = def.abilities.find((a) => a.id === input.abilityId && a.type === 'ACT');
      if (!ab) return fail('ACT ability not found.');
      if (!ab.zones.includes(card.zone as 'VC' | 'RC' | 'GC')) {
        return fail(`Ability cannot be used in zone ${card.zone}.`);
      }
      if (!checkAllConditions(state, registry, card.instanceId, ab.id, ab.conditions)) {
        return fail('Ability conditions are not met.');
      }
      if (!canPayCosts(state, registry, state.activePlayer, card.instanceId, ab.costs)) {
        return fail('Cannot pay ability costs.');
      }

      beginEffectResolution(
        state,
        registry,
        events,
        state.activePlayer,
        card.instanceId,
        ab,
        {},
        true
      );
      advanceGame(state, registry, events);
      return { state, events };
    }

    if (input.type === 'ENTER_BATTLE') {
      if (state.turnNumber === 1) {
        return fail('The player going first cannot attack on Turn 1.');
      }
      state.phase = 'BATTLE';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'BATTLE' });
      return { state, events };
    }

    if (input.type === 'END_TURN') {
      state.phase = 'END';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'END' });
      advanceGame(state, registry, events);
      return { state, events };
    }

    return fail('Invalid action in MAIN phase.');
  }

  if (state.phase === 'BATTLE') {
    if (state.battle) return fail('Finish current battle first.');

    if (input.type === 'END_BATTLE' || input.type === 'END_TURN') {
      state.phase = 'END';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'END' });
      advanceGame(state, registry, events);
      return { state, events };
    }

    if (input.type === 'DECLARE_ATTACK') {
      const atkId = player.circles[input.attackerCircle];
      if (!atkId) return fail(`No unit on ${input.attackerCircle}.`);
      const atkCard = state.cards[atkId];
      if (atkCard.orientation !== 'STAND') return fail('Attacker must be standing.');

      const opp = state.players[opponentOf(state.activePlayer)];
      const targetId = opp.circles[input.targetCircle];
      if (!targetId) return fail(`Opponent has no unit on ${input.targetCircle}.`);

      let boosterId: string | undefined;
      if (input.boost) {
        const atkStatsCheck = getEffectiveStats(state, registry, atkId);
        if (atkStatsCheck.cannotBeBoosted) {
          // Silently skip boost if attacker has CONT: cannot be boosted (e.g. King of Knights, Alfred)
          boosterId = undefined;
        } else {
          const backCircle = BEHIND_CIRCLE[input.attackerCircle];
          const bId = player.circles[backCircle];
          if (!bId) return fail(`No unit behind ${input.attackerCircle} to boost.`);
          const bCard = state.cards[bId];
          const bDef = getCardDef(registry, bCard);
          if (bCard.orientation !== 'STAND') return fail('Booster must be standing.');
          if (bDef.skillIcon !== 'BOOST') return fail(`${bDef.name} does not have Boost.`);
          bCard.orientation = 'REST';
          boosterId = bId;
        }
      }

      atkCard.orientation = 'REST';

      state.battle = {
        step: 'GUARD',
        attackerId: atkId,
        attackerCircle: input.attackerCircle,
        boosterId,
        targetId,
        targetCircle: input.targetCircle,
        guardIds: [],
        remainingDrives: 0,
        remainingDamage: 0,
      };

      emit(state, events, 'ATTACK_DECLARED', state.activePlayer, {
        attackerId: atkId,
        targetId,
        boosterId: boosterId ?? null,
      });
      if (boosterId) {
        emit(state, events, 'UNIT_BOOSTED', state.activePlayer, {
          boosterId,
          attackerId: atkId,
        });
      }

      queueAutoAbilities(state, registry, 'ATTACK_DECLARED', atkId);
      advanceGame(state, registry, events);
      return { state, events };
    }

    return fail('Invalid action in BATTLE phase.');
  }

  return fail(`Unhandled input ${input.type} in phase ${state.phase}.`);
}
