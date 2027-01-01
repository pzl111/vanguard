import { describe, expect, it } from 'vitest';
import { validateDeck } from '../../cards/registry.ts';
import {
  CARD_REGISTRY,
  DECK_PRESETS,
  getKageroStarterDeck,
  getRoyalPaladinStarterDeck,
} from '../../cards/starterDecks.ts';
import {
  applyInput,
  canGuardFromHand,
  canRideFromHand,
  createInitialState,
} from '../engine.ts';
import { getEffectiveStats } from '../stats.ts';
import { CircleId, GameState, PlayerId } from '../types.ts';

function startBlankGame(seed = 2027): GameState {
  const rp = getRoyalPaladinStarterDeck();
  const kg = getKageroStarterDeck();
  let res = createInitialState({
    seed,
    firstPlayer: 'P1',
    p1Name: 'Player 1',
    p2Name: 'Player 2',
    p1StarterDefId: rp.starter,
    p1DeckDefIds: rp.deck,
    p2StarterDefId: kg.starter,
    p2DeckDefIds: kg.deck,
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

let seq = 50000;
function spawn(
  state: GameState,
  ownerId: PlayerId,
  cardDefId: string,
  zone: 'HAND' | 'DECK' | 'SOUL' | 'DAMAGE' | 'DROP' | 'VC' | 'RC',
  circleId?: CircleId
): string {
  const id = `s1t_${seq++}`;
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
    spawn(state, pid, 'rp_g1_vanilla', 'DAMAGE');
  }
}

describe('All Season 1 Clans — Registry & Deck Preset Validation', () => {
  it('validates every single Season 1 deck preset cleanly', () => {
    expect(DECK_PRESETS.length).toBeGreaterThanOrEqual(40);
    for (const preset of DECK_PRESETS) {
      const d = preset.getDeck();
      const result = validateDeck(d.starter, d.deck, CARD_REGISTRY);
      expect(result.errors, `Preset ${preset.id} (${preset.name}) errors`).toEqual([]);
      expect(result.valid).toBe(true);
      expect(CARD_REGISTRY[preset.coverCardId], `Cover card for ${preset.id}`).toBeDefined();
    }
  });

  it('includes all 17 Season 1 clans in CARD_REGISTRY', () => {
    const clans = new Set(Object.values(CARD_REGISTRY).map((c) => c.clan));
    for (const expected of [
      'Royal Paladin',
      'Kagero',
      'Shadow Paladin',
      'Dark Irregulars',
      'Dimension Police',
      'Oracle Think Tank',
      'Nova Grappler',
      'Granblue',
      'Spike Brothers',
      'Tachikaze',
      'Pale Moon',
      'Bermuda Triangle',
      'Megacolony',
      'Murakumo',
      'Neo Nectar',
      'Nubatama',
      'Great Nature',
    ]) {
      expect(clans.has(expected), `Missing clan ${expected}`).toBe(true);
    }
  });
});

describe('Season 1 Clan Mechanics', () => {
  it('Oracle Think Tank: Silent Tom blocks Grade 0 guards & Imperial Daughter solo loses Restraint with +10000/+1 Crit', () => {
    let state = startBlankGame(101);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    const impId = spawn(state, 'P1', 'ott_g3_imperial_daughter', 'VC');
    // Solo on field (0 RGs) -> +10000 Power, +1 Crit, loses Restraint!
    const soloStats = getEffectiveStats(state, CARD_REGISTRY, impId);
    expect(soloStats.power).toBe(21000);
    expect(soloStats.critical).toBe(2);
    expect(soloStats.cannotAttack).toBe(false);

    // Call Silent Tom to FL -> Imperial Daughter has Restraint again
    const tomId = spawn(state, 'P1', 'ott_g2_silent_tom', 'RC', 'FL');
    expect(getEffectiveStats(state, CARD_REGISTRY, impId).cannotAttack).toBe(true);
    expect(getEffectiveStats(state, CARD_REGISTRY, tomId).cannotGuardGrade0).toBe(true);

    // P2 gets a Grade 2 VG, a Grade 0 trigger in hand, and a Grade 1 in hand
    spawn(state, 'P2', 'kg_g2_vanilla', 'VC');
    const g0Guard = spawn(state, 'P2', 'kg_g0_crit', 'HAND');
    const g1Guard = spawn(state, 'P2', 'kg_g1_vanilla', 'HAND');

    let res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res.error).toBeUndefined();
    expect(canGuardFromHand(res.state, CARD_REGISTRY, 'P2', g0Guard)).toBe(false);
    expect(canGuardFromHand(res.state, CARD_REGISTRY, 'P2', g1Guard)).toBe(true);

    const badGuard = applyInput(res.state, CARD_REGISTRY, {
      type: 'CALL_GUARD',
      playerId: 'P2',
      cardInstanceId: g0Guard,
    });
    expect(badGuard.error).toBeDefined();
  });

  it('Nova Grappler: Perfect Raizer sucks Raizer RGs into soul for +3000 each & +1 Crit at 4+, and Miss Splendor blocks Intercept', () => {
    let state = startBlankGame(102);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'RIDE';

    spawn(state, 'P1', 'ng_g2_hi_powered_raizer_custom', 'VC');
    spawn(state, 'P1', 'ng_g0_battleraizer', 'RC', 'BL');
    spawn(state, 'P1', 'ng_g1_raizer_custom', 'RC', 'FL');
    spawn(state, 'P1', 'ng_g2_hi_powered_raizer_custom', 'RC', 'FR');
    const prHand = spawn(state, 'P1', 'ng_g3_perfect_raizer', 'HAND');

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: prHand,
    });
    expect(res.error).toBeUndefined();
    state = res.state;

    // 4 Raizers in soul (previous VG + 3 sucked RGs) -> +12000 Power, +1 Crit, but lone -2000 since no other Raizer on field!
    const prStats = getEffectiveStats(state, CARD_REGISTRY, prHand);
    expect(prStats.power).toBe(11000 - 2000 + 12000);
    expect(prStats.critical).toBe(2);

    // Miss Splendor blocks opponent intercept
    const splendorId = spawn(state, 'P1', 'ng_g3_miss_splendor', 'RC', 'FL');
    spawn(state, 'P2', 'kg_g2_vanilla', 'VC');
    spawn(state, 'P2', 'kg_g2_vanilla', 'RC', 'FL');

    res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, splendorId).cannotInterceptOpponent).toBe(true);
    const badIntercept = applyInput(res.state, CARD_REGISTRY, {
      type: 'INTERCEPT',
      playerId: 'P2',
      circleId: 'FL',
    });
    expect(badIntercept.error).toBeDefined();
  });

  it('Granblue: Captain Nightmist +3000 with copy in drop & revives from Drop Zone', () => {
    let state = startBlankGame(103);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    const nmVc = spawn(state, 'P1', 'gb_g2_captain_nightmist', 'VC');
    expect(getEffectiveStats(state, CARD_REGISTRY, nmVc).power).toBe(8000);

    const nmDrop = spawn(state, 'P1', 'gb_g2_captain_nightmist', 'DROP');
    expect(getEffectiveStats(state, CARD_REGISTRY, nmVc).power).toBe(11000);

    const sacRg = spawn(state, 'P1', 'gb_g1_dandy_guy_romario', 'RC', 'BL');
    addDamage(state, 'P1', 1);

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: nmDrop,
      abilityId: 'gb_g2_captain_nightmist_ab2',
    });
    expect(res.error).toBeUndefined();
    // Choose circle to call Nightmist
    if (res.state.prompt?.type === 'CHOOSE_CIRCLE') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedCircle: 'FL',
      });
    }
    expect(res.state.cards[sacRg].zone).toBe('DROP');
    expect(res.state.cards[nmDrop].zone).toBe('RC');
    expect(res.state.players.P1.circles.FL).toBe(nmDrop);
  });

  it('Spike Brothers: Highspeed Brakki SB1 +5000 and returns to deck at Close Step', () => {
    let state = startBlankGame(104);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    spawn(state, 'P1', 'sb_g3_juggernaut_maximum', 'VC');
    spawn(state, 'P1', 'sb_g1_wonder_boy', 'SOUL');
    const brakkiId = spawn(state, 'P1', 'sb_g2_highspeed_brakki', 'RC', 'FL');
    spawn(state, 'P2', 'kg_g2_vanilla', 'VC');

    let res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, brakkiId).power).toBe(14000);

    // P2 passes guard -> battle resolves -> Close Step returns Brakki to deck!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    expect(res.state.cards[brakkiId].zone).toBe('DECK');
    expect(res.state.players.P1.circles.FL).toBeNull();
  });

  it('Tachikaze: Tyrant Deathrex retires ally RG on hit, triggering Skyptero return to hand and Gigarex +1000', () => {
    let state = startBlankGame(105);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    spawn(state, 'P1', 'tk_g3_tyrant_deathrex', 'VC');
    const skypteroId = spawn(state, 'P1', 'tk_g1_winged_dragon_skyptero', 'RC', 'BL');
    const gigarexId = spawn(state, 'P1', 'tk_g3_ravenous_dragon_gigarex', 'RC', 'FR');
    spawn(state, 'P1', 'tk_g1_sonic_noa', 'DECK');
    spawn(state, 'P1', 'tk_g1_sonic_noa', 'DECK');
    addDamage(state, 'P1', 1);
    spawn(state, 'P2', 'kg_g2_vanilla', 'VC');
    spawn(state, 'P2', 'kg_g1_vanilla', 'DECK');

    let res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    // Deathrex hit -> choose Skyptero to retire
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [skypteroId],
    });
    // Skyptero optional CB1 return to hand
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.state.cards[skypteroId].zone).toBe('HAND');
    expect(getEffectiveStats(res.state, CARD_REGISTRY, gigarexId).power).toBe(11000);
  });

  it('Pale Moon: Golden Beast Tamer gives front-row Pale Moon +3000 & Jumping Jill gets +3000 when called from Soul', () => {
    let state = startBlankGame(106);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'RIDE';

    spawn(state, 'P1', 'pm_g2_barking_cerberus', 'VC');
    const jillSoul = spawn(state, 'P1', 'pm_g2_jumping_jill', 'SOUL');
    const gbtHand = spawn(state, 'P1', 'pm_g3_golden_beast_tamer', 'HAND');

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: gbtHand,
    });
    // Confirm Golden Beast Tamer's on-place soul call
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    if (res.state.prompt?.type === 'CHOOSE_CARD') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedIds: [jillSoul],
      });
    }
    if (res.state.prompt?.type === 'CHOOSE_CIRCLE') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedCircle: 'FL',
      });
    }
    // Jumping Jill (9000) + Golden Beast Tamer front-row aura (+3000) + Jumping Jill soul-call (+3000) = 15000!
    expect(getEffectiveStats(res.state, CARD_REGISTRY, jillSoul).power).toBe(15000);
  });

  it('Bermuda Triangle: Bermuda Princess Lena bounces all BT RGs and triggers Girls Rock Rio', () => {
    let state = startBlankGame(107);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'RIDE';

    spawn(state, 'P1', 'bt_g2_top_idol_aqua', 'VC');
    const rioRg = spawn(state, 'P1', 'bt_g2_girls_rock_rio', 'RC', 'FL');
    const lenaHand = spawn(state, 'P1', 'bt_g3_bermuda_princess_lena', 'HAND');
    addDamage(state, 'P1', 1);
    const handBefore = state.players.P1.hand.length;
    const soulBefore = state.players.P1.soul.length;

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: lenaHand,
    });
    // Rio bounced to hand -> prompts optional CB1 SC1 + Draw 1!
    expect(res.state.cards[rioRg].zone).toBe('HAND');
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    // Hand: -1 (Lena rode) +1 (Rio bounced) +1 (Rio draw) = handBefore + 1
    expect(res.state.players.P1.hand.length).toBe(handBefore + 1);
    // Soul: +1 (Aqua rode over) +1 (Rio SC1) = soulBefore + 2
    expect(res.state.players.P1.soul.length).toBe(soulBefore + 2);
  });

  it('Megacolony: Karma Queen stuns opponent RG so it cannot stand on opponent Stand Phase', () => {
    let state = startBlankGame(108);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    spawn(state, 'P1', 'mc_g3_hell_spider', 'VC');
    const kqHand = spawn(state, 'P1', 'mc_g1_karma_queen', 'HAND');
    addDamage(state, 'P1', 2);

    const oppRg = spawn(state, 'P2', 'kg_g2_vanilla', 'RC', 'FL');
    state.cards[oppRg].orientation = 'REST';

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: kqHand,
      circleId: 'BL',
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, oppRg).cannotStandNextStandPhase).toBe(true);

    // End P1's turn -> P2 enters Stand Phase -> oppRg stays REST and stun clears!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(res.state.activePlayer).toBe('P2');
    expect(res.state.cards[oppRg].orientation).toBe('REST');
    expect(getEffectiveStats(res.state, CARD_REGISTRY, oppRg).cannotStandNextStandPhase).toBe(false);
  });

  it('Murakumo: Left & Right Arrester pair +3000 and Mandala Lord Persona Blast gives attacker -10000 Power', () => {
    let state = startBlankGame(109);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    const mandalaP2 = spawn(state, 'P2', 'mk_g3_covert_demonic_dragon_mandala_lord', 'VC');
    const leftP2 = spawn(state, 'P2', 'mk_g2_left_arrester', 'RC', 'FL');
    const rightP2 = spawn(state, 'P2', 'mk_g2_right_arrester', 'RC', 'FR');
    expect(getEffectiveStats(state, CARD_REGISTRY, leftP2).power).toBe(11000);
    expect(getEffectiveStats(state, CARD_REGISTRY, rightP2).power).toBe(11000);

    spawn(state, 'P2', 'mk_g3_covert_demonic_dragon_mandala_lord', 'HAND');
    addDamage(state, 'P2', 1);

    const p1Vg = spawn(state, 'P1', 'kg_g3_overlord', 'VC');
    spawn(state, 'P1', 'kg_g1_vanilla', 'RC', 'BL');

    let res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    // Guard Step begins -> Mandala Lord prompts Persona Blast!
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    expect(res.state.prompt?.playerId).toBe('P2');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      accept: true,
    });
    // Overlord (11000) - 10000 = 1000 Power!
    expect(getEffectiveStats(res.state, CARD_REGISTRY, p1Vg).power).toBe(1000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, mandalaP2).power).toBe(11000);
  });

  it('Murakumo: Dueling Dragon ZANBAKU blocks opponent Normal Ride if opponent declines discard', () => {
    let state = startBlankGame(110);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    spawn(state, 'P1', 'mk_g3_dueling_dragon_zanbaku', 'VC');
    spawn(state, 'P2', 'kg_g3_overlord', 'VC');
    const p2RideHand = spawn(state, 'P2', 'kg_g3_the_end', 'HAND');

    let res = applyInput(state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    // P2 enters Ride Phase -> ZANBAKU prompts P2 to discard 0 or 1
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    expect(res.state.prompt?.playerId).toBe('P2');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      selectedIds: [],
    });
    expect(canRideFromHand(res.state, CARD_REGISTRY, 'P2', p2RideHand)).toBe(false);
  });

  it('Neo Nectar & Great Nature: Hey Yo Pineapple +3000 with 4+ NN units & Intelli-mouse buffs +4000 then retires at End Phase', () => {
    let state = startBlankGame(111);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    spawn(state, 'P1', 'nn_g3_maiden_of_trailing_rose', 'VC');
    const pine = spawn(state, 'P1', 'nn_g2_hey_yo_pineapple', 'RC', 'FL');
    const mouse = spawn(state, 'P1', 'gn_g0_intelli_mouse', 'RC', 'BL');
    const wolf = spawn(state, 'P1', 'gn_g1_silver_wolf', 'RC', 'FR');

    // Intelli-mouse buffs Silver Wolf +4000 and schedules retire at end of turn
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: mouse,
      abilityId: 'gn_g0_intelli_mouse_ab1',
    });
    if (res.state.prompt?.type === 'CHOOSE_CARD') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedIds: [wolf],
      });
    }
    expect(getEffectiveStats(res.state, CARD_REGISTRY, wolf).power).toBe(12000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pine).power).toBe(8000);

    // End turn -> Silver Wolf is retired at beginning of End Phase!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(res.state.cards[wolf].zone).toBe('DROP');
  });

  it('Royal Paladin & Kagero Expansion: Majesty Lord Blaster sucks Blade & Dark for +10000 and permanent +2000/+1 Crit; Seal Dragon Blockade blocks all Intercepts', () => {
    let state = startBlankGame(112);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';

    const mlb = spawn(state, 'P1', 'rp_g3_majesty_lord_blaster', 'VC');
    const bb = spawn(state, 'P1', 'rp_g2_blaster_blade', 'RC', 'FL');
    const bd = spawn(state, 'P1', 'sp_g2_blaster_dark', 'RC', 'FR');
    spawn(state, 'P2', 'kg_g3_seal_dragon_blockade', 'VC');
    spawn(state, 'P2', 'kg_g2_vanilla', 'RC', 'FL');

    expect(getEffectiveStats(state, CARD_REGISTRY, mlb).power).toBe(10000);
    expect(getEffectiveStats(state, CARD_REGISTRY, mlb).critical).toBe(1);

    let res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    // Blaster Blade + Blaster Dark moved to Soul -> +2000/+1 Crit CONT + +10000 battle = 22000, Crit 2!
    expect(res.state.cards[bb].zone).toBe('SOUL');
    expect(res.state.cards[bd].zone).toBe('SOUL');
    const mlbStats = getEffectiveStats(res.state, CARD_REGISTRY, mlb);
    expect(mlbStats.power).toBe(22000);
    expect(mlbStats.critical).toBe(2);

    // On P2's turn, Seal Dragon Blockade blocks P1 from intercepting even against a RG attack
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'SKIP_RIDE', playerId: 'P2' });
    spawn(res.state, 'P1', 'rp_g2_vanilla', 'RC', 'FL');
    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P2' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    const blocked = applyInput(res.state, CARD_REGISTRY, {
      type: 'INTERCEPT',
      playerId: 'P1',
      circleId: 'FL',
    });
    expect(blocked.error).toBeDefined();
  });
});
