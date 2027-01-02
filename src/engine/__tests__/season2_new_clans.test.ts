import { describe, expect, it } from 'vitest';
import { SEASON2_NEW_CLAN_CARDS } from '../../cards/clans/season2NewClans.ts';
import { SEASON2_NEW_CLAN_PRESETS } from '../../cards/clans/season2NewClanPresets.ts';
import { validateDeck } from '../../cards/registry.ts';
import { CARD_REGISTRY, getKageroStarterDeck, getRoyalPaladinStarterDeck } from '../../cards/starterDecks.ts';
import { applyInput, canGuardFromHand, createInitialState } from '../engine.ts';
import { getEffectiveStats } from '../stats.ts';
import { chooseBotInput } from '../../ai/bot.ts';
import { CircleId, GameState, PlayerId } from '../types.ts';

function startBlankGame(seed = 2029): GameState {
  const rp = getRoyalPaladinStarterDeck();
  const kg = getKageroStarterDeck();
  let res = createInitialState({
    seed,
    p1Name: 'P1',
    p2Name: 'P2',
    p1StarterDefId: rp.starter,
    p1DeckDefIds: rp.deck,
    p2StarterDefId: kg.starter,
    p2DeckDefIds: kg.deck,
    registry: CARD_REGISTRY,
    firstPlayer: 'P1',
  });
  res = applyInput(res.state, CARD_REGISTRY, { type: 'REDRAW', playerId: 'P1', returnCardIds: [] });
  res = applyInput(res.state, CARD_REGISTRY, { type: 'REDRAW', playerId: 'P2', returnCardIds: [] });
  res.state.prompt = null;
  res.state.phase = 'MAIN';
  res.state.turnNumber = 6;
  return res.state;
}

let seq = 9000;
function spawn(
  state: GameState,
  ownerId: PlayerId,
  defId: string,
  zone: 'VC' | 'RC' | 'HAND' | 'SOUL' | 'DAMAGE' | 'DROP' | 'DECK',
  circleId?: CircleId
): string {
  const id = `s2nc_${++seq}`;
  state.cards[id] = {
    instanceId: id,
    cardDefId: defId,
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

function addDamage(state: GameState, pid: PlayerId, count: number, defId = 'rp_g1_vanilla') {
  for (let i = 0; i < count; i++) {
    spawn(state, pid, defId, 'DAMAGE');
  }
}

describe('Season 2 Remaining Clans (Gold Paladin, Angel Feather, Aqua Force)', () => {
  it('registers all 157 cards cleanly with 0 duplicate descriptions and validates all 9 new presets', () => {
    expect(SEASON2_NEW_CLAN_CARDS.length).toBe(157);
    for (const c of SEASON2_NEW_CLAN_CARDS) {
      expect(CARD_REGISTRY[c.id], `Missing ${c.id}`).toBeDefined();
      const descs = c.abilities.map((a) => a.description.trim());
      expect(new Set(descs).size, `Duplicate desc on ${c.id}`).toBe(descs.length);
      for (const d of descs) {
        expect(d.includes('{{')).toBe(false);
        expect(d.includes('}}')).toBe(false);
      }
    }
    expect(SEASON2_NEW_CLAN_PRESETS.length).toBe(18);
    for (const preset of SEASON2_NEW_CLAN_PRESETS) {
      const d = preset.getDeck();
      const result = validateDeck(d.starter, d.deck, CARD_REGISTRY);
      expect(result.errors, `Preset ${preset.id} errors`).toEqual([]);
      expect(result.valid).toBe(true);
      expect(CARD_REGISTRY[preset.coverCardId]).toBeDefined();
    }
  });

  it('Gold Paladin: Blond Ezel CONT & LB4 top-deck call + power gain, Platina Ezel LB5', () => {
    const state = startBlankGame();
    const ezelId = spawn(state, 'P1', 'gp_g3_incandescent_lion_blond_ezel', 'VC');
    spawn(state, 'P1', 'gp_g2_player_of_the_holy_bow_viviane', 'RC', 'FL');
    spawn(state, 'P1', 'gp_g2_knight_of_superior_skills_beaumains', 'DECK'); // 9000 on top of deck
    addDamage(state, 'P1', 4);

    // CONT: 10000 + 1000 (1 GP RG) = 11000
    expect(getEffectiveStats(state, CARD_REGISTRY, ezelId).power).toBe(11000);

    const res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: ezelId,
      abilityId: 'gp_g3_incandescent_lion_blond_ezel_lb4',
    });
    expect(res.error).toBeUndefined();
    // Called 10000 Beaumains to open RC -> now 2 GP RGs (+2000 CONT) + 10000 LB4 = 22000!
    expect(getEffectiveStats(res.state, CARD_REGISTRY, ezelId).power).toBe(22000);

    // Platina Ezel LB5 with 5 GP RGs -> all 5 RGs get +5000 and Platina gets +1 Critical!
    const s2 = startBlankGame();
    const platId = spawn(s2, 'P1', 'gp_g3_blazing_lion_platina_ezel', 'VC');
    spawn(s2, 'P1', 'gp_g3_incandescent_lion_blond_ezel', 'SOUL'); // Crossride +2000 -> 13000
    const rg1 = spawn(s2, 'P1', 'gp_g2_player_of_the_holy_bow_viviane', 'RC', 'FL');
    spawn(s2, 'P1', 'gp_g2_player_of_the_holy_bow_viviane', 'RC', 'FR');
    spawn(s2, 'P1', 'gp_g1_knight_of_elegant_skills_gareth', 'RC', 'BL');
    spawn(s2, 'P1', 'gp_g1_knight_of_elegant_skills_gareth', 'RC', 'BC');
    spawn(s2, 'P1', 'gp_g1_knight_of_elegant_skills_gareth', 'RC', 'BR');
    addDamage(s2, 'P1', 5);

    expect(getEffectiveStats(s2, CARD_REGISTRY, platId).power).toBe(13000);
    const r2 = applyInput(s2, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: platId,
      abilityId: 'gp_g3_blazing_lion_platina_ezel_lb5',
    });
    expect(r2.error).toBeUndefined();
    expect(getEffectiveStats(r2.state, CARD_REGISTRY, rg1).power).toBe(14000);
    expect(getEffectiveStats(r2.state, CARD_REGISTRY, platId).critical).toBe(2);
  });

  it('Angel Feather: Shamsiel LB4 hand-damage swap + Pegasus +2000, Aphrodite Damage Zone ACT', () => {
    const state = startBlankGame();
    state.phase = 'BATTLE';
    const shamId = spawn(state, 'P1', 'af_g3_chief_nurse_shamsiel', 'VC');
    const pegId = spawn(state, 'P1', 'af_g2_million_ray_pegasus', 'RC', 'FL');
    const handAf = spawn(state, 'P1', 'af_g1_thousand_ray_pegasus', 'HAND');
    addDamage(state, 'P1', 4, 'af_g2_crimson_drive_aphrodite');
    spawn(state, 'P2', 'rp_g2_vanilla', 'VC');

    let res = applyInput(state, CARD_REGISTRY, {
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
    // handAf put into damage zone -> Shamsiel (+2000) and Million Ray Pegasus (+2000) both trigger!
    expect(res.state.players.P1.damage).toContain(handAf);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, shamId).power).toBe(12000);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, pegId).power).toBe(11000);

    // Aphrodite [ACT](Damage Zone) flips itself face-down to give AF VG +3000
    const s2 = startBlankGame();
    const vg2 = spawn(s2, 'P1', 'af_g3_crimson_impact_metatron', 'VC');
    const aphDmg = spawn(s2, 'P1', 'af_g2_crimson_drive_aphrodite', 'DAMAGE');
    const r2 = applyInput(s2, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: aphDmg,
      abilityId: 'af_g2_crimson_drive_aphrodite_dmg_act',
    });
    expect(r2.error).toBeUndefined();
    expect(r2.state.cards[aphDmg].faceUp).toBe(false);
    expect(getEffectiveStats(r2.state, CARD_REGISTRY, vg2).power).toBe(13000);
  });

  it('Aqua Force: Storm Rider Diamantes column swap at close step & Glory Maelstrom LB5 G1+ guard lock', () => {
    const state = startBlankGame();
    state.phase = 'BATTLE';
    spawn(state, 'P1', 'aqf_g3_blue_storm_dragon_maelstrom', 'VC');
    const diamId = spawn(state, 'P1', 'aqf_g3_storm_rider_diamantes', 'RC', 'FL');
    const backId = spawn(state, 'P1', 'aqf_g2_tear_knight_valeria', 'RC', 'BL');
    spawn(state, 'P2', 'rp_g3_alfred_breakride', 'VC');

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'FL',
      targetCircle: 'VC',
      boost: false,
    });
    expect(res.state.battlesThisTurn).toBe(1);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, diamId).power).toBe(11000);
    // Pass guard -> battle resolves -> close step swaps FL and BL without changing STAND/REST!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'PASS_GUARD', playerId: 'P2' });
    // Clear any trigger prompts if P2 hit a damage trigger
    let guard = 0;
    while (res.state.prompt && guard++ < 5) {
      if (res.state.prompt.type === 'TRIGGER_POWER_TARGET' || res.state.prompt.type === 'TRIGGER_EFFECT_TARGET') {
        res = applyInput(res.state, CARD_REGISTRY, {
          type: 'RESPOND_PROMPT',
          playerId: res.state.prompt.playerId,
          selectedIds: [res.state.prompt.validTargetIds[0]],
        });
      } else break;
    }
    expect(res.state.players.P1.circles.FL).toBe(backId);
    expect(res.state.players.P1.circles.BL).toBe(diamId);
    expect(res.state.cards[backId].orientation).toBe('STAND');
    expect(res.state.cards[diamId].orientation).toBe('REST');

    // Glory Maelstrom LB5: +5000 & opponent cannot call G1+ from hand (G0 still allowed)
    const s2 = startBlankGame();
    s2.phase = 'BATTLE';
    const gloryId = spawn(s2, 'P1', 'aqf_g3_blue_storm_supreme_dragon_glory_maelstrom', 'VC');
    spawn(s2, 'P1', 'aqf_g3_blue_storm_dragon_maelstrom', 'SOUL'); // Crossride 13000
    addDamage(s2, 'P1', 5);
    spawn(s2, 'P2', 'rp_g3_alfred_breakride', 'VC');
    const oppPg = spawn(s2, 'P2', 'rp_g1_pg', 'HAND');
    const oppG1 = spawn(s2, 'P2', 'rp_g1_vanilla', 'HAND');
    const oppG0 = spawn(s2, 'P2', 'rp_g0_crit', 'HAND');
    addDamage(s2, 'P2', 5);

    let r2 = applyInput(s2, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(r2.state.prompt?.type).toBe('ABILITY_CONFIRM');
    r2 = applyInput(r2.state, CARD_REGISTRY, { type: 'RESPOND_PROMPT', playerId: 'P1', accept: true });
    expect(getEffectiveStats(r2.state, CARD_REGISTRY, gloryId).power).toBe(18000);
    expect(canGuardFromHand(r2.state, CARD_REGISTRY, 'P2', oppPg)).toBe(false);
    expect(canGuardFromHand(r2.state, CARD_REGISTRY, 'P2', oppG1)).toBe(false);
    expect(canGuardFromHand(r2.state, CARD_REGISTRY, 'P2', oppG0)).toBe(true);
    // Bot chooses a legal G0 guard (NOT the locked PG/G1)
    const botAct = chooseBotInput(r2.state, CARD_REGISTRY, 'P2');
    expect(botAct?.type).toBe('CALL_GUARD');
    if (botAct?.type === 'CALL_GUARD') {
      expect(CARD_REGISTRY[r2.state.cards[botAct.cardInstanceId].cardDefId].grade).toBe(0);
    }
  });
});
