import { describe, expect, it } from 'vitest';
import { SEASON2_CLAN_UPGRADE_CARDS } from '../../cards/clans/season2Upgrades.ts';
import { SEASON2_UPGRADE_PRESETS } from '../../cards/clans/season2UpgradePresets.ts';
import { validateDeck } from '../../cards/registry.ts';
import { CARD_REGISTRY, DECK_PRESETS, getKageroStarterDeck, getRoyalPaladinStarterDeck } from '../../cards/starterDecks.ts';
import { applyInput, createInitialState } from '../engine.ts';
import { getEffectiveStats } from '../stats.ts';
import { chooseBotInput } from '../../ai/bot.ts';
import { CircleId, GameState, PlayerId } from '../types.ts';

function startBlankGame(seed = 2028): GameState {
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
  res = applyInput(res.state, CARD_REGISTRY, { type: 'REDRAW', playerId: 'P1', returnCardIds: [] });
  res = applyInput(res.state, CARD_REGISTRY, { type: 'REDRAW', playerId: 'P2', returnCardIds: [] });
  return res.state;
}

let seq = 120000;
function spawn(
  state: GameState,
  ownerId: PlayerId,
  cardDefId: string,
  zone: 'HAND' | 'DECK' | 'SOUL' | 'DAMAGE' | 'DROP' | 'VC' | 'RC',
  circleId?: CircleId
): string {
  const id = `s2u_${seq++}`;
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

describe('Season 2 Upgrades for All 15 Season 1 Clans', () => {
  it('registers all 314 Season 2 upgrade cards and validates all 13 Season 2 upgrade presets', () => {
    expect(SEASON2_CLAN_UPGRADE_CARDS.length).toBe(314);
    for (const c of SEASON2_CLAN_UPGRADE_CARDS) {
      expect(CARD_REGISTRY[c.id], `Missing ${c.id}`).toBeDefined();
    }
    // Ensure no card in the entire registry has duplicate skill descriptions or raw wiki markup
    for (const c of Object.values(CARD_REGISTRY)) {
      const descs = c.abilities.map((a) => a.description.trim());
      expect(new Set(descs).size, `Duplicate skill description on ${c.id}`).toBe(descs.length);
      for (const d of descs) {
        expect(d.includes('{{'), `Raw wiki markup on ${c.id}`).toBe(false);
        expect(d.includes('}}'), `Raw wiki markup on ${c.id}`).toBe(false);
      }
    }
    expect(SEASON2_UPGRADE_PRESETS.length).toBe(21);
    for (const preset of SEASON2_UPGRADE_PRESETS) {
      const d = preset.getDeck();
      const result = validateDeck(d.starter, d.deck, CARD_REGISTRY);
      expect(result.errors, `Preset ${preset.id} errors`).toEqual([]);
      expect(result.valid).toBe(true);
      expect(CARD_REGISTRY[preset.coverCardId]).toBeDefined();
    }
    // Every playable clan in DECK_PRESETS must have at least 5 valid presets
    const countsByClan = new Map<string, number>();
    for (const preset of DECK_PRESETS) {
      countsByClan.set(preset.clan, (countsByClan.get(preset.clan) ?? 0) + 1);
    }
    expect(countsByClan.size).toBe(20);
    for (const [clan, count] of countsByClan) {
      expect(count, `${clan} has only ${count} presets`).toBeGreaterThanOrEqual(5);
    }
  });

  it('Great Nature: Coiling Duckbill end-phase draw & School Hunter Leo-pald LB4 end-phase revive', () => {
    const state = startBlankGame();
    state.phase = 'MAIN';
    state.turnNumber = 5;

    spawn(state, 'P1', 'gn_g3_school_hunter_leo_pald', 'VC');
    const targetRg = spawn(state, 'P1', 'gn_g2_binoculus_tiger', 'RC', 'FL');
    const duckbillHand = spawn(state, 'P1', 'gn_g1_coiling_duckbill', 'HAND');
    addDamage(state, 'P1', 4);
    spawn(state, 'P2', 'rp_g2_vanilla', 'VC');

    // Call Coiling Duckbill -> grants end-phase draw to Binoculus Tiger
    let res = applyInput(state, CARD_REGISTRY, {
      type: 'CALL',
      playerId: 'P1',
      cardInstanceId: duckbillHand,
      circleId: 'BL',
    });
    expect(res.error).toBeUndefined();

    // Schedule Binoculus Tiger to retire at end of turn (as if Leo-pald/Tank Mouse buffed it)
    res.state.endOfTurnRetire.push(targetRg);
    const handBefore = res.state.players.P1.hand.length;

    // End turn -> Tiger retires -> Duckbill triggers Draw 1 & Leo-pald LB4 prompts to revive Tiger!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(res.state.players.P1.hand.length).toBe(handBefore + 1);
    expect(res.state.prompt?.type).toBe('ABILITY_CONFIRM');
    res = applyInput(res.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    expect(res.error).toBeUndefined();
    // Tiger is back on an open RC!
    expect(res.state.cards[targetRg].zone).toBe('RC');
  });

  it('Dimension Police: Great Daiyusha 13k Crossride + LB4 +2k/+1 Crit & Galactic Beast Zeal power drain', () => {
    const state = startBlankGame();
    state.phase = 'MAIN';
    state.turnNumber = 6;

    const greatId = spawn(state, 'P1', 'dp_g3_ultimate_dimensional_robo_great_daiyusha', 'VC');
    spawn(state, 'P1', 'dp_g3_daiyusha', 'SOUL');
    spawn(state, 'P1', 'dp_g1_dimensional_robo_dailander', 'SOUL');
    spawn(state, 'P1', 'dp_g2_dimensional_robo_daidragon', 'SOUL');
    addDamage(state, 'P1', 4);

    const stats = getEffectiveStats(state, CARD_REGISTRY, greatId);
    // 11000 + 2000 (Crossride) + 2000 (LB4 with 3 Dimensional Robos in soul) = 15000, Crit 2
    expect(stats.power).toBe(15000);
    expect(stats.critical).toBe(2);

    // Galactic Beast, Zeal LB4 drains -1000 per DP RG from opponent VG
    const state2 = startBlankGame();
    state2.phase = 'MAIN';
    state2.turnNumber = 5;
    const zealId = spawn(state2, 'P1', 'dp_g3_galactic_beast_zeal', 'VC');
    spawn(state2, 'P1', 'dp_g2_assault_monster_gunrock', 'RC', 'FL');
    spawn(state2, 'P1', 'dp_g1_psychic_grey', 'RC', 'BL');
    spawn(state2, 'P1', 'dp_g1_speedster', 'RC', 'BC');
    addDamage(state2, 'P1', 4);
    const oppVg = spawn(state2, 'P2', 'rp_g2_vanilla', 'VC');
    expect(getEffectiveStats(state2, CARD_REGISTRY, oppVg).power).toBe(10000);

    const res2 = applyInput(state2, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: zealId,
      abilityId: 'dp_g3_galactic_beast_zeal_lb4',
    });
    expect(res2.error).toBeUndefined();
    expect(getEffectiveStats(res2.state, CARD_REGISTRY, oppVg).power).toBe(7000);
  });

  it('Kagero Dragonic Lawkeeper binds all opponent RGs and returns up to 4 at End Phase', () => {
    const state = startBlankGame();
    state.phase = 'MAIN';
    state.turnNumber = 5;

    const lawId = spawn(state, 'P1', 'kg_g3_dragonic_lawkeeper', 'VC');
    addDamage(state, 'P1', 4);
    spawn(state, 'P2', 'rp_g2_vanilla', 'VC');
    spawn(state, 'P2', 'rp_g2_blaster_blade', 'RC', 'FL');
    spawn(state, 'P2', 'rp_g2_bedivere', 'RC', 'FR');
    spawn(state, 'P2', 'rp_g1_vanilla', 'RC', 'BL');
    spawn(state, 'P2', 'rp_g1_lien', 'RC', 'BC');
    spawn(state, 'P2', 'rp_g1_attacker', 'RC', 'BR');

    let res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: lawId,
      abilityId: 'kg_g3_dragonic_lawkeeper_lb4',
    });
    expect(res.error).toBeUndefined();
    expect(res.state.players.P2.bind.length).toBe(5);
    expect(res.state.players.P2.circles.FL).toBeNull();

    // End turn -> up to 4 return to RC, 5th goes to Drop Zone!
    res = applyInput(res.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(res.state.players.P2.bind.length).toBe(0);
    const oppRgCount = (['FL', 'FR', 'BL', 'BC', 'BR'] as const).filter(
      (c) => res.state.players.P2.circles[c] !== null
    ).length;
    expect(oppRgCount).toBe(4);
    expect(res.state.players.P2.drop.length).toBeGreaterThanOrEqual(1);
  });

  it('Pale Moon Luquier LB4 calls G0-G3 from soul & gains +3k per unit; Neo Nectar Arboros Sephirot LB4 aura', () => {
    const state = startBlankGame();
    state.phase = 'MAIN';
    state.turnNumber = 6;

    const luqId = spawn(state, 'P1', 'pm_g3_silver_thorn_dragon_tamer_luquier', 'VC');
    spawn(state, 'P1', 'pm_g0_poison_juggler', 'SOUL');
    spawn(state, 'P1', 'pm_g1_jumping_glenn', 'SOUL');
    spawn(state, 'P1', 'pm_g2_crimson_beast_tamer', 'SOUL');
    spawn(state, 'P1', 'pm_g3_midnight_invader', 'SOUL');
    addDamage(state, 'P1', 4);

    const res = applyInput(state, CARD_REGISTRY, {
      type: 'ACTIVATE_ACT',
      playerId: 'P1',
      sourceInstanceId: luqId,
      abilityId: 'pm_g3_silver_thorn_dragon_tamer_luquier_lb4',
    });
    expect(res.error).toBeUndefined();
    // 4 units called from soul -> Luquier gets +12000 (10000 + 12000 = 22000)!
    expect(getEffectiveStats(res.state, CARD_REGISTRY, luqId).power).toBe(22000);

    // Neo Nectar: Arboros Dragon, Sephirot LB4 +3000 to all Neo Nectar sharing a name on field
    const state2 = startBlankGame();
    state2.phase = 'MAIN';
    state2.turnNumber = 6;
    spawn(state2, 'P1', 'nn_g3_arboros_dragon_sephirot', 'VC');
    const iris1 = spawn(state2, 'P1', 'nn_g2_iris_knight', 'RC', 'FL');
    const iris2 = spawn(state2, 'P1', 'nn_g2_iris_knight', 'RC', 'FR');
    addDamage(state2, 'P1', 4);
    expect(getEffectiveStats(state2, CARD_REGISTRY, iris1).power).toBe(13000);
    expect(getEffectiveStats(state2, CARD_REGISTRY, iris2).power).toBe(13000);
  });

  it('Tachikaze Raptor Colonel adds retired RGs original power; Murakumo Shirayuki LB4 gives attacker -20000', () => {
    const state = startBlankGame();
    state.phase = 'BATTLE';
    state.turnNumber = 6;

    const colId = spawn(state, 'P1', 'tk_g3_military_dragon_raptor_colonel', 'VC');
    const rg1 = spawn(state, 'P1', 'tk_g2_military_dragon_raptor_captain', 'RC', 'FL'); // 9000
    const rg2 = spawn(state, 'P1', 'tk_g1_military_dragon_raptor_sergeant', 'RC', 'FR'); // 7000
    addDamage(state, 'P1', 4);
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
    // Only 2 RGs -> auto-retired, Colonel gets 10000 + 9000 + 7000 = 26000!
    expect(res.state.players.P1.drop).toContain(rg1);
    expect(res.state.players.P1.drop).toContain(rg2);
    expect(getEffectiveStats(res.state, CARD_REGISTRY, colId).power).toBe(26000);

    // Murakumo: Fantasy Petal Storm, Shirayuki LB4 -20000 to attacker at Guard Step
    const state2 = startBlankGame();
    state2.phase = 'BATTLE';
    state2.turnNumber = 6;
    const atkId = spawn(state2, 'P1', 'rp_g3_alfred_breakride', 'VC'); // 10000
    spawn(state2, 'P2', 'mk_g3_fantasy_petal_storm_shirayuki', 'VC');
    const shiraHand = spawn(state2, 'P2', 'mk_g3_fantasy_petal_storm_shirayuki', 'HAND');
    addDamage(state2, 'P2', 4);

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
      playerId: 'P2',
      accept: true,
    });
    expect(res2.state.players.P2.drop).toContain(shiraHand);
    // Attacker power reduced by 20000 -> clamped at 0!
    expect(getEffectiveStats(res2.state, CARD_REGISTRY, atkId).power).toBe(0);
  });

  it('Soul/Drop AUTO triggers (Peek-a-boo, LuLu, Hades Steersman), accurate Limit Break flag, and bot guard lock', () => {
    // 1. Peek-a-boo in SOUL triggers at MAIN_PHASE_START and never Soul Blasts itself
    const s1 = startBlankGame();
    s1.phase = 'RIDE';
    s1.turnNumber = 4;
    spawn(s1, 'P1', 'pm_g3_silver_thorn_dragon_tamer_luquier', 'VC');
    const peekId = spawn(s1, 'P1', 'pm_g2_peek_a_boo', 'SOUL');
    const fodderSoul = spawn(s1, 'P1', 'pm_g0_poison_juggler', 'SOUL');

    let r1 = applyInput(s1, CARD_REGISTRY, { type: 'SKIP_RIDE', playerId: 'P1' });
    expect(r1.state.phase).toBe('MAIN');
    expect(r1.state.prompt?.type).toBe('ABILITY_CONFIRM');
    r1 = applyInput(r1.state, CARD_REGISTRY, { type: 'RESPOND_PROMPT', playerId: 'P1', accept: true });
    expect(r1.state.players.P1.drop).toContain(fodderSoul);
    expect(r1.state.cards[peekId].zone).toBe('RC');
    // End phase returns Peek-a-boo back to Soul
    r1 = applyInput(r1.state, CARD_REGISTRY, { type: 'END_TURN', playerId: 'P1' });
    expect(r1.state.players.P1.soul).toContain(peekId);

    // 2. Little Witch, LuLu (SOUL) & Hades Steersman (DROP) trigger on riding Grade 3 VG
    const s2 = startBlankGame();
    s2.phase = 'RIDE';
    s2.turnNumber = 5;
    spawn(s2, 'P1', 'ott_g2_battle_sister_mocha', 'VC');
    const luluId = spawn(s2, 'P1', 'ott_g0_little_witch_lulu', 'SOUL');
    const g3OttHand = spawn(s2, 'P1', 'ott_g3_battle_sister_cookie', 'HAND');
    let r2 = applyInput(s2, CARD_REGISTRY, { type: 'RIDE', playerId: 'P1', cardInstanceId: g3OttHand });
    expect(r2.state.prompt?.type).toBe('ABILITY_CONFIRM');
    let guard2 = 0;
    while (r2.state.prompt?.type === 'ABILITY_CONFIRM' && guard2++ < 10) {
      const accept = r2.state.prompt.sourceInstanceId === luluId;
      r2 = applyInput(r2.state, CARD_REGISTRY, { type: 'RESPOND_PROMPT', playerId: 'P1', accept });
      expect(r2.error).toBeUndefined();
    }
    expect(r2.state.cards[luluId].zone).toBe('RC');

    const s3 = startBlankGame();
    s3.phase = 'RIDE';
    s3.turnNumber = 5;
    spawn(s3, 'P1', 'gb_g2_ruin_shade', 'VC');
    const steersmanId = spawn(s3, 'P1', 'gb_g0_hades_steersman', 'DROP');
    const g3GbHand = spawn(s3, 'P1', 'gb_g3_ice_prison_necromancer_cocytus', 'HAND');
    let r3 = applyInput(s3, CARD_REGISTRY, { type: 'RIDE', playerId: 'P1', cardInstanceId: g3GbHand });
    let guard3 = 0;
    while (r3.state.prompt?.type === 'ABILITY_CONFIRM' && guard3++ < 10) {
      const accept = r3.state.prompt.sourceInstanceId === steersmanId;
      r3 = applyInput(r3.state, CARD_REGISTRY, { type: 'RESPOND_PROMPT', playerId: 'P1', accept });
      expect(r3.error).toBeUndefined();
    }
    expect(r3.state.players.P1.circles.BC).toBe(steersmanId);

    // 3. Non-LB4 ability on an LB4 card must NOT emit isLimitBreak: true
    const s4 = startBlankGame();
    s4.phase = 'BATTLE';
    s4.turnNumber = 6;
    const leoId = spawn(s4, 'P1', 'gn_g3_school_hunter_leo_pald', 'VC');
    spawn(s4, 'P1', 'gn_g2_binoculus_tiger', 'RC', 'FL');
    spawn(s4, 'P2', 'rp_g2_vanilla', 'VC');
    let r4 = applyInput(s4, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(r4.state.prompt?.type).toBe('ABILITY_CONFIRM');
    r4 = applyInput(r4.state, CARD_REGISTRY, {
      type: 'RESPOND_PROMPT',
      playerId: 'P1',
      accept: true,
    });
    const leoAtkEv = r4.events.find(
      (e) =>
        e.type === 'ABILITY_ACTIVATED' &&
        e.payload.sourceInstanceId === leoId &&
        e.payload.abilityId === 'gn_g3_school_hunter_leo_pald_atk_buff'
    );
    expect(leoAtkEv).toBeDefined();
    expect(leoAtkEv?.payload.isLimitBreak).toBe(false);

    // 4. Bot respects CANNOT_NORMAL_CALL_GUARD and passes guard instead of attempting CALL_GUARD
    const s5 = startBlankGame();
    s5.phase = 'BATTLE';
    s5.turnNumber = 6;
    const atkVg = spawn(s5, 'P1', 'rp_g3_alfred_breakride', 'VC');
    spawn(s5, 'P2', 'rp_g3_alfred_breakride', 'VC');
    spawn(s5, 'P2', 'rp_g0_crit', 'HAND');
    addDamage(s5, 'P2', 5);
    s5.modifiers.push({
      id: 'test_no_normal_guard',
      sourceInstanceId: atkVg,
      targetInstanceId: atkVg,
      stat: 'CANNOT_NORMAL_CALL_GUARD',
      value: true,
      duration: 'UNTIL_END_OF_BATTLE',
    });
    const r5 = applyInput(s5, CARD_REGISTRY, {
      type: 'DECLARE_ATTACK',
      playerId: 'P1',
      attackerCircle: 'VC',
      targetCircle: 'VC',
      boost: false,
    });
    expect(r5.state.prompt?.type).toBe('GUARD_ACTION');
    const botAct = chooseBotInput(r5.state, CARD_REGISTRY, 'P2');
    expect(botAct).toEqual({ type: 'PASS_GUARD', playerId: 'P2' });
  });
});
