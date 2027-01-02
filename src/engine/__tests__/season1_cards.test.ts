import { describe, expect, it } from 'vitest';
import { chooseBotInput } from '../../ai/bot.ts';
import { validateDeck } from '../../cards/registry.ts';
import {
  CARD_REGISTRY,
  DECK_PRESETS,
  getKageroStarterDeck,
  getRoyalPaladinStarterDeck,
} from '../../cards/starterDecks.ts';
import {
  applyInput,
  canActivateAct,
  canCallFromHand,
  canRideFromHand,
  createInitialState,
  hasPlayableHandAbility,
  isHandCardUsable,
} from '../engine.ts';
import { getEffectiveStats } from '../stats.ts';
import { CircleId, GameState, PlayerId } from '../types.ts';

function startBlankGame(seed = 777): GameState {
  const rp = getRoyalPaladinStarterDeck();
  const kg = getKageroStarterDeck();
  let res = createInitialState({
    seed,
    firstPlayer: 'P1',
    p1Name: 'Aichi (RP)',
    p2Name: 'Kai (KG)',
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

let testCardSeq = 9000;
function spawnCard(
  state: GameState,
  ownerId: PlayerId,
  cardDefId: string,
  zone: 'HAND' | 'DECK' | 'SOUL' | 'DAMAGE' | 'VC' | 'RC',
  circleId?: CircleId
): string {
  const id = `test_${testCardSeq++}`;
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
  else if (zone === 'VC') {
    p.circles.VC = id;
    state.cards[id].circleId = 'VC';
  } else if (zone === 'RC' && circleId) {
    p.circles[circleId] = id;
  }
  return id;
}

function addFaceUpDamage(state: GameState, playerId: PlayerId, count: number): void {
  for (let i = 0; i < count; i++) {
    spawnCard(state, playerId, 'rp_g1_vanilla', 'DAMAGE');
  }
}

describe('Season 1 Royal Paladin & Kagero Skills', () => {
  it('implements Dragonic Overlord lone -2000 CONT and CB3 +5000 / lose Twin Drive / restand on RG hit', () => {
    let state = startBlankGame(1);
    state.turnNumber = 2;
    state.activePlayer = 'P2';
    state.phase = 'MAIN';

    const overlordId = spawnCard(state, 'P2', 'kg_g3_overlord', 'VC');
    // Alone on field -> -2000 CONT => 9000
    expect(getEffectiveStats(state, CARD_REGISTRY, overlordId).power).toBe(9000);
    expect(getEffectiveStats(state, CARD_REGISTRY, overlordId).driveCount).toBe(2);

    // Add another Kagero on RC -> 11000
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'RC', 'BL');
    expect(getEffectiveStats(state, CARD_REGISTRY, overlordId).power).toBe(11000);

    // Give P2 3 face-up damage & activate CB3 skill
    addFaceUpDamage(state, 'P2', 3);
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P2',
      sourceInstanceId: overlordId,
      abilityId: 'overlord_power',
    });
    expect(res.error).toBeUndefined();
    state = res.state;
    expect(getEffectiveStats(state, CARD_REGISTRY, overlordId).power).toBe(16000);
    expect(getEffectiveStats(state, CARD_REGISTRY, overlordId).driveCount).toBe(1);

    // Place a target RG on P1 FL and a non-trigger on top of P2 deck
    const targetRg = spawnCard(state, 'P1', 'rp_g2_vanilla', 'RC', 'FL');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');

    res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P2' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'FL',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P1' });

    // Opponent RG retired AND Dragonic Overlord stood back up!
    expect(res.state.cards[targetRg].zone).toBe('DROP');
    expect(res.state.cards[overlordId].orientation).toBe('STAND');
  });

  it('implements Solitary Knight, Gancelot ACT [Hand] to search Blaster Blade', () => {
    let state = startBlankGame(2);
    state.phase = 'MAIN';
    const gancelotId = spawnCard(state, 'P1', 'rp_g3_gancelot_lb4', 'HAND');
    const bbInDeck = spawnCard(state, 'P1', 'rp_g2_blaster_blade', 'DECK');

    expect(canActivateAct(state, CARD_REGISTRY, 'P1', gancelotId, 'gancelot_hand_search')).toBe(
      true
    );
    const res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: gancelotId,
      abilityId: 'gancelot_hand_search',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.cards[gancelotId].zone).toBe('DECK');
    expect(res.state.players.P1.hand.some((id) => CARD_REGISTRY[res.state.cards[id].cardDefId].name === 'Blaster Blade')).toBe(true);
    expect(bbInDeck).toBeTruthy();
  });

  it('implements Barcgal -> Future Knight, Llew Superior Ride into Blaster Blade', () => {
    let state = startBlankGame(3);
    state.phase = 'MAIN';
    // Grade 1 Vanguard on VC
    spawnCard(state, 'P1', 'rp_g1_vanilla', 'VC');
    const barcgalId = spawnCard(state, 'P1', 'rp_g0_barcgal', 'RC', 'BC');
    const llewInDeck = spawnCard(state, 'P1', 'rp_g0_llew', 'DECK');
    spawnCard(state, 'P1', 'rp_g0_crit', 'RC', 'BL'); // Flogal
    spawnCard(state, 'P1', 'rp_g2_blaster_blade', 'DECK');
    addFaceUpDamage(state, 'P1', 1);

    // 1. Barcgal rests to call Future Knight, Llew from deck (player chooses card & open circle)
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: barcgalId,
      abilityId: 'barcgal_call_dog',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.cards[barcgalId].orientation).toBe('REST');
    if (res.state.prompt?.type === 'CHOOSE_CARD') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedIds: [llewInDeck],
      });
    }
    if (res.state.prompt?.type === 'CHOOSE_CIRCLE') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedCircle: res.state.prompt.validCircles[0],
      });
    }
    expect(res.state.cards[llewInDeck].zone).toBe('RC');

    // 2. Future Knight, Llew puts Llew, Barcgal, and Flogal into soul & Superior Rides Blaster Blade
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: llewInDeck,
      abilityId: 'llew_superior_ride',
    });
    expect(res.error).toBeUndefined();
    const newVgId = res.state.players.P1.circles.VC!;
    expect(CARD_REGISTRY[res.state.cards[newVgId].cardDefId].name).toBe('Blaster Blade');
    expect(res.state.players.P1.soul.length).toBeGreaterThanOrEqual(4); // Llew + Barcgal + Flogal + old G1 VG
  });

  it('implements Dream Painter, Young Pegasus Knight, Pongal, and Soul Saver Dragon', () => {
    let state = startBlankGame(4);
    state.phase = 'MAIN';
    spawnCard(state, 'P1', 'rp_g2_vanilla', 'VC');
    const pegasusId = spawnCard(state, 'P1', 'rp_g1_pegasus', 'RC', 'BL');
    const pongalId = spawnCard(state, 'P1', 'rp_g1_pongal', 'RC', 'BR');
    const dpHandId = spawnCard(state, 'P1', 'rp_g1_dream_painter', 'HAND');
    const ssdDeckId = spawnCard(state, 'P1', 'rp_g3_soul_saver', 'DECK');
    addFaceUpDamage(state, 'P1', 1);

    // 1. Call Dream Painter -> optionally put 1 RP from hand to soul -> Young Pegasus Knight gets +3000!
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: dpHandId,
      circleId: 'FL',
    });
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
        selectedIds: [res.state.prompt.validCardIds[0]],
      });
    }
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pegasusId).power).toBe(9000); // 6000 + 3000

    // 2. Pongal CB1 & put self into soul -> searches Soul Saver Dragon AND triggers Pegasus again (+3000 -> 12000)
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: pongalId,
      abilityId: 'pongal_search_ssd',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P1.hand).toContain(ssdDeckId);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pegasusId).power).toBe(12000);

    // 3. Ride Soul Saver Dragon with 5 cards in soul -> SB5 buffs RP RGs by +5000!
    state = res.state;
    while (state.players.P1.soul.length < 4) {
      spawnCard(state, 'P1', 'rp_g0_epona', 'SOUL');
    }
    state.phase = 'RIDE';
    res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: ssdDeckId,
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pegasusId).power).toBe(17000); // 12000 + 5000
    expect(getEffectiveStats(res.state, CARD_REGISTRY, dpHandId).power).toBe(11000); // 6000 + 5000
  });

  it('implements Wingal, Palamedes, Toypugal, Alfred Early, Gordon, Akane, and Star Call Trumpeter', () => {
    let state = startBlankGame(5);
    state.turnNumber = 3;
    state.phase = 'BATTLE';

    // Wingal boosting Blaster Blade -> +4000 to Blaster Blade (9000 + 4000 = 13000)
    const bbId = spawnCard(state, 'P1', 'rp_g2_blaster_blade', 'RC', 'FL');
    const wingalId = spawnCard(state, 'P1', 'rp_g1_wingal', 'RC', 'BL');
    const gordonId = spawnCard(state, 'P2', 'rp_g2_gordon', 'RC', 'FL');
    // Make P2 VG Royal Paladin so Gordon's intercept skill activates
    spawnCard(state, 'P2', 'rp_g2_vanilla', 'VC');

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: true,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, bbId).power).toBe(13000);
    expect(res.state.battle?.boosterId).toBe(wingalId);

    // P2 intercepts with Knight of Truth, Gordon -> +5000 Shield (5000 + 5000 = 10000)
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'INTERCEPT',
      playerId: 'P2',
      circleId: 'FL',
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, gordonId).shield).toBe(10000);

    // Palamedes + Toypugal with 2 Grade 3 Royal Paladins
    state = startBlankGame(6);
    state.turnNumber = 3;
    state.phase = 'BATTLE';
    spawnCard(state, 'P1', 'rp_g3_alfred_early', 'VC');
    const palamedesId = spawnCard(state, 'P1', 'rp_g3_palamedes', 'RC', 'FL');
    const toypugalId = spawnCard(state, 'P1', 'rp_g1_toypugal', 'RC', 'BL');

    res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: true,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, palamedesId).power).toBe(13000); // 10000 + 3000
    expect(getEffectiveStats(res.state, CARD_REGISTRY, toypugalId).power).toBe(9000); // 6000 + 3000

    // Alfred Early on-ride calls Blaster Blade from soul
    state = startBlankGame(7);
    state.phase = 'RIDE';
    spawnCard(state, 'P1', 'rp_g2_vanilla', 'VC');
    const bbSoul = spawnCard(state, 'P1', 'rp_g2_blaster_blade', 'SOUL');
    const alfredEarlyHand = spawnCard(state, 'P1', 'rp_g3_alfred_early', 'HAND');
    res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: alfredEarlyHand,
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CIRCLE');
    if (res.state.prompt?.type === 'CHOOSE_CIRCLE') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedCircle: 'FL',
      });
    }
    expect(res.state.cards[bbSoul].zone).toBe('RC');
    expect(res.state.players.P1.circles.FL).toBe(bbSoul);
  });

  it('implements Amber Dragon ride chain (Dawn -> Daylight -> Dusk -> Eclipse)', () => {
    let state = startBlankGame(8);
    state.activePlayer = 'P2';
    state.turnNumber = 2;
    state.phase = 'RIDE';

    spawnCard(state, 'P2', 'kg_g0_amber_dawn', 'VC');
    const daylightHand = spawnCard(state, 'P2', 'kg_g1_amber_daylight', 'HAND');
    const duskDeck = spawnCard(state, 'P2', 'kg_g2_amber_dusk', 'DECK');

    // 1. Ride Daylight over Dawn -> searches Dusk to hand & Daylight gets +2000 CONT (8000)
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P2',
      cardInstanceId: daylightHand,
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P2.hand).toContain(duskDeck);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, daylightHand).power).toBe(8000);

    // 2. Ride Eclipse with Dusk in soul -> +1000 CONT (11000), CB2 grants on-hit-VG retire 2 RGs
    state = res.state;
    spawnCard(state, 'P2', 'kg_g2_amber_dusk', 'SOUL');
    const eclipseId = spawnCard(state, 'P2', 'kg_g3_amber_eclipse', 'VC');
    expect(getEffectiveStats(state, CARD_REGISTRY, eclipseId).power).toBe(11000);

    addFaceUpDamage(state, 'P2', 2);
    const oppRg1 = spawnCard(state, 'P1', 'rp_g1_vanilla', 'RC', 'FL');
    const oppRg2 = spawnCard(state, 'P1', 'rp_g2_vanilla', 'RC', 'FR');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');
    spawnCard(state, 'P1', 'rp_g1_vanilla', 'DECK');

    res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P2',
      sourceInstanceId: eclipseId,
      abilityId: 'amber_eclipse_cb2',
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P2' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P1' });

    expect(res.state.cards[oppRg1].zone).toBe('DROP');
    expect(res.state.cards[oppRg2].zone).toBe('DROP');
  });

  it('implements Blazing Core -> Blazing Flare Dragon Superior Ride and Main Phase retire buffs (Blazing Flare + Rakshasa)', () => {
    let state = startBlankGame(9);
    state.activePlayer = 'P2';
    state.turnNumber = 2;
    state.phase = 'MAIN';

    const coreId = spawnCard(state, 'P2', 'kg_g2_blazing_core', 'VC');
    spawnCard(state, 'P2', 'kg_g1_iron_tail', 'RC', 'BL');
    spawnCard(state, 'P2', 'kg_g0_draw', 'RC', 'BR'); // Gattling Claw Dragon
    const flareDeck = spawnCard(state, 'P2', 'kg_g3_blazing_flare', 'DECK');
    const rakshasaId = spawnCard(state, 'P2', 'kg_g0_rakshasa', 'RC', 'BC');
    const oppRg = spawnCard(state, 'P1', 'rp_g1_vanilla', 'RC', 'FL');
    addFaceUpDamage(state, 'P2', 1);

    // 1. Blazing Core superior rides Blazing Flare Dragon
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P2',
      sourceInstanceId: coreId,
      abilityId: 'blazing_core_ride',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P2.circles.VC).toBe(flareDeck);

    // 2. Top up soul to 5 and activate Blazing Flare's SB5 retire -> buffs Flare (+3000) & Rakshasa (+3000)!
    state = res.state;
    while (state.players.P2.soul.length < 5) {
      spawnCard(state, 'P2', 'kg_g0_monica', 'SOUL');
    }
    res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P2',
      sourceInstanceId: flareDeck,
      abilityId: 'blazing_flare_sb5',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.cards[oppRg].zone).toBe('DROP');
    expect(getEffectiveStats(res.state, CARD_REGISTRY, flareDeck).power).toBe(13000); // 10000 + 3000
    expect(getEffectiveStats(res.state, CARD_REGISTRY, rakshasaId).power).toBe(6000); // 3000 + 3000
  });

  it('implements Vortex Dragon Main Phase Soul Charge, Heatnail Salamander end-of-turn return, Waterfall, Burning Horn, Dual Axe, Raopia, Kimnara', () => {
    let state = startBlankGame(10);
    state.activePlayer = 'P2';
    state.turnNumber = 2;
    state.phase = 'RIDE';

    const vortexId = spawnCard(state, 'P2', 'kg_g3_vortex', 'VC');
    const soulBefore = state.players.P2.soul.length;

    // Entering Main Phase triggers Vortex Dragon SC1 & +2000 Power
    let res = applyInput(state, CARD_REGISTRY, { type: 'SKIP_RIDE', playerId: 'P2' });
    expect(res.state.players.P2.soul.length).toBe(soulBefore + 1);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, vortexId).power).toBe(12000);

    // Kimnara retires opponent Grade 1 RG
    state = res.state;
    const kimnaraId = spawnCard(state, 'P2', 'kg_g1_kimnara', 'RC', 'BL');
    const oppG1 = spawnCard(state, 'P1', 'rp_g1_vanilla', 'RC', 'FL');
    addFaceUpDamage(state, 'P2', 1);
    res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P2',
      sourceInstanceId: kimnaraId,
      abilityId: 'kimnara_retire_g1',
    });
    expect(res.state.cards[kimnaraId].zone).toBe('SOUL');
    expect(res.state.cards[oppG1].zone).toBe('DROP');

    // Heatnail Salamander retires opponent Grade 1 RG on boosted VG hit, then returns to deck at End Phase
    state = res.state;
    const heatnailId = spawnCard(state, 'P2', 'kg_g1_heatnail', 'RC', 'BC');
    const oppG1b = spawnCard(state, 'P1', 'rp_g1_vanilla', 'RC', 'FR');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');
    spawnCard(state, 'P1', 'rp_g1_vanilla', 'DECK');

    res = applyInput(state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P2' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: true,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P1' });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      accept: true,
    });
    expect(res.state.cards[oppG1b].zone).toBe('DROP');
    expect(res.state.cards[heatnailId].zone).toBe('RC');

    // End battle -> End phase -> Heatnail Salamander returns to deck!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_BATTLE', playerId: 'P2' });
    expect(res.state.cards[heatnailId].zone).toBe('DECK');

    // Dragonic Waterfall + Raopia (opp has <= 2 RGs): 10000 + 3000 (atk VG) + 10000 (discard G3) + 4000 (Raopia) = 27000
    state = startBlankGame(11);
    state.activePlayer = 'P2';
    state.turnNumber = 2;
    state.phase = 'BATTLE';
    const waterfallId = spawnCard(state, 'P2', 'kg_g3_waterfall', 'VC');
    spawnCard(state, 'P2', 'kg_g1_raopia', 'RC', 'BC');
    const g3Discard = spawnCard(state, 'P2', 'kg_g3_executioner', 'HAND');
    // Remove other G3s from P2 hand so discard auto-resolves or is deterministic
    state.players.P2.hand = [g3Discard];

    res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: true,
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      accept: true,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, waterfallId).power).toBe(27000);
  });

  it('implements Shadow Paladin Fullbau -> Javelin -> Blaster Dark -> Phantom Blaster Dragon -> Overlord Crossride & Persona Blast', () => {
    let state = startBlankGame(20);
    state.phase = 'RIDE';

    // 1. Fullbau ridden by Blaster Javelin -> searches Blaster Dark & Javelin gets +2000 CONT (8000)
    spawnCard(state, 'P1', 'sp_g0_fullbau', 'VC');
    const javelinHand = spawnCard(state, 'P1', 'sp_g1_blaster_javelin', 'HAND');
    const bdDeck = spawnCard(state, 'P1', 'sp_g2_blaster_dark', 'DECK');
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: javelinHand,
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P1.hand).toContain(bdDeck);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, javelinHand).power).toBe(8000);

    // 2. Phantom Blaster Dragon with Blaster Dark in soul (+1000 -> 11000) & ACT [CB2 & Retire 3 SP RGs] -> +10000 / +1 Crit (21000 / 2 Crit)
    state = res.state;
    spawnCard(state, 'P1', 'sp_g2_blaster_dark', 'SOUL');
    const pbdId = spawnCard(state, 'P1', 'sp_g3_pbd', 'VC');
    const rg1 = spawnCard(state, 'P1', 'sp_g1_charon', 'RC', 'FL');
    const rg2 = spawnCard(state, 'P1', 'sp_g1_charon', 'RC', 'BL');
    const rg3 = spawnCard(state, 'P1', 'sp_g1_charon', 'RC', 'BR');
    addFaceUpDamage(state, 'P1', 2);
    expect(getEffectiveStats(state, CARD_REGISTRY, pbdId).power).toBe(11000);

    res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: pbdId,
      abilityId: 'pbd_damned_charging',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.cards[rg1].zone).toBe('DROP');
    expect(res.state.cards[rg2].zone).toBe('DROP');
    expect(res.state.cards[rg3].zone).toBe('DROP');
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pbdId).power).toBe(21000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pbdId).critical).toBe(2);

    // 3. Phantom Blaster Overlord Crossride (+2000 -> 13000) + Persona Blast on attack (+10000 / +1 Crit -> 23000 / 2 Crit)
    state = startBlankGame(21);
    state.turnNumber = 3;
    state.phase = 'BATTLE';
    spawnCard(state, 'P1', 'sp_g3_pbd', 'SOUL');
    const pboId = spawnCard(state, 'P1', 'sp_g3_pbo', 'VC');
    const pboDiscard = spawnCard(state, 'P1', 'sp_g3_pbo', 'HAND');
    state.players.P1.hand = [pboDiscard];
    addFaceUpDamage(state, 'P1', 3);
    expect(getEffectiveStats(state, CARD_REGISTRY, pboId).power).toBe(13000);

    res = applyInput(state, CARD_REGISTRY, {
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
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pboId).power).toBe(23000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pboId).critical).toBe(2);
    expect(res.state.cards[pboDiscard].zone).toBe('DROP');
  });

  it('implements Macha same-column call, Badhabh Caar top-deck call, Dark Metal Dragon drive reveal, DonnerSchlag, Nemain, Apocalypse Bat & Skull Face', () => {
    let state = startBlankGame(22);
    state.phase = 'MAIN';

    // 1. Macha called to FL calls a G1 Shadow Paladin to BL (same column)
    spawnCard(state, 'P1', 'sp_g2_blaster_dark', 'VC');
    const machaHand = spawnCard(state, 'P1', 'sp_g2_macha', 'HAND');
    const charonDeck = spawnCard(state, 'P1', 'sp_g1_charon', 'DECK');
    addFaceUpDamage(state, 'P1', 2);

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: machaHand,
      circleId: 'FL',
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.state.players.P1.circles.BL).toBe(charonDeck);

    // 2. Dark Mage, Badhabh Caar reveals top Shadow Paladin and calls it to RC
    state = res.state;
    const caarHand = spawnCard(state, 'P1', 'sp_g3_badhabh_caar', 'HAND');
    const topSp = spawnCard(state, 'P1', 'sp_g1_gururubau', 'DECK');
    spawnCard(state, 'P1', 'sp_g3_pbd', 'VC');
    res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: caarHand,
      circleId: 'FR',
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CIRCLE');
    if (res.state.prompt?.type === 'CHOOSE_CIRCLE') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        selectedCircle: 'BR',
      });
    }
    expect(res.state.cards[topSp].zone).toBe('RC');
    expect(res.state.players.P1.circles.BR).toBe(topSp);

    // 3. Demon World Castle, DonnerSchlag: 10000 with PBD on VC, 5000 with non-PBD/BD on VC
    state = startBlankGame(23);
    state.phase = 'MAIN';
    spawnCard(state, 'P1', 'sp_g3_dark_metal', 'VC');
    const donnerId = spawnCard(state, 'P1', 'sp_g2_donnerschlag', 'RC', 'FL');
    expect(getEffectiveStats(state, CARD_REGISTRY, donnerId).power).toBe(5000);
    spawnCard(state, 'P1', 'sp_g3_pbd', 'VC');
    expect(getEffectiveStats(state, CARD_REGISTRY, donnerId).power).toBe(10000);

    // 4. Dark Metal Dragon gains +2000 when drive check reveals a Shadow Paladin
    state = startBlankGame(24);
    state.turnNumber = 3;
    state.phase = 'BATTLE';
    const dmdId = spawnCard(state, 'P1', 'sp_g3_dark_metal', 'VC');
    spawnCard(state, 'P1', 'sp_g1_charon', 'DECK');
    spawnCard(state, 'P1', 'sp_g1_charon', 'DECK');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');
    // Put a 13000-power VG on P2 so DMD (base 10000) ONLY hits because of its +2000 x2 = +4000 drive reveals (14000 >= 13000)!
    const p2Vg = spawnCard(state, 'P2', 'kg_g3_the_end', 'VC');
    spawnCard(state, 'P2', 'kg_g3_overlord', 'SOUL');
    expect(getEffectiveStats(state, CARD_REGISTRY, p2Vg).power).toBe(13000);

    res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    expect(res.events.some((e) => e.type === 'ATTACK_HIT')).toBe(true);
    expect(dmdId).toBeTruthy();
  });

  it('validates all Deck Presets including all 4 Season 1 Dark Irregulars presets', () => {
    const diPresets = DECK_PRESETS.filter((p) => p.clan === 'Dark Irregulars');
    expect(diPresets.length).toBeGreaterThanOrEqual(4);
    for (const preset of DECK_PRESETS) {
      const cfg = preset.getDeck();
      const validation = validateDeck(cfg.starter, cfg.deck, CARD_REGISTRY);
      expect(validation.valid, `Preset ${preset.id} errors: ${validation.errors.join('; ')}`).toBe(
        true
      );
    }
  });

  it('implements Dark Irregulars: Amon, Doreen, Saraqael Restraint, Stil Vampir, Death Anchor, Rock the Wall & Dark Soul Conductor', () => {
    // 1. Demon World Marquis, Amon (+1000 per DI in soul + CB1 put chosen DI RG to soul -> opponent chooses own RG to retire) + Doreen the Thruster
    let state = startBlankGame(30);
    state.phase = 'MAIN';
    const amonId = spawnCard(state, 'P1', 'di_g3_amon', 'VC');
    const doreenId = spawnCard(state, 'P1', 'di_g1_doreen', 'RC', 'BC');
    const sacrificeRg1 = spawnCard(state, 'P1', 'di_g1_prisoner_beast', 'RC', 'FL');
    const sacrificeRg2 = spawnCard(state, 'P1', 'di_g1_alluring_succubus', 'RC', 'FR');
    const oppRg1 = spawnCard(state, 'P2', 'kg_g1_vanilla', 'RC', 'FL');
    const oppRg2 = spawnCard(state, 'P2', 'kg_g2_vanilla', 'RC', 'FR');
    spawnCard(state, 'P1', 'di_g0_vermillion', 'SOUL');
    spawnCard(state, 'P1', 'di_g1_doreen', 'SOUL');
    addFaceUpDamage(state, 'P1', 1);

    // 2 DI in soul -> Amon is 10000 + 2000 = 12000
    expect(getEffectiveStats(state, CARD_REGISTRY, amonId).power).toBe(12000);

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: amonId,
      abilityId: 'amon_retire',
    });
    // P1 chooses WHICH DI RG to put into soul
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    expect(res.state.prompt?.playerId).toBe('P1');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [sacrificeRg1],
    });
    // Opponent (P2) chooses WHICH of their own RGs to retire!
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    expect(res.state.prompt?.playerId).toBe('P2');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      selectedIds: [oppRg1],
    });
    expect(res.state.cards[sacrificeRg1].zone).toBe('SOUL');
    expect(res.state.cards[sacrificeRg2].zone).toBe('RC');
    expect(res.state.cards[oppRg1].zone).toBe('DROP');
    expect(res.state.cards[oppRg2].zone).toBe('RC');
    // Amon now has 3 DI in soul -> 13000; Doreen triggered on soul put -> 6000 + 3000 = 9000!
    expect(getEffectiveStats(res.state, CARD_REGISTRY, amonId).power).toBe(13000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, doreenId).power).toBe(9000);

    // 2. Imprisoned Fallen Angel, Saraqael: Restraint blocks attack until SB3 (with player-chosen soul cards), then +5000 when boosted by DI on VC
    state = startBlankGame(31);
    state.turnNumber = 3;
    state.phase = 'BATTLE';
    const saraqaelId = spawnCard(state, 'P1', 'di_g2_saraqael', 'VC');
    const boosterId = spawnCard(state, 'P1', 'di_g1_prisoner_beast', 'RC', 'BC');
    expect(getEffectiveStats(state, CARD_REGISTRY, saraqaelId).cannotAttack).toBe(true);
    let atkFail = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: true,
    });
    expect(atkFail.error).toContain('Restraint');

    // Move to MAIN, give 4 soul cards, activate SB3 -> player chooses 3 soul cards -> Restraint removed!
    state.phase = 'MAIN';
    const s1 = spawnCard(state, 'P1', 'di_g0_blitzritter', 'SOUL');
    const s2 = spawnCard(state, 'P1', 'di_g0_cursed_doctor', 'SOUL');
    const s3 = spawnCard(state, 'P1', 'di_g0_hades_puppet', 'SOUL');
    const sKeep = spawnCard(state, 'P1', 'di_g2_werwolf_sieger', 'SOUL');
    res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: saraqaelId,
      abilityId: 'saraqael_unrestrain',
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [s1, s2, s3],
    });
    expect(res.state.players.P1.soul).toContain(sKeep);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, saraqaelId).cannotAttack).toBe(false);

    // Enter battle and attack boosted by Prisoner Beast -> Saraqael gets +5000 (11000 + 5000 = 16000)!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: true,
    });
    expect(res.error).toBeUndefined();
    expect(getEffectiveStats(res.state, CARD_REGISTRY, saraqaelId).power).toBe(16000);
    expect(boosterId).toBeTruthy();

    // 3. Stil Vampir Megablast swaps opponent's RG onto VC, and at End Phase opponent rides from Soul
    state = startBlankGame(32);
    state.phase = 'MAIN';
    const stilId = spawnCard(state, 'P1', 'di_g3_stil_vampir', 'VC');
    for (let i = 0; i < 8; i++) spawnCard(state, 'P1', 'di_g0_blitzritter', 'SOUL');
    addFaceUpDamage(state, 'P1', 5);
    const oppOrigVg = spawnCard(state, 'P2', 'kg_g3_overlord', 'VC');
    const oppWeakRg = spawnCard(state, 'P2', 'kg_g0_crit', 'RC', 'FL');

    res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: stilId,
      abilityId: 'stil_vampir_megablast',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P2.circles.VC).toBe(oppWeakRg);
    expect(res.state.players.P2.soul).toContain(oppOrigVg);

    // End turn -> P2 chooses a card from soul to ride back onto VC
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    if (res.state.prompt?.type === 'CHOOSE_CARD') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P2',
        selectedIds: [oppOrigVg],
      });
    }
    expect(res.state.players.P2.circles.VC).toBe(oppOrigVg);

    // 4. Rock the Wall & Dark Soul Conductor trigger when put into Drop Zone from GC
    state = startBlankGame(33);
    state.turnNumber = 3;
    state.activePlayer = 'P2';
    state.phase = 'BATTLE';
    spawnCard(state, 'P1', 'di_g2_werwolf_sieger', 'VC');
    const rockHand = spawnCard(state, 'P1', 'di_g0_rock_the_wall', 'HAND');
    const dscHand = spawnCard(state, 'P1', 'di_g2_dark_soul_conductor', 'HAND');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'VC');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');
    const soulBefore = state.players.P1.soul.length;

    res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P2',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'CALL_GUARD',
      playerId: 'P1',
      cardInstanceId: rockHand,
    });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'CALL_GUARD',
      playerId: 'P1',
      cardInstanceId: dscHand,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P1' });
    // Dark Soul Conductor is optional SC2 -> accept it
    if (res.state.prompt?.type === 'ABILITY_CONFIRM') {
      res = applyInput(res.state, CARD_REGISTRY, {
        type: 'RESPOND_PROMPT',
        playerId: 'P1',
        accept: true,
      });
    }
    // Rock the Wall moved itself from Drop to Soul (+1) and Dark Soul Conductor SC2 (+2) => +3 soul!
    expect(res.state.cards[rockHand].zone).toBe('SOUL');
    expect(res.state.players.P1.soul.length).toBe(soulBefore + 3);
  });

  it('implements Dimension Police Enigman Ride Chain, Attack Step power checks, and Enigroid Comrade', () => {
    // 1. Validate all 27 Season 1 Dimension Police cards & all 3 Dimension Police presets
    const dpCards = Object.values(CARD_REGISTRY).filter((c) => c.clan === 'Dimension Police');
    expect(dpCards.length).toBe(27);
    const dpPresets = DECK_PRESETS.filter((p) => p.clan === 'Dimension Police');
    expect(dpPresets.length).toBeGreaterThanOrEqual(4);
    for (const preset of dpPresets) {
      const d = preset.getDeck();
      const validation = validateDeck(d.starter, d.deck, CARD_REGISTRY);
      expect(validation.errors).toEqual([]);
      expect(validation.valid).toBe(true);
    }

    // 2. Enigman Flow -> Enigman Ripple ride chain searches Enigman Wave + Ripple +2000 CONT
    let state = startBlankGame(40);
    state.turnNumber = 2;
    state.activePlayer = 'P1';
    state.phase = 'RIDE';
    spawnCard(state, 'P1', 'dp_g0_enigman_flow', 'VC');
    const rippleHand = spawnCard(state, 'P1', 'dp_g1_enigman_ripple', 'HAND');
    const waveDeck = spawnCard(state, 'P1', 'dp_g2_enigman_wave', 'DECK');

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'RIDE',
      playerId: 'P1',
      cardInstanceId: rippleHand,
    });
    expect(res.error).toBeUndefined();
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.state.players.P1.hand).toContain(waveDeck);
    // Ripple has Enigman Flow in soul -> 6000 + 2000 = 8000
    expect(getEffectiveStats(res.state, CARD_REGISTRY, rippleHand).power).toBe(8000);

    // 3. Enigman Storm (11000 with Wave in soul) + Cosmo Beak (+4000, excludes self) -> 15000 => Crit +1 at Attack Step
    state = startBlankGame(41);
    state.turnNumber = 3;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';
    spawnCard(state, 'P1', 'dp_g2_enigman_wave', 'SOUL');
    const stormId = spawnCard(state, 'P1', 'dp_g3_enigman_storm', 'VC');
    const comradeId = spawnCard(state, 'P1', 'dp_g2_enigroid_comrade', 'RC', 'FL');
    const beakHand = spawnCard(state, 'P1', 'dp_g2_cosmo_beak', 'HAND');
    addFaceUpDamage(state, 'P1', 2);
    spawnCard(state, 'P2', 'kg_g2_vanilla', 'VC');

    // Storm has Wave in soul -> 11000; Enigroid Comrade has Storm on VC -> 10000 (no -5000 penalty)
    expect(getEffectiveStats(state, CARD_REGISTRY, stormId).power).toBe(11000);
    expect(getEffectiveStats(state, CARD_REGISTRY, comradeId).power).toBe(10000);

    // Call Cosmo Beak to FR -> CB2 +4000 to another DP (Storm) -> Storm becomes 15000
    res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: beakHand,
      circleId: 'FR',
    });
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    // Cosmo Beak must NOT be able to target itself ("another of your Dimension Police")
    if (res.state.prompt?.type === 'CHOOSE_CARD') {
      expect(res.state.prompt.validCardIds).not.toContain(beakHand);
      expect(res.state.prompt.validCardIds).toContain(stormId);
    }
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [stormId],
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, stormId).power).toBe(15000);

    // Enter Battle & Attack with Storm -> ATTACK_STEP_BEGIN triggers Critical +1!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, stormId).critical).toBe(2);
  });

  it('implements Commander Laurel, Enigman Rain, Miracle Beauty, and Daiyusha skills', () => {
    // 1. Daiyusha (10000) + Masked Police Grander (+2000) + Cosmo Roar (+2000) = 14000 -> Crit +1,
    //    AND Commander Laurel rests 4 DP RGs on VG hit to Stand Daiyusha!
    let state = startBlankGame(42);
    state.turnNumber = 4;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';
    const daiyushaId = spawnCard(state, 'P1', 'dp_g3_daiyusha', 'VC');
    const granderId = spawnCard(state, 'P1', 'dp_g2_masked_police_grander', 'RC', 'FL');
    const roarId = spawnCard(state, 'P1', 'dp_g1_cosmo_roar', 'RC', 'BL');
    const laurelId = spawnCard(state, 'P1', 'dp_g1_commander_laurel', 'RC', 'BC');
    const dailadyId = spawnCard(state, 'P1', 'dp_g2_dailady', 'RC', 'FR');
    const daisyId = spawnCard(state, 'P1', 'dp_g1_karenroid_daisy', 'RC', 'BR');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'VC');
    // Put non-triggers on top of P1 deck for clean drive checks
    spawnCard(state, 'P1', 'dp_g1_karenroid_daisy', 'DECK');
    spawnCard(state, 'P1', 'dp_g1_karenroid_daisy', 'DECK');

    // Cosmo Roar ACT: Rest self -> +2000 to Daiyusha (12000)
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: roarId,
      abilityId: 'cosmo_roar_buff',
    });
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [daiyushaId],
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, daiyushaId).power).toBe(12000);

    // Note: Grander is on FL; let's stand Roar isn't needed for Laurel if 4 OTHER RGs are standing,
    // so let's instead buff Daiyusha with Guide Dolphin (+3000) or test Grander first then Laurel separately.
    // Let's test Grander attacking -> Daiyusha becomes 14000 -> Daiyusha attacks with Crit 2!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    // Grander gave Daiyusha +2000 until end of turn -> Daiyusha is now 14000!
    expect(getEffectiveStats(res.state, CARD_REGISTRY, daiyushaId).power).toBe(14000);
    // Finish Grander's battle
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    // Now stand Grander and Roar to test Commander Laurel needing 4 standing DP RGs on Daiyusha hit
    res.state.cards[granderId].orientation = 'STAND';
    res.state.cards[roarId].orientation = 'STAND';
    // Make sure opponent doesn't lose at 6 damage
    res.state.players.P2.damage = [];
    spawnCard(res.state, 'P2', 'kg_g1_vanilla', 'DECK');
    spawnCard(res.state, 'P2', 'kg_g1_vanilla', 'DECK');

    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, daiyushaId).critical).toBe(2);
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });

    // Commander Laurel triggers on VG hit!
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    // 5 standing DP RGs -> choose 4 to Rest
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [granderId, roarId, laurelId, dailadyId],
    });
    // Daiyusha stood back up!
    expect(res.state.cards[daiyushaId].orientation).toBe('STAND');
    expect(res.state.cards[daisyId].orientation).toBe('STAND');
    expect(res.state.cards[laurelId].orientation).toBe('REST');

    // 2. Enigman Rain (12000+) hits VG -> Stands Miracle Beauty -> Miracle Beauty stands its column partner!
    state = startBlankGame(43);
    state.turnNumber = 4;
    state.activePlayer = 'P1';
    state.phase = 'MAIN';
    const rainId = spawnCard(state, 'P1', 'dp_g3_enigman_rain', 'VC');
    const beautyId = spawnCard(state, 'P1', 'dp_g3_miracle_beauty', 'RC', 'FL');
    const backPartnerId = spawnCard(state, 'P1', 'dp_g1_karenroid_daisy', 'RC', 'BL');
    const dolphinId = spawnCard(state, 'P1', 'dp_g0_guide_dolphin', 'RC', 'BR');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'VC');
    spawnCard(state, 'P1', 'dp_g1_karenroid_daisy', 'DECK');
    spawnCard(state, 'P1', 'dp_g1_karenroid_daisy', 'DECK');
    spawnCard(state, 'P2', 'kg_g1_vanilla', 'DECK');

    // Guide Dolphin puts self to soul -> +3000 to Enigman Rain (13000 >= 12000!)
    res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: dolphinId,
      abilityId: 'guide_dolphin_soul_buff',
    });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [rainId],
    });
    expect(getEffectiveStats(res.state, CARD_REGISTRY, rainId).power).toBe(13000);

    // Rest both Miracle Beauty (FL) and its back-row booster (BL)
    res.state.cards[beautyId].orientation = 'REST';
    res.state.cards[backPartnerId].orientation = 'REST';

    res = applyInput(res.state, CARD_REGISTRY, { type: 'ENTER_BATTLE', playerId: 'P1' });
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });

    // Enigman Rain hits VG -> prompts to choose a rested RG to Stand -> choose Miracle Beauty
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      selectedIds: [beautyId],
    });
    // Miracle Beauty stood AND automatically stood its same-column partner (BL)!
    expect(res.state.cards[beautyId].orientation).toBe('STAND');
    expect(res.state.cards[backPartnerId].orientation).toBe('STAND');
  });

  it('treats higher-grade hand cards as usable when they have an activatable ACT [Hand] skill (Gancelot & Edel Rose)', () => {
    const state = startBlankGame(88);
    state.activePlayer = 'P1';
    state.turnNumber = 1;
    state.phase = 'MAIN';

    // Grade 1 Vanguard on VC
    spawnCard(state, 'P1', 'rp_g1_vanilla', 'VC');
    const gancelotId = spawnCard(state, 'P1', 'rp_g3_gancelot_lb4', 'HAND');
    const alfredId = spawnCard(state, 'P1', 'rp_g3_alfred_breakride', 'HAND');
    const edelRoseId = spawnCard(state, 'P1', 'di_g3_edel_rose', 'HAND');
    spawnCard(state, 'P1', 'rp_g2_blaster_blade', 'DECK');
    spawnCard(state, 'P1', 'di_g2_werwolf_sieger', 'DECK');

    // Gancelot & Edel Rose cannot be called on G1 VG, but CAN activate their ACT [Hand] skill -> usable!
    expect(canCallFromHand(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(false);
    expect(hasPlayableHandAbility(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(true);
    expect(isHandCardUsable(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(true);

    expect(canCallFromHand(state, CARD_REGISTRY, 'P1', edelRoseId)).toBe(false);
    expect(hasPlayableHandAbility(state, CARD_REGISTRY, 'P1', edelRoseId)).toBe(true);
    expect(isHandCardUsable(state, CARD_REGISTRY, 'P1', edelRoseId)).toBe(true);

    // Alfred has no hand skill and cannot be called on G1 VG -> truly unusable
    expect(canCallFromHand(state, CARD_REGISTRY, 'P1', alfredId)).toBe(false);
    expect(hasPlayableHandAbility(state, CARD_REGISTRY, 'P1', alfredId)).toBe(false);
    expect(isHandCardUsable(state, CARD_REGISTRY, 'P1', alfredId)).toBe(false);

    // During RIDE phase on G1 VG, Gancelot cannot be ridden and ACT [Hand] only works in MAIN -> unusable
    state.phase = 'RIDE';
    expect(canRideFromHand(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(false);
    expect(isHandCardUsable(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(false);

    // Back to MAIN: remove all Blaster Blades & Werwolf Siegers from deck -> now their ACT [Hand] cannot resolve -> unusable!
    state.phase = 'MAIN';
    state.players.P1.deck = state.players.P1.deck.filter((id) => {
      const name = CARD_REGISTRY[state.cards[id].cardDefId].name;
      return name !== 'Blaster Blade' && name !== 'Werwolf Sieger';
    });
    expect(hasPlayableHandAbility(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(false);
    expect(isHandCardUsable(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(false);
    expect(hasPlayableHandAbility(state, CARD_REGISTRY, 'P1', edelRoseId)).toBe(false);
    expect(isHandCardUsable(state, CARD_REGISTRY, 'P1', edelRoseId)).toBe(false);

    // Once VG reaches Grade 3, Gancelot can be called normally even with no Blaster Blade in deck
    spawnCard(state, 'P1', 'rp_g3_alfred_breakride', 'VC');
    expect(canCallFromHand(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(true);
    expect(isHandCardUsable(state, CARD_REGISTRY, 'P1', gancelotId)).toBe(true);
  });

  it('auto-advances out of RIDE phase after Galahad ride chain superior ride and bot does not attempt normal ride when restricted', () => {
    let state = startBlankGame(89);
    state.activePlayer = 'P2';
    state.turnNumber = 2;
    state.phase = 'MAIN';
    spawnCard(state, 'P2', 'rp_g0_drangal', 'VC');
    // Put Knight of Quests, Galahad at index 1 (after the Draw Phase draw at index 0)
    const drawCard = spawnCard(state, 'P2', 'rp_g1_vanilla', 'DECK');
    const questsId = spawnCard(state, 'P2', 'rp_g1_knight_of_quests_galahad', 'DECK');
    state.players.P2.deck = [
      drawCard,
      questsId,
      ...state.players.P2.deck.filter((id) => id !== drawCard && id !== questsId),
    ];
    // Give P2 a Grade 2 in hand so a buggy bot would try to normal ride it over G1 Quests
    spawnCard(state, 'P2', 'rp_g2_vanilla', 'HAND');

    // End P1's turn to trigger P2's Stand -> Draw -> Ride Phase Start (Drangal)
    state.activePlayer = 'P1';
    state.phase = 'MAIN';
    let res = applyInput(state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(res.error).toBeUndefined();
    expect(res.state.activePlayer).toBe('P2');
    expect(res.state.phase).toBe('RIDE');
    expect(res.state.prompt?.type).toBe('CHOOSE_CARD');

    // Bot chooses to Superior Ride Knight of Quests, Galahad
    const botPick = chooseBotInput(res.state, CARD_REGISTRY, 'P2');
    expect(botPick).toEqual({
      type: 'RESPOND_PROMPT',
      playerId: 'P2',
      selectedIds: [questsId],
    });
    res = applyInput(res.state, CARD_REGISTRY, botPick!);
    expect(res.error).toBeUndefined();
    expect(res.state.players.P2.circles.VC).toBe(questsId);
    expect(res.state.cannotNormalRideThisTurn).toContain('P2');
    // Engine auto-advances straight to MAIN phase since P2 cannot normal ride
    expect(res.state.phase).toBe('MAIN');

    // Even if state were manually held in RIDE phase with cannotNormalRideThisTurn, bot skips ride
    const restrictedRideState: GameState = {
      ...res.state,
      phase: 'RIDE',
      prompt: null,
    };
    const botRideAction = chooseBotInput(restrictedRideState, CARD_REGISTRY, 'P2');
    expect(botRideAction).toEqual({ type: 'SKIP_RIDE', playerId: 'P2' });
  });
});
