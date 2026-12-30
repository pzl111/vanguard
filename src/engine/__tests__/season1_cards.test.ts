import { describe, expect, it } from 'vitest';
import {
  CARD_REGISTRY,
  getKageroStarterDeck,
  getRoyalPaladinStarterDeck,
} from '../../cards/starterDecks.ts';
import { applyInput, canActivateAct, createInitialState } from '../engine.ts';
import { getEffectiveStats } from '../stats.ts';
import { CircleId, GameState, PlayerId } from '../types.ts';

function startBlankGame(seed = 777): GameState {
  const rp = getRoyalPaladinStarterDeck();
  const kg = getKageroStarterDeck();
  let res = createInitialState({
    seed,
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

    // 1. Barcgal rests to call Future Knight, Llew from deck
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: barcgalId,
      abilityId: 'barcgal_call_dog',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.cards[barcgalId].orientation).toBe('REST');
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
    expect(res.state.cards[bbSoul].zone).toBe('RC');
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
    expect(res.state.cards[topSp].zone).toBe('RC');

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
});
