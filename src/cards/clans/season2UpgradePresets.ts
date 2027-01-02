import type { DeckPreset } from '../starterDecks.ts';

function repeat(id: string, count: number): string[] {
  return Array.from({ length: count }, () => id);
}

// ==========================================
// SEASON 2 UPGRADE DECK PRESETS (SEASON 1 CLANS)
// ==========================================

export function getGreatNatureLeoPaldDeck() {
  return {
    starter: 'gn_g0_blackboard_parrot',
    deck: [
      // 16 Triggers
      ...repeat('gn_g0_ruler_chameleon', 4),
      ...repeat('gn_g0_triangle_cobra', 4),
      ...repeat('gn_g0_castanet_donkey', 4),
      ...repeat('gn_g0_dictionary_goat', 4),
      // 14 Grade 1
      ...repeat('gn_g1_cable_sheep', 4),
      ...repeat('gn_g1_coiling_duckbill', 4),
      ...repeat('gn_g1_monoculus_tiger', 3),
      ...repeat('gn_g1_tick_tock_flamingo', 3),
      // 11 Grade 2
      ...repeat('gn_g2_binoculus_tiger', 4),
      ...repeat('gn_g2_compass_lion', 4),
      ...repeat('gn_g2_pencil_knight_hammsuke', 3),
      // 8 Grade 3
      ...repeat('gn_g3_school_hunter_leo_pald', 4),
      ...repeat('gn_g3_battler_of_the_twin_brush_polaris', 4),
    ],
  };
}

export function getGreatNatureLoxDeck() {
  return {
    starter: 'gn_g0_schoolyard_prodigy_lox',
    deck: [
      // 16 Triggers
      ...repeat('gn_g0_ruler_chameleon', 4),
      ...repeat('gn_g0_triangle_cobra', 4),
      ...repeat('gn_g0_fortune_bringing_cat', 4),
      ...repeat('gn_g0_dictionary_goat', 4),
      // 14 Grade 1
      ...repeat('gn_g1_cable_sheep', 4),
      ...repeat('gn_g1_bringer_of_knowledge_lox', 4),
      ...repeat('gn_g1_coiling_duckbill', 3),
      ...repeat('gn_g1_pencil_squire_hammsuke', 3),
      // 11 Grade 2
      ...repeat('gn_g2_law_official_lox', 4),
      ...repeat('gn_g2_red_pencil_rhino', 4),
      ...repeat('gn_g2_binoculus_tiger', 3),
      // 8 Grade 3
      ...repeat('gn_g3_guardian_of_truth_lox', 4),
      ...repeat('gn_g3_armed_instructor_bison', 4),
    ],
  };
}

export function getGreatDaiyushaS2Deck() {
  return {
    starter: 'dp_g0_dimensional_robo_goyusha',
    deck: [
      // 16 Triggers
      ...repeat('dp_g0_dimensional_robo_daibattles', 4),
      ...repeat('dp_g0_justice_cobalt', 4),
      ...repeat('dp_g0_gem_monster_jewelmine', 4),
      ...repeat('dp_g0_dissection_monster_kaizon', 4),
      // 14 Grade 1
      ...repeat('dp_g1_diamond_ace', 4),
      ...repeat('dp_g1_dimensional_robo_dailander', 4),
      ...repeat('dp_g1_dimensional_robo_daimariner', 3),
      ...repeat('dp_g1_commander_laurel', 3),
      // 11 Grade 2
      ...repeat('dp_g2_dimensional_robo_daidragon', 4),
      ...repeat('dp_g2_dailady', 4),
      ...repeat('dp_g2_cosmic_rider', 3),
      // 8 Grade 3
      ...repeat('dp_g3_ultimate_dimensional_robo_great_daiyusha', 4),
      ...repeat('dp_g3_daiyusha', 4),
    ],
  };
}

export function getZealDimensionPoliceDeck() {
  return {
    starter: 'dp_g0_larva_beast_zeal',
    deck: [
      // 16 Triggers
      ...repeat('dp_g0_dimensional_robo_daibattles', 4),
      ...repeat('dp_g0_justice_cobalt', 4),
      ...repeat('dp_g0_gem_monster_jewelmine', 4),
      ...repeat('dp_g0_dissection_monster_kaizon', 4),
      // 14 Grade 1
      ...repeat('dp_g1_diamond_ace', 4),
      ...repeat('dp_g1_eye_of_destruction_zeal', 4),
      ...repeat('dp_g1_psychic_grey', 3),
      ...repeat('dp_g1_fighting_saucer', 3),
      // 11 Grade 2
      ...repeat('dp_g2_devourer_of_planets_zeal', 4),
      ...repeat('dp_g2_assault_monster_gunrock', 4),
      ...repeat('dp_g2_operator_girl_mika', 3),
      // 8 Grade 3
      ...repeat('dp_g3_galactic_beast_zeal', 4),
      ...repeat('dp_g3_subterranean_beast_magma_lord', 4),
    ],
  };
}

export function getLuquierPaleMoonDeck() {
  return {
    starter: 'pm_g0_girl_who_crossed_the_gap',
    deck: [
      // 16 Triggers
      ...repeat('pm_g0_poison_juggler', 4),
      ...repeat('pm_g0_dynamite_juggler', 4),
      ...repeat('pm_g0_flyer_flyer', 4),
      ...repeat('pm_g0_popcorn_boy', 4),
      // 14 Grade 1
      ...repeat('pm_g1_hades_hypnotist', 4),
      ...repeat('pm_g1_purple_trapezist', 4),
      ...repeat('pm_g1_jumping_glenn', 3),
      ...repeat('pm_g1_skull_juggler', 3),
      // 11 Grade 2
      ...repeat('pm_g2_dancing_princess_of_the_night_sky', 4),
      ...repeat('pm_g2_crimson_beast_tamer', 4),
      ...repeat('pm_g2_jumping_jill', 3),
      // 8 Grade 3
      ...repeat('pm_g3_silver_thorn_dragon_tamer_luquier', 4),
      ...repeat('pm_g3_starlight_melody_tamer_farah', 4),
    ],
  };
}

export function getIlluminalBeastDeityDeck() {
  return {
    starter: 'ng_g0_beast_deity_white_tiger',
    deck: [
      // 16 Triggers
      ...repeat('ng_g0_minimum_raizer', 4),
      ...repeat('ng_g0_shining_lady', 4),
      ...repeat('ng_g0_red_card_dealer', 4),
      ...repeat('ng_g0_ring_girl_clara', 4),
      // 14 Grade 1
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_beast_deity_blank_marsh', 4),
      ...repeat('ng_g1_beast_deity_scarlet_bird', 3),
      ...repeat('ng_g1_tough_boy', 3),
      // 11 Grade 2
      ...repeat('ng_g2_beast_deity_golden_anglet', 4),
      ...repeat('ng_g2_beast_deity_black_tortoise', 4),
      ...repeat('ng_g2_king_of_sword', 3),
      // 8 Grade 3
      ...repeat('ng_g3_ultra_beast_deity_illuminal_dragon', 4),
      ...repeat('ng_g3_beast_deity_azure_dragon', 4),
    ],
  };
}

export function getGoddessAmaterasuDeck() {
  return {
    starter: 'ott_g0_battle_sister_eclair',
    deck: [
      // 16 Triggers
      ...repeat('ott_g0_psychic_bird', 4),
      ...repeat('ott_g0_oracle_guardian_nike', 4),
      ...repeat('ott_g0_battle_sister_tiramisu', 4),
      ...repeat('ott_g0_battle_sister_chai', 4),
      // 14 Grade 1
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_battle_maiden_sayorihime', 4),
      ...repeat('ott_g1_oracle_guardian_gemini', 3),
      ...repeat('ott_g1_petal_fairy', 3),
      // 11 Grade 2
      ...repeat('ott_g2_battle_deity_susanoo', 4),
      ...repeat('ott_g2_silent_tom', 4),
      ...repeat('ott_g2_battle_sister_tarte', 3),
      // 8 Grade 3
      ...repeat('ott_g3_goddess_of_the_sun_amaterasu', 4),
      ...repeat('ott_g3_ceo_amaterasu', 4),
    ],
  };
}

export function getMagatsuStormMurakumoDeck() {
  return {
    starter: 'mk_g0_stealth_dragon_magatsu_wind',
    deck: [
      // 16 Triggers
      ...repeat('mk_g0_stealth_beast_cat_devil', 4),
      ...repeat('mk_g0_fox_tamer_izuna', 4),
      ...repeat('mk_g0_stealth_fiend_monster_lantern', 4),
      ...repeat('mk_g0_stealth_fiend_river_child', 4),
      // 14 Grade 1
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_dragon_magatsu_breath', 4),
      ...repeat('mk_g1_stealth_fiend_oboro_cart', 3),
      ...repeat('mk_g1_stealth_beast_million_rat', 3),
      // 11 Grade 2
      ...repeat('mk_g2_stealth_dragon_magatsu_gale', 4),
      ...repeat('mk_g2_stealth_dragon_royale_nova', 4),
      ...repeat('mk_g2_stealth_beast_bloody_mist', 3),
      // 8 Grade 3
      ...repeat('mk_g3_covert_demonic_dragon_magatsu_storm', 4),
      ...repeat('mk_g3_fantasy_petal_storm_shirayuki', 4),
    ],
  };
}

export function getArborosNeoNectarDeck() {
  return {
    starter: 'nn_g0_arboros_dragon_ratoon',
    deck: [
      // 16 Triggers
      ...repeat('nn_g0_night_queen_musketeer_daniel', 4),
      ...repeat('nn_g0_danish_angel', 0),
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_four_leaf_fairy', 4),
      ...repeat('nn_g0_hibiscus_musketeer_hanah', 4),
      // 14 Grade 1
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_arboros_dragon_branch', 4),
      ...repeat('nn_g1_fruits_basket_elf', 3),
      ...repeat('nn_g1_corolla_dragon', 3),
      // 11 Grade 2
      ...repeat('nn_g2_arboros_dragon_timber', 4),
      ...repeat('nn_g2_iris_knight', 4),
      ...repeat('nn_g2_maiden_of_rainbow_wood', 3),
      // 8 Grade 3
      ...repeat('nn_g3_arboros_dragon_sephirot', 4),
      ...repeat('nn_g3_white_lily_musketeer_cecilia', 4),
    ],
  };
}

export function getReijyDarkIrregularsDeck() {
  return {
    starter: 'di_g0_greedy_hand',
    deck: [
      // 16 Triggers
      ...repeat('di_g0_dark_knight_of_nightmareland', 4),
      ...repeat('di_g0_blitzritter', 4),
      ...repeat('di_g0_mad_hatter_of_nightmareland', 4),
      ...repeat('di_g0_cheshire_cat_of_nightmareland', 4),
      // 14 Grade 1
      ...repeat('di_g1_march_rabbit', 4),
      ...repeat('di_g1_yellow_bolt', 4),
      ...repeat('di_g1_doreen', 3),
      ...repeat('di_g1_rune_weaver', 3),
      // 11 Grade 2
      ...repeat('di_g2_emblem_master', 4),
      ...repeat('di_g2_free_traveler', 4),
      ...repeat('di_g2_gwynn', 3),
      // 8 Grade 3
      ...repeat('di_g3_blade_wing_reijy', 4),
      ...repeat('di_g3_dark_lord_of_abyss', 4),
    ],
  };
}

export function getCocytusGranblueDeck() {
  return {
    starter: 'gb_g0_captain_nightkid',
    deck: [
      // 16 Triggers
      ...repeat('gb_g0_ghoul_cannonball', 4),
      ...repeat('gb_g0_knight_spirit', 4),
      ...repeat('gb_g0_hook_wielding_zombie', 4),
      ...repeat('gb_g0_doctor_rouge', 4),
      // 14 Grade 1
      ...repeat('gb_g1_gust_jinn', 4),
      ...repeat('gb_g1_deadly_nightmare', 4),
      ...repeat('gb_g1_dragon_spirit', 3),
      ...repeat('gb_g1_dandy_guy_romario', 3),
      // 11 Grade 2
      ...repeat('gb_g2_deadly_spirit', 4),
      ...repeat('gb_g2_ruin_shade', 4),
      ...repeat('gb_g2_three_star_chef_pietro', 3),
      // 8 Grade 3
      ...repeat('gb_g3_ice_prison_necromancer_cocytus', 4),
      ...repeat('gb_g3_deadly_swordmaster', 4),
    ],
  };
}

export function getRaptorTachikazeDeck() {
  return {
    starter: 'tk_g0_military_dragon_raptor_soldier',
    deck: [
      // 16 Triggers
      ...repeat('tk_g0_dragon_bird_firepteryx', 4),
      ...repeat('tk_g0_black_cannon_tiger', 4),
      ...repeat('tk_g0_carry_trilobite', 4),
      ...repeat('tk_g0_ironclad_dragon_steelsaurus', 4),
      // 14 Grade 1
      ...repeat('tk_g1_archbird', 4),
      ...repeat('tk_g1_military_dragon_raptor_sergeant', 4),
      ...repeat('tk_g1_winged_dragon_beamptero', 3),
      ...repeat('tk_g1_winged_dragon_skyptero', 3),
      // 11 Grade 2
      ...repeat('tk_g2_military_dragon_raptor_captain', 4),
      ...repeat('tk_g2_winged_dragon_slashptero', 4),
      ...repeat('tk_g2_assault_dragon_pachyphalos', 3),
      // 8 Grade 3
      ...repeat('tk_g3_military_dragon_raptor_colonel', 4),
      ...repeat('tk_g3_destruction_dragon_dark_rex', 4),
    ],
  };
}

export function getDudleyEmperorSpikeDeck() {
  return {
    starter: 'sb_g0_mecha_trainer',
    deck: [
      // 16 Triggers
      ...repeat('sb_g0_silence_joker', 4),
      ...repeat('sb_g0_sonic_breaker', 4),
      ...repeat('sb_g0_cheerful_lynx', 4),
      ...repeat('sb_g0_cheer_girl_tiara', 4),
      // 14 Grade 1
      ...repeat('sb_g1_cheer_girl_marilyn', 4),
      ...repeat('sb_g1_dudley_daisy', 4),
      ...repeat('sb_g1_reckless_express', 3),
      ...repeat('sb_g1_wonder_boy', 3),
      // 11 Grade 2
      ...repeat('sb_g2_dudley_douglass', 4),
      ...repeat('sb_g2_fierce_leader_zachary', 4),
      ...repeat('sb_g2_highspeed_brakki', 3),
      // 8 Grade 3
      ...repeat('sb_g3_demonic_lord_dudley_emperor', 4),
      ...repeat('sb_g3_jelly_beans', 4),
    ],
  };
}

export function getGreatNaturePolarisDeck() {
  return {
    starter: 'gn_g0_blackboard_parrot',
    deck: [
      // 16 Triggers
      ...repeat('gn_g0_ruler_chameleon', 4),
      ...repeat('gn_g0_triangle_cobra', 4),
      ...repeat('gn_g0_castanet_donkey', 4),
      ...repeat('gn_g0_dictionary_goat', 4),
      // 14 Grade 1
      ...repeat('gn_g1_cable_sheep', 4),
      ...repeat('gn_g1_coiling_duckbill', 4),
      ...repeat('gn_g1_monoculus_tiger', 3),
      ...repeat('gn_g1_feather_penguin', 3),
      // 11 Grade 2
      ...repeat('gn_g2_binoculus_tiger', 4),
      ...repeat('gn_g2_compass_lion', 4),
      ...repeat('gn_g2_barcode_zebra', 3),
      // 8 Grade 3
      ...repeat('gn_g3_battler_of_the_twin_brush_polaris', 4),
      ...repeat('gn_g3_magnet_crocodile', 4),
    ],
  };
}

export function getGreatNatureBisonDeck() {
  return {
    starter: 'gn_g0_acorn_master',
    deck: [
      // 16 Triggers
      ...repeat('gn_g0_ruler_chameleon', 4),
      ...repeat('gn_g0_triangle_cobra', 4),
      ...repeat('gn_g0_alarm_chicken', 4),
      ...repeat('gn_g0_dictionary_goat', 4),
      // 14 Grade 1
      ...repeat('gn_g1_cable_sheep', 4),
      ...repeat('gn_g1_coiling_duckbill', 4),
      ...repeat('gn_g1_tick_tock_flamingo', 3),
      ...repeat('gn_g1_tank_mouse', 3),
      // 11 Grade 2
      ...repeat('gn_g2_compass_lion', 4),
      ...repeat('gn_g2_binoculus_tiger', 4),
      ...repeat('gn_g2_lamp_camel', 3),
      // 8 Grade 3
      ...repeat('gn_g3_armed_instructor_bison', 4),
      ...repeat('gn_g3_dumbbell_kangaroo', 4),
    ],
  };
}

export function getGreatNatureHammsukeDeck() {
  return {
    starter: 'gn_g0_flask_marmoset',
    deck: [
      // 16 Triggers
      ...repeat('gn_g0_ruler_chameleon', 4),
      ...repeat('gn_g0_triangle_cobra', 4),
      ...repeat('gn_g0_fortune_bringing_cat', 4),
      ...repeat('gn_g0_dictionary_goat', 4),
      // 14 Grade 1
      ...repeat('gn_g1_cable_sheep', 4),
      ...repeat('gn_g1_pencil_squire_hammsuke', 4),
      ...repeat('gn_g1_coiling_duckbill', 3),
      ...repeat('gn_g1_monoculus_tiger', 3),
      // 11 Grade 2
      ...repeat('gn_g2_pencil_knight_hammsuke', 4),
      ...repeat('gn_g2_binoculus_tiger', 4),
      ...repeat('gn_g2_red_pencil_rhino', 3),
      // 8 Grade 3
      ...repeat('gn_g3_pencil_hero_hammsuke', 4),
      ...repeat('gn_g3_school_dominator_apt', 4),
    ],
  };
}

export function getGreatNatureBandDeck() {
  return {
    starter: 'gn_g0_gardening_mole',
    deck: [
      // 16 Triggers
      ...repeat('gn_g0_ruler_chameleon', 4),
      ...repeat('gn_g0_triangle_cobra', 4),
      ...repeat('gn_g0_eraser_alpaca', 4),
      ...repeat('gn_g0_dictionary_goat', 4),
      // 14 Grade 1
      ...repeat('gn_g1_cable_sheep', 4),
      ...repeat('gn_g1_recorder_dog', 4),
      ...repeat('gn_g1_coiling_duckbill', 3),
      ...repeat('gn_g1_sharpener_beaver', 3),
      // 11 Grade 2
      ...repeat('gn_g2_melodica_cat', 4),
      ...repeat('gn_g2_binoculus_tiger', 4),
      ...repeat('gn_g2_canvas_koala', 3),
      // 8 Grade 3
      ...repeat('gn_g3_vocal_chicken', 4),
      ...repeat('gn_g3_calculator_hippo', 4),
    ],
  };
}

export function getKageroLawkeeperDeck() {
  return {
    starter: 'kg_g0_starter',
    deck: [
      // 16 Triggers
      ...repeat('kg_g0_crit', 4),
      ...repeat('kg_g0_draw', 4),
      ...repeat('kg_g0_stand', 4),
      ...repeat('kg_g0_heal', 4),
      // 14 Grade 1
      ...repeat('kg_g1_pg', 4),
      ...repeat('kg_g1_vanilla', 4),
      ...repeat('kg_g1_grapeshot_wyvern', 3),
      ...repeat('kg_g1_aermo', 3),
      // 11 Grade 2
      ...repeat('kg_g2_dragon_armored_knight', 4),
      ...repeat('kg_g2_cross_shot_garp', 4),
      ...repeat('kg_g2_berserk', 3),
      // 8 Grade 3
      ...repeat('kg_g3_dragonic_lawkeeper', 4),
      ...repeat('kg_g3_overlord', 4),
    ],
  };
}

export function getTachikazeDarkRexDeck() {
  return {
    starter: 'tk_g0_baby_ptero',
    deck: [
      // 16 Triggers
      ...repeat('tk_g0_dragon_bird_firepteryx', 4),
      ...repeat('tk_g0_black_cannon_tiger', 4),
      ...repeat('tk_g0_carry_trilobite', 4),
      ...repeat('tk_g0_ironclad_dragon_steelsaurus', 4),
      // 14 Grade 1
      ...repeat('tk_g1_archbird', 4),
      ...repeat('tk_g1_transport_dragon_brachioporter', 4),
      ...repeat('tk_g1_winged_dragon_beamptero', 3),
      ...repeat('tk_g1_savage_magus', 3),
      // 11 Grade 2
      ...repeat('tk_g2_carrier_dragon_brachiocarrier', 4),
      ...repeat('tk_g2_winged_dragon_slashptero', 4),
      ...repeat('tk_g2_savage_warlock', 3),
      // 8 Grade 3
      ...repeat('tk_g3_destruction_dragon_dark_rex', 4),
      ...repeat('tk_g3_citadel_dragon_brachiocastle', 4),
    ],
  };
}

export function getMurakumoShirayukiDeck() {
  return {
    starter: 'mk_g0_stealth_rogue_of_body_replacement_kokuenmaru',
    deck: [
      // 16 Triggers
      ...repeat('mk_g0_fox_tamer_izuna', 4),
      ...repeat('mk_g0_stealth_beast_cat_devil', 4),
      ...repeat('mk_g0_stealth_fiend_monster_lantern', 4),
      ...repeat('mk_g0_stealth_fiend_river_child', 4),
      // 14 Grade 1
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_beast_flame_fox', 4),
      ...repeat('mk_g1_stealth_fiend_oboro_cart', 3),
      ...repeat('mk_g1_stealth_rogue_of_summoning_jiraiya', 3),
      // 11 Grade 2
      ...repeat('mk_g2_stealth_beast_spell_hound', 4),
      ...repeat('mk_g2_stealth_dragon_royale_nova', 4),
      ...repeat('mk_g2_stealth_beast_bloody_mist', 3),
      // 8 Grade 3
      ...repeat('mk_g3_fantasy_petal_storm_shirayuki', 4),
      ...repeat('mk_g3_platinum_blond_fox_spirit_tamamo', 4),
    ],
  };
}

export function getNeoNectarCeciliaDeck() {
  return {
    starter: 'nn_g0_broccolini_musketeer_kirah',
    deck: [
      // 16 Triggers
      ...repeat('nn_g0_night_queen_musketeer_daniel', 4),
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_four_leaf_fairy', 4),
      ...repeat('nn_g0_hibiscus_musketeer_hanah', 4),
      // 14 Grade 1
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_lily_of_the_valley_musketeer_rebecca', 4),
      ...repeat('nn_g1_water_lily_musketeer_ruth', 3),
      ...repeat('nn_g1_tulip_musketeer_mina', 3),
      // 11 Grade 2
      ...repeat('nn_g2_cherry_blossom_musketeer_augusto', 4),
      ...repeat('nn_g2_lily_of_the_valley_musketeer_kaivant', 4),
      ...repeat('nn_g2_tulip_musketeer_almira', 3),
      // 8 Grade 3
      ...repeat('nn_g3_white_lily_musketeer_cecilia', 4),
      ...repeat('nn_g3_black_lily_musketeer_hermann', 4),
    ],
  };
}

export const SEASON2_UPGRADE_PRESETS: DeckPreset[] = [
  {
    id: 'gn_leo_pald',
    name: 'School Hunter, Leo-pald',
    clan: 'Great Nature',
    coverCardId: 'gn_g3_school_hunter_leo_pald',
    subtitle: 'Season 2 BT07 • End-Phase Retire, Draw & Revive',
    getDeck: getGreatNatureLeoPaldDeck,
  },
  {
    id: 'gn_lox_chain',
    name: 'Guardian of Truth, Lox',
    clan: 'Great Nature',
    coverCardId: 'gn_g3_guardian_of_truth_lox',
    subtitle: 'Season 2 BT07 • Lox Ride Chain & Persona Blast +1 Crit',
    getDeck: getGreatNatureLoxDeck,
  },
  {
    id: 'gn_polaris_restand',
    name: 'Battler of the Twin Brush, Polaris',
    clan: 'Great Nature',
    coverCardId: 'gn_g3_battler_of_the_twin_brush_polaris',
    subtitle: 'Season 2 BT07 • LB4 Rear-Guard Restand +4k & Duckbill Draw',
    getDeck: getGreatNaturePolarisDeck,
  },
  {
    id: 'gn_bison_unflip',
    name: 'Armed Instructor, Bison',
    clan: 'Great Nature',
    coverCardId: 'gn_g3_armed_instructor_bison',
    subtitle: 'Season 2 BT07 • LB4 End-Phase Unflip 2 & Compass Lion',
    getDeck: getGreatNatureBisonDeck,
  },
  {
    id: 'gn_hammsuke_swarm',
    name: 'Pencil Hero, Hammsuke',
    clan: 'Great Nature',
    coverCardId: 'gn_g3_pencil_hero_hammsuke',
    subtitle: 'Season 2 BT07 • Full Hammsuke Search Engine & Apt',
    getDeck: getGreatNatureHammsukeDeck,
  },
  {
    id: 'gn_band_revive',
    name: 'Vocal Chicken & Band',
    clan: 'Great Nature',
    coverCardId: 'gn_g3_vocal_chicken',
    subtitle: 'Season 2 BT07 • Recorder Dog / Melodica Cat End-Phase Call',
    getDeck: getGreatNatureBandDeck,
  },
  {
    id: 'kg_lawkeeper_bind',
    name: 'Dragonic Lawkeeper',
    clan: 'Kagero',
    coverCardId: 'kg_g3_dragonic_lawkeeper',
    subtitle: 'Season 2 BT06 • LB4 Opponent Rear-Guard Bind Control',
    getDeck: getKageroLawkeeperDeck,
  },
  {
    id: 'tk_dark_rex_bind',
    name: 'Destruction Dragon, Dark Rex',
    clan: 'Tachikaze',
    coverCardId: 'tk_g3_destruction_dragon_dark_rex',
    subtitle: 'Season 2 BT08 • Hand-Bind Superior Ride & Brachio Chain',
    getDeck: getTachikazeDarkRexDeck,
  },
  {
    id: 'mk_shirayuki_frost',
    name: 'Fantasy Petal Storm, Shirayuki',
    clan: 'Murakumo',
    coverCardId: 'mk_g3_fantasy_petal_storm_shirayuki',
    subtitle: 'Season 2 BT09 • LB4 -20000 Guard Defense & Tamamo Clones',
    getDeck: getMurakumoShirayukiDeck,
  },
  {
    id: 'nn_cecilia_musketeers',
    name: 'White Lily Musketeer, Cecilia',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g3_white_lily_musketeer_cecilia',
    subtitle: 'Season 2 BT08 • LB4 Musketeer Deck-Call Swarm & Hermann',
    getDeck: getNeoNectarCeciliaDeck,
  },
  {
    id: 'dp_great_daiyusha',
    name: 'Ultimate Dimensional Robo, Great Daiyusha',
    clan: 'Dimension Police',
    coverCardId: 'dp_g3_ultimate_dimensional_robo_great_daiyusha',
    subtitle: 'Season 2 BT08 • 13k Crossride LB4 +2k/+1 Crit & Goyusha',
    getDeck: getGreatDaiyushaS2Deck,
  },
  {
    id: 'dp_zeal',
    name: 'Galactic Beast, Zeal',
    clan: 'Dimension Police',
    coverCardId: 'dp_g3_galactic_beast_zeal',
    subtitle: 'Season 2 BT08 • Zeal Ride Chain & Opponent VG Power Drain',
    getDeck: getZealDimensionPoliceDeck,
  },
  {
    id: 'pm_luquier',
    name: 'Silver Thorn Dragon Tamer, Luquier',
    clan: 'Pale Moon',
    coverCardId: 'pm_g3_silver_thorn_dragon_tamer_luquier',
    subtitle: 'Season 2 BT07 • LB4 Full-Board Soul Call & Trapezist',
    getDeck: getLuquierPaleMoonDeck,
  },
  {
    id: 'ng_illuminal',
    name: 'Ultra Beast Deity, Illuminal Dragon',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_ultra_beast_deity_illuminal_dragon',
    subtitle: 'Season 2 BT09 • Azure Crossride & LB4 Double Restand',
    getDeck: getIlluminalBeastDeityDeck,
  },
  {
    id: 'ott_goddess_amaterasu',
    name: 'Goddess of the Sun, Amaterasu',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g3_goddess_of_the_sun_amaterasu',
    subtitle: 'Season 2 BT09 • 13k CEO Crossride & Deck Search',
    getDeck: getGoddessAmaterasuDeck,
  },
  {
    id: 'mk_magatsu_storm',
    name: 'Covert Demonic Dragon, Magatsu Storm',
    clan: 'Murakumo',
    coverCardId: 'mk_g3_covert_demonic_dragon_magatsu_storm',
    subtitle: 'Season 2 BT09 • Magatsu Ride Chain & Shirayuki Defense',
    getDeck: getMagatsuStormMurakumoDeck,
  },
  {
    id: 'nn_arboros',
    name: 'Arboros Dragon, Sephirot',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g3_arboros_dragon_sephirot',
    subtitle: 'Season 2 BT08 • Arboros Ride Chain & Same-Name Cloning',
    getDeck: getArborosNeoNectarDeck,
  },
  {
    id: 'di_reijy',
    name: 'Blade Wing Reijy',
    clan: 'Dark Irregulars',
    coverCardId: 'di_g3_blade_wing_reijy',
    subtitle: 'Season 2 BT07 • 15-Soul Critical 3 & Dark Lord of Abyss',
    getDeck: getReijyDarkIrregularsDeck,
  },
  {
    id: 'gb_cocytus',
    name: 'Ice Prison Necromancer, Cocytus',
    clan: 'Granblue',
    coverCardId: 'gb_g3_ice_prison_necromancer_cocytus',
    subtitle: 'Season 2 BT06 • LB4 Drop-Zone Revival & Deadly Swordmaster',
    getDeck: getCocytusGranblueDeck,
  },
  {
    id: 'tk_raptor_colonel',
    name: 'Military Dragon, Raptor Colonel',
    clan: 'Tachikaze',
    coverCardId: 'tk_g3_military_dragon_raptor_colonel',
    subtitle: 'Season 2 BT08 • Raptor Ride Chain & Dark Rex Bind-Ride',
    getDeck: getRaptorTachikazeDeck,
  },
  {
    id: 'sb_dudley_emperor',
    name: 'Demonic Lord, Dudley Emperor',
    clan: 'Spike Brothers',
    coverCardId: 'sb_g3_demonic_lord_dudley_emperor',
    subtitle: 'Season 2 BT06 • LB4 Battle-Phase Deck Call & Dudley Rush',
    getDeck: getDudleyEmperorSpikeDeck,
  },
];
