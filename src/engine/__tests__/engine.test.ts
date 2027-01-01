import { describe, expect, it } from 'vitest';
import { chooseBotInput } from '../../ai/bot.ts';
import { validateDeck } from '../../cards/registry.ts';
import {
  CARD_REGISTRY,
  DECK_PRESETS,
  getKageroStarterDeck,
  getRoyalPaladinStarterDeck,
} from '../../cards/starterDecks.ts';
import { applyInput, createInitialState } from '../engine.ts';
import { getEffectiveStats } from '../stats.ts';
import { GameState } from '../types.ts';

function startStandardGame(seed = 42, firstPlayer: 'P1' | 'P2' = 'P1'): GameState {
  const rp = getRoyalPaladinStarterDeck();
  const kg = getKageroStarterDeck();
  let res = createInitialState({
    seed,
    firstPlayer,
    p1Name: 'Aichi (RP)',
    p2Name: 'Kai (KG)',
    p1StarterDefId: rp.starter,
    p1DeckDefIds: rp.deck,
    p2StarterDefId: kg.starter,
    p2DeckDefIds: kg.deck,
    registry: CARD_REGISTRY,
  });
  const secondPlayer = firstPlayer === 'P1' ? 'P2' : 'P1';
  res = applyInput(res.state, CARD_REGISTRY, {
    type: 'REDRAW',
    playerId: firstPlayer,
    returnCardIds: [],
  });
  res = applyInput(res.state, CARD_REGISTRY, {
    type: 'REDRAW',
    playerId: secondPlayer,
    returnCardIds: [],
  });
  return res.state;
}

describe('Deck Validation', () => {
  it('validates both starter decks as 50-card legal decks', () => {
    const rp = getRoyalPaladinStarterDeck();
    const kg = getKageroStarterDeck();
    expect(validateDeck(rp.starter, rp.deck, CARD_REGISTRY)).toEqual({
      valid: true,
      errors: [],
    });
    expect(validateDeck(kg.starter, kg.deck, CARD_REGISTRY)).toEqual({
      valid: true,
      errors: [],
    });
  });

  it('rejects decks with wrong trigger count, card count, or > 4 Sentinels', () => {
    const rp = getRoyalPaladinStarterDeck();
    const res = validateDeck(rp.starter, rp.deck.slice(1), CARD_REGISTRY);
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);

    // 5 Sentinels (4 Iseult + 1 Barri) must be rejected
    const fiveSentinelDeck = [...rp.deck];
    const replaceIdx = fiveSentinelDeck.findIndex((id) => id === 'rp_g1_vanilla');
    fiveSentinelDeck[replaceIdx] = 'kg_g1_pg';
    const sentinelRes = validateDeck(rp.starter, fiveSentinelDeck, CARD_REGISTRY);
    expect(sentinelRes.valid).toBe(false);
    expect(sentinelRes.errors.some((e) => e.includes('Sentinel'))).toBe(true);
  });

  it('validates all Season 1 preset decks as legal 50-card decks', () => {
    for (const preset of DECK_PRESETS) {
      const { starter, deck } = preset.getDeck();
      expect(
        validateDeck(starter, deck, CARD_REGISTRY),
        `Preset ${preset.name} should be valid`
      ).toEqual({
        valid: true,
        errors: [],
      });
    }
  });
});

describe('Core Turn Flow, Riding, Calling & First Turn Rule', () => {
  it('randomly selects the first player deterministically from seed and supports P2 going first', () => {
    const rp = getRoyalPaladinStarterDeck();
    const kg = getKageroStarterDeck();
    const counts = { P1: 0, P2: 0 };

    for (let seed = 1; seed <= 100; seed++) {
      const res = createInitialState({
        seed,
        p1StarterDefId: rp.starter,
        p1DeckDefIds: rp.deck,
        p2StarterDefId: kg.starter,
        p2DeckDefIds: kg.deck,
        registry: CARD_REGISTRY,
      });
      const first = res.state.activePlayer;
      counts[first] += 1;
      expect(res.state.prompt).toEqual({ type: 'REDRAW', playerId: first });
      expect(res.events[0].payload.firstPlayer).toBe(first);

      // Same seed always chooses the same first player
      const replay = createInitialState({
        seed,
        p1StarterDefId: rp.starter,
        p1DeckDefIds: rp.deck,
        p2StarterDefId: kg.starter,
        p2DeckDefIds: kg.deck,
        registry: CARD_REGISTRY,
      });
      expect(replay.state.activePlayer).toBe(first);
    }

    expect(counts.P1).toBeGreaterThan(25);
    expect(counts.P2).toBeGreaterThan(25);

    // Full Turn 1 flow when P2 goes first
    let res = createInitialState({
      seed: 101,
      firstPlayer: 'P2',
      p1StarterDefId: rp.starter,
      p1DeckDefIds: rp.deck,
      p2StarterDefId: kg.starter,
      p2DeckDefIds: kg.deck,
      registry: CARD_REGISTRY,
    });
    expect(res.state.activePlayer).toBe('P2');
    expect(res.state.prompt).toEqual({ type: 'REDRAW', playerId: 'P2' });

    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'REDRAW',
      playerId: 'P2',
      returnCardIds: [],
    });
    expect(res.error).toBeUndefined();
    expect(res.state.prompt).toEqual({ type: 'REDRAW', playerId: 'P1' });

    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'REDRAW',
      playerId: 'P1',
      returnCardIds: [],
    });
    expect(res.error).toBeUndefined();
    expect(res.state.activePlayer).toBe('P2');
    expect(res.state.turnNumber).toBe(1);
    expect(res.state.phase).toBe('RIDE');
    expect(res.state.players.P2.hand.length).toBe(6);
    expect(res.state.players.P1.hand.length).toBe(5);

    res = applyInput(res.state, CARD_REGISTRY, { type: 'SKIP_RIDE', playerId: 'P2' });
    expect(res.error).toBeUndefined();
    const battleAttempt = applyInput(res.state, CARD_REGISTRY, {
      type: 'ENTER_BATTLE',
      playerId: 'P2',
    });
    expect(battleAttempt.error).toContain('Turn 1');

    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P2' });
    expect(res.state.activePlayer).toBe('P1');
    expect(res.state.turnNumber).toBe(2);
    expect(res.state.phase).toBe('RIDE');
    expect(res.state.players.P1.hand.length).toBe(6);
  });

  it('progresses from Setup -> Redraw -> Stand -> Draw -> Ride and blocks Turn 1 attack', () => {
    let state = startStandardGame(101);
    expect(state.phase).toBe('RIDE');
    expect(state.activePlayer).toBe('P1');
    expect(state.turnNumber).toBe(1);
    expect(state.players.P1.hand.length).toBe(6); // 5 starting + 1 draw

    // Skip ride -> MAIN
    let res = applyInput(state, CARD_REGISTRY, { type: 'SKIP_RIDE', playerId: 'P1' });
    expect(res.error).toBeUndefined();
    expect(res.state.phase).toBe('MAIN');

    // Attempt to enter Battle Phase on Turn 1 -> blocked
    const battleAttempt = applyInput(res.state, CARD_REGISTRY, {
      type: 'ENTER_BATTLE',
      playerId: 'P1',
    });
    expect(battleAttempt.error).toContain('Turn 1');

    // End Turn -> P2 Turn 2 Ride Phase
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(res.state.activePlayer).toBe('P2');
    expect(res.state.turnNumber).toBe(2);
    expect(res.state.phase).toBe('RIDE');
    expect(res.state.players.P2.hand.length).toBe(6);
  });

  it('enforces grade rules when riding and calling', () => {
    let state = startStandardGame(7);
    // Inject a G1 and G3 into P1 hand for deterministic check
    const g1Id = Object.values(state.cards).find(
      (c) => c.ownerId === 'P1' && c.zone === 'DECK' && CARD_REGISTRY[c.cardDefId].grade === 1
    )!.instanceId;
    const g3Id = Object.values(state.cards).find(
      (c) => c.ownerId === 'P1' && c.zone === 'DECK' && CARD_REGISTRY[c.cardDefId].grade === 3
    )!.instanceId;

    state.players.P1.deck = state.players.P1.deck.filter((id) => id !== g1Id && id !== g3Id);
    state.players.P1.hand.push(g1Id, g3Id);
    state.cards[g1Id].zone = 'HAND';
    state.cards[g3Id].zone = 'HAND';

    // Cannot ride G3 over G0
    const badRide = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: g3Id,
    });
    expect(badRide.error).toContain('Cannot ride Grade 3 over Grade 0');

    // Can ride G1 over G0 (triggers Wingal Brave's Forerunner skill!)
    let goodRide = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: g1Id,
    });
    expect(goodRide.error).toBeUndefined();
    expect(goodRide.state.players.P1.circles.VC).toBe(g1Id);
    expect(goodRide.state.phase).toBe('MAIN');
    // Accept Wingal Brave Forerunner -> prompts player to choose any open RC!
    expect(goodRide.state.prompt?.type).toBe('ABILITY_CONFIRM');
    goodRide = applyInput(goodRide.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(goodRide.state.prompt?.type).toBe('CHOOSE_CIRCLE');
    goodRide = applyInput(goodRide.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedCircle: 'BL',
    });
    expect(goodRide.state.players.P1.circles.BL).toBeTruthy();

    // Cannot call G3 when VG is G1
    const badCall = applyInput(goodRide.state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: g3Id,
      circleId: 'FL',
    });
    expect(badCall.error).toContain('Cannot call Grade 3');
  });
});

describe('Battle Phase, Perfect Guard, Crossride & Break Ride', () => {
  it('resolves Perfect Guard (Sentinel) to nullify an attack completely', () => {
    let state = startStandardGame(12);
    // Fast-forward to Turn 2 (P2's Battle Phase)
    state.turnNumber = 2;
    state.activePlayer = 'P2';
    state.phase = 'BATTLE';

    // Ensure P1 has Flash Shield, Iseult (PG) and another RP card in hand
    const pgId = Object.values(state.cards).find(
      (c) => c.ownerId === 'P1' && c.cardDefId === 'rp_g1_pg'
    )!.instanceId;
    const discardId = Object.values(state.cards).find(
      (c) => c.ownerId === 'P1' && c.instanceId !== pgId && c.zone === 'DECK'
    )!.instanceId;

    // Remove from deck/hand and place in hand
    state.players.P1.deck = state.players.P1.deck.filter((id) => id !== pgId && id !== discardId);
    if (!state.players.P1.hand.includes(pgId)) state.players.P1.hand.push(pgId);
    if (!state.players.P1.hand.includes(discardId)) state.players.P1.hand.push(discardId);
    state.cards[pgId].zone = 'HAND';
    state.cards[discardId].zone = 'HAND';

    // Buff P2 VG to 99,000 power so only a Perfect Guard can stop it
    const p2VgId = state.players.P2.circles.VC!;
    state.modifiers.push({
      id: 'huge_buff',
      sourceInstanceId: p2VgId,
      targetInstanceId: p2VgId,
      stat: 'POWER',
      value: 99000,
      duration: 'UNTIL_END_OF_TURN',
    });

    // Put a non-trigger on top of P2 deck so drive check doesn't prompt
    const nonTrig = state.players.P2.deck.find(
      (id) => !CARD_REGISTRY[state.cards[id].cardDefId].triggerType
    )!;
    state.players.P2.deck = [nonTrig, ...state.players.P2.deck.filter((id) => id !== nonTrig)];

    // P2 declares attack on P1 VC
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res.state.prompt?.type).toBe('GUARD_ACTION');

    // Pre-2018 rule: P1 (on Grade 0 VG) cannot guard with a Grade 1 Perfect Guard
    const blocked = applyInput(res.state, CARD_REGISTRY, {
      type: 'CALL_GUARD',
      playerId: 'P1',
      cardInstanceId: pgId,
    });
    expect(blocked.error).toContain('Cannot guard with Grade 1');

    // Upgrade P1's Vanguard to Grade 1 so Grade 1 Perfect Guard is legal
    const g1VgId = res.state.players.P1.deck.find(
      (id) => CARD_REGISTRY[res.state.cards[id].cardDefId].grade === 1
    )!;
    res.state.players.P1.deck = res.state.players.P1.deck.filter((id) => id !== g1VgId);
    res.state.cards[g1VgId].zone = 'VC';
    res.state.cards[g1VgId].circleId = 'VC';
    res.state.cards[g1VgId].faceUp = true;
    res.state.players.P1.circles.VC = g1VgId;

    // P1 calls Perfect Guard
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'CALL_GUARD',
      playerId: 'P1',
      cardInstanceId: pgId,
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');

    // P1 accepts optional PG skill
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');

    // P1 discards 1 Royal Paladin
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [discardId],
    });
    expect(res.state.prompt?.type).toBe('GUARD_ACTION');

    // P1 passes guard -> Drive Check -> Attack Misses despite 104,000 power!
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'PASS_GUARD',
      playerId: 'P1',
    });
    expect(res.events.some((e) => e.type === 'ATTACK_MISSED')).toBe(true);
    expect(res.state.players.P1.damage.length).toBe(0);
    expect(res.state.battle).toBeNull();
  });

  it('allows taking back a guard card before confirming Guard Step', () => {
    let state = startStandardGame(21);
    state.turnNumber = 2;
    state.activePlayer = 'P2';
    state.phase = 'BATTLE';

    // Give P1 a G1 guard card in hand
    const guardId = state.players.P1.hand.find(
      (id) => CARD_REGISTRY[state.cards[id].cardDefId].baseShield > 0
    )!;
    const handBefore = state.players.P1.hand.length;

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'CALL_GUARD',
      playerId: 'P1',
      cardInstanceId: guardId,
    });
    expect(res.state.battle?.guardIds).toContain(guardId);
    expect(res.state.players.P1.hand.length).toBe(handBefore - 1);

    // Take back the guard card
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'REMOVE_GUARD',
      playerId: 'P1',
      cardInstanceId: guardId,
    });
    expect(res.error).toBeUndefined();
    expect(res.state.battle?.guardIds).not.toContain(guardId);
    expect(res.state.players.P1.hand.length).toBe(handBefore);
    expect(res.state.cards[guardId].zone).toBe('HAND');
  });

  it('activates Crossride (+2000 CONT) when Dragonic Overlord is in Soul', () => {
    const state = startStandardGame(55);
    const overlordId = Object.values(state.cards).find(
      (c) => c.ownerId === 'P2' && c.cardDefId === 'kg_g3_overlord'
    )!.instanceId;
    const doteId = Object.values(state.cards).find(
      (c) => c.ownerId === 'P2' && c.cardDefId === 'kg_g3_the_end'
    )!.instanceId;

    // Put DOTE on VC without Overlord in Soul -> 11,000
    state.players.P2.circles.VC = doteId;
    state.cards[doteId].zone = 'VC';
    state.cards[doteId].circleId = 'VC';
    expect(getEffectiveStats(state, CARD_REGISTRY, doteId).power).toBe(11000);

    // Put Dragonic Overlord in Soul -> 13,000!
    state.cards[overlordId].zone = 'SOUL';
    state.players.P2.soul.push(overlordId);
    expect(getEffectiveStats(state, CARD_REGISTRY, doteId).power).toBe(13000);
  });

  it('activates King of Knights, Alfred CONT (+2000 per Royal Paladin RG & cannot be boosted)', () => {
    const state = startStandardGame(99);
    const alfredId = Object.values(state.cards).find(
      (c) => c.ownerId === 'P1' && c.cardDefId === 'rp_g3_alfred_breakride'
    )!.instanceId;
    const rg1 = Object.values(state.cards).find(
      (c) => c.ownerId === 'P1' && c.cardDefId === 'rp_g2_vanilla'
    )!.instanceId;
    const rg2 = Object.values(state.cards).find(
      (c) => c.ownerId === 'P1' && c.cardDefId === 'rp_g1_vanilla'
    )!.instanceId;

    // Place Alfred on P1 VC (base 10,000, cannot be boosted)
    state.players.P1.circles.VC = alfredId;
    state.cards[alfredId].zone = 'VC';
    state.cards[alfredId].circleId = 'VC';
    expect(getEffectiveStats(state, CARD_REGISTRY, alfredId).power).toBe(10000);
    expect(getEffectiveStats(state, CARD_REGISTRY, alfredId).cannotBeBoosted).toBe(true);

    // Add 2 Royal Paladin Rear-guards -> 10,000 + 4,000 = 14,000 on P1's turn!
    state.players.P1.circles.FL = rg1;
    state.cards[rg1].zone = 'RC';
    state.cards[rg1].circleId = 'FL';
    state.players.P1.circles.BL = rg2;
    state.cards[rg2].zone = 'RC';
    state.cards[rg2].circleId = 'BL';
    expect(getEffectiveStats(state, CARD_REGISTRY, alfredId).power).toBe(14000);
  });

  it('auto-assigns trigger +5000 Power and +1 Critical when only 1 unit is on field', () => {
    let state = startStandardGame(33);
    state.turnNumber = 2;
    state.activePlayer = 'P2';
    state.phase = 'BATTLE';

    // Put a Critical Trigger on top of P2's deck, and a non-trigger on top of P1's deck
    const critId = state.players.P2.deck.find(
      (id) => CARD_REGISTRY[state.cards[id].cardDefId].triggerType === 'CRITICAL'
    )!;
    state.players.P2.deck = [critId, ...state.players.P2.deck.filter((id) => id !== critId)];

    const p1NonTrigs = state.players.P1.deck
      .filter((id) => !CARD_REGISTRY[state.cards[id].cardDefId].triggerType)
      .slice(0, 2);
    state.players.P1.deck = [
      ...p1NonTrigs,
      ...state.players.P1.deck.filter((id) => !p1NonTrigs.includes(id)),
    ];

    const p2VgId = state.players.P2.circles.VC!;
    const basePwr = getEffectiveStats(state, CARD_REGISTRY, p2VgId).power;

    // P2 attacks with only VC on field -> P1 passes guard -> Critical Trigger auto-resolves without prompting!
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P1' });

    expect(res.state.prompt).toBeNull();
    expect(res.state.battle).toBeNull();
    expect(getEffectiveStats(res.state, CARD_REGISTRY, p2VgId).power).toBe(basePwr + 5000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, p2VgId).critical).toBe(2);
    expect(res.state.players.P1.damage.length).toBe(2);
  });

  it('places a damage-check trigger in the Damage Zone before prompting for its power target', () => {
    let state = startStandardGame(34);
    state.turnNumber = 2;
    state.activePlayer = 'P2';
    state.phase = 'BATTLE';

    const p2DriveCard = state.players.P2.deck.find(
      (id) => !CARD_REGISTRY[state.cards[id].cardDefId].triggerType
    )!;
    state.players.P2.deck = [
      p2DriveCard,
      ...state.players.P2.deck.filter((id) => id !== p2DriveCard),
    ];

    const p1TriggerCard = state.players.P1.deck.find(
      (id) => CARD_REGISTRY[state.cards[id].cardDefId].triggerType === 'CRITICAL'
    )!;
    state.players.P1.deck = [
      p1TriggerCard,
      ...state.players.P1.deck.filter((id) => id !== p1TriggerCard),
    ];

    const p1Rearguard = state.players.P1.hand.shift()!;
    state.cards[p1Rearguard].zone = 'RC';
    state.cards[p1Rearguard].circleId = 'FL';
    state.players.P1.circles.FL = p1Rearguard;

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P1' });

    expect(res.state.prompt?.type).toBe('TRIGGER_POWER_TARGET');
    expect(res.state.cards[p1TriggerCard].zone).toBe('DAMAGE');
    expect(res.state.players.P1.damage).toContain(p1TriggerCard);
  });

  it('does not let a damage-check Heal trigger heal itself', () => {
    let state = startStandardGame(35);
    state.turnNumber = 2;
    state.activePlayer = 'P2';
    state.phase = 'BATTLE';

    const p2DriveCard = state.players.P2.deck.find(
      (id) => !CARD_REGISTRY[state.cards[id].cardDefId].triggerType
    )!;
    state.players.P2.deck = [
      p2DriveCard,
      ...state.players.P2.deck.filter((id) => id !== p2DriveCard),
    ];

    const p1HealCard = state.players.P1.deck.find(
      (id) => CARD_REGISTRY[state.cards[id].cardDefId].triggerType === 'HEAL'
    )!;
    state.players.P1.deck = [
      p1HealCard,
      ...state.players.P1.deck.filter((id) => id !== p1HealCard),
    ];

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P1' });

    expect(res.state.prompt).toBeNull();
    expect(res.state.cards[p1HealCard].zone).toBe('DAMAGE');
    expect(res.state.players.P1.damage).toContain(p1HealCard);
  });
});

describe('AI vs AI Full Match Simulation', () => {
  it('completes a full Royal Paladin vs Kagero match to GAME_OVER with zero illegal moves', () => {
    const rp = getRoyalPaladinStarterDeck();
    const kg = getKageroStarterDeck();
    let state = createInitialState({
      seed: 2026,
      p1Name: 'Bot RP',
      p2Name: 'Bot KG',
      p1StarterDefId: rp.starter,
      p1DeckDefIds: rp.deck,
      p2StarterDefId: kg.starter,
      p2DeckDefIds: kg.deck,
      registry: CARD_REGISTRY,
    }).state;

    let steps = 0;
    while (state.phase !== 'GAME_OVER' && steps < 600) {
      const actor = state.prompt ? state.prompt.playerId : state.activePlayer;
      const move = chooseBotInput(state, CARD_REGISTRY, actor);
      expect(move).not.toBeNull();
      const res = applyInput(state, CARD_REGISTRY, move!);
      expect(res.error).toBeUndefined();
      state = res.state;
      steps++;
    }

    expect(state.phase).toBe('GAME_OVER');
    expect(state.winner).not.toBeNull();
    expect(steps).toBeLessThan(600);
  });
});
