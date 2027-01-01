import type { DeckPreset } from '../starterDecks.ts';

function repeat(id: string, count: number): string[] {
  return Array.from({ length: count }, () => id);
}

// ==========================================
// ROYAL PALADIN COMBO PRESETS
// ==========================================
export function getGarmoreDogPackDeck() {
  return {
    starter: 'rp_g0_brugal',
    deck: [
      ...repeat('rp_g0_epona', 4),
      ...repeat('rp_g0_stand', 4),
      ...repeat('rp_g0_draw', 4),
      ...repeat('rp_g0_heal', 4),
      ...repeat('rp_g0_brugal', 3),
      ...repeat('rp_g1_snogal', 4),
      ...repeat('rp_g1_pg', 4),
      ...repeat('rp_g1_lien', 3),
      ...repeat('rp_g2_beast_knight_garmore', 4),
      ...repeat('rp_g2_akane', 4),
      ...repeat('rp_g2_blaster_blade', 3),
      ...repeat('rp_g3_fang_of_light_garmore', 4),
      ...repeat('rp_g3_alfred_breakride', 4),
    ],
  };
}

export function getLohengrinSoulSurgeDeck() {
  return {
    starter: 'rp_g0_barcgal',
    deck: [
      ...repeat('rp_g0_llew', 4),
      ...repeat('rp_g0_crit', 4),
      ...repeat('rp_g0_draw', 4),
      ...repeat('rp_g0_heal', 4),
      ...repeat('rp_g1_pegasus', 4),
      ...repeat('rp_g1_pongal', 4),
      ...repeat('rp_g1_pg', 4),
      ...repeat('rp_g1_dream_painter', 2),
      ...repeat('rp_g2_great_sage_barron', 4),
      ...repeat('rp_g2_blaster_blade', 4),
      ...repeat('rp_g2_gigantech_dozer', 3),
      ...repeat('rp_g3_demon_slaying_knight_lohengrin', 4),
      ...repeat('rp_g3_soul_saver', 4),
    ],
  };
}

export function getZenonBrigitteDriveDeck() {
  return {
    starter: 'rp_g0_stardust_trumpeter',
    deck: [
      ...repeat('rp_g0_epona', 4),
      ...repeat('rp_g0_stand', 4),
      ...repeat('rp_g0_silent_sage_sharon', 4),
      ...repeat('rp_g0_heal', 4),
      ...repeat('rp_g1_sage_of_guidance_zenon', 4),
      ...repeat('rp_g1_toypugal', 4),
      ...repeat('rp_g1_pg', 4),
      ...repeat('rp_g1_vanilla', 2),
      ...repeat('rp_g2_knight_of_the_harp_tristan', 4),
      ...repeat('rp_g2_swordsman_of_the_blaze_palamedes', 4),
      ...repeat('rp_g2_conjurer_of_mithril', 3),
      ...repeat('rp_g3_crimson_butterfly_brigitte', 4),
      ...repeat('rp_g3_palamedes', 4),
    ],
  };
}

// ==========================================
// KAGERO COMBO PRESETS
// ==========================================
export function getGokuYakshaRetireDeck() {
  return {
    starter: 'kg_g0_starter',
    deck: [
      ...repeat('kg_g0_crit', 4),
      ...repeat('kg_g0_blue_ray_dracokid', 4),
      ...repeat('kg_g0_draw', 4),
      ...repeat('kg_g0_heal', 4),
      ...repeat('kg_g1_demonic_dragon_madonna_joka', 4),
      ...repeat('kg_g1_demonic_dragon_mage_mahoraga', 4),
      ...repeat('kg_g1_pg', 4),
      ...repeat('kg_g1_kimnara', 2),
      ...repeat('kg_g2_chain_attack_sutherland', 4),
      ...repeat('kg_g2_berserk', 4),
      ...repeat('kg_g2_bellicosity', 3),
      ...repeat('kg_g3_dragon_monk_goku', 4),
      ...repeat('kg_g3_demonic_dragon_berserker_yaksha', 4),
    ],
  };
}

export function getStrikenTheEndCritBombDeck() {
  return {
    starter: 'kg_g0_starter',
    deck: [
      ...repeat('kg_g0_crit', 4),
      ...repeat('kg_g0_blue_ray_dracokid', 4),
      ...repeat('kg_g0_draw', 4),
      ...repeat('kg_g0_heal', 4),
      ...repeat('kg_g0_doom_bringer_griffin', 2),
      ...repeat('kg_g1_flame_of_promise_aermo', 4),
      ...repeat('kg_g1_pg', 4),
      ...repeat('kg_g1_gojo', 4),
      ...repeat('kg_g2_prowling_dragon_striken', 4),
      ...repeat('kg_g2_burning_horn', 4),
      ...repeat('kg_g2_berserk', 3),
      ...repeat('kg_g3_the_end', 4),
      ...repeat('kg_g3_overlord', 4),
    ],
  };
}

export function getTejasBackrowSniperDeck() {
  return {
    starter: 'kg_g0_starter',
    deck: [
      ...repeat('kg_g0_crit', 4),
      ...repeat('kg_g0_flame_seed_salamander', 4),
      ...repeat('kg_g0_draw', 4),
      ...repeat('kg_g0_heal', 4),
      ...repeat('kg_g1_wyvern_strike_jarran', 4),
      ...repeat('kg_g1_pg', 4),
      ...repeat('kg_g1_raopia', 3),
      ...repeat('kg_g1_dragon_dancer_lourdes', 3),
      ...repeat('kg_g2_wyvern_strike_tejas', 4),
      ...repeat('kg_g2_berserk', 4),
      ...repeat('kg_g2_burning_horn', 3),
      ...repeat('kg_g3_seal_dragon_blockade', 4),
      ...repeat('kg_g3_overlord', 4),
    ],
  };
}

// ==========================================
// ORACLE THINK TANK COMBO PRESETS
// ==========================================
export function getBattleSisterTomDeck() {
  return {
    starter: 'ott_g0_lozenge_magus',
    deck: [
      ...repeat('ott_g0_battle_sister_ginger', 4),
      ...repeat('ott_g0_oracle_guardian_nike', 4),
      ...repeat('ott_g0_dream_eater', 4),
      ...repeat('ott_g0_lozenge_magus', 3),
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_battle_sister_cocoa', 4),
      ...repeat('ott_g1_battle_sister_maple', 4),
      ...repeat('ott_g1_weather_girl_milk', 3),
      ...repeat('ott_g2_battle_sister_mocha', 4),
      ...repeat('ott_g2_silent_tom', 4),
      ...repeat('ott_g2_maiden_of_libra', 3),
      ...repeat('ott_g3_ceo_amaterasu', 4),
      ...repeat('ott_g3_goddess_of_flower_divination_sakuya', 4),
    ],
  };
}

export function getApollonSwordDancerDrawDeck() {
  return {
    starter: 'ott_g0_lozenge_magus',
    deck: [
      ...repeat('ott_g0_psychic_bird', 4),
      ...repeat('ott_g0_dream_eater', 4),
      ...repeat('ott_g0_victory_maker', 4),
      ...repeat('ott_g0_lozenge_magus', 3),
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_dark_cat', 4),
      ...repeat('ott_g1_luck_bird', 4),
      ...repeat('ott_g1_circle_magus', 3),
      ...repeat('ott_g2_sword_dancer_angel', 4),
      ...repeat('ott_g2_maiden_of_libra', 4),
      ...repeat('ott_g2_silent_tom', 3),
      ...repeat('ott_g3_oracle_guardian_apollon', 4),
      ...repeat('ott_g3_scarlet_witch_coco', 4),
    ],
  };
}

// ==========================================
// NOVA GRAPPLER COMBO PRESETS
// ==========================================
export function getMrInvincibleCounterChargeDeck() {
  return {
    starter: 'ng_g0_battleraizer',
    deck: [
      ...repeat('ng_g0_red_lightning', 4),
      ...repeat('ng_g0_grapple_mania', 3),
      ...repeat('ng_g0_three_minutes', 4),
      ...repeat('ng_g0_ring_girl_clara', 4),
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_clay_doll_mechanic', 4),
      ...repeat('ng_g1_toolkit_boy', 3),
      ...repeat('ng_g1_tough_boy', 3),
      ...repeat('ng_g2_brutal_jack', 4),
      ...repeat('ng_g2_hungry_dumpty', 4),
      ...repeat('ng_g2_super_electromagnetic_lifeform_storm', 4),
      ...repeat('ng_g3_mr_invincible', 4),
      ...repeat('ng_g3_gold_rutile', 4),
    ],
  };
}

export function getLionHeatDancingWolfDeck() {
  return {
    starter: 'ng_g0_battleraizer',
    deck: [
      ...repeat('ng_g0_cannon_ball', 4),
      ...repeat('ng_g0_lucky_girl', 3),
      ...repeat('ng_g0_shining_lady', 4),
      ...repeat('ng_g0_wall_boy', 4),
      ...repeat('ng_g1_dancing_wolf', 4),
      ...repeat('ng_g1_cray_soldier', 4),
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_anthrodroid', 2),
      ...repeat('ng_g2_magician_girl_kirara', 4),
      ...repeat('ng_g2_king_of_sword', 4),
      ...repeat('ng_g2_street_bouncer', 4),
      ...repeat('ng_g3_lion_heat', 4),
      ...repeat('ng_g3_asura_kaiser', 4),
    ],
  };
}

export function getShubielaDeathArmyDeck() {
  return {
    starter: 'ng_g0_battleraizer',
    deck: [
      ...repeat('ng_g0_red_lightning', 4),
      ...repeat('ng_g0_fighting_battleship_prometheus', 3),
      ...repeat('ng_g0_the_gong', 4),
      ...repeat('ng_g0_ring_girl_clara', 4),
      ...repeat('ng_g1_death_army_guy', 4),
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_queen_of_heart', 3),
      ...repeat('ng_g1_screamin_and_dancin_announcer_shout', 3),
      ...repeat('ng_g2_death_army_lady', 4),
      ...repeat('ng_g2_king_of_sword', 4),
      ...repeat('ng_g2_magician_girl_kirara', 3),
      ...repeat('ng_g3_armored_fairy_shubiela', 4),
      ...repeat('ng_g3_asura_kaiser', 4),
      ...repeat('ng_g3_death_metal_droid', 1),
    ],
  };
}

// ==========================================
// SHADOW PALADIN / DARK IRREGULARS / DIMENSION POLICE COMBOS
// ==========================================
export function getBadhabhCaarMachaSwarmDeck() {
  return {
    starter: 'sp_g0_fullbau',
    deck: [
      ...repeat('sp_g0_grim_reaper', 4),
      ...repeat('sp_g0_death_feather', 4),
      ...repeat('sp_g0_abyss_freezer', 4),
      ...repeat('sp_g0_abyss_healer', 4),
      ...repeat('sp_g1_mac_lir', 4),
      ...repeat('sp_g1_blaster_javelin', 4),
      ...repeat('sp_g1_charon', 3),
      ...repeat('sp_g1_arianrhod', 3),
      ...repeat('sp_g2_macha', 4),
      ...repeat('sp_g2_nemain', 4),
      ...repeat('sp_g2_blaster_dark', 3),
      ...repeat('sp_g3_badhabh_caar', 4),
      ...repeat('sp_g3_pbd', 4),
    ],
  };
}

export function getDemonEaterGwynnControlDeck() {
  return {
    starter: 'di_g0_vermillion',
    deck: [
      ...repeat('di_g0_blitzritter', 4),
      ...repeat('di_g0_dark_queen', 4),
      ...repeat('di_g0_hysteric_shirley', 4),
      ...repeat('di_g0_cursed_doctor', 4),
      ...repeat('di_g1_march_rabbit', 4),
      ...repeat('di_g1_doreen', 4),
      ...repeat('di_g1_alluring_succubus', 4),
      ...repeat('di_g1_bloody_calf', 2),
      ...repeat('di_g2_gwynn', 4),
      ...repeat('di_g2_blue_dust', 4),
      ...repeat('di_g2_decadent_succubus', 3),
      ...repeat('di_g3_demon_eater', 4),
      ...repeat('di_g3_amon', 4),
    ],
  };
}

export function getDaiyushaLaurelCritDeck() {
  return {
    starter: 'dp_g0_workerpod_saturday',
    deck: [
      ...repeat('dp_g0_justice_cobalt', 4),
      ...repeat('dp_g0_army_penguin', 4),
      ...repeat('dp_g0_cosmo_fang', 4),
      ...repeat('dp_g0_justice_rose', 4),
      ...repeat('dp_g1_diamond_ace', 4),
      ...repeat('dp_g1_commander_laurel', 4),
      ...repeat('dp_g1_cosmo_roar', 4),
      ...repeat('dp_g1_glory_maker', 2),
      ...repeat('dp_g2_cosmo_beak', 4),
      ...repeat('dp_g2_dailady', 4),
      ...repeat('dp_g2_twin_order', 3),
      ...repeat('dp_g3_daiyusha', 4),
      ...repeat('dp_g3_enigman_shine', 4),
    ],
  };
}

// ==========================================
// BERMUDA / PALE MOON / MURAKUMO / NEO NECTAR COMBOS
// ==========================================
export function getDriveQuartetBermudaDeck() {
  return {
    starter: 'bt_g0_bermuda_triangle_cadet_weddell',
    deck: [
      ...repeat('bt_g0_drive_quartet_shuplu', 4),
      ...repeat('bt_g0_drive_quartet_bubblin', 4),
      ...repeat('bt_g0_drive_quartet_ressac', 4),
      ...repeat('bt_g0_drive_quartet_flows', 4),
      ...repeat('bt_g1_mermaid_idol_elly', 4),
      ...repeat('bt_g1_blazer_idols', 4),
      ...repeat('bt_g1_mermaid_idol_sedna', 4),
      ...repeat('bt_g1_prism_on_the_water_myrtoa', 2),
      ...repeat('bt_g2_mermaid_idol_flute', 4),
      ...repeat('bt_g2_snow_white_of_the_corals_claire', 4),
      ...repeat('bt_g2_top_idol_aqua', 3),
      ...repeat('bt_g3_top_idol_pacifica', 4),
      ...repeat('bt_g3_bermuda_princess_lena', 4),
    ],
  };
}

export function getBeastTamerCircusPaleMoonDeck() {
  return {
    starter: 'pm_g0_hades_ringmaster',
    deck: [
      ...repeat('pm_g0_dynamite_juggler', 4),
      ...repeat('pm_g0_rainbow_magician', 4),
      ...repeat('pm_g0_skyhigh_walker', 4),
      ...repeat('pm_g0_candy_clown', 4),
      ...repeat('pm_g1_hades_hypnotist', 4),
      ...repeat('pm_g1_turquoise_beast_tamer', 4),
      ...repeat('pm_g1_skull_juggler', 4),
      ...repeat('pm_g1_madcap_marionette', 2),
      ...repeat('pm_g2_crimson_beast_tamer', 4),
      ...repeat('pm_g2_nitro_juggler', 4),
      ...repeat('pm_g2_jumping_jill', 3),
      ...repeat('pm_g3_golden_beast_tamer', 4),
      ...repeat('pm_g3_barking_manticore', 4),
    ],
  };
}

export function getArresterZanbakuMurakumoDeck() {
  return {
    starter: 'mk_g0_stealth_beast_evil_ferret',
    deck: [
      ...repeat('mk_g0_stealth_beast_moon_edge', 4),
      ...repeat('mk_g0_stealth_beast_cat_rouge', 4),
      ...repeat('mk_g0_stealth_fiend_dart_spider', 4),
      ...repeat('mk_g0_stealth_fiend_yukihime', 4),
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_rogue_of_silence_shijimamaru', 4),
      ...repeat('mk_g1_stealth_beast_leaf_raccoon', 4),
      ...repeat('mk_g1_stealth_beast_million_rat', 2),
      ...repeat('mk_g2_left_arrester', 4),
      ...repeat('mk_g2_right_arrester', 4),
      ...repeat('mk_g2_stealth_beast_white_mane', 3),
      ...repeat('mk_g3_dueling_dragon_zanbaku', 4),
      ...repeat('mk_g3_covert_demonic_dragon_mandala_lord', 4),
    ],
  };
}

export function getSeedSquireGeneChainDeck() {
  return {
    starter: 'nn_g0_shield_seed_squire',
    deck: [
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_dancing_sunflower', 4),
      ...repeat('nn_g0_watering_elf', 4),
      ...repeat('nn_g0_sweet_honey', 4),
      ...repeat('nn_g1_blade_seed_squire', 4),
      ...repeat('nn_g1_lily_knight_of_the_valley', 4),
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_corolla_dragon', 2),
      ...repeat('nn_g2_knight_of_verdure_gene', 4),
      ...repeat('nn_g2_iris_knight', 4),
      ...repeat('nn_g2_glass_beads_dragon', 3),
      ...repeat('nn_g3_knight_of_harvest_gene', 4),
      ...repeat('nn_g3_avatar_of_the_plains_behemoth', 4),
    ],
  };
}

// ==========================================
// ICONIC SEASON 1 HYBRID / SPLASH COMBOS (NUBATAMA & GREAT NATURE!)
// ==========================================
export function getKageroNubatamaDiscardDeck() {
  return {
    starter: 'kg_g0_starter',
    deck: [
      ...repeat('kg_g0_crit', 4),
      ...repeat('kg_g0_blue_ray_dracokid', 4),
      ...repeat('kg_g0_draw', 4),
      ...repeat('kg_g0_heal', 4),
      ...repeat('nb_g0_stealth_beast_hagakure', 3),
      ...repeat('nb_g1_stealth_dragon_dreadmaster', 4),
      ...repeat('kg_g1_pg', 4),
      ...repeat('kg_g1_vanilla', 3),
      ...repeat('nb_g2_stealth_beast_chigasumi', 4),
      ...repeat('kg_g2_berserk', 4),
      ...repeat('kg_g2_vanilla', 3),
      ...repeat('nb_g3_stealth_dragon_voidmaster', 4),
      ...repeat('kg_g3_overlord', 4),
    ],
  };
}

export function getNeoNectarGreatNatureZooDeck() {
  return {
    starter: 'gn_g0_intelli_mouse',
    deck: [
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_dancing_sunflower', 4),
      ...repeat('nn_g0_watering_elf', 4),
      ...repeat('nn_g0_sweet_honey', 4),
      ...repeat('gn_g0_intelli_mouse', 3),
      ...repeat('gn_g1_silver_wolf', 4),
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_corolla_dragon', 3),
      ...repeat('gn_g2_geograph_giant', 4),
      ...repeat('nn_g2_glass_beads_dragon', 4),
      ...repeat('nn_g2_spiritual_tree_sage_irminsul', 3),
      ...repeat('gn_g3_scientist_monkey_rue', 4),
      ...repeat('nn_g3_avatar_of_the_plains_behemoth', 4),
    ],
  };
}

export const SEASON1_COMBO_PRESETS: DeckPreset[] = [
  {
    id: 'rp_garmore_dogs',
    name: 'Fang of Light, Garmore Pack',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_fang_of_light_garmore',
    subtitle: 'Garmore • Snogal & Brugal Pack Columns',
    getDeck: getGarmoreDogPackDeck,
  },
  {
    id: 'rp_lohengrin_soul',
    name: 'Lohengrin Soul Surge',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_demon_slaying_knight_lohengrin',
    subtitle: 'Lohengrin Megablast • Pegasus & Barron',
    getDeck: getLohengrinSoulSurgeDeck,
  },
  {
    id: 'rp_zenon_brigitte',
    name: 'Zenon & Brigitte High-Grade',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_crimson_butterfly_brigitte',
    subtitle: 'Zenon Top-Ride • Tristan & Brigitte G3 Drive',
    getDeck: getZenonBrigitteDriveDeck,
  },
  {
    id: 'kg_goku_yaksha',
    name: 'Dragon Monk Goku & Yaksha',
    clan: 'Kagero',
    coverCardId: 'kg_g3_dragon_monk_goku',
    subtitle: 'Retire Surge • Joka, Mahoraga & Yaksha Ride',
    getDeck: getGokuYakshaRetireDeck,
  },
  {
    id: 'kg_striken_dote',
    name: 'Striken & The End Crit Bomb',
    clan: 'Kagero',
    coverCardId: 'kg_g2_prowling_dragon_striken',
    subtitle: 'Striken +5k/+1 Crit • Overlord the End Restand',
    getDeck: getStrikenTheEndCritBombDeck,
  },
  {
    id: 'kg_tejas_sniper',
    name: 'Wyvern Strike Tejas Sniper',
    clan: 'Kagero',
    coverCardId: 'kg_g2_wyvern_strike_tejas',
    subtitle: 'Back-Row Snipe • Jarran & Seal Dragon Blockade',
    getDeck: getTejasBackrowSniperDeck,
  },
  {
    id: 'ott_battle_sisters',
    name: 'Battle Sister Hand Control',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g2_battle_sister_mocha',
    subtitle: 'Cocoa, Mocha & Maple • Silent Tom Finisher',
    getDeck: getBattleSisterTomDeck,
  },
  {
    id: 'ott_apollon_draw',
    name: 'Apollon & Sword Dancer Draw',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g3_oracle_guardian_apollon',
    subtitle: 'Sword Dancer Scaling • Dark Cat & Luck Bird',
    getDeck: getApollonSwordDancerDrawDeck,
  },
  {
    id: 'ng_invincible_cc',
    name: 'Mr. Invincible Counter Charge',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_mr_invincible',
    subtitle: 'Megablast Full Stand • Brutal Jack & Clay-doll',
    getDeck: getMrInvincibleCounterChargeDeck,
  },
  {
    id: 'ng_lion_wolf',
    name: 'Lion Heat & Dancing Wolf',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_lion_heat',
    subtitle: 'Battle-Phase Restand • Dancing Wolf & Cray Soldier',
    getDeck: getLionHeatDancingWolfDeck,
  },
  {
    id: 'ng_shubiela_death_army',
    name: 'Shubiela & Death Army',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_armored_fairy_shubiela',
    subtitle: 'Death Army Restands • Soul-Blast Draw Engine',
    getDeck: getShubielaDeathArmyDeck,
  },
  {
    id: 'sp_caar_macha',
    name: 'Badhabh Caar & Macha Swarm',
    clan: 'Shadow Paladin',
    coverCardId: 'sp_g3_badhabh_caar',
    subtitle: 'Macha & Nemain • Top-Deck Superior Call',
    getDeck: getBadhabhCaarMachaSwarmDeck,
  },
  {
    id: 'di_demon_eater_gwynn',
    name: 'Demon Eater & Gwynn Control',
    clan: 'Dark Irregulars',
    coverCardId: 'di_g3_demon_eater',
    subtitle: 'Gwynn Retire • Doreen Soul-Charge Columns',
    getDeck: getDemonEaterGwynnControlDeck,
  },
  {
    id: 'dp_daiyusha_laurel',
    name: 'Daiyusha & Laurel Crit Restand',
    clan: 'Dimension Police',
    coverCardId: 'dp_g1_commander_laurel',
    subtitle: 'Commander Laurel VG Restand • Daiyusha Crit 2',
    getDeck: getDaiyushaLaurelCritDeck,
  },
  {
    id: 'bt_drive_quartet',
    name: 'Drive Quartet Rainbow',
    clan: 'Bermuda Triangle',
    coverCardId: 'bt_g0_drive_quartet_shuplu',
    subtitle: '7k Trigger Boosters • Flute & Pacifica',
    getDeck: getDriveQuartetBermudaDeck,
  },
  {
    id: 'pm_beast_tamer_circus',
    name: 'Crimson & Turquoise Circus',
    clan: 'Pale Moon',
    coverCardId: 'pm_g2_crimson_beast_tamer',
    subtitle: '11k G2 / 9k G1 Beast Tamers • Golden Beast Tamer',
    getDeck: getBeastTamerCircusPaleMoonDeck,
  },
  {
    id: 'mk_arrester_lock',
    name: 'Left & Right Arrester Lock',
    clan: 'Murakumo',
    coverCardId: 'mk_g2_left_arrester',
    subtitle: '11k Arrester Columns • ZANBAKU Ride Lock',
    getDeck: getArresterZanbakuMurakumoDeck,
  },
  {
    id: 'nn_gene_chain',
    name: 'Seed Squire Full Evolution',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g2_knight_of_verdure_gene',
    subtitle: 'Shield → Blade → Verdure → Harvest Gene Chain',
    getDeck: getSeedSquireGeneChainDeck,
  },
  {
    id: 'kg_nubatama_discard',
    name: 'Nubatama × Kagero Discard',
    clan: 'Kagero',
    coverCardId: 'nb_g3_stealth_dragon_voidmaster',
    subtitle: 'Voidmaster & Dreadmaster • Hand Destruction Hybrid',
    getDeck: getKageroNubatamaDiscardDeck,
  },
  {
    id: 'nn_great_nature_zoo',
    name: 'Great Nature × Neo Nectar Zoo',
    clan: 'Neo Nectar',
    coverCardId: 'gn_g3_scientist_monkey_rue',
    subtitle: 'Scientist Monkey Rue & Intelli-mouse • +4k Overdrive',
    getDeck: getNeoNectarGreatNatureZooDeck,
  },
];
