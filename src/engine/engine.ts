import { nextRandom, shuffleArray } from './rng.ts';
import {
  ALL_CIRCLES,
  BEHIND_CIRCLE,
  cloneState,
  FRONT_CIRCLES,
  getCardDef,
  getFieldUnitIds,
  getRearguardIds,
  getVanguard,
  opponentOf,
} from './state.ts';
import { checkAllConditions, checkCondition, getEffectiveStats } from './stats.ts';
import {
  AbilityContext,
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
  firstPlayer?: PlayerId;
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

  let firstPlayer: PlayerId;
  if (opts.firstPlayer) {
    firstPlayer = opts.firstPlayer;
  } else {
    const firstRoll = nextRandom(rngState);
    rngState = firstRoll.nextState;
    firstPlayer = firstRoll.value < 0.5 ? 'P1' : 'P2';
  }

  const state: GameState = {
    seed,
    rngState,
    turnNumber: 1,
    activePlayer: firstPlayer,
    phase: 'SETUP',
    winner: null,
    winReason: null,
    players: { P1: p1, P2: p2 },
    cards,
    modifiers: [],
    grantedAbilities: [],
    endOfTurnReturnToDeck: [],
    endOfTurnReturnToBottom: [],
    endOfTurnReturnToHand: [],
    endOfTurnReturnToSoul: [],
    endOfTurnRetire: [],
    endOfTurnReturnBoundToHand: [],
    endOfTurnReturnBoundOpponentRgs: [],
    closeStepReturnToDeck: [],
    cannotNormalRideThisTurn: [],
    endOfTurnForcedRideFromSoul: [],
    endOfTurnSelfDamage: [],
    endOfTurnReturnDamageToDeck: [],
    retiredClanThisTurn: [],
    lastRetiredCostOriginalPower: 0,
    battlesThisTurn: 0,
    endOfBattleExchangeColumn: [],
    battle: null,
    pendingAutos: [],
    pendingTrigger: null,
    pendingEffect: null,
    usedOncePerTurn: [],
    prompt: { type: 'REDRAW', playerId: firstPlayer },
    eventSeq: 0,
  };

  const events: GameEvent[] = [];
  emit(state, events, 'GAME_STARTED', undefined, { seed, firstPlayer });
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
  count: number,
  registry?: Record<string, CardDefinition>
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
    if (registry) {
      for (const uId of getFieldUnitIds(state, playerId)) {
        queueAutoAbilities(state, registry, 'CARD_DRAWN', uId);
      }
    }
  }
}

function notifyAllyRgRested(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  restedUnitId: string
): void {
  for (const uId of getFieldUnitIds(state, playerId)) {
    queueAutoAbilities(state, registry, 'ALLY_RG_RESTED', uId, { restedUnitId });
  }
}

function returnRgToHand(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[],
  instanceId: string
): void {
  const card = state.cards[instanceId];
  if (!card || card.zone !== 'RC' || !card.circleId) return;
  const owner = state.players[card.ownerId];
  owner.circles[card.circleId] = null;
  card.circleId = undefined;
  card.zone = 'HAND';
  card.orientation = 'STAND';
  card.faceUp = true;
  owner.hand.push(instanceId);
  state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== instanceId);
  state.grantedAbilities = state.grantedAbilities.filter((g) => g.targetInstanceId !== instanceId);
  state.endOfTurnReturnToDeck = state.endOfTurnReturnToDeck.filter((id) => id !== instanceId);
  state.endOfTurnReturnToBottom = state.endOfTurnReturnToBottom.filter((id) => id !== instanceId);
  state.endOfTurnReturnToHand = state.endOfTurnReturnToHand.filter((id) => id !== instanceId);
  state.endOfTurnRetire = state.endOfTurnRetire.filter((id) => id !== instanceId);
  emit(state, events, 'CARD_DRAWN', card.ownerId, {
    cardInstanceId: instanceId,
    returnedFromRc: true,
  });
  queueAutoAbilities(state, registry, 'RETURNED_TO_HAND_FROM_RC', instanceId);
}

function notifyCardPutToSoul(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId
): void {
  for (const uId of getFieldUnitIds(state, playerId)) {
    queueAutoAbilities(state, registry, 'CARD_PUT_TO_SOUL', uId);
  }
}

function notifyOtherAllyPlacedOnRc(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  placedUnitId: string
): void {
  for (const uId of getFieldUnitIds(state, playerId)) {
    if (uId === placedUnitId) continue;
    queueAutoAbilities(state, registry, 'OTHER_ALLY_PLACED_ON_RC', uId, {
      placedUnitId,
    });
  }
}

function dedupeByCardDef(state: GameState, cardIds: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const id of cardIds) {
    const defId = state.cards[id]?.cardDefId;
    if (!defId || seen.has(defId)) continue;
    seen.add(defId);
    out.push(id);
  }
  return out;
}

function finishCallToCircle(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[],
  playerId: PlayerId,
  cardId: string,
  fromZone: 'DECK' | 'SOUL' | 'DROP' | 'HAND',
  circleId: RearguardCircleId,
  opts?: {
    asRest?: boolean;
    bottomAtEnd?: boolean;
    returnToHandAtEnd?: boolean;
    skipShuffle?: boolean;
    buffSourceId?: string;
  }
): void {
  const player = state.players[playerId];
  if (fromZone === 'DECK') {
    player.deck = player.deck.filter((id) => id !== cardId);
    if (!opts?.skipShuffle) {
      const shuf = shuffleArray(player.deck, state.rngState);
      state.rngState = shuf.nextState;
      player.deck = shuf.shuffled;
    }
  } else if (fromZone === 'SOUL') {
    const sIdx = player.soul.indexOf(cardId);
    if (sIdx !== -1) player.soul.splice(sIdx, 1);
  } else if (fromZone === 'DROP') {
    const dIdx = player.drop.indexOf(cardId);
    if (dIdx !== -1) player.drop.splice(dIdx, 1);
  } else if (fromZone === 'HAND') {
    const hIdx = player.hand.indexOf(cardId);
    if (hIdx !== -1) player.hand.splice(hIdx, 1);
  }
  const existingId = player.circles[circleId];
  if (existingId) {
    retireUnit(state, registry, events, existingId);
  }
  const c = state.cards[cardId];
  const def = getCardDef(registry, c);
  c.zone = 'RC';
  c.circleId = circleId;
  c.orientation = opts?.asRest ? 'REST' : 'STAND';
  c.faceUp = true;
  player.circles[circleId] = cardId;
  if (opts?.bottomAtEnd && !state.endOfTurnReturnToBottom.includes(cardId)) {
    state.endOfTurnReturnToBottom.push(cardId);
  }
  if (opts?.returnToHandAtEnd && !state.endOfTurnReturnToHand.includes(cardId)) {
    state.endOfTurnReturnToHand.push(cardId);
  }
  if (opts?.buffSourceId && def.basePower > 0) {
    state.modifiers.push({
      id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
      sourceInstanceId: opts.buffSourceId,
      targetInstanceId: opts.buffSourceId,
      stat: 'POWER',
      value: def.basePower,
      duration: 'UNTIL_END_OF_TURN',
    });
  }
  emit(state, events, 'UNIT_CALLED', playerId, {
    cardInstanceId: cardId,
    circleId,
    cardName: def.name,
  });
  queueAutoAbilities(state, registry, 'UNIT_PLACED', cardId);
  if (fromZone === 'SOUL') {
    queueAutoAbilities(state, registry, 'UNIT_PLACED_FROM_SOUL', cardId);
    for (const uId of getFieldUnitIds(state, playerId)) {
      if (uId === cardId) continue;
      queueAutoAbilities(state, registry, 'OTHER_ALLY_PLACED_FROM_SOUL', uId, {
        placedUnitId: cardId,
      });
    }
  } else if (fromZone === 'DECK') {
    queueAutoAbilities(state, registry, 'UNIT_PLACED_FROM_DECK', cardId);
  } else if (fromZone === 'DROP') {
    for (const uId of getFieldUnitIds(state, playerId)) {
      queueAutoAbilities(state, registry, 'UNIT_PLACED_FROM_DROP', uId, {
        placedUnitId: cardId,
      });
    }
  }
  notifyOtherAllyPlacedOnRc(state, registry, playerId, cardId);
}

function retireUnit(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[],
  instanceId: string,
  byOpponent = false
): void {
  const card = state.cards[instanceId];
  if (!card || !card.circleId) return;
  const wasRg = card.zone === 'RC';
  const def = getCardDef(registry, card);
  const owner = state.players[card.ownerId];
  owner.circles[card.circleId] = null;
  card.circleId = undefined;
  card.zone = 'DROP';
  card.orientation = 'STAND';
  card.faceUp = true;
  owner.drop.push(instanceId);
  if (wasRg) {
    const key = `${card.ownerId}:${def.clan}`;
    if (!state.retiredClanThisTurn.includes(key)) {
      state.retiredClanThisTurn.push(key);
    }
    // Queue UNIT_PUT_TO_DROP_FROM_RC BEFORE stripping grantedAbilities (needed for Great Nature!)
    queueAutoAbilities(state, registry, 'UNIT_PUT_TO_DROP_FROM_RC', instanceId);
  }
  // Remove modifiers & granted abilities targeting this card when it leaves the field
  state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== instanceId);
  state.grantedAbilities = state.grantedAbilities.filter((g) => g.targetInstanceId !== instanceId);
  state.endOfTurnReturnToDeck = state.endOfTurnReturnToDeck.filter((id) => id !== instanceId);
  state.endOfTurnReturnToBottom = state.endOfTurnReturnToBottom.filter((id) => id !== instanceId);
  state.endOfTurnReturnToHand = state.endOfTurnReturnToHand.filter((id) => id !== instanceId);
  state.endOfTurnReturnToSoul = state.endOfTurnReturnToSoul.filter((id) => id !== instanceId);
  state.endOfTurnRetire = state.endOfTurnRetire.filter((id) => id !== instanceId);
  emit(state, events, 'UNIT_RETIRED', card.ownerId, {
    cardInstanceId: instanceId,
    byOpponent,
  });

  if (wasRg) {
    for (const uId of getFieldUnitIds(state, card.ownerId)) {
      if (uId === instanceId) continue;
      queueAutoAbilities(state, registry, 'OTHER_ALLY_RG_PUT_TO_DROP', uId, {
        retiredUnitId: instanceId,
      });
    }
    const opp = opponentOf(card.ownerId);
    for (const uId of getFieldUnitIds(state, opp)) {
      queueAutoAbilities(state, registry, 'OPPONENT_RG_RETIRED', uId);
    }
    for (const hId of state.players[opp].hand) {
      queueAutoAbilities(state, registry, 'OPPONENT_RG_RETIRED', hId);
    }
  }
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
        const c = state.cards[id];
        if (eff.frontRowOnly && c.circleId !== 'FL' && c.circleId !== 'FR') return false;
        const g = getEffectiveStats(state, registry, id).grade;
        if (eff.maxGrade !== undefined && g > eff.maxGrade) return false;
        if (eff.minGrade !== undefined && g < eff.minGrade) return false;
        return true;
      });
      if (!hasTarget) return false;
    } else if (eff.type === 'SUPERIOR_CALL_FROM_DECK') {
      const sourceCircle = state.cards[sourceInstanceId]?.circleId;
      const pairedSameCol: Record<CircleId, RearguardCircleId> = {
        FL: 'BL',
        BL: 'FL',
        VC: 'BC',
        BC: 'BL',
        FR: 'BR',
        BR: 'FR',
      };
      const hasCircle = eff.sameColumn
        ? !!sourceCircle && !player.circles[pairedSameCol[sourceCircle]]
        : eff.openOnly
          ? (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).some((c) => !player.circles[c])
          : true;
      const hasUnit = player.deck.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (!eff.allowTrigger && d.triggerType) return false;
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.minGrade !== undefined && d.grade < eff.minGrade) return false;
        if (eff.exactName && d.name !== eff.exactName) return false;
        if (eff.exactNames && !eff.exactNames.includes(d.name)) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        if (eff.race && d.race !== eff.race) return false;
        if (eff.clan && d.clan !== eff.clan) return false;
        return true;
      });
      if (!hasCircle || !hasUnit) return false;
    } else if (eff.type === 'REVEAL_TOP_CALL_IF_CLAN') {
      if (player.deck.length === 0) return false;
    } else if (
      eff.type === 'LOOK_TOP_AND_TOP_OR_BOTTOM' ||
      eff.type === 'LOOK_TOP_RIDE_AND_BOTTOM_REST' ||
      eff.type === 'LOOK_TOP_SEARCH_TO_HAND' ||
      eff.type === 'LOOK_TOP_CALL_MULTIPLE'
    ) {
      if (player.deck.length === 0) return false;
    } else if (eff.type === 'SEARCH_DECK_TO_DROP') {
      const hasMatch = player.deck.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return !eff.clan || d.clan === eff.clan;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'SUPERIOR_RIDE_FROM_DECK') {
      const hasMatch = player.deck.some(
        (id) => getCardDef(registry, state.cards[id]).name === eff.exactName
      );
      if (!hasMatch) return false;
    } else if (eff.type === 'SUPERIOR_RIDE_SELF_FROM_HAND') {
      if (!player.hand.includes(sourceInstanceId)) return false;
    } else if (eff.type === 'SUPERIOR_RIDE_SELF_FROM_DROP') {
      if (!player.drop.includes(sourceInstanceId)) return false;
    } else if (eff.type === 'CALL_FROM_SOUL') {
      const hasMatch = player.soul.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.exactName && d.name !== eff.exactName) return false;
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        if (eff.excludeName && d.name === eff.excludeName) return false;
        return true;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'CALL_SELF_FROM_SOUL_TO_GC_REST') {
      if (!player.soul.includes(sourceInstanceId) || !state.battle) return false;
    } else if (eff.type === 'CALL_SELF_FROM_DROP_TO_RC') {
      if (!player.drop.includes(sourceInstanceId)) return false;
    } else if (eff.type === 'CALL_FROM_DROP_TO_RC') {
      const hasMatch = player.drop.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.excludeName && d.name === eff.excludeName) return false;
        return true;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'CALL_FROM_HAND_TO_RC') {
      const hasOpen = !eff.openOnly || (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).some((c) => !player.circles[c]);
      const hasMatch = player.hand.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return !eff.clan || d.clan === eff.clan;
      });
      if (!hasOpen || !hasMatch) return false;
    } else if (eff.type === 'CALL_REVEALED_CARD_TO_RC') {
      const hasOpen = !eff.openOnly || (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).some((c) => !player.circles[c]);
      if (!hasOpen) return false;
    } else if (eff.type === 'RETURN_ALLY_RG_TO_HAND') {
      const hasMatch = getRearguardIds(state, playerId).some((id) => {
        if (eff.excludeSelf && id === sourceInstanceId) return false;
        if (eff.clan && getCardDef(registry, state.cards[id]).clan !== eff.clan) return false;
        return true;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'RETURN_SELF_FROM_DROP_TO_HAND') {
      if (!player.drop.includes(sourceInstanceId)) return false;
    } else if (eff.type === 'RETURN_SELF_TO_HAND') {
      if (!state.cards[sourceInstanceId]?.circleId) return false;
    } else if (eff.type === 'REST_OPPONENT_RG') {
      const hasTarget = getRearguardIds(state, opp).some((id) => {
        if (state.cards[id].orientation !== 'STAND') return false;
        if (eff.maxGrade !== undefined && getEffectiveStats(state, registry, id).grade > eff.maxGrade) return false;
        return true;
      });
      if (!hasTarget) return false;
    } else if (eff.type === 'STUN_OPPONENT_RG') {
      if (getRearguardIds(state, opp).length === 0) return false;
    } else if (eff.type === 'DISABLE_OPPONENT_RG_INTERCEPT') {
      if (getRearguardIds(state, opp).length === 0) return false;
    } else if (eff.type === 'SELF_DAMAGE_TEMP_FACEDOWN') {
      if (state.players[playerId].deck.length === 0) return false;
    } else if (eff.type === 'ADD_CRIT_PER_ALLY_RC_NAME') {
      const hasMatch = getRearguardIds(state, playerId).some(
        (id) => getCardDef(registry, state.cards[id]).name === eff.cardName
      );
      if (!hasMatch) return false;
    } else if (eff.type === 'ADD_POWER_PER_ALLY_RC_NAME') {
      const hasMatch = getRearguardIds(state, playerId).some(
        (id) => getCardDef(registry, state.cards[id]).name === eff.cardName
      );
      if (!hasMatch) return false;
    } else if (eff.type === 'BIND_TOP_DECK') {
      if (state.players[playerId].deck.length === 0) return false;
    } else if (eff.type === 'LOSE_ALLY_CONT_ABILITIES') {
      const hasTarget = getFieldUnitIds(state, playerId).some(
        (id) => getCardDef(registry, state.cards[id]).clan === eff.clan
      );
      if (!hasTarget) return false;
    } else if (eff.type === 'PUT_OPPONENT_RGS_TO_SOUL') {
      const hasTarget = getRearguardIds(state, opp).some(
        (id) => eff.maxGrade === undefined || getEffectiveStats(state, registry, id).grade <= eff.maxGrade
      );
      if (!hasTarget) return false;
    } else if (eff.type === 'OPPONENT_DISCARD_HAND' || eff.type === 'BIND_OPPONENT_HAND_RANDOM_UNTIL_END') {
      if (state.players[opp].hand.length === 0) return false;
    } else if (eff.type === 'STAND_ALLY_RG') {
      const hasRestedRg = getRearguardIds(state, playerId).some((id) => {
        if (eff.excludeSelf && id === sourceInstanceId) return false;
        if (state.cards[id].orientation !== 'REST') return false;
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        return true;
      });
      if (!hasRestedRg) return false;
    } else if (eff.type === 'GRANT_TEMP_ABILITY' && eff.targetAllyName) {
      const hasTarget = getFieldUnitIds(state, playerId).some(
        (id) => getCardDef(registry, state.cards[id]).name === eff.targetAllyName
      );
      if (!hasTarget) return false;
    } else if (eff.type === 'PUT_HAND_TO_SOUL') {
      const hasMatch = player.hand.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        return true;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'BUFF_ALLY_RGS') {
      const pool = eff.includeVanguard
        ? getFieldUnitIds(state, playerId)
        : getRearguardIds(state, playerId);
      const hasMatch = pool.some((id) => {
        if (eff.excludeSelf && id === sourceInstanceId) return false;
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.minGrade !== undefined && d.grade < eff.minGrade) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        return true;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'SEARCH_DECK_TO_HAND') {
      const hasMatch = player.deck.some((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.exactName && d.name !== eff.exactName) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        if (eff.clan && d.clan !== eff.clan) return false;
        return true;
      });
      if (!hasMatch) return false;
    } else if (eff.type === 'OPPONENT_RETIRE_OWN_RG') {
      if (getRearguardIds(state, opp).length === 0) return false;
    } else if (eff.type === 'STIL_VAMPIR_SWAP') {
      if (getRearguardIds(state, opp).length === 0) return false;
    } else if (eff.type === 'PUT_SELF_FROM_DROP_TO_SOUL') {
      if (!player.drop.includes(sourceInstanceId)) return false;
    } else if (eff.type === 'RETURN_SELF_TO_DECK') {
      if (!state.cards[sourceInstanceId]?.circleId) return false;
    } else if (eff.type === 'MOVE_SELF_TO_RC') {
      const hasOpenCircle = (['BC', 'BL', 'BR', 'FL', 'FR'] as RearguardCircleId[]).some(
        (c) => !player.circles[c]
      );
      if (!hasOpenCircle) return false;
    } else if (eff.type === 'STAND_VANGUARD') {
      const vg = getVanguard(state, playerId);
      if (!vg || vg.orientation !== 'REST') return false;
    } else if (eff.type === 'STAND_SAME_COLUMN_RG') {
      const srcCircle = state.cards[sourceInstanceId]?.circleId;
      const pairedSameCol: Partial<Record<CircleId, RearguardCircleId>> = {
        FL: 'BL',
        BL: 'FL',
        FR: 'BR',
        BR: 'FR',
      };
      const otherCircle = srcCircle ? pairedSameCol[srcCircle] : undefined;
      const otherId = otherCircle ? player.circles[otherCircle] : null;
      if (!otherId || state.cards[otherId].orientation !== 'REST') return false;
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
  const allAbilities = [
    ...def.abilities,
    ...state.grantedAbilities
      .filter((g) => g.targetInstanceId === card.instanceId)
      .map((g) => g.ability),
  ];
  const ab = allAbilities.find((a) => a.id === abilityId && a.type === 'ACT');
  if (!ab) return false;
  if (!ab.zones.includes(card.zone as 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP' | 'SOUL' | 'DAMAGE' | 'BIND'))
    return false;
  if (!checkAllConditions(state, registry, card.instanceId, ab.id, ab.conditions)) return false;
  if (!canPayCosts(state, registry, playerId, card.instanceId, ab.costs)) return false;
  if (!canResolveAbilityEffects(state, registry, playerId, card.instanceId, ab)) return false;

  return true;
}

export function hasPlayableHandAbility(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  cardInstanceId: string
): boolean {
  const card = state.cards[cardInstanceId];
  if (!card || card.ownerId !== playerId || card.zone !== 'HAND') return false;
  if (!state.players[playerId].hand.includes(cardInstanceId)) return false;
  const def = getCardDef(registry, card);
  return def.abilities.some(
    (ab) =>
      ab.type === 'ACT' &&
      ab.zones.includes('HAND') &&
      canActivateAct(state, registry, playerId, cardInstanceId, ab.id)
  );
}

export function canRideFromHand(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  cardInstanceId: string
): boolean {
  if (state.prompt || state.phase !== 'RIDE' || state.activePlayer !== playerId) return false;
  if (state.cannotNormalRideThisTurn.includes(playerId)) return false;
  const player = state.players[playerId];
  if (!player.hand.includes(cardInstanceId)) return false;
  const card = state.cards[cardInstanceId];
  const vg = getVanguard(state, playerId);
  if (!card || !vg) return false;
  const cardGrade = getEffectiveStats(state, registry, card.instanceId).grade;
  const vgGrade = getEffectiveStats(state, registry, vg.instanceId).grade;
  return cardGrade === vgGrade || cardGrade === vgGrade + 1;
}

export function canCallFromHand(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  cardInstanceId: string
): boolean {
  if (state.prompt || state.phase !== 'MAIN' || state.activePlayer !== playerId) return false;
  const player = state.players[playerId];
  if (!player.hand.includes(cardInstanceId)) return false;
  const card = state.cards[cardInstanceId];
  const vg = getVanguard(state, playerId);
  if (!card || !vg) return false;
  const cardGrade = getEffectiveStats(state, registry, card.instanceId).grade;
  const vgGrade = getEffectiveStats(state, registry, vg.instanceId).grade;
  return cardGrade <= vgGrade;
}

export function canUnitIntercept(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  circleId: RearguardCircleId
): boolean {
  const prompt = state.prompt;
  const battle = state.battle;
  if (!prompt || prompt.type !== 'GUARD_ACTION' || prompt.playerId !== playerId || !battle) {
    return false;
  }
  const atkVg = getVanguard(state, state.activePlayer);
  if (
    getEffectiveStats(state, registry, battle.attackerId).cannotInterceptOpponent ||
    (atkVg && getEffectiveStats(state, registry, atkVg.instanceId).cannotInterceptOpponent)
  ) {
    return false;
  }
  const unitId = state.players[playerId].circles[circleId];
  if (!unitId) return false;
  if (
    battle.targetId === unitId ||
    battle.allTargets?.some((t) => t.targetId === unitId)
  ) {
    return false;
  }
  const stats = getEffectiveStats(state, registry, unitId);
  if (!stats.canIntercept) return false;
  const isBackRow = circleId === 'BL' || circleId === 'BC' || circleId === 'BR';
  if (isBackRow && !stats.canInterceptFromBackRow) return false;
  return true;
}

export function getExpectedInterceptShield(
  state: GameState,
  registry: Record<string, CardDefinition>,
  unitId: string
): number {
  const card = state.cards[unitId];
  if (!card) return 0;
  let shield = getEffectiveStats(state, registry, unitId).shield;
  const def = getCardDef(registry, card);
  const allAbilities: AbilityDef[] = [
    ...def.abilities,
    ...state.grantedAbilities
      .filter((g) => g.targetInstanceId === unitId)
      .map((g) => g.ability),
  ];
  const ctx: AbilityContext = { attackedUnitId: state.battle?.targetId };
  for (const ab of allAbilities) {
    if (ab.type !== 'AUTO' || ab.trigger !== 'UNIT_INTERCEPTED') continue;
    if (ab.costs && ab.costs.length > 0) continue;
    if (!checkAllConditions(state, registry, unitId, ab.id, ab.conditions, ctx)) continue;
    for (const eff of ab.effects ?? []) {
      if (
        eff.type === 'ADD_MODIFIER' &&
        eff.target === 'SELF' &&
        eff.stat === 'SHIELD' &&
        typeof eff.value === 'number'
      ) {
        shield += eff.value;
      }
    }
  }
  return Math.max(0, shield);
}

export function canGuardFromHand(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  cardInstanceId: string
): boolean {
  if (state.prompt?.type !== 'GUARD_ACTION' || state.prompt.playerId !== playerId) return false;
  if (!state.battle || state.battle.step !== 'GUARD') return false;
  if (getEffectiveStats(state, registry, state.battle.targetId).cannotHit) return false;
  if (getEffectiveStats(state, registry, state.battle.attackerId).cannotNormalCallGuard) {
    return false;
  }
  const player = state.players[playerId];
  if (!player.hand.includes(cardInstanceId)) return false;
  const card = state.cards[cardInstanceId];
  if (!card) return false;
  const def = getCardDef(registry, card);
  const vg = getVanguard(state, playerId);
  const vgGrade = vg ? getEffectiveStats(state, registry, vg.instanceId).grade : 0;
  const cardStats = getEffectiveStats(state, registry, card.instanceId);
  if (cardStats.grade > vgGrade) return false;
  if (
    cardStats.grade === 0 &&
    getEffectiveStats(state, registry, state.battle.attackerId).cannotGuardGrade0
  ) {
    return false;
  }
  if (
    cardStats.grade >= 1 &&
    getEffectiveStats(state, registry, state.battle.attackerId).cannotCallG1OrHigherGuard
  ) {
    return false;
  }
  if (cardStats.grade === 3 && cardStats.shield === 0 && !def.tags?.includes('SENTINEL')) {
    return false;
  }
  return true;
}

export function isHandCardUsable(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  cardInstanceId: string
): boolean {
  const player = state.players[playerId];
  if (!player.hand.includes(cardInstanceId)) return false;
  const prompt = state.prompt;

  if (prompt) {
    if (prompt.playerId !== playerId) return true;
    if (prompt.type === 'REDRAW') return true;
    if (prompt.type === 'GUARD_ACTION') {
      return canGuardFromHand(state, registry, playerId, cardInstanceId);
    }
    if (prompt.type === 'CHOOSE_CARD') {
      const anyInHand = prompt.validCardIds.some((id) => player.hand.includes(id));
      return anyInHand ? prompt.validCardIds.includes(cardInstanceId) : true;
    }
    return true;
  }

  if (state.activePlayer !== playerId) return true;

  if (state.phase === 'RIDE') {
    return (
      canRideFromHand(state, registry, playerId, cardInstanceId) ||
      hasPlayableHandAbility(state, registry, playerId, cardInstanceId)
    );
  }
  if (state.phase === 'MAIN') {
    return (
      canCallFromHand(state, registry, playerId, cardInstanceId) ||
      hasPlayableHandAbility(state, registry, playerId, cardInstanceId)
    );
  }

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
        const eligibleSoul =
          sourceCard.zone === 'SOUL'
            ? player.soul.filter((id) => id !== sourceInstanceId)
            : player.soul;
        if (eligibleSoul.length < cost.count) return false;
        break;
      }
      case 'SOUL_BLAST_CLAN': {
        const matching = player.soul.filter(
          (id) => state.cards[id] && getCardDef(registry, state.cards[id]).clan === cost.clan
        ).length;
        if (matching < cost.count) return false;
        break;
      }
      case 'PUT_SELF_FROM_SOUL_TO_DROP': {
        if (!player.soul.includes(sourceInstanceId)) return false;
        break;
      }
      case 'PUT_SELF_FROM_HAND_TO_BOTTOM_OF_DECK':
      case 'BIND_SELF_FROM_HAND': {
        if (!player.hand.includes(sourceInstanceId)) return false;
        break;
      }
      case 'PUT_ALLY_RGS_NAME_CONTAINS_TO_SOUL': {
        const matching = getRearguardIds(state, playerId).filter((id) =>
          getCardDef(registry, state.cards[id]).name.includes(cost.substring)
        ).length;
        if (matching < cost.count) return false;
        break;
      }
      case 'RETIRE_ALLY_RGS_NAME_CONTAINS': {
        const matching = getRearguardIds(state, playerId).filter((id) => {
          if (cost.excludeSelf && id === sourceInstanceId) return false;
          return getCardDef(registry, state.cards[id]).name.includes(cost.substring);
        }).length;
        if (matching < cost.count) return false;
        break;
      }
      case 'RETIRE_ALLY_RG_NAMES': {
        const rgs = getRearguardIds(state, playerId);
        const ok = cost.cardNames.every((name) =>
          rgs.some((id) => getCardDef(registry, state.cards[id]).name === name)
        );
        if (!ok) return false;
        break;
      }
      case 'REST_ALLY_RGS_NAME_CONTAINS': {
        const matching = getRearguardIds(state, playerId).filter((id) => {
          if (cost.excludeSelf && id === sourceInstanceId) return false;
          if (state.cards[id].orientation !== 'STAND') return false;
          return getCardDef(registry, state.cards[id]).name.includes(cost.substring);
        }).length;
        if (matching < cost.count) return false;
        break;
      }
      case 'PUT_DROP_NORMAL_NAME_CONTAINS_TO_BOTTOM': {
        const matching = player.drop.filter((id) => {
          const d = getCardDef(registry, state.cards[id]);
          return !d.triggerType && d.name.includes(cost.substring);
        }).length;
        if (matching < cost.count) return false;
        break;
      }
      case 'SOUL_BLAST_NAMES': {
        const soulIds = [...player.soul];
        for (const reqName of cost.cardNames) {
          const idx = soulIds.findIndex((id) => getCardDef(registry, state.cards[id]).name === reqName);
          if (idx === -1) return false;
          soulIds.splice(idx, 1);
        }
        break;
      }
      case 'REST_SELF': {
        if (sourceCard.orientation !== 'STAND') return false;
        break;
      }
      case 'REST_ALLY_RGS': {
        const eligibleRgs = getRearguardIds(state, playerId).filter((id) => {
          if (state.cards[id].orientation !== 'STAND') return false;
          if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
          return true;
        });
        if (eligibleRgs.length < cost.count) return false;
        break;
      }
      case 'REST_SAME_COLUMN_RG': {
        const srcCircle = sourceCard.circleId;
        const paired: Partial<Record<CircleId, RearguardCircleId>> = {
          FL: 'BL', BL: 'FL', FR: 'BR', BR: 'FR',
        };
        const otherCircle = srcCircle ? paired[srcCircle] : undefined;
        const otherId = otherCircle ? player.circles[otherCircle] : null;
        if (!otherId || state.cards[otherId].orientation !== 'STAND') return false;
        if (cost.clan && getCardDef(registry, state.cards[otherId]).clan !== cost.clan) return false;
        break;
      }
      case 'PUT_SELF_TO_SOUL':
      case 'PUT_SELF_TO_TOP_OF_DECK':
      case 'PUT_SELF_TO_BOTTOM_OF_DECK':
      case 'RETIRE_SELF': {
        if (!sourceCard.circleId) return false;
        break;
      }
      case 'MILL_DECK': {
        if (player.deck.length < cost.count) return false;
        break;
      }
      case 'PUT_BIND_TO_BOTTOM_OF_DECK': {
        if (player.bind.length < cost.count) return false;
        break;
      }
      case 'RETURN_ALLY_RG_TO_HAND': {
        const eligibleRgs = getRearguardIds(state, playerId).filter((id) => {
          if (cost.excludeSelf && id === sourceInstanceId) return false;
          if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
          return true;
        });
        if (eligibleRgs.length < cost.count) return false;
        break;
      }
      case 'RETIRE_ALLY_RGS': {
        const eligibleRgs = getRearguardIds(state, playerId).filter((id) => {
          if (cost.excludeSelf && id === sourceInstanceId) return false;
          const d = getCardDef(registry, state.cards[id]);
          if (cost.clan && d.clan !== cost.clan) return false;
          if (cost.minGrade !== undefined && d.grade < cost.minGrade) return false;
          return true;
        });
        if (eligibleRgs.length < cost.count) return false;
        break;
      }
      case 'PUT_ALLY_RG_TO_SOUL': {
        const eligibleRgs = getRearguardIds(state, playerId).filter((id) => {
          if (cost.excludeSelf && id === sourceInstanceId) return false;
          const d = getCardDef(registry, state.cards[id]);
          if (cost.clan && d.clan !== cost.clan) return false;
          if (cost.minGrade !== undefined && d.grade < cost.minGrade) return false;
          return true;
        });
        if (eligibleRgs.length < cost.count) return false;
        break;
      }
      case 'PUT_HAND_TO_SOUL': {
        const eligible = player.hand.filter((id) => {
          if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
          return true;
        });
        if (eligible.length < cost.count) return false;
        break;
      }
      case 'PUT_FACEUP_DAMAGE_TO_SOUL': {
        const eligible = player.damage.filter((id) => {
          if (!state.cards[id].faceUp) return false;
          if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
          return true;
        });
        if (eligible.length < cost.count) return false;
        break;
      }
      case 'PUT_RC_NAMES_TO_SOUL': {
        const rgIds = [...getRearguardIds(state, playerId)];
        for (const reqName of cost.cardNames) {
          const matchIdx = rgIds.findIndex(
            (id) => getCardDef(registry, state.cards[id]).name === reqName
          );
          if (matchIdx === -1) return false;
          rgIds.splice(matchIdx, 1);
        }
        break;
      }
      case 'RETURN_SELF_FROM_HAND_TO_DECK': {
        if (sourceCard.zone !== 'HAND' || !player.hand.includes(sourceInstanceId)) return false;
        break;
      }
      case 'DISCARD_HAND': {
        const eligible = player.hand.filter((id) => {
          const def = getCardDef(registry, state.cards[id]);
          if (cost.exactName && def.name !== cost.exactName) return false;
          if (cost.sameClan && def.clan !== sourceDef.clan) return false;
          if (cost.clan && def.clan !== cost.clan) return false;
          if (cost.grade !== undefined && def.grade !== cost.grade) return false;
          return true;
        });
        if (eligible.length < cost.count) return false;
        break;
      }
      case 'PUT_HAND_TO_DAMAGE': {
        const eligible = player.hand.filter((id) => {
          if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
          return true;
        });
        if (eligible.length < cost.count) return false;
        break;
      }
      case 'PUT_ALLY_RGS_TO_DAMAGE':
      case 'PUT_ALLY_RGS_TO_BOTTOM_OF_DECK': {
        const eligible = getRearguardIds(state, playerId).filter((id) => {
          if (cost.excludeSelf && id === sourceInstanceId) return false;
          if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
          return true;
        });
        if (eligible.length < cost.count) return false;
        break;
      }
      case 'FLIP_SELF_FACEDOWN_IN_DAMAGE': {
        if (sourceCard.zone !== 'DAMAGE' || !sourceCard.faceUp) return false;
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
  context: AbilityContext = {}
): void {
  const card = state.cards[sourceInstanceId];
  if (!card) return;
  const def = getCardDef(registry, card);
  const allAbilities: AbilityDef[] = [
    ...def.abilities,
    ...state.grantedAbilities
      .filter((g) => g.targetInstanceId === sourceInstanceId)
      .map((g) => g.ability),
  ];

  for (const ab of allAbilities) {
    if (ab.type !== 'AUTO' || ab.trigger !== trigger) continue;
    // For CARD_RODE_OVER_SELF, the card just moved to SOUL from VC, so allow VC trigger
    // For UNIT_PUT_TO_DROP_FROM_GC, the card just moved to DROP from GC, so allow GC/DROP trigger
    const validZone =
      trigger === 'CARD_RODE_OVER_SELF'
        ? ab.zones.includes('VC')
        : trigger === 'UNIT_PUT_TO_DROP_FROM_GC'
          ? ab.zones.includes('GC') || ab.zones.includes('DROP')
          : trigger === 'UNIT_PUT_TO_DROP_FROM_RC'
            ? ab.zones.includes('RC') || ab.zones.includes('DROP')
            : trigger === 'RETURNED_TO_HAND_FROM_RC'
              ? ab.zones.includes('RC') || ab.zones.includes('HAND')
              : ab.zones.includes(
                  card.zone as 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP' | 'SOUL' | 'DAMAGE' | 'BIND'
                );
    if (!validZone) continue;
    if (!checkAllConditions(state, registry, sourceInstanceId, ab.id, ab.conditions, context)) continue;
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

function notifyCardPutToDamage(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId
): void {
  for (const uId of getFieldUnitIds(state, playerId)) {
    queueAutoAbilities(state, registry, 'CARD_PUT_TO_DAMAGE', uId);
  }
}

function exchangeColumnPositions(
  state: GameState,
  registry: Record<string, CardDefinition>,
  cardId: string,
  clan?: string
): void {
  const card = state.cards[cardId];
  if (!card || card.zone !== 'RC' || !card.circleId) return;
  const paired: Partial<Record<CircleId, RearguardCircleId>> = {
    FL: 'BL',
    BL: 'FL',
    FR: 'BR',
    BR: 'FR',
  };
  const otherCircle = paired[card.circleId];
  if (!otherCircle) return;
  const owner = state.players[card.ownerId];
  const otherId = owner.circles[otherCircle];
  if (!otherId || !state.cards[otherId]) return;
  if (clan && getCardDef(registry, state.cards[otherId]).clan !== clan) return;
  const myCircle = card.circleId as RearguardCircleId;
  const otherCard = state.cards[otherId];
  owner.circles[myCircle] = otherId;
  owner.circles[otherCircle] = cardId;
  card.circleId = otherCircle;
  otherCard.circleId = myCircle;
}

function queueMainPhaseStart(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId
): void {
  for (const uId of getFieldUnitIds(state, playerId)) {
    queueAutoAbilities(state, registry, 'MAIN_PHASE_START', uId);
  }
  for (const sId of [...state.players[playerId].soul]) {
    queueAutoAbilities(state, registry, 'MAIN_PHASE_START', sId);
  }
}

function queueAllyVgPlaced(
  state: GameState,
  registry: Record<string, CardDefinition>,
  playerId: PlayerId,
  newVanguardId: string
): void {
  const ctx: AbilityContext = { newVanguardId };
  for (const rgId of getRearguardIds(state, playerId)) {
    queueAutoAbilities(state, registry, 'ALLY_VG_PLACED', rgId, ctx);
  }
  for (const sId of [...state.players[playerId].soul]) {
    queueAutoAbilities(state, registry, 'ALLY_VG_PLACED', sId, ctx);
  }
  for (const dId of [...state.players[playerId].drop]) {
    queueAutoAbilities(state, registry, 'ALLY_VG_PLACED', dId, ctx);
  }
}

function beginEffectResolution(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[],
  playerId: PlayerId,
  sourceInstanceId: string,
  ability: AbilityDef,
  context: AbilityContext,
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
      const srcInSoul = state.cards[pe.sourceInstanceId]?.zone === 'SOUL';
      const eligibleSoul = srcInSoul
        ? player.soul.filter((id) => id !== pe.sourceInstanceId)
        : [...player.soul];
      if (eligibleSoul.length <= cost.count) {
        for (let i = 0; i < cost.count; i++) {
          const sId = eligibleSoul.pop();
          if (sId) {
            const sIdx = player.soul.indexOf(sId);
            if (sIdx !== -1) player.soul.splice(sIdx, 1);
            state.cards[sId].zone = 'DROP';
            state.cards[sId].faceUp = true;
            player.drop.push(sId);
          }
        }
        continue;
      }
      pe.step = 'PAY_SOUL_BLAST';
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Soul Blast ${cost.count} card(s) from your Soul`,
        validCardIds: eligibleSoul,
        min: cost.count,
        max: cost.count,
      };
      return;
    } else if (cost.type === 'SOUL_BLAST_NAMES') {
      for (const reqName of cost.cardNames) {
        const idx = player.soul.findIndex((id) => getCardDef(registry, state.cards[id]).name === reqName);
        if (idx !== -1) {
          const sId = player.soul.splice(idx, 1)[0];
          state.cards[sId].zone = 'DROP';
          state.cards[sId].faceUp = true;
          player.drop.push(sId);
        }
      }
    } else if (cost.type === 'PUT_ALLY_RG_TO_SOUL') {
      const validRgs = getRearguardIds(state, pe.playerId).filter((id) => {
        if (cost.excludeSelf && id === pe.sourceInstanceId) return false;
        const d = getCardDef(registry, state.cards[id]);
        if (cost.clan && d.clan !== cost.clan) return false;
        if (cost.minGrade !== undefined && d.grade < cost.minGrade) return false;
        return true;
      });
      if (validRgs.length === cost.count) {
        for (const id of validRgs) {
          const c = state.cards[id];
          if (c.circleId) {
            player.circles[c.circleId] = null;
            c.circleId = undefined;
          }
          c.zone = 'SOUL';
          c.orientation = 'STAND';
          c.faceUp = true;
          player.soul.push(c.instanceId);
          state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== c.instanceId);
          state.grantedAbilities = state.grantedAbilities.filter(
            (g) => g.targetInstanceId !== c.instanceId
          );
          notifyCardPutToSoul(state, registry, pe.playerId);
        }
        continue;
      }
      pe.step = 'PAY_PUT_ALLY_RG_TO_SOUL';
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Choose ${cost.count} of your${cost.clan ? ` ${cost.clan}` : ''} Rear-guard(s) to put into Soul`,
        validCardIds: validRgs,
        min: cost.count,
        max: cost.count,
      };
      return;
    } else if (cost.type === 'PUT_HAND_TO_SOUL') {
      const validIds = player.hand.filter((id) => {
        if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
        return true;
      });
      if (validIds.length === cost.count) {
        for (const id of validIds) {
          const idx = player.hand.indexOf(id);
          if (idx !== -1) player.hand.splice(idx, 1);
          state.cards[id].zone = 'SOUL';
          state.cards[id].faceUp = true;
          player.soul.push(id);
          notifyCardPutToSoul(state, registry, pe.playerId);
        }
        continue;
      }
      pe.step = 'PAY_PUT_HAND_TO_SOUL';
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Choose ${cost.count} card(s) from your hand to put into Soul`,
        validCardIds: validIds,
        min: cost.count,
        max: cost.count,
      };
      return;
    } else if (cost.type === 'PUT_FACEUP_DAMAGE_TO_SOUL') {
      const validIds = player.damage.filter((id) => {
        if (!state.cards[id].faceUp) return false;
        if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
        return true;
      });
      if (validIds.length === cost.count) {
        for (const id of validIds) {
          const idx = player.damage.indexOf(id);
          if (idx !== -1) player.damage.splice(idx, 1);
          state.cards[id].zone = 'SOUL';
          state.cards[id].faceUp = true;
          player.soul.push(id);
          notifyCardPutToSoul(state, registry, pe.playerId);
        }
        continue;
      }
      pe.step = 'PAY_PUT_FACEUP_DAMAGE_TO_SOUL';
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Choose ${cost.count} face-up${cost.clan ? ` ${cost.clan}` : ''} Damage card(s) to put into Soul`,
        validCardIds: validIds,
        min: cost.count,
        max: cost.count,
      };
      return;
    } else if (cost.type === 'REST_SELF') {
      const selfCard = state.cards[pe.sourceInstanceId];
      selfCard.orientation = 'REST';
      if (selfCard.zone === 'RC') {
        notifyAllyRgRested(state, registry, pe.playerId, pe.sourceInstanceId);
      }
    } else if (cost.type === 'REST_SAME_COLUMN_RG') {
      const srcCircle = state.cards[pe.sourceInstanceId]?.circleId;
      const paired: Partial<Record<CircleId, RearguardCircleId>> = {
        FL: 'BL', BL: 'FL', FR: 'BR', BR: 'FR',
      };
      const otherCircle = srcCircle ? paired[srcCircle] : undefined;
      const otherId = otherCircle ? player.circles[otherCircle] : null;
      if (otherId) {
        state.cards[otherId].orientation = 'REST';
        notifyAllyRgRested(state, registry, pe.playerId, otherId);
      }
    } else if (cost.type === 'PUT_SELF_TO_TOP_OF_DECK') {
      const c = state.cards[pe.sourceInstanceId];
      if (c.circleId) {
        player.circles[c.circleId] = null;
        c.circleId = undefined;
      }
      c.zone = 'DECK';
      c.orientation = 'STAND';
      c.faceUp = false;
      player.deck.unshift(c.instanceId);
      state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== c.instanceId);
      state.grantedAbilities = state.grantedAbilities.filter(
        (g) => g.targetInstanceId !== c.instanceId
      );
    } else if (cost.type === 'PUT_SELF_TO_BOTTOM_OF_DECK') {
      const c = state.cards[pe.sourceInstanceId];
      if (c.circleId) {
        player.circles[c.circleId] = null;
        c.circleId = undefined;
      }
      c.zone = 'DECK';
      c.orientation = 'STAND';
      c.faceUp = false;
      player.deck.push(c.instanceId);
      state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== c.instanceId);
      state.grantedAbilities = state.grantedAbilities.filter(
        (g) => g.targetInstanceId !== c.instanceId
      );
    } else if (cost.type === 'MILL_DECK') {
      for (let i = 0; i < cost.count; i++) {
        const top = player.deck.shift();
        if (!top) break;
        state.cards[top].zone = 'DROP';
        state.cards[top].faceUp = true;
        player.drop.push(top);
      }
    } else if (cost.type === 'SOUL_BLAST_CLAN') {
      let remaining = cost.count;
      for (let i = player.soul.length - 1; i >= 0 && remaining > 0; i--) {
        const sId = player.soul[i];
        if (state.cards[sId] && getCardDef(registry, state.cards[sId]).clan === cost.clan) {
          player.soul.splice(i, 1);
          state.cards[sId].zone = 'DROP';
          state.cards[sId].faceUp = true;
          player.drop.push(sId);
          remaining--;
        }
      }
    } else if (cost.type === 'PUT_SELF_FROM_SOUL_TO_DROP') {
      const idx = player.soul.indexOf(pe.sourceInstanceId);
      if (idx !== -1) {
        player.soul.splice(idx, 1);
        const c = state.cards[pe.sourceInstanceId];
        c.zone = 'DROP';
        c.faceUp = true;
        player.drop.push(pe.sourceInstanceId);
      }
    } else if (cost.type === 'PUT_SELF_FROM_HAND_TO_BOTTOM_OF_DECK') {
      const idx = player.hand.indexOf(pe.sourceInstanceId);
      if (idx !== -1) {
        player.hand.splice(idx, 1);
        const c = state.cards[pe.sourceInstanceId];
        c.zone = 'DECK';
        c.faceUp = false;
        player.deck.push(pe.sourceInstanceId);
      }
    } else if (cost.type === 'BIND_SELF_FROM_HAND') {
      const idx = player.hand.indexOf(pe.sourceInstanceId);
      if (idx !== -1) {
        player.hand.splice(idx, 1);
        const c = state.cards[pe.sourceInstanceId];
        c.zone = 'BIND';
        c.faceUp = true;
        player.bind.push(pe.sourceInstanceId);
      }
    } else if (cost.type === 'PUT_ALLY_RGS_NAME_CONTAINS_TO_SOUL') {
      const matching = getRearguardIds(state, pe.playerId).filter((id) =>
        getCardDef(registry, state.cards[id]).name.includes(cost.substring)
      );
      for (const id of matching.slice(0, cost.count)) {
        const c = state.cards[id];
        if (c.circleId) player.circles[c.circleId] = null;
        c.circleId = undefined;
        c.zone = 'SOUL';
        c.orientation = 'STAND';
        player.soul.push(id);
      }
    } else if (cost.type === 'RETIRE_ALLY_RGS_NAME_CONTAINS') {
      const matching = getRearguardIds(state, pe.playerId).filter((id) => {
        if (cost.excludeSelf && id === pe.sourceInstanceId) return false;
        return getCardDef(registry, state.cards[id]).name.includes(cost.substring);
      });
      state.lastRetiredCostOriginalPower = 0;
      for (const id of matching.slice(0, cost.count)) {
        state.lastRetiredCostOriginalPower += getCardDef(registry, state.cards[id]).basePower;
        retireUnit(state, registry, events, id, false);
      }
    } else if (cost.type === 'RETIRE_ALLY_RG_NAMES') {
      const rgs = getRearguardIds(state, pe.playerId);
      for (const name of cost.cardNames) {
        const targetId = rgs.find((id) => getCardDef(registry, state.cards[id]).name === name);
        if (targetId) retireUnit(state, registry, events, targetId, false);
      }
    } else if (cost.type === 'REST_ALLY_RGS_NAME_CONTAINS') {
      const matching = getRearguardIds(state, pe.playerId).filter((id) => {
        if (cost.excludeSelf && id === pe.sourceInstanceId) return false;
        if (state.cards[id].orientation !== 'STAND') return false;
        return getCardDef(registry, state.cards[id]).name.includes(cost.substring);
      });
      for (const id of matching.slice(0, cost.count)) {
        state.cards[id].orientation = 'REST';
        notifyAllyRgRested(state, registry, pe.playerId, id);
      }
    } else if (cost.type === 'PUT_DROP_NORMAL_NAME_CONTAINS_TO_BOTTOM') {
      let remaining = cost.count;
      for (let i = player.drop.length - 1; i >= 0 && remaining > 0; i--) {
        const dId = player.drop[i];
        const d = getCardDef(registry, state.cards[dId]);
        if (!d.triggerType && d.name.includes(cost.substring)) {
          player.drop.splice(i, 1);
          state.cards[dId].zone = 'DECK';
          state.cards[dId].faceUp = false;
          player.deck.push(dId);
          remaining--;
        }
      }
    } else if (cost.type === 'PUT_BIND_TO_BOTTOM_OF_DECK') {
      for (let i = 0; i < cost.count; i++) {
        const boundId = player.bind.shift();
        if (!boundId) break;
        state.cards[boundId].zone = 'DECK';
        state.cards[boundId].faceUp = false;
        player.deck.push(boundId);
      }
    } else if (cost.type === 'RETURN_ALLY_RG_TO_HAND') {
      const validRgs = getRearguardIds(state, pe.playerId).filter((id) => {
        if (cost.excludeSelf && id === pe.sourceInstanceId) return false;
        if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
        return true;
      });
      if (validRgs.length === cost.count) {
        for (const id of validRgs) {
          returnRgToHand(state, registry, events, id);
        }
        continue;
      }
      pe.step = 'PAY_RETURN_ALLY_RG_TO_HAND';
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Choose ${cost.count} of your${cost.clan ? ` ${cost.clan}` : ''} Rear-guard(s) to return to hand`,
        validCardIds: validRgs,
        min: cost.count,
        max: cost.count,
      };
      return;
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
      state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== c.instanceId);
      state.grantedAbilities = state.grantedAbilities.filter(
        (g) => g.targetInstanceId !== c.instanceId
      );
      notifyCardPutToSoul(state, registry, pe.playerId);
    } else if (cost.type === 'PUT_RC_NAMES_TO_SOUL') {
      for (const reqName of cost.cardNames) {
        const rgId = getRearguardIds(state, pe.playerId).find(
          (id) => getCardDef(registry, state.cards[id]).name === reqName
        );
        if (rgId) {
          const c = state.cards[rgId];
          if (c.circleId) {
            player.circles[c.circleId] = null;
            c.circleId = undefined;
          }
          c.zone = 'SOUL';
          c.orientation = 'STAND';
          c.faceUp = true;
          player.soul.push(c.instanceId);
          state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== c.instanceId);
          state.grantedAbilities = state.grantedAbilities.filter(
            (g) => g.targetInstanceId !== c.instanceId
          );
          notifyCardPutToSoul(state, registry, pe.playerId);
        }
      }
    } else if (cost.type === 'RETURN_SELF_FROM_HAND_TO_DECK') {
      const idx = player.hand.indexOf(pe.sourceInstanceId);
      if (idx !== -1) player.hand.splice(idx, 1);
      const c = state.cards[pe.sourceInstanceId];
      c.zone = 'DECK';
      c.faceUp = false;
      player.deck.unshift(c.instanceId);
    } else if (cost.type === 'RETIRE_SELF') {
      retireUnit(state, registry, events, pe.sourceInstanceId);
    } else if (cost.type === 'PUT_HAND_TO_DAMAGE') {
      const eligible = player.hand.filter((id) => {
        if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
        return true;
      });
      const chosen = eligible.slice(0, cost.count);
      for (const id of chosen) {
        const idx = player.hand.indexOf(id);
        if (idx !== -1) player.hand.splice(idx, 1);
        const c = state.cards[id];
        c.zone = 'DAMAGE';
        c.faceUp = cost.faceUp !== false;
        player.damage.push(id);
        emit(state, events, 'DAMAGE_PLACED', pe.playerId, {
          cardInstanceId: id,
          damageCount: player.damage.length,
        });
        notifyCardPutToDamage(state, registry, pe.playerId);
      }
    } else if (cost.type === 'PUT_ALLY_RGS_TO_DAMAGE') {
      const eligible = getRearguardIds(state, pe.playerId).filter((id) => {
        if (cost.excludeSelf && id === pe.sourceInstanceId) return false;
        if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
        return true;
      });
      for (const id of eligible.slice(0, cost.count)) {
        const c = state.cards[id];
        if (c.circleId) {
          player.circles[c.circleId] = null;
          c.circleId = undefined;
        }
        c.zone = 'DAMAGE';
        c.orientation = 'STAND';
        c.faceUp = true;
        player.damage.push(id);
        state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== id);
        state.grantedAbilities = state.grantedAbilities.filter((g) => g.targetInstanceId !== id);
        emit(state, events, 'DAMAGE_PLACED', pe.playerId, {
          cardInstanceId: id,
          damageCount: player.damage.length,
        });
        notifyCardPutToDamage(state, registry, pe.playerId);
      }
    } else if (cost.type === 'PUT_ALLY_RGS_TO_BOTTOM_OF_DECK') {
      const eligible = getRearguardIds(state, pe.playerId).filter((id) => {
        if (cost.excludeSelf && id === pe.sourceInstanceId) return false;
        if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
        return true;
      });
      for (const id of eligible.slice(0, cost.count)) {
        const c = state.cards[id];
        if (c.circleId) {
          player.circles[c.circleId] = null;
          c.circleId = undefined;
        }
        c.zone = 'DECK';
        c.orientation = 'STAND';
        c.faceUp = false;
        player.deck.push(id);
        state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== id);
        state.grantedAbilities = state.grantedAbilities.filter((g) => g.targetInstanceId !== id);
      }
    } else if (cost.type === 'FLIP_SELF_FACEDOWN_IN_DAMAGE') {
      const c = state.cards[pe.sourceInstanceId];
      if (c && c.zone === 'DAMAGE') c.faceUp = false;
    } else if (cost.type === 'RETIRE_ALLY_RGS') {
      const validRgs = getRearguardIds(state, pe.playerId).filter((id) => {
        if (cost.excludeSelf && id === pe.sourceInstanceId) return false;
        const d = getCardDef(registry, state.cards[id]);
        if (cost.clan && d.clan !== cost.clan) return false;
        if (cost.minGrade !== undefined && d.grade < cost.minGrade) return false;
        return true;
      });
      if (validRgs.length === cost.count) {
        state.lastRetiredCostOriginalPower = 0;
        for (const id of validRgs) {
          state.lastRetiredCostOriginalPower += getCardDef(registry, state.cards[id]).basePower;
          retireUnit(state, registry, events, id);
        }
        continue;
      }
      pe.step = 'PAY_RETIRE_ALLY_RG';
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Retire ${cost.count} of your${cost.clan ? ` ${cost.clan}` : ''} Rear-guard(s)`,
        validCardIds: validRgs,
        min: cost.count,
        max: cost.count,
      };
      return;
    } else if (cost.type === 'REST_ALLY_RGS') {
      const validRgs = getRearguardIds(state, pe.playerId).filter((id) => {
        if (state.cards[id].orientation !== 'STAND') return false;
        if (cost.clan && getCardDef(registry, state.cards[id]).clan !== cost.clan) return false;
        return true;
      });
      if (validRgs.length === cost.count) {
        for (const id of validRgs) {
          state.cards[id].orientation = 'REST';
          notifyAllyRgRested(state, registry, pe.playerId, id);
        }
        continue;
      }
      pe.step = 'PAY_REST_ALLY_RG';
      state.prompt = {
        type: 'CHOOSE_CARD',
        playerId: pe.playerId,
        reason: `Rest ${cost.count} of your${cost.clan ? ` ${cost.clan}` : ''} Rear-guard(s)`,
        validCardIds: validRgs,
        min: cost.count,
        max: cost.count,
      };
      return;
    } else if (cost.type === 'DISCARD_HAND') {
      const validIds = player.hand.filter((id) => {
        const def = getCardDef(registry, state.cards[id]);
        if (cost.exactName && def.name !== cost.exactName) return false;
        if (cost.sameClan && def.clan !== sourceDef.clan) return false;
        if (cost.clan && def.clan !== cost.clan) return false;
        if (cost.grade !== undefined && def.grade !== cost.grade) return false;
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
        reason: `Discard ${cost.count} card(s)${
          cost.exactName
            ? ` named "${cost.exactName}"`
            : cost.grade !== undefined
              ? ` (Grade ${cost.grade}${cost.sameClan ? ` ${sourceDef.clan}` : ''})`
              : cost.sameClan
                ? ` (${sourceDef.clan})`
                : ''
        }`,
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
    const isLimitBreak = Boolean(
      pe.ability.conditions?.some((c) => c.type === 'DAMAGE_AT_LEAST' && c.count >= 4)
    );
    emit(state, events, 'ABILITY_ACTIVATED', pe.playerId, {
      sourceInstanceId: pe.sourceInstanceId,
      abilityId: pe.ability.id,
      description: pe.ability.description,
      isLimitBreak,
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
      } else if (eff.target === 'ATTACKER') {
        const atk = pe.context.attackerUnitId ?? state.battle?.attackerId;
        if (atk) targetId = atk;
      } else if (eff.target === 'BOOSTED_UNIT') {
        const boosted = pe.context.boostedUnitId ?? state.battle?.attackerId;
        if (boosted) targetId = boosted;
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
    } else if (eff.type === 'BUFF_ALLY_RGS') {
      const pool = eff.includeVanguard
        ? getFieldUnitIds(state, pe.playerId)
        : getRearguardIds(state, pe.playerId);
      const candidates = pool.filter((id) => {
        if (eff.excludeSelf && id === pe.sourceInstanceId) return false;
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.minGrade !== undefined && d.grade < eff.minGrade) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        return true;
      });
      if (candidates.length > 0) {
        if (candidates.length <= eff.maxCount) {
          for (const targetId of candidates) {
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
            if (eff.retireAtEnd && !state.endOfTurnRetire.includes(targetId)) {
              state.endOfTurnRetire.push(targetId);
            }
          }
          continue;
        }
        pe.step = 'SELECT_BUFF_TARGETS';
        pe.buffEffect = {
          stat: eff.stat,
          value: eff.value,
          duration: eff.duration,
          retireAtEnd: eff.retireAtEnd,
        };
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose up to ${eff.maxCount} ${eff.includeVanguard ? 'unit(s)' : 'Rear-guard(s)'} to get +${eff.value} ${eff.stat}`,
          validCardIds: candidates,
          min: 1,
          max: Math.min(eff.maxCount, candidates.length),
        };
        return;
      }
    } else if (eff.type === 'DRAW') {
      drawCards(state, events, pe.playerId, eff.count, registry);
    } else if (eff.type === 'EACH_PLAYER_DRAW') {
      drawCards(state, events, pe.playerId, eff.count, registry);
      drawCards(state, events, opponentOf(pe.playerId), eff.count, registry);
    } else if (eff.type === 'DRAW_AND_PUT_HAND_TO_BOTTOM') {
      drawCards(state, events, pe.playerId, eff.drawCount, registry);
      if (player.hand.length > 0 && eff.putCount > 0) {
        pe.step = 'SELECT_HAND_TO_BOTTOM';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.putCount} card(s) from your hand to put on the bottom of your deck`,
          validCardIds: [...player.hand],
          min: Math.min(eff.putCount, player.hand.length),
          max: Math.min(eff.putCount, player.hand.length),
        };
        return;
      }
    } else if (eff.type === 'DRAW_AND_PUT_HAND_TO_SOUL') {
      drawCards(state, events, pe.playerId, eff.drawCount, registry);
      if (player.hand.length > 0 && eff.putCount > 0) {
        pe.step = 'SELECT_HAND_TO_SOUL';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.putCount} card(s) from your hand to put into Soul`,
          validCardIds: [...player.hand],
          min: Math.min(eff.putCount, player.hand.length),
          max: Math.min(eff.putCount, player.hand.length),
        };
        return;
      }
    } else if (eff.type === 'DRAW_AND_RETURN_HAND_TO_DECK') {
      drawCards(state, events, pe.playerId, eff.drawCount, registry);
      if (player.hand.length > 0 && eff.returnCount > 0) {
        pe.step = 'SELECT_HAND_TO_DECK';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.returnCount} card(s) from your hand to return to your deck`,
          validCardIds: [...player.hand],
          min: Math.min(eff.returnCount, player.hand.length),
          max: Math.min(eff.returnCount, player.hand.length),
        };
        return;
      }
    } else if (eff.type === 'MILL_DECK') {
      for (let i = 0; i < eff.count; i++) {
        const top = player.deck.shift();
        if (!top) break;
        state.cards[top].zone = 'DROP';
        state.cards[top].faceUp = true;
        player.drop.push(top);
      }
    } else if (eff.type === 'SOUL_CHARGE') {
      for (let i = 0; i < eff.count; i++) {
        const top = player.deck.shift();
        if (!top) break;
        state.cards[top].zone = 'SOUL';
        state.cards[top].faceUp = true;
        player.soul.push(top);
        notifyCardPutToSoul(state, registry, pe.playerId);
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
    } else if (eff.type === 'COUNTER_CHARGE_ALL') {
      for (const dmgId of player.damage) {
        state.cards[dmgId].faceUp = true;
      }
    } else if (eff.type === 'REVEAL_TOP_RIDE_SAME_GRADE_OR_DROP') {
      const topId = player.deck.shift();
      const currentVg = getVanguard(state, pe.playerId);
      if (topId) {
        const topCard = state.cards[topId];
        const topDef = getCardDef(registry, topCard);
        const vgGrade = currentVg ? getEffectiveStats(state, registry, currentVg.instanceId).grade : -1;
        if (currentVg && topDef.clan === eff.clan && topDef.grade === vgGrade) {
          currentVg.zone = 'SOUL';
          currentVg.circleId = undefined;
          currentVg.orientation = 'STAND';
          player.soul.push(currentVg.instanceId);
          notifyCardPutToSoul(state, registry, pe.playerId);
          topCard.zone = 'VC';
          topCard.circleId = 'VC';
          topCard.orientation = 'STAND';
          topCard.faceUp = true;
          player.circles.VC = topId;
          emit(state, events, 'CARD_RODE', pe.playerId, {
            newVanguardId: topId,
            previousVanguardId: currentVg.instanceId,
            cardName: topDef.name,
            grade: topDef.grade,
          });
          queueAutoAbilities(state, registry, 'CARD_RODE_OVER_SELF', currentVg.instanceId, {
            newVanguardId: topId,
          });
          queueAutoAbilities(state, registry, 'UNIT_PLACED', topId);
        } else {
          topCard.zone = 'DROP';
          topCard.faceUp = true;
          player.drop.push(topId);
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
        notifyOtherAllyPlacedOnRc(state, registry, pe.playerId, selfCard.instanceId);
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
      const sourceCircle = state.cards[pe.sourceInstanceId]?.circleId;
      const pairedSameCol: Record<CircleId, RearguardCircleId> = {
        FL: 'BL',
        BL: 'FL',
        VC: 'BC',
        BC: 'BL',
        FR: 'BR',
        BR: 'FR',
      };
      const allRcCircles: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
      const validCircles = eff.sameColumn
        ? sourceCircle && !player.circles[pairedSameCol[sourceCircle]]
          ? [pairedSameCol[sourceCircle]]
          : []
        : eff.openOnly
          ? allRcCircles.filter((c) => !player.circles[c])
          : allRcCircles.filter((c) => !player.circles[c]).length > 0
            ? allRcCircles.filter((c) => !player.circles[c])
            : allRcCircles;
      const matchingIds = player.deck.filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (!eff.allowTrigger && d.triggerType) return false;
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.minGrade !== undefined && d.grade < eff.minGrade) return false;
        if (eff.exactName && d.name !== eff.exactName) return false;
        if (eff.exactNames && !eff.exactNames.includes(d.name)) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        if (eff.race && d.race !== eff.race) return false;
        if (eff.clan && d.clan !== eff.clan) return false;
        return true;
      });
      const callCount = eff.count ?? 1;
      const poolIds = callCount > 1 ? matchingIds : dedupeByCardDef(state, matchingIds);
      if (validCircles.length > 0 && poolIds.length > 0) {
        pe.pendingCallFromZone = 'DECK';
        pe.pendingCallSameColumn = eff.sameColumn;
        pe.pendingCallOpenOnly = eff.openOnly;
        pe.pendingCallAsRest = eff.asRest;
        pe.pendingCallBottomAtEnd = eff.bottomAtEnd;
        if (callCount > 1) {
          const maxPick = Math.min(callCount, poolIds.length, validCircles.length);
          pe.step = 'SELECT_CALL_CARD_FROM_DECK';
          state.prompt = {
            type: 'CHOOSE_CARD',
            playerId: pe.playerId,
            reason: `Choose up to ${maxPick} card(s) from your deck to call to RC`,
            validCardIds: poolIds,
            min: 0,
            max: maxPick,
          };
          return;
        }
        if (poolIds.length > 1) {
          pe.step = 'SELECT_CALL_CARD_FROM_DECK';
          state.prompt = {
            type: 'CHOOSE_CARD',
            playerId: pe.playerId,
            reason: `Choose a card from your deck to call to RC`,
            validCardIds: poolIds,
            min: 1,
            max: 1,
          };
          return;
        }
        const chosenCardId = poolIds[0];
        if (validCircles.length === 1) {
          finishCallToCircle(state, registry, events, pe.playerId, chosenCardId, 'DECK', validCircles[0], {
            asRest: eff.asRest,
            bottomAtEnd: eff.bottomAtEnd,
          });
        } else {
          pe.step = 'SELECT_CALL_CIRCLE';
          pe.pendingCallCardId = chosenCardId;
          state.prompt = {
            type: 'CHOOSE_CIRCLE',
            playerId: pe.playerId,
            reason: `Choose a Rear-guard circle to call ${getCardDef(registry, state.cards[chosenCardId]).name}`,
            validCircles,
          };
          return;
        }
      }
    } else if (eff.type === 'REVEAL_TOP_CALL_IF_CLAN') {
      const topId = player.deck[0];
      if (topId) {
        const topCard = state.cards[topId];
        const topDef = getCardDef(registry, topCard);
        const openCircles = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).filter(
          (c) => !player.circles[c]
        );
        const gradeOk =
          (eff.minGrade === undefined || topDef.grade >= eff.minGrade) &&
          (eff.maxGrade === undefined || topDef.grade <= eff.maxGrade);
        if (topDef.clan === eff.clan && gradeOk && openCircles.length > 0) {
          if (openCircles.length === 1) {
            player.deck.shift();
            topCard.zone = 'RC';
            topCard.circleId = openCircles[0];
            topCard.orientation = 'STAND';
            topCard.faceUp = true;
            player.circles[openCircles[0]] = topId;
            emit(state, events, 'UNIT_CALLED', pe.playerId, {
              cardInstanceId: topId,
              circleId: openCircles[0],
              cardName: topDef.name,
            });
            queueAutoAbilities(state, registry, 'UNIT_PLACED', topId);
            notifyOtherAllyPlacedOnRc(state, registry, pe.playerId, topId);
          } else {
            player.deck.shift();
            pe.step = 'SELECT_CALL_CIRCLE';
            pe.pendingCallCardId = topId;
            pe.pendingCallFromZone = undefined;
            state.prompt = {
              type: 'CHOOSE_CIRCLE',
              playerId: pe.playerId,
              reason: `Choose a Rear-guard circle to call ${topDef.name}`,
              validCircles: openCircles,
            };
            return;
          }
        } else {
          const shuf = shuffleArray(player.deck, state.rngState);
          state.rngState = shuf.nextState;
          player.deck = shuf.shuffled;
        }
      }
    } else if (eff.type === 'LOOK_TOP_AND_TOP_OR_BOTTOM') {
      const topId = player.deck[0];
      if (topId && eff.canBottom) {
        pe.step = 'SELECT_LOOK_TOP_BOTTOM_CHOICE';
        pe.lookedCardIds = [topId];
        state.prompt = {
          type: 'ABILITY_CONFIRM',
          playerId: pe.playerId,
          sourceInstanceId: pe.sourceInstanceId,
          abilityId: pe.ability.id,
          description: `Top card is "${getCardDef(registry, state.cards[topId]).name}". Put it on the BOTTOM of your deck? (Decline to keep on top)`,
        };
        return;
      }
    } else if (eff.type === 'LOOK_TOP_RIDE_AND_BOTTOM_REST') {
      const looked = player.deck.splice(0, Math.min(eff.count, player.deck.length));
      if (looked.length > 0) {
        const matchId = looked.find(
          (id) => getCardDef(registry, state.cards[id]).name === eff.exactName
        );
        pe.step = 'SELECT_LOOK_TOP_RIDE';
        pe.lookedCardIds = looked;
        if (matchId) {
          state.prompt = {
            type: 'CHOOSE_CARD',
            playerId: pe.playerId,
            reason: `Top ${looked.length} cards: select "${eff.exactName}" to Superior Ride (rest go to bottom)`,
            validCardIds: [matchId],
            displayCardIds: looked,
            min: 0,
            max: 1,
          };
        } else {
          state.prompt = {
            type: 'CHOOSE_CARD',
            playerId: pe.playerId,
            reason: `Top ${looked.length} cards: no "${eff.exactName}" found (all go to bottom of deck)`,
            validCardIds: [],
            displayCardIds: looked,
            min: 0,
            max: 0,
          };
        }
        return;
      }
    } else if (eff.type === 'LOOK_TOP_SEARCH_TO_HAND') {
      const looked = player.deck.splice(0, Math.min(eff.count, player.deck.length));
      const matches = looked.filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.exactName && d.name !== eff.exactName) return false;
        if (eff.exactNames && !eff.exactNames.includes(d.name)) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        if (eff.grade !== undefined && d.grade !== eff.grade) return false;
        if (eff.clan && d.clan !== eff.clan) return false;
        return true;
      });
      if (matches.length > 0) {
        pe.step = 'SELECT_LOOK_TOP_TO_HAND';
        pe.lookedCardIds = looked;
        pe.lookedRestToBottom = eff.restToBottom;
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose up to 1 card from top ${eff.count} to add to hand`,
          validCardIds: matches,
          min: 0,
          max: 1,
        };
        return;
      } else {
        player.deck.push(...looked);
        if (!eff.restToBottom) {
          const shuf = shuffleArray(player.deck, state.rngState);
          state.rngState = shuf.nextState;
          player.deck = shuf.shuffled;
        }
      }
    } else if (eff.type === 'LOOK_TOP_CALL_MULTIPLE') {
      const looked = player.deck.splice(0, Math.min(eff.count, player.deck.length));
      const matches = looked.filter((id) => getCardDef(registry, state.cards[id]).clan === eff.clan);
      if (matches.length > 0) {
        pe.step = 'SELECT_LOOK_TOP_CALL';
        pe.lookedCardIds = looked;
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose up to ${eff.maxCall} ${eff.clan} from top ${eff.count} to call to RC`,
          validCardIds: matches,
          min: 0,
          max: Math.min(eff.maxCall, matches.length),
        };
        return;
      } else {
        player.deck.push(...looked);
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
      }
    } else if (eff.type === 'SEARCH_DECK_TO_DROP') {
      const matchingIds = player.deck.filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return !eff.clan || d.clan === eff.clan;
      });
      const distinctIds = dedupeByCardDef(state, matchingIds);
      if (distinctIds.length > 0) {
        pe.step = 'SELECT_SEARCH_DECK_TO_DROP';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose a card from your deck to put into your Drop Zone`,
          validCardIds: distinctIds,
          min: 0,
          max: 1,
        };
        return;
      }
    } else if (eff.type === 'SUPERIOR_RIDE_SELF_FROM_HAND' || eff.type === 'SUPERIOR_RIDE_SELF_FROM_DROP') {
      const selfId = pe.sourceInstanceId;
      const currentVg = getVanguard(state, pe.playerId);
      if (currentVg) {
        if (eff.type === 'SUPERIOR_RIDE_SELF_FROM_HAND') {
          const idx = player.hand.indexOf(selfId);
          if (idx !== -1) player.hand.splice(idx, 1);
        } else {
          const idx = player.drop.indexOf(selfId);
          if (idx !== -1) player.drop.splice(idx, 1);
        }
        currentVg.zone = 'SOUL';
        currentVg.circleId = undefined;
        currentVg.orientation = 'STAND';
        player.soul.push(currentVg.instanceId);
        notifyCardPutToSoul(state, registry, pe.playerId);

        const newCard = state.cards[selfId];
        const newDef = getCardDef(registry, newCard);
        newCard.zone = 'VC';
        newCard.circleId = 'VC';
        newCard.orientation = 'STAND';
        newCard.faceUp = true;
        player.circles.VC = selfId;

        emit(state, events, 'CARD_RODE', pe.playerId, {
          newVanguardId: selfId,
          previousVanguardId: currentVg.instanceId,
          cardName: newDef.name,
          grade: newDef.grade,
        });
        queueAutoAbilities(state, registry, 'CARD_RODE_OVER_SELF', currentVg.instanceId, {
          newVanguardId: selfId,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', selfId);
        queueAllyVgPlaced(state, registry, pe.playerId, selfId);
      }
    } else if (eff.type === 'SUPERIOR_RIDE_FROM_DECK') {
      const foundId = player.deck.find(
        (id) => getCardDef(registry, state.cards[id]).name === eff.exactName
      );
      const currentVg = getVanguard(state, pe.playerId);
      if (foundId && currentVg) {
        player.deck = player.deck.filter((id) => id !== foundId);
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;

        // Move old VG to Soul
        currentVg.zone = 'SOUL';
        currentVg.circleId = undefined;
        currentVg.orientation = 'STAND';
        player.soul.push(currentVg.instanceId);
        notifyCardPutToSoul(state, registry, pe.playerId);

        // Place new VG on VC
        const newCard = state.cards[foundId];
        const newDef = getCardDef(registry, newCard);
        newCard.zone = 'VC';
        newCard.circleId = 'VC';
        newCard.orientation = 'STAND';
        newCard.faceUp = true;
        player.circles.VC = foundId;

        emit(state, events, 'CARD_RODE', pe.playerId, {
          newVanguardId: foundId,
          previousVanguardId: currentVg.instanceId,
          cardName: newDef.name,
          grade: newDef.grade,
        });
        queueAutoAbilities(state, registry, 'CARD_RODE_OVER_SELF', currentVg.instanceId, {
          newVanguardId: foundId,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', foundId);
        queueAllyVgPlaced(state, registry, pe.playerId, foundId);
      }
    } else if (eff.type === 'CALL_FROM_SOUL') {
      const allRc: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
      const openCircles = allRc.filter((c) => !player.circles[c]);
      const validCircles = openCircles.length > 0 ? openCircles : allRc;
      const matches = player.soul.filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.exactName && d.name !== eff.exactName) return false;
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        if (eff.excludeName && d.name === eff.excludeName) return false;
        return true;
      });
      const callCount = eff.count ?? 1;
      if (matches.length > 0) {
        pe.pendingCallFromZone = 'SOUL';
        pe.pendingCallAsRest = eff.asRest;
        pe.pendingCallBuffSelfByPower = eff.buffSelfByCalledPower;
        if (callCount > 1 || matches.length > 1) {
          pe.step = 'SELECT_CALL_CARD_FROM_SOUL';
          state.prompt = {
            type: 'CHOOSE_CARD',
            playerId: pe.playerId,
            reason: `Choose up to ${Math.min(callCount, matches.length)} card(s) from your Soul to call to RC`,
            validCardIds: matches,
            min: callCount > 1 ? 0 : 1,
            max: Math.min(callCount, matches.length),
          };
          return;
        }
        const foundId = matches[0];
        if (validCircles.length === 1) {
          finishCallToCircle(state, registry, events, pe.playerId, foundId, 'SOUL', validCircles[0], {
            asRest: eff.asRest,
            buffSourceId: eff.buffSelfByCalledPower ? pe.sourceInstanceId : undefined,
          });
        } else {
          pe.step = 'SELECT_CALL_CIRCLE';
          pe.pendingCallCardId = foundId;
          state.prompt = {
            type: 'CHOOSE_CIRCLE',
            playerId: pe.playerId,
            reason: `Choose a Rear-guard circle to call ${getCardDef(registry, state.cards[foundId]).name}`,
            validCircles,
          };
          return;
        }
      }
    } else if (eff.type === 'CALL_SELF_FROM_SOUL_TO_GC_REST') {
      const selfId = pe.sourceInstanceId;
      const sIdx = player.soul.indexOf(selfId);
      if (sIdx !== -1 && state.battle) {
        player.soul.splice(sIdx, 1);
        const c = state.cards[selfId];
        c.zone = 'GC';
        c.orientation = 'REST';
        c.faceUp = true;
        state.battle.guardIds.push(selfId);
        state.battle.lockedGuardIds = state.battle.lockedGuardIds ?? [];
        state.battle.lockedGuardIds.push(selfId);
        emit(state, events, 'GUARD_CALLED', pe.playerId, {
          cardInstanceId: selfId,
          shield: getEffectiveStats(state, registry, selfId).shield,
        });
      }
    } else if (eff.type === 'CALL_SELF_FROM_DROP_TO_RC') {
      const allRc: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
      const openCircles = allRc.filter((c) => !player.circles[c]);
      const validCircles = openCircles.length > 0 ? openCircles : allRc;
      if (player.drop.includes(pe.sourceInstanceId)) {
        if (validCircles.length === 1) {
          finishCallToCircle(state, registry, events, pe.playerId, pe.sourceInstanceId, 'DROP', validCircles[0]);
        } else {
          pe.step = 'SELECT_CALL_CIRCLE';
          pe.pendingCallCardId = pe.sourceInstanceId;
          pe.pendingCallFromZone = 'DROP';
          state.prompt = {
            type: 'CHOOSE_CIRCLE',
            playerId: pe.playerId,
            reason: `Choose a Rear-guard circle to call ${sourceDef.name} from Drop Zone`,
            validCircles,
          };
          return;
        }
      }
    } else if (eff.type === 'CALL_FROM_DROP_TO_RC') {
      const matches = player.drop.filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.excludeName && d.name === eff.excludeName) return false;
        return true;
      });
      if (matches.length > 0) {
        pe.step = 'SELECT_CALL_CARD_FROM_DROP';
        pe.pendingCallFromZone = 'DROP';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose up to ${Math.min(eff.count, matches.length)} card(s) from your Drop Zone to call to RC`,
          validCardIds: matches,
          min: eff.count > 1 ? 0 : 1,
          max: Math.min(eff.count, matches.length),
        };
        return;
      }
    } else if (eff.type === 'CALL_FROM_HAND_TO_RC') {
      const hasOpen =
        !eff.openOnly ||
        (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).some((c) => !player.circles[c]);
      const matches = player.hand.filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return !eff.clan || d.clan === eff.clan;
      });
      if (hasOpen && matches.length > 0) {
        pe.step = 'SELECT_CALL_CARD_FROM_HAND';
        pe.pendingCallFromZone = 'HAND';
        pe.pendingCallOpenOnly = eff.openOnly;
        pe.pendingCallReturnToHandAtEnd = eff.returnToHandAtEnd;
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose a card from your hand to call to RC`,
          validCardIds: matches,
          min: 0,
          max: 1,
        };
        return;
      }
    } else if (eff.type === 'CALL_REVEALED_CARD_TO_RC') {
      const revId = pe.context.revealedCardId;
      const openCircles = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).filter(
        (c) => !player.circles[c]
      );
      if (revId && player.hand.includes(revId) && openCircles.length > 0) {
        if (openCircles.length === 1) {
          finishCallToCircle(state, registry, events, pe.playerId, revId, 'HAND', openCircles[0]);
        } else {
          pe.step = 'SELECT_CALL_CIRCLE';
          pe.pendingCallCardId = revId;
          pe.pendingCallFromZone = 'HAND';
          state.prompt = {
            type: 'CHOOSE_CIRCLE',
            playerId: pe.playerId,
            reason: `Choose an open Rear-guard circle to call ${getCardDef(registry, state.cards[revId]).name}`,
            validCircles: openCircles,
          };
          return;
        }
      }
    } else if (eff.type === 'PUT_HAND_TO_SOUL') {
      const validIds = player.hand.filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        return true;
      });
      if (validIds.length === 1) {
        const id = validIds[0];
        const idx = player.hand.indexOf(id);
        if (idx !== -1) player.hand.splice(idx, 1);
        state.cards[id].zone = 'SOUL';
        state.cards[id].faceUp = true;
        player.soul.push(id);
        notifyCardPutToSoul(state, registry, pe.playerId);
      } else if (validIds.length > 1) {
        pe.step = 'SELECT_HAND_TO_SOUL';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose a${eff.clan ? ` ${eff.clan}` : ''} card from hand to put into Soul`,
          validCardIds: validIds,
          min: 1,
          max: 1,
        };
        return;
      }
    } else if (eff.type === 'SEARCH_DECK_TO_HAND') {
      const matches = (id: string) => {
        const d = getCardDef(registry, state.cards[id]);
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.exactName && d.name !== eff.exactName) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        if (eff.clan && d.clan !== eff.clan) return false;
        return true;
      };
      const distinctIds = dedupeByCardDef(state, player.deck.filter(matches));
      if (distinctIds.length > 1) {
        pe.step = 'SELECT_SEARCH_DECK_TO_HAND';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose a card from your deck to add to your hand`,
          validCardIds: distinctIds,
          min: 1,
          max: 1,
        };
        return;
      }
      const foundId = distinctIds[0];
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
    } else if (eff.type === 'PUT_SELF_FROM_DROP_TO_SOUL') {
      const dIdx = player.drop.indexOf(pe.sourceInstanceId);
      if (dIdx !== -1) {
        player.drop.splice(dIdx, 1);
        const c = state.cards[pe.sourceInstanceId];
        c.zone = 'SOUL';
        c.faceUp = true;
        player.soul.push(c.instanceId);
        notifyCardPutToSoul(state, registry, pe.playerId);
      }
    } else if (eff.type === 'RETURN_SELF_TO_DECK') {
      const c = state.cards[pe.sourceInstanceId];
      if (c && c.circleId) {
        player.circles[c.circleId] = null;
        c.circleId = undefined;
        c.zone = 'DECK';
        c.orientation = 'STAND';
        c.faceUp = false;
        player.deck.push(c.instanceId);
        state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== c.instanceId);
        state.grantedAbilities = state.grantedAbilities.filter(
          (g) => g.targetInstanceId !== c.instanceId
        );
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
      }
    } else if (eff.type === 'SCHEDULE_END_OF_TURN_DAMAGE') {
      state.endOfTurnSelfDamage.push({ playerId: pe.playerId, count: eff.count });
    } else if (eff.type === 'OPPONENT_RETIRE_OWN_RG') {
      const opp = opponentOf(pe.playerId);
      const oppRgs = getRearguardIds(state, opp);
      if (oppRgs.length > 0) {
        if (oppRgs.length <= eff.count) {
          for (const id of oppRgs) {
            retireUnit(state, registry, events, id, true);
          }
          continue;
        }
        pe.step = 'SELECT_OPPONENT_OWN_RETIRE';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: opp,
          reason: `Choose ${eff.count} of your Rear-guard(s) to retire`,
          validCardIds: oppRgs,
          min: eff.count,
          max: eff.count,
        };
        return;
      }
    } else if (eff.type === 'STIL_VAMPIR_SWAP') {
      const opp = opponentOf(pe.playerId);
      const oppRgs = getRearguardIds(state, opp);
      if (oppRgs.length > 0) {
        if (oppRgs.length === 1) {
          const rgId = oppRgs[0];
          const oppPlayer = state.players[opp];
          const oppVg = getVanguard(state, opp);
          const rgCard = state.cards[rgId];
          if (rgCard.circleId) oppPlayer.circles[rgCard.circleId] = null;
          if (oppVg) {
            oppVg.zone = 'SOUL';
            oppVg.circleId = undefined;
            oppVg.orientation = 'STAND';
            oppPlayer.soul.push(oppVg.instanceId);
          }
          rgCard.zone = 'VC';
          rgCard.circleId = 'VC';
          rgCard.orientation = 'STAND';
          rgCard.faceUp = true;
          oppPlayer.circles.VC = rgId;
          if (!state.endOfTurnForcedRideFromSoul.includes(opp)) {
            state.endOfTurnForcedRideFromSoul.push(opp);
          }
          continue;
        }
        pe.step = 'SELECT_STIL_VAMPIR_TARGET';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose an opponent's Rear-guard to put on their Vanguard circle`,
          validCardIds: oppRgs,
          min: 1,
          max: 1,
        };
        return;
      }
    } else if (eff.type === 'GRANT_TEMP_ABILITY') {
      const targetId = eff.targetAllyName
        ? getFieldUnitIds(state, pe.playerId).find(
            (id) => getCardDef(registry, state.cards[id]).name === eff.targetAllyName
          ) ?? pe.sourceInstanceId
        : pe.sourceInstanceId;
      state.grantedAbilities.push({
        id: `ga${state.eventSeq}_${state.grantedAbilities.length + 1}`,
        targetInstanceId: targetId,
        ability: eff.ability,
        duration: eff.duration,
      });
    } else if (eff.type === 'SCHEDULE_RETURN_SELF_TO_DECK_AT_END') {
      if (!state.endOfTurnReturnToDeck.includes(pe.sourceInstanceId)) {
        state.endOfTurnReturnToDeck.push(pe.sourceInstanceId);
      }
    } else if (eff.type === 'SCHEDULE_RETURN_SELF_TO_DECK_AT_CLOSE') {
      if (!state.closeStepReturnToDeck.includes(pe.sourceInstanceId)) {
        state.closeStepReturnToDeck.push(pe.sourceInstanceId);
      }
    } else if (eff.type === 'STAND_ALL_UNITS') {
      for (const uId of getFieldUnitIds(state, pe.playerId)) {
        if (state.cards[uId].orientation === 'REST') {
          state.cards[uId].orientation = 'STAND';
          emit(state, events, 'UNIT_STOOD', pe.playerId, { cardInstanceId: uId });
          queueAutoAbilities(state, registry, 'UNIT_STOOD', uId);
        }
      }
    } else if (eff.type === 'STAND_SAME_COLUMN_ALL') {
      const srcCircle = state.cards[pe.sourceInstanceId]?.circleId;
      const colCircles: CircleId[] =
        srcCircle === 'VC' || srcCircle === 'BC'
          ? ['VC', 'BC']
          : srcCircle === 'FL' || srcCircle === 'BL'
            ? ['FL', 'BL']
            : srcCircle === 'FR' || srcCircle === 'BR'
              ? ['FR', 'BR']
              : [];
      for (const c of colCircles) {
        const uId = player.circles[c];
        if (uId && state.cards[uId].orientation === 'REST') {
          state.cards[uId].orientation = 'STAND';
          emit(state, events, 'UNIT_STOOD', pe.playerId, { cardInstanceId: uId });
          queueAutoAbilities(state, registry, 'UNIT_STOOD', uId);
        }
      }
    } else if (eff.type === 'RETURN_SELF_FROM_DROP_TO_HAND') {
      const idx = player.drop.indexOf(pe.sourceInstanceId);
      if (idx !== -1) {
        player.drop.splice(idx, 1);
        const c = state.cards[pe.sourceInstanceId];
        c.zone = 'HAND';
        c.faceUp = true;
        player.hand.push(pe.sourceInstanceId);
        emit(state, events, 'CARD_DRAWN', pe.playerId, { cardInstanceId: pe.sourceInstanceId });
      }
    } else if (eff.type === 'RETURN_SELF_TO_HAND') {
      returnRgToHand(state, registry, events, pe.sourceInstanceId);
    } else if (eff.type === 'RETURN_ALL_CLAN_RGS_TO_HAND') {
      const rgs = getRearguardIds(state, pe.playerId).filter(
        (id) => getCardDef(registry, state.cards[id]).clan === eff.clan
      );
      for (const id of rgs) {
        returnRgToHand(state, registry, events, id);
      }
    } else if (eff.type === 'RETURN_ALLY_RG_TO_HAND') {
      const candidates = getRearguardIds(state, pe.playerId).filter((id) => {
        if (eff.excludeSelf && id === pe.sourceInstanceId) return false;
        if (eff.clan && getCardDef(registry, state.cards[id]).clan !== eff.clan) return false;
        return true;
      });
      if (candidates.length > 0) {
        if (candidates.length <= eff.count) {
          for (const id of candidates) returnRgToHand(state, registry, events, id);
          continue;
        }
        pe.step = 'SELECT_RETURN_ALLY_RG_TO_HAND';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.count} Rear-guard(s) to return to hand`,
          validCardIds: candidates,
          min: 1,
          max: Math.min(eff.count, candidates.length),
        };
        return;
      }
    } else if (eff.type === 'PUT_ALL_NAME_CONTAINS_RGS_TO_SOUL') {
      const sub = eff.substring.toLowerCase();
      const rgs = getRearguardIds(state, pe.playerId).filter((id) =>
        getCardDef(registry, state.cards[id]).name.toLowerCase().includes(sub)
      );
      for (const id of rgs) {
        const c = state.cards[id];
        if (c.circleId) {
          player.circles[c.circleId] = null;
          c.circleId = undefined;
        }
        c.zone = 'SOUL';
        c.orientation = 'STAND';
        c.faceUp = true;
        player.soul.push(id);
        state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== id);
        state.grantedAbilities = state.grantedAbilities.filter((g) => g.targetInstanceId !== id);
        notifyCardPutToSoul(state, registry, pe.playerId);
      }
    } else if (eff.type === 'RETIRE_ALLY_RG') {
      const rgs = getRearguardIds(state, pe.playerId).filter(
        (id) => !eff.clan || getCardDef(registry, state.cards[id]).clan === eff.clan
      );
      if (rgs.length > 0) {
        if (rgs.length <= eff.count) {
          for (const id of rgs) retireUnit(state, registry, events, id);
          continue;
        }
        pe.step = 'SELECT_RETIRE_ALLY_RG';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.count} of your Rear-guard(s) to retire`,
          validCardIds: rgs,
          min: Math.min(eff.count, rgs.length),
          max: Math.min(eff.count, rgs.length),
        };
        return;
      }
    } else if (eff.type === 'PUT_OPPONENT_RGS_TO_SOUL') {
      const opp = opponentOf(pe.playerId);
      const oppPlayer = state.players[opp];
      const targets = getRearguardIds(state, opp).filter(
        (id) => eff.maxGrade === undefined || getEffectiveStats(state, registry, id).grade <= eff.maxGrade
      );
      for (const id of targets) {
        const c = state.cards[id];
        if (c.circleId) {
          oppPlayer.circles[c.circleId] = null;
          c.circleId = undefined;
        }
        c.zone = 'SOUL';
        c.orientation = 'STAND';
        c.faceUp = true;
        oppPlayer.soul.push(id);
        state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== id);
        state.grantedAbilities = state.grantedAbilities.filter((g) => g.targetInstanceId !== id);
      }
    } else if (eff.type === 'OPPONENT_DISCARD_HAND') {
      const opp = opponentOf(pe.playerId);
      const oppPlayer = state.players[opp];
      if (oppPlayer.hand.length > 0) {
        if (oppPlayer.hand.length <= eff.count) {
          for (const id of [...oppPlayer.hand]) {
            oppPlayer.hand = oppPlayer.hand.filter((x) => x !== id);
            state.cards[id].zone = 'DROP';
            state.cards[id].faceUp = true;
            oppPlayer.drop.push(id);
          }
          continue;
        }
        pe.step = 'SELECT_OPPONENT_DISCARD';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: opp,
          reason: `Choose ${eff.count} card(s) from your hand to discard`,
          validCardIds: [...oppPlayer.hand],
          min: Math.min(eff.count, oppPlayer.hand.length),
          max: Math.min(eff.count, oppPlayer.hand.length),
        };
        return;
      }
    } else if (eff.type === 'BIND_OPPONENT_HAND_RANDOM_UNTIL_END') {
      const opp = opponentOf(pe.playerId);
      const oppPlayer = state.players[opp];
      for (let i = 0; i < eff.count && oppPlayer.hand.length > 0; i++) {
        const roll = nextRandom(state.rngState);
        state.rngState = roll.nextState;
        const idx = Math.floor(roll.value * oppPlayer.hand.length);
        const cardId = oppPlayer.hand.splice(idx, 1)[0];
        state.cards[cardId].zone = 'BIND';
        state.cards[cardId].faceUp = false;
        oppPlayer.bind.push(cardId);
        state.endOfTurnReturnBoundToHand.push({ playerId: opp, cardId });
      }
    } else if (eff.type === 'ZANBAKU_RIDE_RESTRICT') {
      const opp = opponentOf(pe.playerId);
      const oppPlayer = state.players[opp];
      if (oppPlayer.hand.length === 0) {
        if (!state.cannotNormalRideThisTurn.includes(opp)) {
          state.cannotNormalRideThisTurn.push(opp);
        }
      } else {
        pe.step = 'SELECT_ZANBAKU_DISCARD';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: opp,
          reason: `Discard 1 card to allow Normal Ride this turn, or select 0 to skip (ZANBAKU)`,
          validCardIds: [...oppPlayer.hand],
          min: 0,
          max: 1,
        };
        return;
      }
    } else if (eff.type === 'REST_OPPONENT_RG') {
      const opp = opponentOf(pe.playerId);
      const targets = getRearguardIds(state, opp).filter((id) => {
        if (state.cards[id].orientation !== 'STAND') return false;
        if (eff.maxGrade !== undefined && getEffectiveStats(state, registry, id).grade > eff.maxGrade) return false;
        return true;
      });
      if (targets.length > 0) {
        if (targets.length <= eff.count) {
          for (const id of targets) state.cards[id].orientation = 'REST';
          continue;
        }
        pe.step = 'SELECT_REST_OPPONENT_RG';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.count} of your opponent's Rear-guard(s) to Rest`,
          validCardIds: targets,
          min: 1,
          max: Math.min(eff.count, targets.length),
        };
        return;
      }
    } else if (eff.type === 'STUN_OPPONENT_RG') {
      const opp = opponentOf(pe.playerId);
      const targets = getRearguardIds(state, opp);
      if (targets.length > 0) {
        if (eff.all || targets.length <= eff.count) {
          for (const targetId of targets) {
            state.modifiers.push({
              id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
              sourceInstanceId: pe.sourceInstanceId,
              targetInstanceId: targetId,
              stat: 'CANNOT_STAND_NEXT_STAND_PHASE',
              value: true,
              duration: 'PERMANENT',
            });
          }
          continue;
        }
        pe.step = 'SELECT_STUN_OPPONENT_RG';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.count} of your opponent's Rear-guard(s) (cannot Stand next Stand Phase)`,
          validCardIds: targets,
          min: 1,
          max: Math.min(eff.count, targets.length),
        };
        return;
      }
    } else if (eff.type === 'DISABLE_OPPONENT_RG_INTERCEPT') {
      const opp = opponentOf(pe.playerId);
      const targets = getRearguardIds(state, opp);
      if (targets.length > 0) {
        if (targets.length <= eff.count) {
          for (const targetId of targets) {
            state.modifiers.push({
              id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
              sourceInstanceId: pe.sourceInstanceId,
              targetInstanceId: targetId,
              stat: 'CANNOT_INTERCEPT_SELF',
              value: true,
              duration: eff.duration,
            });
          }
          continue;
        }
        pe.step = 'SELECT_DISABLE_INTERCEPT_TARGET';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.count} of your opponent's Rear-guard(s) (cannot Intercept until end of turn)`,
          validCardIds: targets,
          min: 1,
          max: Math.min(eff.count, targets.length),
        };
        return;
      }
    } else if (eff.type === 'SELF_DAMAGE_TEMP_FACEDOWN') {
      const owner = state.players[pe.playerId];
      const topId = owner.deck.shift();
      if (topId) {
        const card = state.cards[topId];
        card.zone = 'DAMAGE';
        card.faceUp = false;
        owner.damage.push(topId);
        emit(state, events, 'DAMAGE_PLACED', pe.playerId, {
          cardInstanceId: topId,
          damageCount: owner.damage.length,
        });
        state.endOfTurnReturnDamageToDeck.push({ playerId: pe.playerId, count: 1 });
        if (checkRuleActions(state, events)) return;
      }
    } else if (eff.type === 'RETIRE_SELF') {
      const selfCard = state.cards[pe.sourceInstanceId];
      if (selfCard && selfCard.circleId) {
        retireUnit(state, registry, events, pe.sourceInstanceId, false);
      }
    } else if (eff.type === 'LOOK_TOP_RIDE_CLAN_GRADE') {
      const owner = state.players[pe.playerId];
      const top = owner.deck.slice(0, eff.count);
      const matchId = top.find((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return d.clan === eff.clan && d.grade === eff.grade;
      });
      if (matchId) {
        const idx = owner.deck.indexOf(matchId);
        if (idx !== -1) owner.deck.splice(idx, 1);
        const oldVg = getVanguard(state, pe.playerId);
        if (oldVg) {
          oldVg.zone = 'SOUL';
          oldVg.circleId = undefined;
          oldVg.orientation = 'STAND';
          owner.soul.push(oldVg.instanceId);
        }
        const newVg = state.cards[matchId];
        newVg.zone = 'VC';
        newVg.circleId = 'VC';
        newVg.orientation = 'STAND';
        newVg.faceUp = true;
        owner.circles.VC = matchId;
        emit(state, events, 'CARD_RODE', pe.playerId, {
          cardInstanceId: matchId,
          cardName: getCardDef(registry, newVg).name,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', matchId);
        queueAllyVgPlaced(state, registry, pe.playerId, matchId);
      }
      const shuf = shuffleArray(owner.deck, state.rngState);
      state.rngState = shuf.nextState;
      owner.deck = shuf.shuffled;
    } else if (eff.type === 'BIND_ALL_OPPONENT_RGS_TEMP_RETURN_4') {
      const opp = opponentOf(pe.playerId);
      const oppPlayer = state.players[opp];
      const oppRgs = getRearguardIds(state, opp);
      const boundIds: string[] = [];
      for (const rgId of oppRgs) {
        const c = state.cards[rgId];
        if (!c || !c.circleId) continue;
        oppPlayer.circles[c.circleId] = null;
        c.circleId = undefined;
        c.zone = 'BIND';
        c.orientation = 'STAND';
        c.faceUp = true;
        oppPlayer.bind.push(rgId);
        boundIds.push(rgId);
      }
      if (boundIds.length > 0) {
        state.endOfTurnReturnBoundOpponentRgs.push({ playerId: opp, cardIds: boundIds });
      }
    } else if (eff.type === 'SEARCH_DECK_TO_SOUL') {
      const owner = state.players[pe.playerId];
      const count = eff.count ?? 1;
      for (let i = 0; i < count; i++) {
        const matchId = owner.deck.find((id) => {
          const d = getCardDef(registry, state.cards[id]);
          if (eff.clan && d.clan !== eff.clan) return false;
          if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
          return true;
        });
        if (!matchId) break;
        owner.deck.splice(owner.deck.indexOf(matchId), 1);
        state.cards[matchId].zone = 'SOUL';
        state.cards[matchId].faceUp = true;
        owner.soul.push(matchId);
      }
      const shuf = shuffleArray(owner.deck, state.rngState);
      state.rngState = shuf.nextState;
      owner.deck = shuf.shuffled;
    } else if (eff.type === 'SEARCH_DECK_SAME_NAME_AS_ALLY_RG_TO_SOUL') {
      const owner = state.players[pe.playerId];
      const rgs = getRearguardIds(state, pe.playerId).filter(
        (id) => getCardDef(registry, state.cards[id]).clan === eff.clan
      );
      if (rgs.length > 0) {
        // Pick the ally RG that has the most copies remaining in deck
        let bestName = getCardDef(registry, state.cards[rgs[0]]).name;
        let bestCopies = -1;
        for (const rgId of rgs) {
          const n = getCardDef(registry, state.cards[rgId]).name;
          const copies = owner.deck.filter((id) => getCardDef(registry, state.cards[id]).name === n).length;
          if (copies > bestCopies) {
            bestCopies = copies;
            bestName = n;
          }
        }
        let moved = 0;
        for (let i = owner.deck.length - 1; i >= 0 && moved < eff.count; i--) {
          const id = owner.deck[i];
          if (getCardDef(registry, state.cards[id]).name === bestName) {
            owner.deck.splice(i, 1);
            state.cards[id].zone = 'SOUL';
            state.cards[id].faceUp = true;
            owner.soul.push(id);
            moved++;
          }
        }
        const shuf = shuffleArray(owner.deck, state.rngState);
        state.rngState = shuf.nextState;
        owner.deck = shuf.shuffled;
      }
    } else if (eff.type === 'POWER_PER_SOUL_CLAN_ONCE') {
      const owner = state.players[pe.playerId];
      const count = owner.soul.filter(
        (id) => state.cards[id] && getCardDef(registry, state.cards[id]).clan === eff.clan
      ).length;
      if (count > 0) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: pe.sourceInstanceId,
          stat: 'POWER',
          value: count * eff.powerPerCard,
          duration: eff.duration,
        });
      }
    } else if (eff.type === 'SUPERIOR_RIDE_FROM_DECK_NAME_CONTAINS') {
      const owner = state.players[pe.playerId];
      const matchId = owner.deck.find((id) => {
        const d = getCardDef(registry, state.cards[id]);
        return d.grade === eff.grade && d.name.includes(eff.substring);
      });
      if (matchId) {
        owner.deck.splice(owner.deck.indexOf(matchId), 1);
        const oldVg = getVanguard(state, pe.playerId);
        if (oldVg) {
          oldVg.zone = 'SOUL';
          oldVg.circleId = undefined;
          oldVg.orientation = 'STAND';
          owner.soul.push(oldVg.instanceId);
        }
        const newVg = state.cards[matchId];
        newVg.zone = 'VC';
        newVg.circleId = 'VC';
        newVg.orientation = 'STAND';
        newVg.faceUp = true;
        owner.circles.VC = matchId;
        emit(state, events, 'CARD_RODE', pe.playerId, {
          cardInstanceId: matchId,
          cardName: getCardDef(registry, newVg).name,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', matchId);
        queueAllyVgPlaced(state, registry, pe.playerId, matchId);
      }
      const shuf = shuffleArray(owner.deck, state.rngState);
      state.rngState = shuf.nextState;
      owner.deck = shuf.shuffled;
    } else if (eff.type === 'ADD_MODIFIER_OPPONENT_VG') {
      const oppVg = getVanguard(state, opponentOf(pe.playerId));
      if (oppVg) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: oppVg.instanceId,
          stat: eff.stat,
          value: eff.value,
          duration: eff.duration,
        });
      }
    } else if (eff.type === 'DEBUFF_OPPONENT_VG_PER_ALLY_RG') {
      const oppVg = getVanguard(state, opponentOf(pe.playerId));
      const rgCount = getRearguardIds(state, pe.playerId).filter(
        (id) => getCardDef(registry, state.cards[id]).clan === eff.clan
      ).length;
      if (oppVg && rgCount > 0) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: oppVg.instanceId,
          stat: 'POWER',
          value: -rgCount * eff.powerPerRg,
          duration: eff.duration,
        });
      }
    } else if (eff.type === 'RETIRE_OPPONENT_RGS_MAX_POWER') {
      const opp = opponentOf(pe.playerId);
      for (const rgId of getRearguardIds(state, opp)) {
        if (getEffectiveStats(state, registry, rgId).power <= eff.maxPower) {
          retireUnit(state, registry, events, rgId, true);
        }
      }
    } else if (eff.type === 'LOOK_TOP_TO_DROP') {
      const owner = state.players[pe.playerId];
      const top = owner.deck.slice(0, eff.count);
      const matchId = top.find((id) => getCardDef(registry, state.cards[id]).clan === eff.clan);
      if (matchId) {
        owner.deck.splice(owner.deck.indexOf(matchId), 1);
        state.cards[matchId].zone = 'DROP';
        state.cards[matchId].faceUp = true;
        owner.drop.push(matchId);
      }
      const shuf = shuffleArray(owner.deck, state.rngState);
      state.rngState = shuf.nextState;
      owner.deck = shuf.shuffled;
    } else if (eff.type === 'LOOK_TOP_TO_SOUL') {
      const owner = state.players[pe.playerId];
      const top = owner.deck.slice(0, eff.count);
      const matchId = top.find((id) => getCardDef(registry, state.cards[id]).clan === eff.clan);
      if (matchId) {
        owner.deck.splice(owner.deck.indexOf(matchId), 1);
        state.cards[matchId].zone = 'SOUL';
        state.cards[matchId].faceUp = true;
        owner.soul.push(matchId);
      }
      const shuf = shuffleArray(owner.deck, state.rngState);
      state.rngState = shuf.nextState;
      owner.deck = shuf.shuffled;
    } else if (eff.type === 'SUPERIOR_RIDE_FROM_DROP_AND_LOCK_NORMAL_RIDE') {
      const owner = state.players[pe.playerId];
      const matchId = owner.drop.find((id) => getCardDef(registry, state.cards[id]).name === eff.exactName);
      if (matchId) {
        owner.drop.splice(owner.drop.indexOf(matchId), 1);
        const oldVg = getVanguard(state, pe.playerId);
        if (oldVg) {
          oldVg.zone = 'SOUL';
          oldVg.circleId = undefined;
          oldVg.orientation = 'STAND';
          owner.soul.push(oldVg.instanceId);
        }
        const newVg = state.cards[matchId];
        newVg.zone = 'VC';
        newVg.circleId = 'VC';
        newVg.orientation = 'STAND';
        newVg.faceUp = true;
        owner.circles.VC = matchId;
        if (!state.cannotNormalRideThisTurn.includes(pe.playerId)) {
          state.cannotNormalRideThisTurn.push(pe.playerId);
        }
        emit(state, events, 'CARD_RODE', pe.playerId, {
          cardInstanceId: matchId,
          cardName: getCardDef(registry, newVg).name,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', matchId);
        queueAllyVgPlaced(state, registry, pe.playerId, matchId);
      }
    } else if (eff.type === 'CALL_SELF_FROM_SOUL_TO_RC') {
      const owner = state.players[pe.playerId];
      const idx = owner.soul.indexOf(pe.sourceInstanceId);
      if (idx !== -1) {
        const targetCircle: RearguardCircleId = eff.sameColumnAsVg
          ? 'BC'
          : (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).find((c) => !owner.circles[c]) ?? 'BL';
        owner.soul.splice(idx, 1);
        finishCallToCircle(state, registry, events, pe.playerId, pe.sourceInstanceId, 'SOUL', targetCircle);
      }
    } else if (eff.type === 'CALL_SELF_FROM_DROP_SAME_COLUMN_AS_VG') {
      const owner = state.players[pe.playerId];
      const idx = owner.drop.indexOf(pe.sourceInstanceId);
      if (idx !== -1) {
        owner.drop.splice(idx, 1);
        finishCallToCircle(state, registry, events, pe.playerId, pe.sourceInstanceId, 'DROP', 'BC');
      }
    } else if (eff.type === 'SUPERIOR_RIDE_SELF_FROM_BIND') {
      const owner = state.players[pe.playerId];
      const idx = owner.bind.indexOf(pe.sourceInstanceId);
      if (idx !== -1) {
        owner.bind.splice(idx, 1);
        const oldVg = getVanguard(state, pe.playerId);
        if (oldVg) {
          oldVg.zone = 'SOUL';
          oldVg.circleId = undefined;
          oldVg.orientation = 'STAND';
          owner.soul.push(oldVg.instanceId);
        }
        const newVg = state.cards[pe.sourceInstanceId];
        newVg.zone = 'VC';
        newVg.circleId = 'VC';
        newVg.orientation = 'STAND';
        newVg.faceUp = true;
        owner.circles.VC = pe.sourceInstanceId;
        emit(state, events, 'CARD_RODE', pe.playerId, {
          cardInstanceId: pe.sourceInstanceId,
          cardName: getCardDef(registry, newVg).name,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', pe.sourceInstanceId);
        queueAllyVgPlaced(state, registry, pe.playerId, pe.sourceInstanceId);
      }
    } else if (eff.type === 'BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER') {
      const rgs = getRearguardIds(state, pe.playerId).filter((id) => {
        if (eff.excludeSelf && id === pe.sourceInstanceId) return false;
        return getCardDef(registry, state.cards[id]).clan === eff.clan;
      });
      for (const rgId of rgs.slice(0, eff.maxCount)) {
        if (eff.standFirst && state.cards[rgId].orientation === 'REST') {
          state.cards[rgId].orientation = 'STAND';
          emit(state, events, 'UNIT_STOOD', pe.playerId, { cardInstanceId: rgId });
          queueAutoAbilities(state, registry, 'UNIT_STOOD', rgId);
        }
        if (eff.power) {
          state.modifiers.push({
            id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: rgId,
            stat: 'POWER',
            value: eff.power,
            duration: 'UNTIL_END_OF_TURN',
          });
        }
        if (eff.critical) {
          state.modifiers.push({
            id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: rgId,
            stat: 'CRITICAL',
            value: eff.critical,
            duration: 'UNTIL_END_OF_TURN',
          });
        }
        if (eff.retireAtEnd && !state.endOfTurnRetire.includes(rgId)) {
          state.endOfTurnRetire.push(rgId);
        }
        if (eff.grantedEndAbility) {
          state.grantedAbilities.push({
            id: `ga_${state.eventSeq}_${state.grantedAbilities.length + 1}`,
            targetInstanceId: rgId,
            ability: eff.grantedEndAbility,
            duration: 'UNTIL_END_OF_TURN',
          });
        }
      }
    } else if (eff.type === 'RETURN_RETIRED_UNIT_TO_HAND') {
      const retId = pe.context.retiredUnitId;
      const owner = state.players[pe.playerId];
      if (retId && owner.drop.includes(retId)) {
        owner.drop.splice(owner.drop.indexOf(retId), 1);
        state.cards[retId].zone = 'HAND';
        state.cards[retId].faceUp = true;
        owner.hand.push(retId);
      }
    } else if (eff.type === 'CALL_RETIRED_UNIT_TO_OPEN_RC') {
      const retId = pe.context.retiredUnitId;
      const owner = state.players[pe.playerId];
      const openCircle = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).find(
        (c) => !owner.circles[c]
      );
      if (retId && openCircle && owner.drop.includes(retId)) {
        owner.drop.splice(owner.drop.indexOf(retId), 1);
        finishCallToCircle(state, registry, events, pe.playerId, retId, 'DROP', openCircle);
      }
    } else if (eff.type === 'SUPERIOR_CALL_SAME_NAME_AS_ALLY_RG') {
      const owner = state.players[pe.playerId];
      const rgs = getRearguardIds(state, pe.playerId).filter((id) => {
        const d = getCardDef(registry, state.cards[id]);
        if (d.clan !== eff.clan) return false;
        if (eff.minGrade !== undefined && d.grade < eff.minGrade) return false;
        if (eff.excludeName && d.name === eff.excludeName) return false;
        return true;
      });
      const targetRg = rgs.find((rgId) => {
        const n = getCardDef(registry, state.cards[rgId]).name;
        return owner.deck.some((id) => getCardDef(registry, state.cards[id]).name === n);
      });
      if (targetRg) {
        const n = getCardDef(registry, state.cards[targetRg]).name;
        const deckId = owner.deck.find((id) => getCardDef(registry, state.cards[id]).name === n);
        const openCircle = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).find(
          (c) => !owner.circles[c]
        ) ?? 'FL';
        if (deckId) {
          owner.deck.splice(owner.deck.indexOf(deckId), 1);
          finishCallToCircle(state, registry, events, pe.playerId, deckId, 'DECK', openCircle, { skipShuffle: true });
          if (eff.bottomAtEnd && !state.endOfTurnReturnToBottom.includes(deckId)) {
            state.endOfTurnReturnToBottom.push(deckId);
          }
        }
      }
      const shuf = shuffleArray(owner.deck, state.rngState);
      state.rngState = shuf.nextState;
      owner.deck = shuf.shuffled;
    } else if (eff.type === 'LOOK_TOP_CALL_NAME_CONTAINS') {
      const owner = state.players[pe.playerId];
      const top = owner.deck.slice(0, eff.count);
      const matchId = top.find((id) => getCardDef(registry, state.cards[id]).name.includes(eff.substring));
      if (matchId) {
        owner.deck.splice(owner.deck.indexOf(matchId), 1);
        const openCircle = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).find(
          (c) => !owner.circles[c]
        ) ?? 'FL';
        finishCallToCircle(state, registry, events, pe.playerId, matchId, 'DECK', openCircle, { skipShuffle: true });
        if (eff.buffPower) {
          state.modifiers.push({
            id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: matchId,
            stat: 'POWER',
            value: eff.buffPower,
            duration: 'UNTIL_END_OF_TURN',
          });
        }
      }
      const shuf = shuffleArray(owner.deck, state.rngState);
      state.rngState = shuf.nextState;
      owner.deck = shuf.shuffled;
    } else if (eff.type === 'STAND_ALL_ALLY_RGS_AND_CRIT_IF_4') {
      let stoodCount = 0;
      for (const rgId of getRearguardIds(state, pe.playerId)) {
        if (getCardDef(registry, state.cards[rgId]).clan !== eff.clan) continue;
        if (state.cards[rgId].orientation === 'REST') {
          state.cards[rgId].orientation = 'STAND';
          emit(state, events, 'UNIT_STOOD', pe.playerId, { cardInstanceId: rgId });
          queueAutoAbilities(state, registry, 'UNIT_STOOD', rgId);
          stoodCount++;
        }
      }
      if (stoodCount >= 4) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: pe.sourceInstanceId,
          stat: 'CRITICAL',
          value: 1,
          duration: 'UNTIL_END_OF_TURN',
        });
      }
    } else if (eff.type === 'DRAW_AND_DISCARD') {
      const owner = state.players[pe.playerId];
      for (let i = 0; i < eff.drawCount; i++) {
        const top = owner.deck.shift();
        if (!top) break;
        state.cards[top].zone = 'HAND';
        state.cards[top].faceUp = true;
        owner.hand.push(top);
        emit(state, events, 'CARD_DRAWN', pe.playerId, { cardInstanceId: top });
      }
      for (let i = 0; i < eff.discardCount && owner.hand.length > 0; i++) {
        const disc = owner.hand.pop()!;
        state.cards[disc].zone = 'DROP';
        state.cards[disc].faceUp = true;
        owner.drop.push(disc);
      }
    } else if (eff.type === 'LUQUIER_CALL_0_1_2_3') {
      const owner = state.players[pe.playerId];
      const circles: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
      let cIdx = 0;
      for (const grade of [3, 2, 1, 0]) {
        const matchId = owner.soul.find((id) => {
          const d = getCardDef(registry, state.cards[id]);
          return d.clan === eff.clan && d.grade === grade;
        });
        if (!matchId || cIdx >= circles.length) continue;
        owner.soul.splice(owner.soul.indexOf(matchId), 1);
        finishCallToCircle(state, registry, events, pe.playerId, matchId, 'SOUL', circles[cIdx++]);
      }
    } else if (eff.type === 'AMY_SOUL_SWAP_5') {
      const owner = state.players[pe.playerId];
      for (const rgId of getRearguardIds(state, pe.playerId)) {
        if (getCardDef(registry, state.cards[rgId]).clan !== eff.clan) continue;
        const c = state.cards[rgId];
        if (c.circleId) owner.circles[c.circleId] = null;
        c.circleId = undefined;
        c.zone = 'SOUL';
        c.orientation = 'STAND';
        owner.soul.push(rgId);
      }
      const circles: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
      for (const circle of circles) {
        const matchId = owner.soul.find((id) => getCardDef(registry, state.cards[id]).clan === eff.clan);
        if (!matchId) break;
        owner.soul.splice(owner.soul.indexOf(matchId), 1);
        finishCallToCircle(state, registry, events, pe.playerId, matchId, 'SOUL', circle);
      }
    } else if (eff.type === 'ADD_RETIRED_COST_ORIGINAL_POWER') {
      if (state.lastRetiredCostOriginalPower > 0) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: pe.sourceInstanceId,
          stat: 'POWER',
          value: state.lastRetiredCostOriginalPower,
          duration: eff.duration,
        });
      }
    } else if (eff.type === 'ADD_CRIT_PER_ALLY_RC_NAME') {
      const matchingCount = getRearguardIds(state, pe.playerId).filter(
        (id) => getCardDef(registry, state.cards[id]).name === eff.cardName
      ).length;
      if (matchingCount > 0) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: pe.sourceInstanceId,
          stat: 'CRITICAL',
          value: matchingCount,
          duration: eff.duration,
        });
        emit(state, events, 'MODIFIER_ADDED', pe.playerId, {
          targetInstanceId: pe.sourceInstanceId,
          stat: 'CRITICAL',
          value: matchingCount,
        });
      }
    } else if (eff.type === 'ADD_POWER_PER_ALLY_RC_NAME') {
      const matchingCount = getRearguardIds(state, pe.playerId).filter(
        (id) => getCardDef(registry, state.cards[id]).name === eff.cardName
      ).length;
      if (matchingCount > 0) {
        const totalPower = matchingCount * eff.powerPerUnit;
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: pe.sourceInstanceId,
          stat: 'POWER',
          value: totalPower,
          duration: eff.duration,
        });
        emit(state, events, 'MODIFIER_ADDED', pe.playerId, {
          targetInstanceId: pe.sourceInstanceId,
          stat: 'POWER',
          value: totalPower,
        });
      }
    } else if (eff.type === 'LOOK_TOP_CALL_OPEN_RC') {
      const owner = state.players[pe.playerId];
      const openCircle = (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).find(
        (c) => !owner.circles[c]
      );
      const top = owner.deck.splice(0, eff.count);
      const matchIdx = openCircle
        ? top.findIndex((id) => !eff.clan || getCardDef(registry, state.cards[id]).clan === eff.clan)
        : -1;
      if (matchIdx !== -1 && openCircle) {
        const calledId = top.splice(matchIdx, 1)[0];
        // Put remaining looked cards on bottom of deck
        for (const remId of top) owner.deck.push(remId);
        finishCallToCircle(state, registry, events, pe.playerId, calledId, 'DECK', openCircle, {
          skipShuffle: true,
          asRest: eff.restCalled,
        });
        if (eff.buffSelfByCalledPower) {
          const calledOrigPower = getCardDef(registry, state.cards[calledId]).basePower;
          if (calledOrigPower > 0) {
            state.modifiers.push({
              id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
              sourceInstanceId: pe.sourceInstanceId,
              targetInstanceId: pe.sourceInstanceId,
              stat: 'POWER',
              value: calledOrigPower,
              duration: 'UNTIL_END_OF_TURN',
            });
          }
        }
      } else {
        for (const remId of top) owner.deck.push(remId);
      }
    } else if (eff.type === 'PLATINA_EZEL_LB5') {
      const rgs = getRearguardIds(state, pe.playerId).filter(
        (id) => getCardDef(registry, state.cards[id]).clan === eff.clan
      );
      for (const rgId of rgs.slice(0, 5)) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: rgId,
          stat: 'POWER',
          value: eff.power,
          duration: 'UNTIL_END_OF_TURN',
        });
      }
      if (rgs.length >= 5) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: pe.sourceInstanceId,
          stat: 'CRITICAL',
          value: 1,
          duration: 'UNTIL_END_OF_TURN',
        });
      }
    } else if (eff.type === 'SUPERIOR_RIDE_SELF_FROM_RC_STAND') {
      const owner = state.players[pe.playerId];
      const selfCard = state.cards[pe.sourceInstanceId];
      if (selfCard && selfCard.zone === 'RC' && selfCard.circleId) {
        owner.circles[selfCard.circleId] = null;
        const oldVg = getVanguard(state, pe.playerId);
        if (oldVg) {
          oldVg.zone = 'SOUL';
          oldVg.circleId = undefined;
          oldVg.orientation = 'STAND';
          owner.soul.push(oldVg.instanceId);
        }
        selfCard.zone = 'VC';
        selfCard.circleId = 'VC';
        selfCard.orientation = 'STAND';
        selfCard.faceUp = true;
        owner.circles.VC = pe.sourceInstanceId;
        emit(state, events, 'CARD_RODE', pe.playerId, {
          cardInstanceId: pe.sourceInstanceId,
          cardName: getCardDef(registry, selfCard).name,
        });
        queueAutoAbilities(state, registry, 'UNIT_PLACED', pe.sourceInstanceId);
        queueAllyVgPlaced(state, registry, pe.playerId, pe.sourceInstanceId);
      }
    } else if (eff.type === 'TAKE_DAMAGE_TO_HAND') {
      const owner = state.players[pe.playerId];
      for (let i = 0; i < eff.count && owner.damage.length > 0; i++) {
        // Prefer taking a face-down damage card if available, otherwise oldest damage card (not the one just placed)
        const fdIdx = owner.damage.findIndex((id) => !state.cards[id].faceUp);
        const takeIdx = fdIdx !== -1 ? fdIdx : 0;
        const takeId = owner.damage.splice(takeIdx, 1)[0];
        const c = state.cards[takeId];
        c.zone = 'HAND';
        c.faceUp = true;
        owner.hand.push(takeId);
      }
    } else if (eff.type === 'CALL_FROM_DAMAGE_TO_RC') {
      const owner = state.players[pe.playerId];
      let calledCount = 0;
      for (let i = 0; i < eff.count; i++) {
        const openCircle =
          (['FL', 'FR', 'BL', 'BC', 'BR'] as RearguardCircleId[]).find((c) => !owner.circles[c]) ?? 'FL';
        const matchIdx = owner.damage.findIndex((id) => {
          const c = state.cards[id];
          const d = getCardDef(registry, c);
          if (eff.faceUpOnly && !c.faceUp) return false;
          if (eff.clan && d.clan !== eff.clan) return false;
          if (eff.exactName && d.name !== eff.exactName) return false;
          return true;
        });
        if (matchIdx === -1) break;
        const dmgId = owner.damage.splice(matchIdx, 1)[0];
        finishCallToCircle(state, registry, events, pe.playerId, dmgId, 'DROP', openCircle, { skipShuffle: true });
        calledCount++;
      }
      if (calledCount > 0 && (eff.replaceTopDeckFaceDown || eff.replaceTopDeckFaceUp)) {
        for (let i = 0; i < calledCount; i++) {
          const topId = owner.deck.shift();
          if (!topId) break;
          const c = state.cards[topId];
          c.zone = 'DAMAGE';
          c.faceUp = !!eff.replaceTopDeckFaceUp;
          owner.damage.push(topId);
          emit(state, events, 'DAMAGE_PLACED', pe.playerId, {
            cardInstanceId: topId,
            damageCount: owner.damage.length,
          });
          notifyCardPutToDamage(state, registry, pe.playerId);
        }
      }
    } else if (eff.type === 'HEAL_DAMAGE') {
      const owner = state.players[pe.playerId];
      const healCount = eff.perAllyRgClan
        ? getRearguardIds(state, pe.playerId).filter(
            (id) => getCardDef(registry, state.cards[id]).clan === eff.perAllyRgClan
          ).length
        : (eff.count ?? 1);
      for (let i = 0; i < healCount && owner.damage.length > 0; i++) {
        const fdIdx = owner.damage.findIndex((id) => !state.cards[id].faceUp);
        const idx = fdIdx !== -1 ? fdIdx : owner.damage.length - 1;
        const hId = owner.damage.splice(idx, 1)[0];
        const c = state.cards[hId];
        c.zone = 'DROP';
        c.faceUp = true;
        owner.drop.push(hId);
        emit(state, events, 'DAMAGE_HEALED', pe.playerId, { cardInstanceId: hId });
      }
    } else if (eff.type === 'EXCHANGE_SAME_COLUMN_RG') {
      if (eff.atCloseStep) {
        state.endOfBattleExchangeColumn.push({ cardId: pe.sourceInstanceId, clan: eff.clan });
      } else {
        exchangeColumnPositions(state, registry, pe.sourceInstanceId, eff.clan);
      }
    } else if (eff.type === 'RETIRE_ALL_OPPONENT_RGS') {
      const opp = opponentOf(pe.playerId);
      for (const rgId of getRearguardIds(state, opp)) {
        retireUnit(state, registry, events, rgId, true);
      }
    } else if (eff.type === 'BUFF_ALLY_VG') {
      const vg = getVanguard(state, pe.playerId);
      if (vg) {
        state.modifiers.push({
          id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
          sourceInstanceId: pe.sourceInstanceId,
          targetInstanceId: vg.instanceId,
          stat: 'POWER',
          value: eff.power,
          duration: eff.duration,
        });
      }
    } else if (eff.type === 'BIND_TOP_DECK') {
      const owner = state.players[pe.playerId];
      for (let i = 0; i < eff.count; i++) {
        const topId = owner.deck.shift();
        if (!topId) break;
        const card = state.cards[topId];
        card.zone = 'BIND';
        card.faceUp = true;
        owner.bind.push(topId);
      }
      if (checkRuleActions(state, events)) return;
    } else if (eff.type === 'LOSE_ALLY_CONT_ABILITIES') {
      const targets = getFieldUnitIds(state, pe.playerId).filter(
        (id) => getCardDef(registry, state.cards[id]).clan === eff.clan
      );
      if (targets.length > 0) {
        if (targets.length === 1) {
          state.modifiers.push({
            id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: targets[0],
            stat: 'LOSE_CONT_ABILITIES',
            value: true,
            duration: eff.duration,
          });
          continue;
        }
        pe.step = 'SELECT_LOSE_CONT_TARGET';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose 1 of your ${eff.clan} units (loses CONT abilities until end of turn)`,
          validCardIds: targets,
          min: 1,
          max: 1,
        };
        return;
      }
    } else if (eff.type === 'MILL_AND_BUFF_ATTACKER_IF_CLAN') {
      const owner = state.players[pe.playerId];
      const topId = owner.deck.shift();
      if (topId) {
        const milled = state.cards[topId];
        milled.zone = 'DROP';
        milled.faceUp = true;
        owner.drop.push(topId);
        const atkId = pe.context.attackerUnitId ?? state.battle?.attackerId;
        if (atkId && getCardDef(registry, milled).clan === eff.clan) {
          if (eff.power !== 0) {
            state.modifiers.push({
              id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
              sourceInstanceId: pe.sourceInstanceId,
              targetInstanceId: atkId,
              stat: 'POWER',
              value: eff.power,
              duration: eff.duration,
            });
          }
          if (eff.critical !== 0) {
            state.modifiers.push({
              id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
              sourceInstanceId: pe.sourceInstanceId,
              targetInstanceId: atkId,
              stat: 'CRITICAL',
              value: eff.critical,
              duration: eff.duration,
            });
          }
        }
        if (checkRuleActions(state, events)) return;
      }
    } else if (eff.type === 'STAND_SELF') {
      const selfCard = state.cards[pe.sourceInstanceId];
      if (selfCard && selfCard.orientation === 'REST') {
        selfCard.orientation = 'STAND';
        emit(state, events, 'UNIT_STOOD', pe.playerId, {
          cardInstanceId: pe.sourceInstanceId,
        });
        queueAutoAbilities(state, registry, 'UNIT_STOOD', pe.sourceInstanceId);
      }
    } else if (eff.type === 'STAND_VANGUARD') {
      const vg = getVanguard(state, pe.playerId);
      if (vg && vg.orientation === 'REST') {
        vg.orientation = 'STAND';
        emit(state, events, 'UNIT_STOOD', pe.playerId, {
          cardInstanceId: vg.instanceId,
        });
        queueAutoAbilities(state, registry, 'UNIT_STOOD', vg.instanceId);
      }
    } else if (eff.type === 'STAND_ALLY_RG') {
      const restedRgs = getRearguardIds(state, pe.playerId).filter((id) => {
        if (eff.excludeSelf && id === pe.sourceInstanceId) return false;
        if (state.cards[id].orientation !== 'REST') return false;
        const d = getCardDef(registry, state.cards[id]);
        if (eff.clan && d.clan !== eff.clan) return false;
        if (eff.maxGrade !== undefined && d.grade > eff.maxGrade) return false;
        if (eff.nameContains && !d.name.includes(eff.nameContains)) return false;
        return true;
      });
      if (restedRgs.length > 0) {
        if (restedRgs.length <= eff.count) {
          for (const id of restedRgs) {
            state.cards[id].orientation = 'STAND';
            emit(state, events, 'UNIT_STOOD', pe.playerId, { cardInstanceId: id });
            queueAutoAbilities(state, registry, 'UNIT_STOOD', id);
          }
          continue;
        }
        pe.step = 'SELECT_STAND_ALLY_RG';
        state.prompt = {
          type: 'CHOOSE_CARD',
          playerId: pe.playerId,
          reason: `Choose ${eff.count} Rear-guard(s) to Stand`,
          validCardIds: restedRgs,
          min: 1,
          max: Math.min(eff.count, restedRgs.length),
        };
        return;
      }
    } else if (eff.type === 'STAND_SAME_COLUMN_RG') {
      const srcCircle = state.cards[pe.sourceInstanceId]?.circleId;
      const pairedSameCol: Partial<Record<CircleId, RearguardCircleId>> = {
        FL: 'BL',
        BL: 'FL',
        FR: 'BR',
        BR: 'FR',
      };
      const otherCircle = srcCircle ? pairedSameCol[srcCircle] : undefined;
      const otherId = otherCircle ? player.circles[otherCircle] : null;
      if (otherId && state.cards[otherId].orientation === 'REST') {
        state.cards[otherId].orientation = 'STAND';
        emit(state, events, 'UNIT_STOOD', pe.playerId, { cardInstanceId: otherId });
        queueAutoAbilities(state, registry, 'UNIT_STOOD', otherId);
      }
    } else if (eff.type === 'RETIRE_OPPONENT_RG') {
      const opp = opponentOf(pe.playerId);
      const validTargets = getRearguardIds(state, opp).filter((id) => {
        const c = state.cards[id];
        if (eff.frontRowOnly && c.circleId !== 'FL' && c.circleId !== 'FR') return false;
        const g = getEffectiveStats(state, registry, id).grade;
        if (eff.maxGrade !== undefined && g > eff.maxGrade) return false;
        if (eff.minGrade !== undefined && g < eff.minGrade) return false;
        return true;
      });
      if (validTargets.length > 0) {
        if (eff.all || validTargets.length <= eff.count) {
          for (const id of validTargets) {
            retireUnit(state, registry, events, id, true);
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

function advanceTriggerPrompt(
  state: GameState,
  registry: Record<string, CardDefinition>,
  events: GameEvent[]
): boolean {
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
        queueAutoAbilities(state, registry, 'UNIT_STOOD', targetId);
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
      if (advanceTriggerPrompt(state, registry, events)) return;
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
        checkAllConditions(
          state,
          registry,
          auto.sourceInstanceId,
          auto.ability.id,
          auto.ability.conditions,
          auto.context
        ) &&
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
        if (!id) continue;
        const stunned = getEffectiveStats(state, registry, id).cannotStandNextStandPhase;
        if (stunned) {
          state.modifiers = state.modifiers.filter(
            (m) => !(m.targetInstanceId === id && m.stat === 'CANNOT_STAND_NEXT_STAND_PHASE')
          );
          continue;
        }
        if (state.cards[id].orientation === 'REST') {
          state.cards[id].orientation = 'STAND';
          emit(state, events, 'UNIT_STOOD', state.activePlayer, { cardInstanceId: id });
        }
      }
      state.phase = 'DRAW';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'DRAW' });
      continue;
    }

    if (state.phase === 'DRAW') {
      drawCards(state, events, state.activePlayer, 1, registry);
      if (checkRuleActions(state, events)) return;
      state.phase = 'RIDE';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'RIDE' });
      for (const uId of getFieldUnitIds(state, state.activePlayer)) {
        queueAutoAbilities(state, registry, 'RIDE_PHASE_START', uId);
      }
      const oppVg = getVanguard(state, opponentOf(state.activePlayer));
      if (oppVg) {
        queueAutoAbilities(state, registry, 'OPPONENT_RIDE_PHASE_START', oppVg.instanceId);
      }
      if (state.pendingAutos.length > 0) continue;
      return;
    }

    if (
      state.phase === 'RIDE' &&
      state.cannotNormalRideThisTurn.includes(state.activePlayer)
    ) {
      state.phase = 'MAIN';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'MAIN' });
      queueMainPhaseStart(state, registry, state.activePlayer);
      if (state.pendingAutos.length > 0) continue;
      return;
    }

    if (state.phase === 'END') {
      // 0. Queue END_PHASE_START autos once per turn (e.g., Compass Lion, Peek-a-boo)
      const endStartMarker = `__end_phase_start:${state.turnNumber}`;
      if (!state.usedOncePerTurn.includes(endStartMarker)) {
        state.usedOncePerTurn.push(endStartMarker);
        for (const uId of getFieldUnitIds(state, state.activePlayer)) {
          queueAutoAbilities(state, registry, 'END_PHASE_START', uId);
        }
        if (state.pendingAutos.length > 0) continue;
      }

      // 1. Stil Vampir forced ride from soul at beginning of End Phase
      if (state.endOfTurnForcedRideFromSoul.length > 0) {
        const targetPid = state.endOfTurnForcedRideFromSoul.shift()!;
        const targetPlayer = state.players[targetPid];
        if (targetPlayer.soul.length === 1) {
          const rideId = targetPlayer.soul.pop()!;
          const oldVg = getVanguard(state, targetPid);
          if (oldVg) {
            oldVg.zone = 'SOUL';
            oldVg.circleId = undefined;
            oldVg.orientation = 'STAND';
            targetPlayer.soul.push(oldVg.instanceId);
          }
          const newCard = state.cards[rideId];
          newCard.zone = 'VC';
          newCard.circleId = 'VC';
          newCard.orientation = 'STAND';
          newCard.faceUp = true;
          targetPlayer.circles.VC = rideId;
          emit(state, events, 'CARD_RODE', targetPid, {
            newVanguardId: rideId,
            previousVanguardId: oldVg?.instanceId ?? null,
            cardName: getCardDef(registry, newCard).name,
            grade: getCardDef(registry, newCard).grade,
          });
          continue;
        } else if (targetPlayer.soul.length > 1) {
          state.pendingEffect = {
            playerId: targetPid,
            sourceInstanceId: targetPlayer.circles.VC ?? targetPlayer.soul[0],
            ability: {
              id: 'stil_vampir_end_ride',
              type: 'AUTO',
              zones: ['VC'],
              description: 'Choose a card from your soul and ride it.',
            },
            context: {},
            step: 'SELECT_FORCED_RIDE_FROM_SOUL',
            remainingCosts: [],
            remainingEffects: [],
            announced: true,
          };
          state.prompt = {
            type: 'CHOOSE_CARD',
            playerId: targetPid,
            reason: 'Choose a card from your Soul to Ride (Stil Vampir)',
            validCardIds: [...targetPlayer.soul],
            min: 1,
            max: 1,
          };
          return;
        }
      }

      // 2. No Life King, Death Anchor end-of-turn self damage
      if (state.endOfTurnSelfDamage.length > 0) {
        const entry = state.endOfTurnSelfDamage.shift()!;
        const targetPlayer = state.players[entry.playerId];
        for (let i = 0; i < entry.count; i++) {
          const topId = targetPlayer.deck.shift();
          if (!topId) break;
          const card = state.cards[topId];
          card.zone = 'DAMAGE';
          card.faceUp = true;
          targetPlayer.damage.push(topId);
          emit(state, events, 'DAMAGE_PLACED', entry.playerId, {
            cardInstanceId: topId,
            damageCount: targetPlayer.damage.length,
          });
        }
        if (checkRuleActions(state, events)) return;
      }

      // 2b. Dragon Monk, Ginkaku end-of-turn return damage card to deck and shuffle
      if (state.endOfTurnReturnDamageToDeck.length > 0) {
        const playersToShuffle = new Set<PlayerId>();
        while (state.endOfTurnReturnDamageToDeck.length > 0) {
          const entry = state.endOfTurnReturnDamageToDeck.shift()!;
          const targetPlayer = state.players[entry.playerId];
          for (let i = 0; i < entry.count; i++) {
            if (targetPlayer.damage.length === 0) break;
            // Prioritize returning a face-down card from damage zone
            let idx = targetPlayer.damage.findIndex((id) => !state.cards[id]?.faceUp);
            if (idx === -1) idx = targetPlayer.damage.length - 1;
            const [retId] = targetPlayer.damage.splice(idx, 1);
            const card = state.cards[retId];
            card.zone = 'DECK';
            card.faceUp = false;
            targetPlayer.deck.push(retId);
            playersToShuffle.add(entry.playerId);
          }
        }
        for (const pid of playersToShuffle) {
          const shuf = shuffleArray(state.players[pid].deck, state.rngState);
          state.rngState = shuf.nextState;
          state.players[pid].deck = shuf.shuffled;
        }
      }

      // Return any scheduled units to their owner's deck and shuffle (e.g. Heatnail Salamander)
      if (state.endOfTurnReturnToDeck.length > 0) {
        const playersToShuffle = new Set<PlayerId>();
        for (const uId of state.endOfTurnReturnToDeck) {
          const c = state.cards[uId];
          if (c && c.circleId) {
            const owner = state.players[c.ownerId];
            owner.circles[c.circleId] = null;
            c.circleId = undefined;
            c.zone = 'DECK';
            c.orientation = 'STAND';
            c.faceUp = false;
            owner.deck.push(uId);
            state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== uId);
            state.grantedAbilities = state.grantedAbilities.filter(
              (g) => g.targetInstanceId !== uId
            );
            playersToShuffle.add(c.ownerId);
          }
        }
        for (const pid of playersToShuffle) {
          const shuf = shuffleArray(state.players[pid].deck, state.rngState);
          state.rngState = shuf.nextState;
          state.players[pid].deck = shuf.shuffled;
        }
        state.endOfTurnReturnToDeck = [];
      }

      // Return scheduled clones to bottom of deck (Murakumo)
      if (state.endOfTurnReturnToBottom.length > 0) {
        for (const uId of state.endOfTurnReturnToBottom) {
          const c = state.cards[uId];
          if (c && c.circleId) {
            const owner = state.players[c.ownerId];
            owner.circles[c.circleId] = null;
            c.circleId = undefined;
            c.zone = 'DECK';
            c.orientation = 'STAND';
            c.faceUp = false;
            owner.deck.push(uId);
            state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== uId);
            state.grantedAbilities = state.grantedAbilities.filter(
              (g) => g.targetInstanceId !== uId
            );
          }
        }
        state.endOfTurnReturnToBottom = [];
      }

      // Return scheduled units to hand (Evil Ferret)
      if (state.endOfTurnReturnToHand.length > 0) {
        const toReturn = [...state.endOfTurnReturnToHand];
        state.endOfTurnReturnToHand = [];
        for (const uId of toReturn) {
          returnRgToHand(state, registry, events, uId);
        }
      }

      // Retire scheduled units (Great Nature)
      if (state.endOfTurnRetire.length > 0) {
        const toRetire = [...state.endOfTurnRetire];
        state.endOfTurnRetire = [];
        for (const uId of toRetire) {
          retireUnit(state, registry, events, uId);
        }
        if (state.pendingAutos.length > 0) continue;
      }

      // Return scheduled units to soul (Magician of Quantum Mechanics)
      if (state.endOfTurnReturnToSoul.length > 0) {
        for (const uId of state.endOfTurnReturnToSoul) {
          const c = state.cards[uId];
          if (c && c.circleId) {
            const owner = state.players[c.ownerId];
            owner.circles[c.circleId] = null;
            c.circleId = undefined;
            c.zone = 'SOUL';
            c.orientation = 'STAND';
            owner.soul.push(uId);
          }
        }
        state.endOfTurnReturnToSoul = [];
      }

      // Return Dragonic Lawkeeper bound opponent RGs (up to 4 to RC, rest to drop)
      if (state.endOfTurnReturnBoundOpponentRgs.length > 0) {
        for (const entry of state.endOfTurnReturnBoundOpponentRgs) {
          const oppPlayer = state.players[entry.playerId];
          const circles: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
          let called = 0;
          for (const cardId of entry.cardIds) {
            const idx = oppPlayer.bind.indexOf(cardId);
            if (idx === -1) continue;
            oppPlayer.bind.splice(idx, 1);
            const openCircle = circles.find((c) => !oppPlayer.circles[c]);
            if (called < 4 && openCircle) {
              finishCallToCircle(state, registry, events, entry.playerId, cardId, 'DECK', openCircle, { skipShuffle: true });
              called++;
            } else {
              state.cards[cardId].zone = 'DROP';
              state.cards[cardId].faceUp = true;
              oppPlayer.drop.push(cardId);
            }
          }
        }
        state.endOfTurnReturnBoundOpponentRgs = [];
      }

      // Return face-down bound cards to hand (Evil-eye Princess, Euryale)
      if (state.endOfTurnReturnBoundToHand.length > 0) {
        for (const entry of state.endOfTurnReturnBoundToHand) {
          const owner = state.players[entry.playerId];
          const idx = owner.bind.indexOf(entry.cardId);
          if (idx !== -1) {
            owner.bind.splice(idx, 1);
            state.cards[entry.cardId].zone = 'HAND';
            state.cards[entry.cardId].faceUp = true;
            owner.hand.push(entry.cardId);
          }
        }
        state.endOfTurnReturnBoundToHand = [];
      }

      // Expire end-of-turn modifiers, granted abilities & reset once-per-turn tracker
      state.modifiers = state.modifiers.filter((m) => m.duration !== 'UNTIL_END_OF_TURN');
      state.grantedAbilities = state.grantedAbilities.filter(
        (g) => g.duration !== 'UNTIL_END_OF_TURN'
      );
      state.usedOncePerTurn = [];
      state.cannotNormalRideThisTurn = [];
      state.battlesThisTurn = 0;
      state.endOfBattleExchangeColumn = [];
      state.retiredClanThisTurn = [];
      state.lastRetiredCostOriginalPower = 0;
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
        if (!battle.guardStepEntered) {
          battle.guardStepEntered = true;
          for (const uId of getFieldUnitIds(state, defenderPlayer)) {
            queueAutoAbilities(state, registry, 'GUARD_STEP_BEGIN', uId, {
              attackedUnitId: battle.targetId,
              attackerUnitId: battle.attackerId,
            });
          }
          for (const sId of state.players[defenderPlayer].soul) {
            queueAutoAbilities(state, registry, 'GUARD_STEP_BEGIN', sId, {
              attackedUnitId: battle.targetId,
              attackerUnitId: battle.attackerId,
            });
          }
          if (state.pendingAutos.length > 0) continue;
        }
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
          for (const uId of getFieldUnitIds(state, attackerPlayer)) {
            queueAutoAbilities(state, registry, 'DRIVE_CHECK_REVEALED', uId, {
              revealedCardId: topId,
            });
          }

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

          if (battle.allTargets && battle.allTargets.length > 1) {
            let anyHit = false;
            let vgHit = false;
            let anyRgHit = false;
            for (const entry of battle.allTargets) {
              const defStats = getEffectiveStats(state, registry, entry.targetId);
              const totalShield = entry.guardIds.reduce(
                (sum, gId) => sum + getEffectiveStats(state, registry, gId).shield,
                0
              );
              const totalDef = defStats.power + totalShield;
              entry.didHit = !defStats.cannotHit && totalAtk >= totalDef;

              if (!entry.didHit) {
                emit(state, events, 'ATTACK_MISSED', attackerPlayer, {
                  attackerId: battle.attackerId,
                  targetId: entry.targetId,
                  totalAtk,
                  totalDef,
                  cannotHit: defStats.cannotHit,
                });
                continue;
              }

              anyHit = true;
              emit(state, events, 'ATTACK_HIT', attackerPlayer, {
                attackerId: battle.attackerId,
                targetId: entry.targetId,
                totalAtk,
                totalDef,
              });

              queueAutoAbilities(state, registry, 'ATTACK_HIT', battle.attackerId);
              if (entry.targetCircle === 'VC') {
                vgHit = true;
                queueAutoAbilities(state, registry, 'ATTACK_HIT_VG', battle.attackerId);
              } else {
                anyRgHit = true;
                queueAutoAbilities(state, registry, 'ATTACK_HIT_RG', battle.attackerId);
              }
              if (battle.attackerCircle === 'VC') {
                for (const rgId of getRearguardIds(state, attackerPlayer)) {
                  queueAutoAbilities(state, registry, 'ALLY_VG_ATTACK_HIT', rgId);
                }
              }
              if (battle.boosterId) {
                queueAutoAbilities(state, registry, 'BOOSTED_ATTACK_HIT', battle.boosterId, {
                  boostedUnitId: battle.attackerId,
                });
                if (entry.targetCircle === 'VC') {
                  queueAutoAbilities(state, registry, 'BOOSTED_ATTACK_HIT_VG', battle.boosterId, {
                    boostedUnitId: battle.attackerId,
                  });
                }
              }
              if (entry.targetCircle !== 'VC') {
                retireUnit(state, registry, events, entry.targetId, true);
              }
            }

            battle.didHit = anyHit;
            if (vgHit) {
              battle.remainingDamage = atkStats.doesNotDealDamage ? 0 : atkStats.critical;
              if (battle.remainingDamage === 0) {
                battle.step = 'CLOSE';
              }
              continue;
            }
            if (!anyHit && !anyRgHit) {
              battle.step = 'CLOSE';
              continue;
            }
            battle.step = 'CLOSE';
            continue;
          }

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
          } else {
            queueAutoAbilities(state, registry, 'ATTACK_HIT_RG', battle.attackerId);
          }
          if (battle.attackerCircle === 'VC') {
            for (const rgId of getRearguardIds(state, attackerPlayer)) {
              queueAutoAbilities(state, registry, 'ALLY_VG_ATTACK_HIT', rgId);
            }
          } else if (battle.targetCircle === 'VC') {
            for (const uId of getFieldUnitIds(state, attackerPlayer)) {
              if (uId === battle.attackerId) continue;
              queueAutoAbilities(state, registry, 'ALLY_RG_ATTACK_HIT_VG', uId, {
                attackerUnitId: battle.attackerId,
              });
            }
          }
          if (battle.boosterId) {
            queueAutoAbilities(state, registry, 'BOOSTED_ATTACK_HIT', battle.boosterId, {
              boostedUnitId: battle.attackerId,
            });
            if (battle.targetCircle === 'VC') {
              queueAutoAbilities(state, registry, 'BOOSTED_ATTACK_HIT_VG', battle.boosterId, {
                boostedUnitId: battle.attackerId,
              });
            }
          }

          if (battle.targetCircle !== 'VC') {
            retireUnit(state, registry, events, battle.targetId, true);
            battle.step = 'CLOSE';
            continue;
          } else {
            battle.remainingDamage = atkStats.doesNotDealDamage ? 0 : atkStats.critical;
            if (battle.remainingDamage === 0) {
              battle.step = 'CLOSE';
            }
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
            notifyCardPutToDamage(state, registry, defenderPlayer);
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
            notifyCardPutToDamage(state, registry, defenderPlayer);
          }
          continue;
        }

        battle.step = 'CLOSE';
        continue;
      }

      if (battle.step === 'CLOSE') {
        // Close-step return to deck (Highspeed, Brakki; Juggernaut Maximum)
        if (state.closeStepReturnToDeck.length > 0) {
          const playersToShuffle = new Set<PlayerId>();
          for (const uId of state.closeStepReturnToDeck) {
            const c = state.cards[uId];
            if (c && c.circleId) {
              const owner = state.players[c.ownerId];
              owner.circles[c.circleId] = null;
              c.circleId = undefined;
              c.zone = 'DECK';
              c.orientation = 'STAND';
              c.faceUp = false;
              owner.deck.push(uId);
              state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== uId);
              state.grantedAbilities = state.grantedAbilities.filter(
                (g) => g.targetInstanceId !== uId
              );
              playersToShuffle.add(c.ownerId);
            }
          }
          for (const pid of playersToShuffle) {
            const shuf = shuffleArray(state.players[pid].deck, state.rngState);
            state.rngState = shuf.nextState;
            state.players[pid].deck = shuf.shuffled;
          }
          state.closeStepReturnToDeck = [];
        }

        // Cat Butler: close step of battle where VG attacked and did not hit
        const vgMissed = battle.attackerCircle === 'VC' && battle.didHit === false;
        const attackerIdBeforeClose = battle.attackerId;
        const attackedVgBeforeClose =
          battle.targetCircle === 'VC' ||
          Boolean(battle.allTargets?.some((t) => t.targetCircle === 'VC'));

        // Aqua Force Storm Riders: exchange column positions at beginning of close step
        if (state.endOfBattleExchangeColumn.length > 0) {
          const exchanges = [...state.endOfBattleExchangeColumn];
          state.endOfBattleExchangeColumn = [];
          for (const ex of exchanges) {
            exchangeColumnPositions(state, registry, ex.cardId, ex.clan);
          }
        }

        const attackedTargetIds = battle.allTargets
          ? battle.allTargets.map((t) => t.targetId)
          : [battle.targetId];
        const boosterIdBeforeClose = battle.boosterId;
        const defOwner = state.players[defenderPlayer];
        const guardSet = new Set<string>(battle.guardIds);
        if (battle.allTargets) {
          for (const entry of battle.allTargets) {
            for (const gId of entry.guardIds) guardSet.add(gId);
          }
        }
        const retiredGuards = [...guardSet];
        for (const gId of retiredGuards) {
          const gCard = state.cards[gId];
          gCard.zone = 'DROP';
          gCard.faceUp = true;
          defOwner.drop.push(gId);
        }
        state.modifiers = state.modifiers.filter((m) => m.duration !== 'UNTIL_END_OF_BATTLE');
        state.grantedAbilities = state.grantedAbilities.filter(
          (g) => g.duration !== 'UNTIL_END_OF_BATTLE'
        );
        state.battle = null;
        state.prompt = null;
        for (const gId of retiredGuards) {
          queueAutoAbilities(state, registry, 'UNIT_PUT_TO_DROP_FROM_GC', gId);
        }
        if (vgMissed) {
          for (const rgId of getRearguardIds(state, attackerPlayer)) {
            queueAutoAbilities(state, registry, 'CLOSE_STEP_ATTACK_DID_NOT_HIT', rgId);
          }
          for (const bId of state.players[attackerPlayer].bind) {
            queueAutoAbilities(state, registry, 'CLOSE_STEP_ATTACK_DID_NOT_HIT', bId);
          }
        }
        for (const tId of attackedTargetIds) {
          if (state.cards[tId]?.circleId) {
            queueAutoAbilities(state, registry, 'CLOSE_STEP_SELF_ATTACKED', tId);
          }
        }
        if (boosterIdBeforeClose && state.cards[boosterIdBeforeClose]?.circleId) {
          queueAutoAbilities(state, registry, 'CLOSE_STEP_AFTER_BOOST', boosterIdBeforeClose);
        }
        if (attackedVgBeforeClose && state.cards[attackerIdBeforeClose]?.circleId) {
          queueAutoAbilities(state, registry, 'CLOSE_STEP_SELF_ATTACKED_VG', attackerIdBeforeClose);
        }
        if (state.pendingAutos.length > 0) continue;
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

      const nextRedrawPlayer = opponentOf(input.playerId);
      if (!state.players[nextRedrawPlayer].redrawDone) {
        state.prompt = { type: 'REDRAW', playerId: nextRedrawPlayer };
      } else {
        // Stand Up! Vanguard!
        for (const pid of ['P1', 'P2'] as PlayerId[]) {
          const vgId = state.players[pid].circles.VC;
          if (vgId) state.cards[vgId].faceUp = true;
        }
        emit(state, events, 'STAND_UP_VANGUARD', undefined, {});
        state.prompt = null;
        state.phase = 'STAND';
        emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'STAND', turnNumber: 1 });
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
        const cardStats = getEffectiveStats(state, registry, card.instanceId);
        if (cardStats.grade > vgGrade) {
          return fail(
            `Cannot guard with Grade ${cardStats.grade} when your Vanguard is Grade ${vgGrade}.`
          );
        }
        if (
          cardStats.grade === 0 &&
          getEffectiveStats(state, registry, battle.attackerId).cannotGuardGrade0
        ) {
          return fail('Cannot call Grade 0 units to the Guardian Circle against this attack.');
        }
        if (cardStats.grade === 3 && cardStats.shield === 0 && !def.tags?.includes('SENTINEL')) {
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
        const atkVg = getVanguard(state, state.activePlayer);
        if (
          getEffectiveStats(state, registry, battle.attackerId).cannotInterceptOpponent ||
          (atkVg && getEffectiveStats(state, registry, atkVg.instanceId).cannotInterceptOpponent)
        ) {
          return fail('Your units cannot intercept during this battle.');
        }
        const unitId = defender.circles[input.circleId];
        if (!unitId) return fail(`No unit on ${input.circleId} to intercept.`);
        if (
          battle.targetId === unitId ||
          battle.allTargets?.some((t) => t.targetId === unitId)
        ) {
          return fail('A unit that is currently being attacked cannot intercept.');
        }
        const card = state.cards[unitId];
        const def = getCardDef(registry, card);
        const unitStats = getEffectiveStats(state, registry, unitId);
        if (!unitStats.canIntercept) {
          return fail(`${def.name} cannot intercept.`);
        }
        const isBackRow =
          input.circleId === 'BL' || input.circleId === 'BC' || input.circleId === 'BR';
        if (isBackRow && !unitStats.canInterceptFromBackRow) {
          return fail(`${def.name} cannot intercept from the back row.`);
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
        queueAutoAbilities(state, registry, 'UNIT_INTERCEPTED', unitId, {
          attackedUnitId: battle.targetId,
        });
        advanceGame(state, registry, events);
        return { state, events };
      }

      if (input.type === 'PASS_GUARD') {
        state.prompt = null;
        if (battle.allTargets && battle.allTargets.length > 1) {
          const idx = battle.guardTargetIndex ?? 0;
          battle.allTargets[idx].guardIds = [...battle.guardIds];
          battle.allTargets[idx].interceptOrigins = battle.interceptOrigins
            ? { ...battle.interceptOrigins }
            : undefined;
          battle.allTargets[idx].lockedGuardIds = battle.lockedGuardIds
            ? [...battle.lockedGuardIds]
            : undefined;
          if (idx + 1 < battle.allTargets.length) {
            const nextIdx = idx + 1;
            battle.guardTargetIndex = nextIdx;
            battle.targetId = battle.allTargets[nextIdx].targetId;
            battle.targetCircle = battle.allTargets[nextIdx].targetCircle;
            battle.guardIds = [];
            battle.interceptOrigins = undefined;
            battle.lockedGuardIds = undefined;
            battle.guardStepEntered = false;
            advanceGame(state, registry, events);
            return { state, events };
          }
        }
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
        queueAutoAbilities(state, registry, 'UNIT_STOOD', targetId);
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
      if (pe.step === 'SELECT_LOOK_TOP_BOTTOM_CHOICE') {
        const player = state.players[pe.playerId];
        if (input.accept && pe.lookedCardIds?.[0] && player.deck[0] === pe.lookedCardIds[0]) {
          const top = player.deck.shift()!;
          player.deck.push(top);
        }
        pe.lookedCardIds = undefined;
        continueEffectResolution(state, registry, events);
      } else if (!input.accept) {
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
      } else if (pe.step === 'PAY_SOUL_BLAST') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const idx = player.soul.indexOf(id);
          if (idx !== -1) player.soul.splice(idx, 1);
          state.cards[id].zone = 'DROP';
          state.cards[id].faceUp = true;
          player.drop.push(id);
        }
      } else if (pe.step === 'PAY_RETIRE_ALLY_RG') {
        state.lastRetiredCostOriginalPower = 0;
        for (const id of chosen) {
          state.lastRetiredCostOriginalPower += getCardDef(registry, state.cards[id]).basePower;
          retireUnit(state, registry, events, id);
        }
      } else if (pe.step === 'PAY_REST_ALLY_RG') {
        for (const id of chosen) {
          state.cards[id].orientation = 'REST';
          notifyAllyRgRested(state, registry, input.playerId, id);
        }
      } else if (pe.step === 'PAY_RETURN_ALLY_RG_TO_HAND') {
        for (const id of chosen) {
          returnRgToHand(state, registry, events, id);
        }
      } else if (pe.step === 'SELECT_RETIRE_ALLY_RG') {
        for (const id of chosen) {
          retireUnit(state, registry, events, id);
        }
      } else if (pe.step === 'SELECT_OPPONENT_DISCARD') {
        const targetPlayer = state.players[input.playerId];
        for (const id of chosen) {
          const idx = targetPlayer.hand.indexOf(id);
          if (idx !== -1) targetPlayer.hand.splice(idx, 1);
          state.cards[id].zone = 'DROP';
          state.cards[id].faceUp = true;
          targetPlayer.drop.push(id);
        }
      } else if (pe.step === 'SELECT_ZANBAKU_DISCARD') {
        const targetPlayer = state.players[input.playerId];
        if (chosen.length > 0) {
          const id = chosen[0];
          const idx = targetPlayer.hand.indexOf(id);
          if (idx !== -1) targetPlayer.hand.splice(idx, 1);
          state.cards[id].zone = 'DROP';
          state.cards[id].faceUp = true;
          targetPlayer.drop.push(id);
        } else {
          if (!state.cannotNormalRideThisTurn.includes(input.playerId)) {
            state.cannotNormalRideThisTurn.push(input.playerId);
          }
        }
      } else if (pe.step === 'SELECT_REST_OPPONENT_RG') {
        for (const id of chosen) {
          state.cards[id].orientation = 'REST';
        }
      } else if (pe.step === 'SELECT_STUN_OPPONENT_RG') {
        for (const targetId of chosen) {
          state.modifiers.push({
            id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: targetId,
            stat: 'CANNOT_STAND_NEXT_STAND_PHASE',
            value: true,
            duration: 'PERMANENT',
          });
        }
      } else if (pe.step === 'SELECT_DISABLE_INTERCEPT_TARGET') {
        for (const targetId of chosen) {
          state.modifiers.push({
            id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: targetId,
            stat: 'CANNOT_INTERCEPT_SELF',
            value: true,
            duration: 'UNTIL_END_OF_TURN',
          });
        }
      } else if (pe.step === 'SELECT_LOSE_CONT_TARGET') {
        for (const targetId of chosen) {
          state.modifiers.push({
            id: `m${state.eventSeq}_${state.modifiers.length + 1}`,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: targetId,
            stat: 'LOSE_CONT_ABILITIES',
            value: true,
            duration: 'UNTIL_END_OF_TURN',
          });
        }
      } else if (pe.step === 'SELECT_RETURN_ALLY_RG_TO_HAND') {
        for (const id of chosen) {
          returnRgToHand(state, registry, events, id);
        }
      } else if (pe.step === 'SELECT_HAND_TO_BOTTOM') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const idx = player.hand.indexOf(id);
          if (idx !== -1) player.hand.splice(idx, 1);
          state.cards[id].zone = 'DECK';
          state.cards[id].faceUp = false;
          player.deck.push(id);
        }
      } else if (pe.step === 'SELECT_HAND_TO_DECK') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const idx = player.hand.indexOf(id);
          if (idx !== -1) player.hand.splice(idx, 1);
          state.cards[id].zone = 'DECK';
          state.cards[id].faceUp = false;
          player.deck.push(id);
        }
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
      } else if (pe.step === 'SELECT_SEARCH_DECK_TO_DROP') {
        const player = state.players[input.playerId];
        const foundId = chosen[0];
        if (foundId) {
          player.deck = player.deck.filter((id) => id !== foundId);
          state.cards[foundId].zone = 'DROP';
          state.cards[foundId].faceUp = true;
          player.drop.push(foundId);
        }
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
      } else if (pe.step === 'SELECT_LOOK_TOP_RIDE') {
        const player = state.players[input.playerId];
        const looked = pe.lookedCardIds ?? [];
        const rideId = chosen[0];
        const rest = looked.filter((id) => id !== rideId);
        player.deck.push(...rest);
        pe.lookedCardIds = undefined;
        if (rideId) {
          const currentVg = getVanguard(state, input.playerId);
          if (currentVg) {
            currentVg.zone = 'SOUL';
            currentVg.circleId = undefined;
            currentVg.orientation = 'STAND';
            player.soul.push(currentVg.instanceId);
            notifyCardPutToSoul(state, registry, input.playerId);
          }
          const newCard = state.cards[rideId];
          const newDef = getCardDef(registry, newCard);
          newCard.zone = 'VC';
          newCard.circleId = 'VC';
          newCard.orientation = 'STAND';
          newCard.faceUp = true;
          player.circles.VC = rideId;
          if (!state.cannotNormalRideThisTurn.includes(input.playerId)) {
            state.cannotNormalRideThisTurn.push(input.playerId);
          }
          emit(state, events, 'CARD_RODE', input.playerId, {
            newVanguardId: rideId,
            previousVanguardId: currentVg?.instanceId ?? null,
            cardName: newDef.name,
            grade: newDef.grade,
          });
          if (currentVg) {
            queueAutoAbilities(state, registry, 'CARD_RODE_OVER_SELF', currentVg.instanceId, {
              newVanguardId: rideId,
            });
          }
          queueAutoAbilities(state, registry, 'UNIT_PLACED', rideId);
        }
      } else if (pe.step === 'SELECT_LOOK_TOP_TO_HAND') {
        const player = state.players[input.playerId];
        const looked = pe.lookedCardIds ?? [];
        const pickId = chosen[0];
        const rest = looked.filter((id) => id !== pickId);
        player.deck.push(...rest);
        if (!pe.lookedRestToBottom) {
          const shuf = shuffleArray(player.deck, state.rngState);
          state.rngState = shuf.nextState;
          player.deck = shuf.shuffled;
        }
        pe.lookedCardIds = undefined;
        pe.lookedRestToBottom = undefined;
        if (pickId) {
          const c = state.cards[pickId];
          c.zone = 'HAND';
          c.faceUp = true;
          player.hand.push(pickId);
          emit(state, events, 'CARD_DRAWN', input.playerId, { cardInstanceId: pickId });
        }
      } else if (pe.step === 'SELECT_LOOK_TOP_CALL') {
        const player = state.players[input.playerId];
        const looked = pe.lookedCardIds ?? [];
        const chosenSet = new Set(chosen);
        const rest = looked.filter((id) => !chosenSet.has(id));
        player.deck.push(...rest);
        const shuf = shuffleArray(player.deck, state.rngState);
        state.rngState = shuf.nextState;
        player.deck = shuf.shuffled;
        pe.lookedCardIds = undefined;
        const allRc: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
        const openCircles = allRc.filter((c) => !player.circles[c]);
        const targetCircles = openCircles.length >= chosen.length ? openCircles : allRc;
        for (let i = 0; i < chosen.length && i < targetCircles.length; i++) {
          const cardId = chosen[i];
          const circleId = targetCircles[i];
          const existingId = player.circles[circleId];
          if (existingId) retireUnit(state, registry, events, existingId);
          const c = state.cards[cardId];
          c.zone = 'RC';
          c.circleId = circleId;
          c.orientation = 'STAND';
          c.faceUp = true;
          player.circles[circleId] = cardId;
          emit(state, events, 'UNIT_CALLED', input.playerId, {
            cardInstanceId: cardId,
            circleId,
            cardName: getCardDef(registry, c).name,
          });
          queueAutoAbilities(state, registry, 'UNIT_PLACED', cardId);
          notifyOtherAllyPlacedOnRc(state, registry, input.playerId, cardId);
        }
      } else if (
        pe.step === 'SELECT_CALL_CARD_FROM_SOUL' ||
        pe.step === 'SELECT_CALL_CARD_FROM_DROP' ||
        pe.step === 'SELECT_CALL_CARD_FROM_HAND'
      ) {
        const player = state.players[input.playerId];
        const fromZone =
          pe.step === 'SELECT_CALL_CARD_FROM_SOUL'
            ? 'SOUL'
            : pe.step === 'SELECT_CALL_CARD_FROM_DROP'
              ? 'DROP'
              : 'HAND';
        const allRc: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
        if (chosen.length === 1) {
          const openCircles = allRc.filter((c) => !player.circles[c]);
          const validCircles = pe.pendingCallOpenOnly
            ? openCircles
            : openCircles.length > 0
              ? openCircles
              : allRc;
          if (validCircles.length === 1) {
            finishCallToCircle(state, registry, events, input.playerId, chosen[0], fromZone, validCircles[0], {
              asRest: pe.pendingCallAsRest,
              returnToHandAtEnd: pe.pendingCallReturnToHandAtEnd,
              buffSourceId: pe.pendingCallBuffSelfByPower ? pe.sourceInstanceId : undefined,
            });
          } else if (validCircles.length > 1) {
            pe.step = 'SELECT_CALL_CIRCLE';
            pe.pendingCallCardId = chosen[0];
            pe.pendingCallFromZone = fromZone;
            state.prompt = {
              type: 'CHOOSE_CIRCLE',
              playerId: input.playerId,
              reason: `Choose a Rear-guard circle to call ${getCardDef(registry, state.cards[chosen[0]]).name}`,
              validCircles,
            };
            return { state, events };
          }
        } else if (chosen.length > 1) {
          const openCircles = allRc.filter((c) => !player.circles[c]);
          const targetCircles = openCircles.length >= chosen.length ? openCircles : allRc;
          for (let i = 0; i < chosen.length && i < targetCircles.length; i++) {
            finishCallToCircle(state, registry, events, input.playerId, chosen[i], fromZone, targetCircles[i], {
              asRest: pe.pendingCallAsRest,
              returnToHandAtEnd: pe.pendingCallReturnToHandAtEnd,
              buffSourceId: pe.pendingCallBuffSelfByPower ? pe.sourceInstanceId : undefined,
            });
          }
        }
      } else if (pe.step === 'SELECT_STAND_ALLY_RG') {
        for (const id of chosen) {
          state.cards[id].orientation = 'STAND';
          emit(state, events, 'UNIT_STOOD', input.playerId, { cardInstanceId: id });
          queueAutoAbilities(state, registry, 'UNIT_STOOD', id);
        }
      } else if (pe.step === 'PAY_PUT_ALLY_RG_TO_SOUL') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const c = state.cards[id];
          if (c.circleId) {
            player.circles[c.circleId] = null;
            c.circleId = undefined;
          }
          c.zone = 'SOUL';
          c.orientation = 'STAND';
          c.faceUp = true;
          player.soul.push(c.instanceId);
          state.modifiers = state.modifiers.filter((m) => m.targetInstanceId !== c.instanceId);
          state.grantedAbilities = state.grantedAbilities.filter(
            (g) => g.targetInstanceId !== c.instanceId
          );
          notifyCardPutToSoul(state, registry, input.playerId);
        }
      } else if (pe.step === 'PAY_PUT_HAND_TO_SOUL') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const idx = player.hand.indexOf(id);
          if (idx !== -1) player.hand.splice(idx, 1);
          state.cards[id].zone = 'SOUL';
          state.cards[id].faceUp = true;
          player.soul.push(id);
          notifyCardPutToSoul(state, registry, input.playerId);
        }
      } else if (pe.step === 'PAY_PUT_FACEUP_DAMAGE_TO_SOUL') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const idx = player.damage.indexOf(id);
          if (idx !== -1) player.damage.splice(idx, 1);
          state.cards[id].zone = 'SOUL';
          state.cards[id].faceUp = true;
          player.soul.push(id);
          notifyCardPutToSoul(state, registry, input.playerId);
        }
      } else if (pe.step === 'SELECT_RETIRE_TARGET' || pe.step === 'SELECT_OPPONENT_OWN_RETIRE') {
        for (const id of chosen) {
          retireUnit(state, registry, events, id, true);
        }
      } else if (pe.step === 'SELECT_STIL_VAMPIR_TARGET') {
        const rgId = chosen[0];
        if (rgId) {
          const opp = opponentOf(pe.playerId);
          const oppPlayer = state.players[opp];
          const oppVg = getVanguard(state, opp);
          const rgCard = state.cards[rgId];
          if (rgCard.circleId) oppPlayer.circles[rgCard.circleId] = null;
          if (oppVg) {
            oppVg.zone = 'SOUL';
            oppVg.circleId = undefined;
            oppVg.orientation = 'STAND';
            oppPlayer.soul.push(oppVg.instanceId);
          }
          rgCard.zone = 'VC';
          rgCard.circleId = 'VC';
          rgCard.orientation = 'STAND';
          rgCard.faceUp = true;
          oppPlayer.circles.VC = rgId;
          if (!state.endOfTurnForcedRideFromSoul.includes(opp)) {
            state.endOfTurnForcedRideFromSoul.push(opp);
          }
        }
      } else if (pe.step === 'SELECT_FORCED_RIDE_FROM_SOUL') {
        const rideId = chosen[0];
        const targetPlayer = state.players[input.playerId];
        if (rideId) {
          const sIdx = targetPlayer.soul.indexOf(rideId);
          if (sIdx !== -1) targetPlayer.soul.splice(sIdx, 1);
          const oldVg = getVanguard(state, input.playerId);
          if (oldVg) {
            oldVg.zone = 'SOUL';
            oldVg.circleId = undefined;
            oldVg.orientation = 'STAND';
            targetPlayer.soul.push(oldVg.instanceId);
          }
          const newCard = state.cards[rideId];
          newCard.zone = 'VC';
          newCard.circleId = 'VC';
          newCard.orientation = 'STAND';
          newCard.faceUp = true;
          targetPlayer.circles.VC = rideId;
          emit(state, events, 'CARD_RODE', input.playerId, {
            newVanguardId: rideId,
            previousVanguardId: oldVg?.instanceId ?? null,
            cardName: getCardDef(registry, newCard).name,
            grade: getCardDef(registry, newCard).grade,
          });
        }
      } else if (pe.step === 'SELECT_SEARCH_DECK_TO_HAND') {
        const foundId = chosen[0];
        const player = state.players[input.playerId];
        if (foundId) {
          player.deck = player.deck.filter((id) => id !== foundId);
          const shuf = shuffleArray(player.deck, state.rngState);
          state.rngState = shuf.nextState;
          player.deck = shuf.shuffled;
          const c = state.cards[foundId];
          c.zone = 'HAND';
          c.faceUp = true;
          player.hand.push(foundId);
          emit(state, events, 'CARD_DRAWN', input.playerId, { cardInstanceId: foundId });
        }
      } else if (pe.step === 'SELECT_CALL_CARD_FROM_DECK') {
        const player = state.players[input.playerId];
        const allRc: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];
        if (chosen.length > 1) {
          const openCircles = allRc.filter((c) => !player.circles[c]);
          const targetCircles = openCircles.length >= chosen.length ? openCircles : allRc;
          for (let i = 0; i < chosen.length && i < targetCircles.length; i++) {
            finishCallToCircle(state, registry, events, input.playerId, chosen[i], 'DECK', targetCircles[i], {
              asRest: pe.pendingCallAsRest,
              bottomAtEnd: pe.pendingCallBottomAtEnd,
              skipShuffle: i < chosen.length - 1,
            });
          }
        } else if (chosen[0]) {
          const chosenCardId = chosen[0];
          const sourceCircle = state.cards[pe.sourceInstanceId]?.circleId;
          const pairedSameCol: Record<CircleId, RearguardCircleId> = {
            FL: 'BL',
            BL: 'FL',
            VC: 'BC',
            BC: 'BL',
            FR: 'BR',
            BR: 'FR',
          };
          const openCircles = pe.pendingCallSameColumn
            ? sourceCircle && !player.circles[pairedSameCol[sourceCircle]]
              ? [pairedSameCol[sourceCircle]]
              : []
            : allRc.filter((c) => !player.circles[c]);
          const validCircles = pe.pendingCallOpenOnly || pe.pendingCallSameColumn
            ? openCircles
            : openCircles.length > 0
              ? openCircles
              : allRc;
          if (validCircles.length === 1) {
            finishCallToCircle(state, registry, events, input.playerId, chosenCardId, 'DECK', validCircles[0], {
              asRest: pe.pendingCallAsRest,
              bottomAtEnd: pe.pendingCallBottomAtEnd,
            });
          } else if (validCircles.length > 1) {
            pe.step = 'SELECT_CALL_CIRCLE';
            pe.pendingCallCardId = chosenCardId;
            pe.pendingCallFromZone = 'DECK';
            state.prompt = {
              type: 'CHOOSE_CIRCLE',
              playerId: input.playerId,
              reason: `Choose a Rear-guard circle to call ${getCardDef(registry, state.cards[chosenCardId]).name}`,
              validCircles,
            };
            return { state, events };
          }
        }
      } else if (pe.step === 'SELECT_HAND_TO_SOUL') {
        const player = state.players[input.playerId];
        for (const id of chosen) {
          const idx = player.hand.indexOf(id);
          if (idx !== -1) player.hand.splice(idx, 1);
          state.cards[id].zone = 'SOUL';
          state.cards[id].faceUp = true;
          player.soul.push(id);
          notifyCardPutToSoul(state, registry, input.playerId);
        }
      } else if (pe.step === 'SELECT_BUFF_TARGETS' && pe.buffEffect) {
        for (const targetId of chosen) {
          const modId = `m${state.eventSeq}_${state.modifiers.length + 1}`;
          state.modifiers.push({
            id: modId,
            sourceInstanceId: pe.sourceInstanceId,
            targetInstanceId: targetId,
            stat: pe.buffEffect.stat,
            value: pe.buffEffect.value,
            duration: pe.buffEffect.duration,
          });
          emit(state, events, 'MODIFIER_ADDED', input.playerId, {
            targetId,
            stat: pe.buffEffect.stat,
            value: pe.buffEffect.value,
            duration: pe.buffEffect.duration,
          });
          if (pe.buffEffect.retireAtEnd && !state.endOfTurnRetire.includes(targetId)) {
            state.endOfTurnRetire.push(targetId);
          }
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
        notifyOtherAllyPlacedOnRc(state, registry, pe.playerId, selfCard.instanceId);
      } else if (pe.step === 'SELECT_CALL_CIRCLE' && pe.pendingCallCardId) {
        if (pe.pendingCallFromZone) {
          finishCallToCircle(
            state,
            registry,
            events,
            input.playerId,
            pe.pendingCallCardId,
            pe.pendingCallFromZone,
            chosenCircle,
            {
              asRest: pe.pendingCallAsRest,
              bottomAtEnd: pe.pendingCallBottomAtEnd,
              returnToHandAtEnd: pe.pendingCallReturnToHandAtEnd,
              buffSourceId: pe.pendingCallBuffSelfByPower ? pe.sourceInstanceId : undefined,
            }
          );
        } else {
          // Card already removed from top of deck (e.g. Badhabh Caar)
          const player = state.players[input.playerId];
          const c = state.cards[pe.pendingCallCardId];
          const existingId = player.circles[chosenCircle];
          if (existingId) retireUnit(state, registry, events, existingId);
          c.zone = 'RC';
          c.circleId = chosenCircle;
          c.orientation = 'STAND';
          c.faceUp = true;
          player.circles[chosenCircle] = c.instanceId;
          emit(state, events, 'UNIT_CALLED', input.playerId, {
            cardInstanceId: c.instanceId,
            circleId: chosenCircle,
            cardName: getCardDef(registry, c).name,
          });
          queueAutoAbilities(state, registry, 'UNIT_PLACED', c.instanceId);
          notifyOtherAllyPlacedOnRc(state, registry, input.playerId, c.instanceId);
        }
        pe.pendingCallCardId = undefined;
        pe.pendingCallFromZone = undefined;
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
      queueMainPhaseStart(state, registry, state.activePlayer);
      advanceGame(state, registry, events);
      return { state, events };
    }
    if (input.type === 'RIDE') {
      if (state.cannotNormalRideThisTurn.includes(state.activePlayer)) {
        return fail('You cannot normal ride during this Ride Phase.');
      }
      const handIdx = player.hand.indexOf(input.cardInstanceId);
      if (handIdx === -1) return fail('Card is not in your hand.');
      const newCard = state.cards[input.cardInstanceId];
      const newDef = getCardDef(registry, newCard);
      const currentVg = getVanguard(state, state.activePlayer);
      if (!currentVg) return fail('No current Vanguard.');
      const currentGrade = getEffectiveStats(state, registry, currentVg.instanceId).grade;
      const newGrade = getEffectiveStats(state, registry, newCard.instanceId).grade;

      if (newGrade !== currentGrade && newGrade !== currentGrade + 1) {
        return fail(
          `Cannot ride Grade ${newGrade} over Grade ${currentGrade} (must be same grade or +1).`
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
      queueAutoAbilities(state, registry, 'RODE_CLAN_UNIT', newCard.instanceId, {
        previousVanguardId: currentVg.instanceId,
      });
      queueAutoAbilities(state, registry, 'UNIT_PLACED', newCard.instanceId);
      queueAllyVgPlaced(state, registry, state.activePlayer, newCard.instanceId);

      state.phase = 'MAIN';
      emit(state, events, 'PHASE_CHANGED', state.activePlayer, { phase: 'MAIN' });
      queueMainPhaseStart(state, registry, state.activePlayer);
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
      const cardGrade = getEffectiveStats(state, registry, card.instanceId).grade;

      if (cardGrade > vgGrade) {
        return fail(`Cannot call Grade ${cardGrade} when your Vanguard is Grade ${vgGrade}.`);
      }

      const circle: RearguardCircleId = input.circleId;
      const existingId = player.circles[circle];
      if (existingId) {
        retireUnit(state, registry, events, existingId);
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
      notifyOtherAllyPlacedOnRc(state, registry, state.activePlayer, card.instanceId);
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
      const allAbilities = [
        ...def.abilities,
        ...state.grantedAbilities
          .filter((g) => g.targetInstanceId === card.instanceId)
          .map((g) => g.ability),
      ];
      const ab = allAbilities.find((a) => a.id === input.abilityId && a.type === 'ACT');
      if (!ab) return fail('ACT ability not found.');
      if (
        !ab.zones.includes(card.zone as 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP' | 'SOUL' | 'DAMAGE' | 'BIND')
      ) {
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
      const atkStats = getEffectiveStats(state, registry, atkId);
      if (atkStats.cannotAttack) {
        if (checkCondition(state, registry, atkId, 'restraint_check', { type: 'HAS_RESTRAINT' })) {
          return fail('This unit has Restraint and cannot attack.');
        }
        return fail('This unit cannot attack.');
      }
      if (atkStats.cannotAttackRg && input.targetCircle !== 'VC') {
        return fail('This unit cannot attack a rear-guard.');
      }
      const isBackRowTarget =
        input.targetCircle === 'BL' || input.targetCircle === 'BC' || input.targetCircle === 'BR';
      if (isBackRowTarget && !atkStats.canAttackBackRow) {
        return fail('Cannot attack an opponent unit in the back row.');
      }

      const opp = state.players[opponentOf(state.activePlayer)];
      const targetId = opp.circles[input.targetCircle];
      if (!targetId) return fail(`Opponent has no unit on ${input.targetCircle}.`);

      let boosterId: string | undefined;
      if (input.boost) {
        if (atkStats.cannotBeBoosted) {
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
          const bStats = getEffectiveStats(state, registry, bId);
          if (bStats.cannotBoostRg && input.attackerCircle !== 'VC') {
            return fail(`${bDef.name} cannot boost a rear-guard.`);
          }
          if (bStats.cannotBoostMaxGrade2 && atkStats.grade <= 2) {
            return fail(`${bDef.name} cannot boost grade 2 or less units.`);
          }
          bCard.orientation = 'REST';
          notifyAllyRgRested(state, registry, state.activePlayer, bId);
          boosterId = bId;
        }
      }

      atkCard.orientation = 'REST';
      if (input.attackerCircle !== 'VC') {
        notifyAllyRgRested(state, registry, state.activePlayer, atkId);
      }

      let allTargets:
        | { targetId: string; targetCircle: CircleId; guardIds: string[] }[]
        | undefined;
      if (atkStats.attackAllFrontRow) {
        const orderedCircles: FrontCircleId[] = [
          ...(input.targetCircle === 'FL' || input.targetCircle === 'VC' || input.targetCircle === 'FR'
            ? [input.targetCircle as FrontCircleId]
            : []),
          ...FRONT_CIRCLES.filter((c) => c !== input.targetCircle),
        ];
        allTargets = [];
        for (const c of orderedCircles) {
          const id = opp.circles[c];
          if (id) {
            allTargets.push({ targetId: id, targetCircle: c, guardIds: [] });
          }
        }
      }

      state.battlesThisTurn += 1;
      state.battle = {
        step: 'GUARD',
        attackerId: atkId,
        attackerCircle: input.attackerCircle,
        boosterId,
        targetId: allTargets && allTargets.length > 0 ? allTargets[0].targetId : targetId,
        targetCircle: allTargets && allTargets.length > 0 ? allTargets[0].targetCircle : input.targetCircle,
        guardIds: [],
        allTargets: allTargets && allTargets.length > 1 ? allTargets : undefined,
        guardTargetIndex: allTargets && allTargets.length > 1 ? 0 : undefined,
        remainingDrives: 0,
        remainingDamage: 0,
      };

      emit(state, events, 'ATTACK_DECLARED', state.activePlayer, {
        attackerId: atkId,
        targetId: state.battle.targetId,
        targetIds: state.battle.allTargets?.map((t) => t.targetId),
        boosterId: boosterId ?? null,
      });
      if (boosterId) {
        emit(state, events, 'UNIT_BOOSTED', state.activePlayer, {
          boosterId,
          attackerId: atkId,
        });
      }

      const activeVg = getVanguard(state, state.activePlayer);
      if (activeVg) {
        queueAutoAbilities(state, registry, 'ATTACK_STEP_BEGIN', activeVg.instanceId);
        queueAutoAbilities(state, registry, 'ALLY_UNIT_ATTACK_DECLARED', activeVg.instanceId, {
          attackerUnitId: atkId,
        });
      }

      queueAutoAbilities(state, registry, 'ATTACK_DECLARED', atkId);
      const attacksVg =
        input.targetCircle === 'VC' ||
        !!state.battle.allTargets?.some((t) => t.targetCircle === 'VC');
      if (attacksVg) {
        queueAutoAbilities(state, registry, 'ATTACK_DECLARED_VG', atkId);
      }
      if (boosterId) {
        queueAutoAbilities(state, registry, 'BOOST_DECLARED', boosterId, {
          boostedUnitId: atkId,
        });
        queueAutoAbilities(state, registry, 'UNIT_BOOSTED', atkId, {
          boosterUnitId: boosterId,
        });
      }
      advanceGame(state, registry, events);
      return { state, events };
    }

    return fail('Invalid action in BATTLE phase.');
  }

  return fail(`Unhandled input ${input.type} in phase ${state.phase}.`);
}
