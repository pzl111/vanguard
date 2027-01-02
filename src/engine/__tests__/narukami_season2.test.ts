import { describe, expect, it } from 'vitest';
import {
  getTheBloodNarukamiDeck,
  getVermillionNarukamiDeck,
  NARUKAMI_SEASON2_PRESETS,
} from '../../cards/clans/narukami.ts';
import { validateDeck } from '../../cards/registry.ts';
import { CARD_REGISTRY, getRoyalPaladinStarterDeck } from '../../cards/starterDecks.ts';
import {
  applyInput,
  canActivateAct,
  canUnitIntercept,
  createInitialState,
} from '../engine.ts';
import { getEffectiveStats } from '../stats.ts';
import { CircleId, GameState, PlayerId } from '../types.ts';

function startBlankNarukamiGame(seed = 7777): GameState {
  const nk = getVermillionNarukamiDeck();
  const rp = getRoyalPaladinStarterDeck();
  let res = createInitialState({
    seed,
    firstPlayer: 'P1',
    p1Name: 'Kai',
    p2Name: 'Aichi',
    p1StarterDefId: nk.starter,
    p1DeckDefIds: nk.deck,
    p2StarterDefId: rp.starter,
    p2DeckDefIds: rp.deck,
    registry: CARD_REGISTRY,
  });
  res = applyInput(res.state, CARD_REGISTRY, {
    type: 'REDRAW',
    playerId: 'P1',
    returnCardIds: [],
  });
  res = applyInput(res.state, CARD_REGISTRY, {
    type: 'REDRAW',
    playerId: 'P2',
    returnCardIds: [],
  });
  return res.state;
}

let seq = 90000;
function spawn(
  state: GameState,
  ownerId: PlayerId,
  cardDefId: string,
  zone: 'HAND' | 'DECK' | 'SOUL' | 'DAMAGE' | 'DROP' | 'VC' | 'RC',
  circleId?: CircleId
): string {
  const id = `nk_t_${seq++}`;
  state.cards[id] = {
    instanceId: id,
    cardDefId,
    ownerId,
    zone,
    circleId,
    orientation: 'STAND',
    faceUp: zone !== 'DECK',
  };
  const p = state.players[ownerId];
  if (zone === 'HAND') p.hand.push(id);
  else if (zone === 'DECK') p.deck.unshift(id);
  else if (zone === 'SOUL') p.soul.push(id);
  else if (zone === 'DAMAGE') p.damage.push(id);
  else if (zone === 'DROP') p.drop.push(id);
  else if (zone === 'VC') {
    p.circles.VC = id;
    state.cards[id].circleId = 'VC';
  } else if (zone === 'RC' && circleId) {
    p.circles[circleId] = id;
  }
  return id;
}

function addDamage(state: GameState, pid: PlayerId, count: number) {
  for (let i = 0; i < count; i++) {
    spawn(state, pid, 'nk_g1_red_river_dragoon', 'DAMAGE');
  }
}

/** Put non-trigger cards on top of a player's deck so drive/damage checks are deterministic. */
function stackDeckNonTriggers(state: GameState, pid: PlayerId, count = 6) {
  for (let i = 0; i < count; i++) {
    spawn(state, pid, 'nk_g1_red_river_dragoon', 'DECK');
  }
}

describe('Season 2 Narukami — Deck Presets & Authentic Mechanics', () => {
  it('validates all 6 Season 2 Narukami deck presets and all 57 cards cleanly', () => {
    expect(NARUKAMI_SEASON2_PRESETS.length).toBe(6);
    const narukamiCards = Object.values(CARD_REGISTRY).filter((c) => c.clan === 'Narukami');
    expect(narukamiCards.length).toBe(57);
    for (const preset of NARUKAMI_SEASON2_PRESETS) {
      const d = preset.getDeck();
      const result = validateDeck(d.starter, d.deck, CARD_REGISTRY);
      expect(result.errors, `Preset ${preset.id} errors`).toEqual([]);
      expect(result.valid).toBe(true);
      expect(CARD_REGISTRY[preset.coverCardId]).toBeDefined();
    }
    const blood = getTheBloodNarukamiDeck();
    expect(validateDeck(blood.starter, blood.deck, CARD_REGISTRY).valid).toBe(true);
  });

  it('Dragonic Kaiser Vermillion (BT06): -2000 with non-Narukami, LB4 CB3 +2000 & sweeps entire front row with no intercepts and single Twin Drive', () => {
    const state = startBlankNarukamiGame();
    state.phase = 'MAIN';
    state.turnNumber = 5;

    const vermId = spawn(state, 'P1', 'nk_g3_dragonic_kaiser_vermillion', 'VC');
    // Check base 11000 power
    expect(getEffectiveStats(state, CARD_REGISTRY, vermId).power).toBe(11000);

    // Non-Narukami RG reduces Vermillion by -2000 (BT06 original rule, NOT Lord)
    const nonClanId = spawn(state, 'P1', 'rp_g1_vanilla', 'RC', 'BL');
    expect(getEffectiveStats(state, CARD_REGISTRY, vermId).power).toBe(9000);
    expect(getEffectiveStats(state, CARD_REGISTRY, vermId).cannotAttack).toBe(false);
    // Remove non-clan unit
    state.players.P1.circles.BL = null;
    delete state.cards[nonClanId];
    expect(getEffectiveStats(state, CARD_REGISTRY, vermId).power).toBe(11000);

    // Cannot activate LB4 with only 3 damage
    addDamage(state, 'P1', 3);
    expect(canActivateAct(state, CARD_REGISTRY, 'P1', vermId, 'nk_vermillion_lb4')).toBe(false);

    // At 4 damage, can activate LB4 CB3
    addDamage(state, 'P1', 1);
    expect(canActivateAct(state, CARD_REGISTRY, 'P1', vermId, 'nk_vermillion_lb4')).toBe(true);

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: vermId,
      abilityId: 'nk_vermillion_lb4',
    });
    expect(res.error).toBeUndefined();
    const lbEv = res.events.find((e) => e.type === 'ABILITY_ACTIVATED');
    expect(lbEv?.payload.isLimitBreak).toBe(true);
    // Original BT06 Vermillion gets +2000 (13000), NOT +5000
    expect(getEffectiveStats(res.state, CARD_REGISTRY, vermId).power).toBe(13000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, vermId).attackAllFrontRow).toBe(true);

    // Set up opponent front row: VG (10k) + FL G2 Interceptor (9k) + FR G2 Interceptor (9k)
    const oppVgId = spawn(res.state, 'P2', 'rp_g2_vanilla', 'VC');
    const oppFlId = spawn(res.state, 'P2', 'rp_g2_blaster_blade', 'RC', 'FL');
    const oppFrId = spawn(res.state, 'P2', 'rp_g2_bedivere', 'RC', 'FR');
    const pgId = spawn(res.state, 'P2', 'rp_g1_pg', 'HAND');
    const pgDiscardId = spawn(res.state, 'P2', 'rp_g1_vanilla', 'HAND');
    stackDeckNonTriggers(res.state, 'P1', 4);
    stackDeckNonTriggers(res.state, 'P2', 4);
    const p1HandBefore = res.state.players.P1.hand.length;

    // Enter battle and declare attack on VC
    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res.error).toBeUndefined();
    expect(res.state.battle?.allTargets?.length).toBe(3);

    // Official ruling: front-row RGs being attacked by Vermillion CANNOT intercept!
    expect(canUnitIntercept(res.state, CARD_REGISTRY, 'P2', 'FL')).toBe(false);
    expect(canUnitIntercept(res.state, CARD_REGISTRY, 'P2', 'FR')).toBe(false);

    // P2 uses Perfect Guard on target #1 (VC) ONLY
    expect(res.state.prompt?.type).toBe('GUARD_ACTION');
    if (res.state.prompt?.type === 'GUARD_ACTION') {
      expect(res.state.prompt.targetId).toBe(oppVgId);
    }
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'CALL_GUARD',
      playerId: 'P2',
      cardInstanceId: pgId,
    });
    // Confirm PG skill and discard Royal Paladin
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      accept: true,
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      selectedIds: [pgDiscardId],
    });
    // Pass guard for VC -> moves to guard FL
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    expect(res.state.prompt?.type).toBe('GUARD_ACTION');
    if (res.state.prompt?.type === 'GUARD_ACTION') {
      expect(res.state.prompt.targetId).toBe(oppFlId);
    }
    // Pass guard for FL -> moves to guard FR
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    expect(res.state.prompt?.type).toBe('GUARD_ACTION');
    if (res.state.prompt?.type === 'GUARD_ACTION') {
      expect(res.state.prompt.targetId).toBe(oppFrId);
    }
    // Pass guard for FR -> resolves Twin Drive ONCE, then compares all 3 targets!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    expect(res.error).toBeUndefined();
    expect(res.state.battle).toBeNull();

    // Vermillion performed Twin Drive!! ONCE (2 cards added to hand)
    expect(res.state.players.P1.hand.length).toBe(p1HandBefore + 2);
    // VC was protected by PG (0 damage taken)
    expect(res.state.players.P2.damage.length).toBe(0);
    // Both FL and FR were hit and retired!
    expect(res.state.players.P2.circles.FL).toBeNull();
    expect(res.state.players.P2.circles.FR).toBeNull();
    expect(res.state.players.P2.drop).toContain(oppFlId);
    expect(res.state.players.P2.drop).toContain(oppFrId);
  });

  it('Dragonic Kaiser Vermillion "THE BLOOD" (BT09): 13k Crossride, Lord, and LB5 +5000/+1 Crit front-row sweep', () => {
    const state = startBlankNarukamiGame();
    state.phase = 'MAIN';
    state.turnNumber = 6;

    const bloodId = spawn(state, 'P1', 'nk_g3_dragonic_kaiser_vermillion_the_blood', 'VC');
    expect(getEffectiveStats(state, CARD_REGISTRY, bloodId).power).toBe(11000);

    // Crossride +2000 when Dragonic Kaiser Vermillion is in soul
    spawn(state, 'P1', 'nk_g3_dragonic_kaiser_vermillion', 'SOUL');
    expect(getEffectiveStats(state, CARD_REGISTRY, bloodId).power).toBe(13000);

    // Lord prevents attacking when non-Narukami is on field
    const nonClanId = spawn(state, 'P1', 'rp_g1_vanilla', 'RC', 'BL');
    expect(getEffectiveStats(state, CARD_REGISTRY, bloodId).cannotAttack).toBe(true);
    state.players.P1.circles.BL = null;
    delete state.cards[nonClanId];
    expect(getEffectiveStats(state, CARD_REGISTRY, bloodId).cannotAttack).toBe(false);

    // LB5 requires 5 damage (4 is not enough)
    addDamage(state, 'P1', 4);
    expect(canActivateAct(state, CARD_REGISTRY, 'P1', bloodId, 'nk_the_blood_lb5')).toBe(false);
    addDamage(state, 'P1', 1);
    expect(canActivateAct(state, CARD_REGISTRY, 'P1', bloodId, 'nk_the_blood_lb5')).toBe(true);

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: bloodId,
      abilityId: 'nk_the_blood_lb5',
    });
    expect(res.error).toBeUndefined();
    expect(getEffectiveStats(res.state, CARD_REGISTRY, bloodId).power).toBe(18000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, bloodId).critical).toBe(2);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, bloodId).attackAllFrontRow).toBe(true);

    // Opponent has VG + FL; both unguarded -> FL retired & VG takes 2 damage!
    spawn(res.state, 'P2', 'rp_g2_vanilla', 'VC');
    const oppFlId = spawn(res.state, 'P2', 'rp_g2_blaster_blade', 'RC', 'FL');
    stackDeckNonTriggers(res.state, 'P1', 4);
    stackDeckNonTriggers(res.state, 'P2', 4);

    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P2.circles.FL).toBeNull();
    expect(res.state.players.P2.drop).toContain(oppFlId);
    expect(res.state.players.P2.damage.length).toBe(2);
  });

  it('Desert Gunner, Shiden disables Intercept on an opponent RG until end of turn', () => {
    const state = startBlankNarukamiGame();
    state.phase = 'MAIN';
    state.turnNumber = 3;

    spawn(state, 'P1', 'nk_g3_dragonic_kaiser_vermillion', 'VC');
    const shidenId = spawn(state, 'P1', 'nk_g2_desert_gunner_shiden', 'HAND');
    spawn(state, 'P2', 'rp_g2_vanilla', 'VC');
    const oppG2 = spawn(state, 'P2', 'rp_g2_blaster_blade', 'RC', 'FL');

    expect(getEffectiveStats(state, CARD_REGISTRY, oppG2).canIntercept).toBe(true);

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: shidenId,
      circleId: 'FL',
    });
    expect(res.error).toBeUndefined();
    // Only 1 opponent RG -> auto-applied!
    expect(getEffectiveStats(res.state, CARD_REGISTRY, oppG2).canIntercept).toBe(false);
  });

  it('Dragon Monk, Ginkaku adds a face-down damage to enable LB4 and returns a damage card to deck at End Phase', () => {
    const state = startBlankNarukamiGame();
    state.phase = 'MAIN';
    state.turnNumber = 5;

    const vermId = spawn(state, 'P1', 'nk_g3_dragonic_kaiser_vermillion', 'VC');
    addDamage(state, 'P1', 3); // 3 face-up damage -> LB4 not active yet
    const ginkakuId = spawn(state, 'P1', 'nk_g1_dragon_monk_ginkaku', 'HAND');
    const deckBefore = state.players.P1.deck.length;

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: ginkakuId,
      circleId: 'BL',
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.error).toBeUndefined();
    // Now P1 has 4 damage (1 face-down from CB1, 1 face-down from Ginkaku)
    expect(res.state.players.P1.damage.length).toBe(4);
    expect(res.state.players.P1.deck.length).toBe(deckBefore - 1);
    // LB4 condition is now met (4 damage)
    expect(res.state.players.P1.damage.length).toBeGreaterThanOrEqual(4);
    expect(vermId).toBeTruthy();

    // End turn -> Ginkaku returns 1 damage card to deck and shuffles!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P1.damage.length).toBe(3);
  });

  it('Dusty Plasma Dragon, Photon Bomber Wyvern, Hex Cannon Wyvern, and Vajra Emperor Indra apply exact Season 2 skills', () => {
    const state = startBlankNarukamiGame();
    state.phase = 'BATTLE';
    state.turnNumber = 5;

    // Dusty Plasma Dragon gets +3000 with Vermillion VG
    spawn(state, 'P1', 'nk_g3_dragonic_kaiser_vermillion_the_blood', 'VC');
    const dustyId = spawn(state, 'P1', 'nk_g2_dusty_plasma_dragon', 'RC', 'FL');
    spawn(state, 'P2', 'rp_g2_vanilla', 'VC');

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res.error).toBeUndefined();
    expect(getEffectiveStats(res.state, CARD_REGISTRY, dustyId).power).toBe(12000);

    // Vajra Emperor, Indra gets +1 Crit per copy of Indra on RC
    const state2 = startBlankNarukamiGame();
    state2.phase = 'BATTLE';
    state2.turnNumber = 5;
    const indraVc = spawn(state2, 'P1', 'nk_g3_vajra_emperor_indra', 'VC');
    spawn(state2, 'P1', 'nk_g3_vajra_emperor_indra', 'RC', 'FL');
    spawn(state2, 'P1', 'nk_g3_vajra_emperor_indra', 'RC', 'FR');
    addDamage(state2, 'P1', 1);
    spawn(state2, 'P2', 'rp_g2_vanilla', 'VC');

    let res2 = applyInput(state2, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res2.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res2 = applyInput(res2.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(getEffectiveStats(res2.state, CARD_REGISTRY, indraVc).critical).toBe(3);

    // Photon Bomber Wyvern (+4000 boost to Narukami VG when opp damage >= 3) & Hex Cannon Wyvern (+3000 when opp damage >= 3)
    const state3 = startBlankNarukamiGame();
    state3.phase = 'BATTLE';
    state3.turnNumber = 5;
    const tbdId = spawn(state3, 'P1', 'nk_g3_thunder_break_dragon', 'VC');
    spawn(state3, 'P1', 'nk_g1_photon_bomber_wyvern', 'RC', 'BC');
    const hexId = spawn(state3, 'P1', 'nk_g2_hex_cannon_wyvern', 'RC', 'FL');
    spawn(state3, 'P2', 'rp_g2_vanilla', 'VC');
    addDamage(state3, 'P2', 3);
    addDamage(state3, 'P1', 4); // Also triggers Thunder Break Dragon LB4 (+5000)!

    let res3 = applyInput(state3, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: true,
    });
    // Thunder Break Dragon: 10000 + 5000 (LB4) + 4000 (Photon Bomber Wyvern) = 19000 (plus 6000 boost = 25000 total!)
    expect(getEffectiveStats(res3.state, CARD_REGISTRY, tbdId).power).toBe(19000);
    // Finish battle
    stackDeckNonTriggers(res3.state, 'P1', 4);
    stackDeckNonTriggers(res3.state, 'P2', 4);
    res3 = applyInput(res3.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });

    // Now attack with Hex Cannon Wyvern (8000 + 3000 = 11000)
    res3 = applyInput(res3.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    expect(getEffectiveStats(res3.state, CARD_REGISTRY, hexId).power).toBe(11000);
  });

  it('Sealed Demon Dragon, Dungaree (BT08): binds 2 on ride, -2000 when bind empty, LB4 1/Turn retires front-row RG only', () => {
    const state = startBlankNarukamiGame();
    state.phase = 'RIDE';
    state.turnNumber = 5;

    spawn(state, 'P1', 'nk_g2_thunderstorm_dragoon', 'VC');
    const dungareeHand = spawn(state, 'P1', 'nk_g3_sealed_demon_dragon_dungaree', 'HAND');
    addDamage(state, 'P1', 4);
    spawn(state, 'P2', 'rp_g2_vanilla', 'VC');
    const oppFl = spawn(state, 'P2', 'rp_g2_blaster_blade', 'RC', 'FL');
    const oppBl = spawn(state, 'P2', 'rp_g1_vanilla', 'RC', 'BL');

    // Ride Dungaree -> binds 2 cards from top of deck!
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: dungareeHand,
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P1.bind.length).toBe(2);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, dungareeHand).power).toBe(11000);

    // Activate LB4 1/Turn -> puts 1 bound card to bottom of deck, retires front-row RG (FL), NOT back-row (BL)!
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: dungareeHand,
      abilityId: 'nk_dungaree_lb4',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P1.bind.length).toBe(1);
    expect(res.state.players.P2.circles.FL).toBeNull();
    expect(res.state.players.P2.drop).toContain(oppFl);
    expect(res.state.players.P2.circles.BL).toBe(oppBl);

    // 1/Turn prevents second activation this turn
    expect(canActivateAct(res.state, CARD_REGISTRY, 'P1', dungareeHand, 'nk_dungaree_lb4')).toBe(
      false
    );

    // When bind zone is empty, Dungaree gets -2000 (9000)
    res.state.players.P1.bind = [];
    expect(getEffectiveStats(res.state, CARD_REGISTRY, dungareeHand).power).toBe(9000);
  });

  it('Exorcists remove CONT penalties, Djinn cannot attack RG, Indigo cannot boost G2, Vayu +10k/RC, Vasuki +10k on G3 ride, Gyras Megablast', () => {
    const state = startBlankNarukamiGame();
    state.phase = 'MAIN';
    state.turnNumber = 5;

    spawn(state, 'P1', 'nk_g3_dragonic_kaiser_vermillion', 'VC');
    const swordId = spawn(state, 'P1', 'nk_g1_lightning_sword_wielding_exorcist_knight', 'RC', 'FL');
    expect(getEffectiveStats(state, CARD_REGISTRY, swordId).power).toBe(4000); // 8000 - 4000 CONT

    // Call Exorcist Mage, Roh Roh -> remove CONT from Lightning Sword -> becomes 8000!
    const rohHand = spawn(state, 'P1', 'nk_g1_exorcist_mage_roh_roh', 'HAND');
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: rohHand,
      circleId: 'BL',
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [swordId],
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, swordId).power).toBe(8000);

    // Djinn of the Lightning Flash cannot attack RG; Indigo cannot boost G2
    const state2 = startBlankNarukamiGame();
    state2.phase = 'BATTLE';
    state2.turnNumber = 5;
    spawn(state2, 'P1', 'nk_g3_djinn_of_the_lightning_flash', 'VC');
    spawn(state2, 'P1', 'nk_g2_thunderstorm_dragoon', 'RC', 'FL');
    spawn(state2, 'P1', 'nk_g1_exorcist_demonic_dragon_indigo', 'RC', 'BL');
    spawn(state2, 'P2', 'rp_g2_vanilla', 'VC');
    spawn(state2, 'P2', 'rp_g2_blaster_blade', 'RC', 'FL');

    const failRg = applyInput(state2, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'FL',
      boost: false,
    });
    expect(failRg.error).toContain('cannot attack a rear-guard');

    const failIndigo = applyInput(state2, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: true,
    });
    expect(failIndigo.error).toContain('cannot boost grade 2 or less');

    // Vasuki (+10k on G3 Narukami ride) & Lord of the Demonic Winds, Vayu (+10k per Vayu on RC)
    const state3 = startBlankNarukamiGame();
    state3.phase = 'RIDE';
    state3.turnNumber = 5;
    spawn(state3, 'P1', 'nk_g2_thunderstorm_dragoon', 'VC');
    const vasukiId = spawn(state3, 'P1', 'nk_g3_demonic_dragon_berserker_vasuki', 'RC', 'FL');
    const vayuHand = spawn(state3, 'P1', 'nk_g3_lord_of_the_demonic_winds_vayu', 'HAND');
    spawn(state3, 'P1', 'nk_g3_lord_of_the_demonic_winds_vayu', 'RC', 'FR');
    addDamage(state3, 'P1', 1);
    spawn(state3, 'P2', 'rp_g2_vanilla', 'VC');

    let res3 = applyInput(state3, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: vayuHand,
    });
    expect(getEffectiveStats(res3.state, CARD_REGISTRY, vasukiId).power).toBe(20000);

    res3 = applyInput(res3.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res3 = applyInput(res3.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res3.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res3 = applyInput(res3.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(getEffectiveStats(res3.state, CARD_REGISTRY, vayuHand).power).toBe(20000);

    // Riot General, Gyras Megablast (SB8 & CB5 -> mill Narukami on attack for +3k/+1 Crit)
    const state4 = startBlankNarukamiGame();
    state4.phase = 'MAIN';
    state4.turnNumber = 7;
    const gyrasId = spawn(state4, 'P1', 'nk_g3_riot_general_gyras', 'VC');
    for (let i = 0; i < 8; i++) spawn(state4, 'P1', 'nk_g1_red_river_dragoon', 'SOUL');
    addDamage(state4, 'P1', 5);
    spawn(state4, 'P1', 'nk_g1_red_river_dragoon', 'DECK');
    spawn(state4, 'P2', 'rp_g2_vanilla', 'VC');

    let res4 = applyInput(state4, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: gyrasId,
      abilityId: 'nk_gyras_megablast',
    });
    expect(res4.error).toBeUndefined();
    res4 = applyInput(res4.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res4 = applyInput(res4.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(getEffectiveStats(res4.state, CARD_REGISTRY, gyrasId).power).toBe(13000);
    expect(getEffectiveStats(res4.state, CARD_REGISTRY, gyrasId).critical).toBe(2);
  });
});
