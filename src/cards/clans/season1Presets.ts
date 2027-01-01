import type { DeckPreset } from '../starterDecks.ts';

function repeat(id: string, count: number): string[] {
  return Array.from({ length: count }, () => id);
}

// ==========================================
// ORACLE THINK TANK PRESETS
// ==========================================
export function getTsukuyomiOttDeck() {
  return {
    starter: 'ott_g0_godhawk_ichibyoshi',
    deck: [
      // 16 Triggers
      ...repeat('ott_g0_psychic_bird', 4),
      ...repeat('ott_g0_oracle_guardian_nike', 4),
      ...repeat('ott_g0_victory_maker', 4),
      ...repeat('ott_g0_lozenge_magus', 4),
      // 14 Grade 1
      ...repeat('ott_g1_goddess_of_the_crescent_moon_tsukuyomi', 4),
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_oracle_guardian_gemini', 3),
      ...repeat('ott_g1_oracle_guardian_blue_eye', 3),
      // 11 Grade 2
      ...repeat('ott_g2_goddess_of_the_half_moon_tsukuyomi', 4),
      ...repeat('ott_g2_silent_tom', 4),
      ...repeat('ott_g2_battle_maiden_tagitsuhime', 3),
      // 8 Grade 3
      ...repeat('ott_g3_goddess_of_the_full_moon_tsukuyomi', 4),
      ...repeat('ott_g3_ceo_amaterasu', 4),
    ],
  };
}

export function getAmaterasuOttDeck() {
  return {
    starter: 'ott_g0_lozenge_magus', // Counts as 1 Heal trigger!
    deck: [
      // 15 Triggers in main deck (+1 Lozenge Magus starter = 16)
      ...repeat('ott_g0_battle_sister_ginger', 4),
      ...repeat('ott_g0_oracle_guardian_nike', 4),
      ...repeat('ott_g0_dream_eater', 4),
      ...repeat('ott_g0_lozenge_magus', 3),
      // 14 Grade 1
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_battle_sister_cocoa', 4),
      ...repeat('ott_g1_weather_girl_milk', 3),
      ...repeat('ott_g1_oracle_guardian_gemini', 3),
      // 12 Grade 2
      ...repeat('ott_g2_silent_tom', 4),
      ...repeat('ott_g2_maiden_of_libra', 4),
      ...repeat('ott_g2_battle_sister_mocha', 4),
      // 8 Grade 3
      ...repeat('ott_g3_ceo_amaterasu', 4),
      ...repeat('ott_g3_goddess_of_flower_divination_sakuya', 4),
    ],
  };
}

export function getScarletWitchCocoDeck() {
  return {
    starter: 'ott_g0_lozenge_magus', // Counts as 1 Heal trigger!
    deck: [
      // 15 Triggers
      ...repeat('ott_g0_battle_sister_ginger', 4),
      ...repeat('ott_g0_oracle_guardian_nike', 4),
      ...repeat('ott_g0_miracle_kid', 4),
      ...repeat('ott_g0_lozenge_magus', 3),
      // 15 Grade 1
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_luck_bird', 4),
      ...repeat('ott_g1_oracle_guardian_gemini', 4),
      ...repeat('ott_g1_weather_girl_milk', 3),
      // 11 Grade 2
      ...repeat('ott_g2_silent_tom', 4),
      ...repeat('ott_g2_oracle_guardian_wiseman', 4),
      ...repeat('ott_g2_sword_dancer_angel', 3),
      // 8 Grade 3
      ...repeat('ott_g3_scarlet_witch_coco', 4),
      ...repeat('ott_g3_oracle_guardian_apollon', 4),
    ],
  };
}

export function getImperialDaughterOttDeck() {
  return {
    starter: 'ott_g0_lozenge_magus', // Counts as 1 Heal trigger
    deck: [
      // 15 Triggers
      ...repeat('ott_g0_battle_sister_ginger', 4),
      ...repeat('ott_g0_psychic_bird', 4),
      ...repeat('ott_g0_dream_eater', 4),
      ...repeat('ott_g0_lozenge_magus', 3),
      // 14 Grade 1
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_weather_forecaster_miss_mist', 3),
      ...repeat('ott_g1_dark_cat', 4),
      ...repeat('ott_g1_battle_sister_maple', 3),
      // 12 Grade 2
      ...repeat('ott_g2_silent_tom', 4),
      ...repeat('ott_g2_promise_daughter', 4),
      ...repeat('ott_g2_security_guardian', 4),
      // 8 Grade 3
      ...repeat('ott_g3_imperial_daughter', 4),
      ...repeat('ott_g3_goddess_of_flower_divination_sakuya', 4),
    ],
  };
}

export function getEuryaleSoulOttDeck() {
  return {
    starter: 'ott_g0_godhawk_ichibyoshi',
    deck: [
      // 16 Triggers
      ...repeat('ott_g0_psychic_bird', 4),
      ...repeat('ott_g0_oracle_guardian_nike', 4),
      ...repeat('ott_g0_victory_maker', 4),
      ...repeat('ott_g0_lozenge_magus', 4),
      // 14 Grade 1
      ...repeat('ott_g1_battle_sister_chocolat', 4),
      ...repeat('ott_g1_white_hare_of_inaba', 4),
      ...repeat('ott_g1_battle_sister_vanilla', 3),
      ...repeat('ott_g1_oracle_guardian_blue_eye', 3),
      // 11 Grade 2
      ...repeat('ott_g2_oracle_guardian_red_eye', 4),
      ...repeat('ott_g2_faithful_angel', 4),
      ...repeat('ott_g2_battle_maiden_tagitsuhime', 3),
      // 8 Grade 3
      ...repeat('ott_g3_evil_eye_princess_euryale', 4),
      ...repeat('ott_g3_secretary_angel', 2),
      ...repeat('ott_g3_meteor_break_wizard', 2),
    ],
  };
}

// ==========================================
// NOVA GRAPPLER PRESETS
// ==========================================
export function getAsuraKaiserDeck() {
  return {
    starter: 'ng_g0_battleraizer', // Counts as 1 Stand trigger!
    deck: [
      // 15 Triggers
      ...repeat('ng_g0_shining_lady', 4),
      ...repeat('ng_g0_red_lightning', 4),
      ...repeat('ng_g0_three_minutes', 3),
      ...repeat('ng_g0_ring_girl_clara', 4),
      // 14 Grade 1
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_tough_boy', 4),
      ...repeat('ng_g1_death_army_guy', 4),
      ...repeat('ng_g1_clay_doll_mechanic', 2),
      // 11 Grade 2
      ...repeat('ng_g2_king_of_sword', 4),
      ...repeat('ng_g2_death_army_lady', 4),
      ...repeat('ng_g2_magician_girl_kirara', 3),
      // 9 Grade 3
      ...repeat('ng_g3_asura_kaiser', 4),
      ...repeat('ng_g3_gold_rutile', 3),
      ...repeat('ng_g3_lion_heat', 2),
    ],
  };
}

export function getSternBlauklugerDeck() {
  return {
    starter: 'ng_g0_blaujunger',
    deck: [
      // 16 Triggers
      ...repeat('ng_g0_fighting_battleship_prometheus', 4),
      ...repeat('ng_g0_red_lightning', 4),
      ...repeat('ng_g0_the_gong', 4),
      ...repeat('ng_g0_ring_girl_clara', 4),
      // 14 Grade 1
      ...repeat('ng_g1_blaupanzer', 4),
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_tough_boy', 3),
      ...repeat('ng_g1_dancing_wolf', 3),
      // 11 Grade 2
      ...repeat('ng_g2_blaukluger', 4),
      ...repeat('ng_g2_eisenkugel', 4),
      ...repeat('ng_g2_king_of_sword', 3),
      // 8 Grade 3
      ...repeat('ng_g3_stern_blaukluger', 4),
      ...repeat('ng_g3_asura_kaiser', 4),
    ],
  };
}

export function getPerfectRaizerDeck() {
  return {
    starter: 'ng_g0_battleraizer', // Counts as 1 Stand trigger!
    deck: [
      // 15 Triggers
      ...repeat('ng_g0_battleraizer', 3),
      ...repeat('ng_g0_shining_lady', 4),
      ...repeat('ng_g0_three_minutes', 4),
      ...repeat('ng_g0_wall_boy', 4),
      // 14 Grade 1
      ...repeat('ng_g1_raizer_custom', 4),
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_tough_boy', 3),
      ...repeat('ng_g1_screamin_and_dancin_announcer_shout', 3),
      // 12 Grade 2
      ...repeat('ng_g2_hi_powered_raizer_custom', 4),
      ...repeat('ng_g2_king_of_sword', 4),
      ...repeat('ng_g2_brutal_jack', 4),
      // 8 Grade 3
      ...repeat('ng_g3_perfect_raizer', 4),
      ...repeat('ng_g3_mr_invincible', 4),
    ],
  };
}

export function getGoldRutileCatButlerDeck() {
  return {
    starter: 'ng_g0_cat_butler',
    deck: [
      // 16 Triggers
      ...repeat('ng_g0_shining_lady', 4),
      ...repeat('ng_g0_red_lightning', 4),
      ...repeat('ng_g0_grapple_mania', 4),
      ...repeat('ng_g0_ring_girl_clara', 4),
      // 3 Extra Cat Butlers
      ...repeat('ng_g0_cat_butler', 3),
      // 13 Grade 1
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_toolkit_boy', 3),
      ...repeat('ng_g1_clay_doll_mechanic', 3),
      ...repeat('ng_g1_cray_soldier', 3),
      // 10 Grade 2
      ...repeat('ng_g2_boomerang_thrower', 4),
      ...repeat('ng_g2_super_electromagnetic_lifeform_storm', 3),
      ...repeat('ng_g2_hungry_dumpty', 3),
      // 7 Grade 3
      ...repeat('ng_g3_gold_rutile', 4),
      ...repeat('ng_g3_lion_heat', 3),
    ],
  };
}

export function getCosmoLordTopGunDeck() {
  return {
    starter: 'ng_g0_battleraizer', // Counts as 1 Stand trigger
    deck: [
      // 15 Triggers
      ...repeat('ng_g0_fighting_battleship_prometheus', 4),
      ...repeat('ng_g0_cannon_ball', 3),
      ...repeat('ng_g0_the_gong', 4),
      ...repeat('ng_g0_wall_boy', 4),
      // 14 Grade 1
      ...repeat('ng_g1_twin_blader', 4),
      ...repeat('ng_g1_rocket_hammer_man', 4),
      ...repeat('ng_g1_anthrodroid', 3),
      ...repeat('ng_g1_battering_minotaur', 3),
      // 12 Grade 2
      ...repeat('ng_g2_street_bouncer', 4),
      ...repeat('ng_g2_brutal_jack', 4),
      ...repeat('ng_g2_ngm_prototype', 4),
      // 8 Grade 3
      ...repeat('ng_g3_ultimate_lifeform_cosmo_lord', 4),
      ...repeat('ng_g3_top_gun', 2),
      ...repeat('ng_g3_miss_splendor', 2),
    ],
  };
}

// ==========================================
// GRANBLUE PRESETS
// ==========================================
export function getBasskirkGranblueDeck() {
  return {
    starter: 'gb_g0_guiding_zombie',
    deck: [
      // 16 Triggers
      ...repeat('gb_g0_knight_spirit', 4),
      ...repeat('gb_g0_rough_seas_banshee', 4),
      ...repeat('gb_g0_skeleton_lookout', 4),
      ...repeat('gb_g0_rick_the_ghostie', 4),
      // 2 Extra G0
      ...repeat('gb_g0_chappie_the_ghostie', 2),
      // 13 Grade 1
      ...repeat('gb_g1_gust_jinn', 4),
      ...repeat('gb_g1_dandy_guy_romario', 3),
      ...repeat('gb_g1_evil_shade', 3),
      ...repeat('gb_g1_samurai_spirit', 3),
      // 10 Grade 2
      ...repeat('gb_g2_ruin_shade', 4),
      ...repeat('gb_g2_captain_nightmist', 3),
      ...repeat('gb_g2_commodore_blueblood', 3),
      // 8 Grade 3
      ...repeat('gb_g3_king_of_demonic_seas_basskirk', 4),
      ...repeat('gb_g3_witch_doctor_of_the_abyss_negromarl', 4),
    ],
  };
}

export function getSpiritExceedGranblueDeck() {
  return {
    starter: 'gb_g0_guiding_zombie',
    deck: [
      // 16 Triggers
      ...repeat('gb_g0_knight_spirit', 4),
      ...repeat('gb_g0_rough_seas_banshee', 4),
      ...repeat('gb_g0_skeleton_lookout', 4),
      ...repeat('gb_g0_rick_the_ghostie', 4),
      // 14 Grade 1
      ...repeat('gb_g1_gust_jinn', 4),
      ...repeat('gb_g1_samurai_spirit', 4),
      ...repeat('gb_g1_dancing_cutlass', 3),
      ...repeat('gb_g1_dandy_guy_romario', 3),
      // 11 Grade 2
      ...repeat('gb_g2_ruin_shade', 4),
      ...repeat('gb_g2_captain_nightmist', 4),
      ...repeat('gb_g2_skeleton_swordsman', 3),
      // 8 Grade 3
      ...repeat('gb_g3_spirit_exceed', 4),
      ...repeat('gb_g3_monster_frank', 4),
    ],
  };
}

export function getNegromarlGranblueDeck() {
  return {
    starter: 'gb_g0_guiding_zombie',
    deck: [
      // 16 Triggers
      ...repeat('gb_g0_knight_spirit', 4),
      ...repeat('gb_g0_rough_seas_banshee', 4),
      ...repeat('gb_g0_skeleton_lookout', 4),
      ...repeat('gb_g0_rick_the_ghostie', 4),
      // 3 Extra G0
      ...repeat('gb_g0_chappie_the_ghostie', 3),
      // 12 Grade 1
      ...repeat('gb_g1_gust_jinn', 4),
      ...repeat('gb_g1_dancing_cutlass', 4),
      ...repeat('gb_g1_evil_shade', 4),
      // 10 Grade 2
      ...repeat('gb_g2_captain_nightmist', 4),
      ...repeat('gb_g2_ruin_shade', 3),
      ...repeat('gb_g2_commodore_blueblood', 3),
      // 8 Grade 3
      ...repeat('gb_g3_witch_doctor_of_the_abyss_negromarl', 4),
      ...repeat('gb_g3_monster_frank', 4),
    ],
  };
}

export function getCaptainNightmistGranblueDeck() {
  return {
    starter: 'gb_g0_guiding_zombie',
    deck: [
      // 16 Triggers
      ...repeat('gb_g0_knight_spirit', 4),
      ...repeat('gb_g0_rough_seas_banshee', 4),
      ...repeat('gb_g0_skeleton_lookout', 4),
      ...repeat('gb_g0_rick_the_ghostie', 4),
      // 4 Chappie
      ...repeat('gb_g0_chappie_the_ghostie', 4),
      // 12 Grade 1
      ...repeat('gb_g1_gust_jinn', 4),
      ...repeat('gb_g1_evil_shade', 4),
      ...repeat('gb_g1_samurai_spirit', 4),
      // 10 Grade 2
      ...repeat('gb_g2_captain_nightmist', 4),
      ...repeat('gb_g2_ruin_shade', 4),
      ...repeat('gb_g2_skeleton_swordsman', 2),
      // 7 Grade 3
      ...repeat('gb_g3_king_of_demonic_seas_basskirk', 4),
      ...repeat('gb_g3_spirit_exceed', 3),
    ],
  };
}

export function getMonsterFrankGranblueDeck() {
  return {
    starter: 'gb_g0_guiding_zombie',
    deck: [
      // 16 Triggers
      ...repeat('gb_g0_knight_spirit', 4),
      ...repeat('gb_g0_rough_seas_banshee', 4),
      ...repeat('gb_g0_skeleton_lookout', 4),
      ...repeat('gb_g0_rick_the_ghostie', 4),
      // 14 Grade 1
      ...repeat('gb_g1_gust_jinn', 4),
      ...repeat('gb_g1_dancing_cutlass', 4),
      ...repeat('gb_g1_dandy_guy_romario', 3),
      ...repeat('gb_g1_evil_shade', 3),
      // 11 Grade 2
      ...repeat('gb_g2_commodore_blueblood', 4),
      ...repeat('gb_g2_ruin_shade', 4),
      ...repeat('gb_g2_captain_nightmist', 3),
      // 8 Grade 3
      ...repeat('gb_g3_monster_frank', 4),
      ...repeat('gb_g3_witch_doctor_of_the_abyss_negromarl', 4),
    ],
  };
}

// ==========================================
// SPIKE BROTHERS PRESETS
// ==========================================
export function getJuggernautSpikeDeck() {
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
      ...repeat('sb_g1_wonder_boy', 4),
      ...repeat('sb_g1_dudley_dan', 3),
      ...repeat('sb_g1_cyclone_blitz', 3),
      // 11 Grade 2
      ...repeat('sb_g2_highspeed_brakki', 4),
      ...repeat('sb_g2_treasured_black_panther', 4),
      ...repeat('sb_g2_devil_summoner', 3),
      // 8 Grade 3
      ...repeat('sb_g3_juggernaut_maximum', 4),
      ...repeat('sb_g3_sky_diver', 4),
    ],
  };
}

export function getSeifriedSpikeDeck() {
  return {
    starter: 'sb_g0_mecha_trainer',
    deck: [
      // 16 Triggers
      ...repeat('sb_g0_silence_joker', 4),
      ...repeat('sb_g0_sonic_breaker', 4),
      ...repeat('sb_g0_cheerful_lynx', 4),
      ...repeat('sb_g0_cheer_girl_tiara', 4),
      // 13 Grade 1
      ...repeat('sb_g1_cheer_girl_marilyn', 4),
      ...repeat('sb_g1_wonder_boy', 4),
      ...repeat('sb_g1_spike_brothers_assault_squad', 3),
      ...repeat('sb_g1_dudley_dan', 2),
      // 11 Grade 2
      ...repeat('sb_g2_highspeed_brakki', 4),
      ...repeat('sb_g2_spike_bouncer', 4),
      ...repeat('sb_g2_panzer_gale', 3),
      // 9 Grade 3
      ...repeat('sb_g3_general_seifried', 4),
      ...repeat('sb_g3_juggernaut_maximum', 3),
      ...repeat('sb_g3_unite_attacker', 2),
    ],
  };
}

export function getSkyDiverBlitzSpikeDeck() {
  return {
    starter: 'sb_g0_mecha_trainer',
    deck: [
      // 16 Triggers
      ...repeat('sb_g0_silence_joker', 4),
      ...repeat('sb_g0_sonic_breaker', 4),
      ...repeat('sb_g0_cheerful_lynx', 4),
      ...repeat('sb_g0_cheer_girl_tiara', 4),
      // 2 Extra G0
      ...repeat('sb_g0_redshoe_milly', 2),
      // 13 Grade 1
      ...repeat('sb_g1_cheer_girl_marilyn', 4),
      ...repeat('sb_g1_dudley_dan', 4),
      ...repeat('sb_g1_cyclone_blitz', 3),
      ...repeat('sb_g1_wonder_boy', 2),
      // 10 Grade 2
      ...repeat('sb_g2_highspeed_brakki', 4),
      ...repeat('sb_g2_devil_summoner', 3),
      ...repeat('sb_g2_spike_bouncer', 3),
      // 8 Grade 3
      ...repeat('sb_g3_sky_diver', 4),
      ...repeat('sb_g3_unite_attacker', 4),
    ],
  };
}

export function getUniteAttackerSpikeDeck() {
  return {
    starter: 'sb_g0_mecha_trainer',
    deck: [
      // 16 Triggers
      ...repeat('sb_g0_silence_joker', 4),
      ...repeat('sb_g0_sonic_breaker', 4),
      ...repeat('sb_g0_cheerful_lynx', 4),
      ...repeat('sb_g0_cheer_girl_tiara', 4),
      // 4 Redshoe Milly for soul
      ...repeat('sb_g0_redshoe_milly', 4),
      // 12 Grade 1
      ...repeat('sb_g1_cheer_girl_marilyn', 4),
      ...repeat('sb_g1_wonder_boy', 4),
      ...repeat('sb_g1_dudley_dan', 4),
      // 9 Grade 2
      ...repeat('sb_g2_treasured_black_panther', 3),
      ...repeat('sb_g2_devil_summoner', 3),
      ...repeat('sb_g2_panzer_gale', 3),
      // 8 Grade 3
      ...repeat('sb_g3_unite_attacker', 4),
      ...repeat('sb_g3_general_seifried', 4),
    ],
  };
}

export function getHighspeedBouncerSpikeDeck() {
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
      ...repeat('sb_g1_spike_brothers_assault_squad', 4),
      ...repeat('sb_g1_cyclone_blitz', 3),
      ...repeat('sb_g1_wonder_boy', 3),
      // 11 Grade 2
      ...repeat('sb_g2_highspeed_brakki', 4),
      ...repeat('sb_g2_spike_bouncer', 4),
      ...repeat('sb_g2_treasured_black_panther', 3),
      // 8 Grade 3
      ...repeat('sb_g3_juggernaut_maximum', 4),
      ...repeat('sb_g3_general_seifried', 2),
      ...repeat('sb_g3_sky_diver', 2),
    ],
  };
}

// ==========================================
// TACHIKAZE PRESETS
// ==========================================
export function getDeathrexTachikazeDeck() {
  return {
    starter: 'tk_g0_dragon_egg',
    deck: [
      // 16 Triggers
      ...repeat('tk_g0_black_cannon_tiger', 4),
      ...repeat('tk_g0_herbivorous_dragon_brutosaurus', 4),
      ...repeat('tk_g0_pack_dragon_tinyrex', 4),
      ...repeat('tk_g0_savage_shaman', 4),
      // 14 Grade 1
      ...repeat('tk_g1_archbird', 4),
      ...repeat('tk_g1_sonic_noa', 4),
      ...repeat('tk_g1_winged_dragon_skyptero', 4),
      ...repeat('tk_g1_savage_warrior', 2),
      // 11 Grade 2
      ...repeat('tk_g2_assault_dragon_blightops', 4),
      ...repeat('tk_g2_ravenous_dragon_megarex', 4),
      ...repeat('tk_g2_cannon_fire_dragon_cannon_gear', 3),
      // 8 Grade 3
      ...repeat('tk_g3_tyrant_deathrex', 4),
      ...repeat('tk_g3_ravenous_dragon_gigarex', 4),
    ],
  };
}

export function getDinochaosTachikazeDeck() {
  return {
    starter: 'tk_g0_dragon_egg',
    deck: [
      // 16 Triggers
      ...repeat('tk_g0_black_cannon_tiger', 4),
      ...repeat('tk_g0_herbivorous_dragon_brutosaurus', 4),
      ...repeat('tk_g0_pack_dragon_tinyrex', 4),
      ...repeat('tk_g0_savage_shaman', 4),
      // 14 Grade 1
      ...repeat('tk_g1_archbird', 4),
      ...repeat('tk_g1_raging_dragon_sparksaurus', 4),
      ...repeat('tk_g1_winged_dragon_skyptero', 3),
      ...repeat('tk_g1_sonic_noa', 3),
      // 11 Grade 2
      ...repeat('tk_g2_assault_dragon_blightops', 4),
      ...repeat('tk_g2_savage_destroyer', 4),
      ...repeat('tk_g2_ravenous_dragon_megarex', 3),
      // 8 Grade 3
      ...repeat('tk_g3_chaos_dragon_dinochaos', 4),
      ...repeat('tk_g3_raging_dragon_blastsaurus', 4),
    ],
  };
}

export function getGigarexSavageTachikazeDeck() {
  return {
    starter: 'tk_g0_dragon_egg',
    deck: [
      // 16 Triggers
      ...repeat('tk_g0_black_cannon_tiger', 4),
      ...repeat('tk_g0_herbivorous_dragon_brutosaurus', 4),
      ...repeat('tk_g0_pack_dragon_tinyrex', 4),
      ...repeat('tk_g0_savage_shaman', 4),
      // 14 Grade 1
      ...repeat('tk_g1_archbird', 4),
      ...repeat('tk_g1_savage_warrior', 4),
      ...repeat('tk_g1_winged_dragon_skyptero', 3),
      ...repeat('tk_g1_raging_dragon_sparksaurus', 3),
      // 11 Grade 2
      ...repeat('tk_g2_savage_destroyer', 4),
      ...repeat('tk_g2_vacuum_mammoth', 4),
      ...repeat('tk_g2_cannon_fire_dragon_cannon_gear', 3),
      // 8 Grade 3
      ...repeat('tk_g3_ravenous_dragon_gigarex', 4),
      ...repeat('tk_g3_savage_king', 4),
    ],
  };
}

export function getBlastsaurusTachikazeDeck() {
  return {
    starter: 'tk_g0_dragon_egg',
    deck: [
      // 16 Triggers
      ...repeat('tk_g0_black_cannon_tiger', 4),
      ...repeat('tk_g0_herbivorous_dragon_brutosaurus', 4),
      ...repeat('tk_g0_pack_dragon_tinyrex', 4),
      ...repeat('tk_g0_savage_shaman', 4),
      // 14 Grade 1
      ...repeat('tk_g1_archbird', 4),
      ...repeat('tk_g1_raging_dragon_sparksaurus', 4),
      ...repeat('tk_g1_winged_dragon_skyptero', 4),
      ...repeat('tk_g1_sonic_noa', 2),
      // 11 Grade 2
      ...repeat('tk_g2_assault_dragon_blightops', 4),
      ...repeat('tk_g2_cannon_fire_dragon_cannon_gear', 4),
      ...repeat('tk_g2_vacuum_mammoth', 3),
      // 8 Grade 3
      ...repeat('tk_g3_raging_dragon_blastsaurus', 4),
      ...repeat('tk_g3_tyrant_deathrex', 4),
    ],
  };
}

export function getCannonGearSavageTachikazeDeck() {
  return {
    starter: 'tk_g0_ironclad_dragon_shieldon',
    deck: [
      // 16 Triggers
      ...repeat('tk_g0_black_cannon_tiger', 4),
      ...repeat('tk_g0_herbivorous_dragon_brutosaurus', 4),
      ...repeat('tk_g0_pack_dragon_tinyrex', 4),
      ...repeat('tk_g0_savage_shaman', 4),
      // 14 Grade 1
      ...repeat('tk_g1_archbird', 4),
      ...repeat('tk_g1_savage_warrior', 4),
      ...repeat('tk_g1_sonic_noa', 3),
      ...repeat('tk_g1_winged_dragon_skyptero', 3),
      // 11 Grade 2
      ...repeat('tk_g2_cannon_fire_dragon_cannon_gear', 4),
      ...repeat('tk_g2_savage_destroyer', 4),
      ...repeat('tk_g2_ravenous_dragon_megarex', 3),
      // 8 Grade 3
      ...repeat('tk_g3_savage_king', 4),
      ...repeat('tk_g3_chaos_dragon_dinochaos', 4),
    ],
  };
}

// ==========================================
// PALE MOON PRESETS
// ==========================================
export function getGoldenBeastTamerDeck() {
  return {
    starter: 'pm_g0_hades_ringmaster',
    deck: [
      // 16 Triggers
      ...repeat('pm_g0_dynamite_juggler', 4),
      ...repeat('pm_g0_rainbow_magician', 4),
      ...repeat('pm_g0_skyhigh_walker', 4),
      ...repeat('pm_g0_candy_clown', 4),
      // 14 Grade 1
      ...repeat('pm_g1_hades_hypnotist', 4),
      ...repeat('pm_g1_skull_juggler', 4),
      ...repeat('pm_g1_midnight_bunny', 3),
      ...repeat('pm_g1_turquoise_beast_tamer', 3),
      // 11 Grade 2
      ...repeat('pm_g2_crimson_beast_tamer', 4),
      ...repeat('pm_g2_jumping_jill', 4),
      ...repeat('pm_g2_nitro_juggler', 3),
      // 8 Grade 3
      ...repeat('pm_g3_golden_beast_tamer', 4),
      ...repeat('pm_g3_nightmare_doll_alice', 4),
    ],
  };
}

export function getBarkingManticoreDeck() {
  return {
    starter: 'pm_g0_hades_ringmaster',
    deck: [
      // 16 Triggers
      ...repeat('pm_g0_dynamite_juggler', 4),
      ...repeat('pm_g0_spiral_master', 4),
      ...repeat('pm_g0_hoop_magician', 4),
      ...repeat('pm_g0_candy_clown', 4),
      // 14 Grade 1
      ...repeat('pm_g1_hades_hypnotist', 4),
      ...repeat('pm_g1_dark_metal_bicorn', 4),
      ...repeat('pm_g1_turquoise_beast_tamer', 3),
      ...repeat('pm_g1_madcap_marionette', 3),
      // 11 Grade 2
      ...repeat('pm_g2_crimson_beast_tamer', 4),
      ...repeat('pm_g2_barking_cerberus', 4),
      ...repeat('pm_g2_mirror_demon', 3),
      // 8 Grade 3
      ...repeat('pm_g3_barking_manticore', 4),
      ...repeat('pm_g3_mistress_hurricane', 4),
    ],
  };
}

export function getRobertAlicePaleMoonDeck() {
  return {
    starter: 'pm_g0_hades_ringmaster',
    deck: [
      // 16 Triggers
      ...repeat('pm_g0_dynamite_juggler', 4),
      ...repeat('pm_g0_rainbow_magician', 4),
      ...repeat('pm_g0_skyhigh_walker', 4),
      ...repeat('pm_g0_candy_clown', 4),
      // 2 Extra G0
      ...repeat('pm_g0_lark_pigeon', 2),
      // 13 Grade 1
      ...repeat('pm_g1_hades_hypnotist', 4),
      ...repeat('pm_g1_starting_presenter', 3),
      ...repeat('pm_g1_midnight_bunny', 3),
      ...repeat('pm_g1_skull_juggler', 3),
      // 10 Grade 2
      ...repeat('pm_g2_elephant_juggler', 3),
      ...repeat('pm_g2_hungry_clown', 3),
      ...repeat('pm_g2_big_league_bear', 2),
      ...repeat('pm_g2_mirror_demon', 2),
      // 8 Grade 3
      ...repeat('pm_g3_dusk_illusionist_robert', 4),
      ...repeat('pm_g3_nightmare_doll_alice', 4),
    ],
  };
}

export function getMistressHurricanePaleMoonDeck() {
  return {
    starter: 'pm_g0_hades_ringmaster',
    deck: [
      // 16 Triggers
      ...repeat('pm_g0_dynamite_juggler', 4),
      ...repeat('pm_g0_rainbow_magician', 4),
      ...repeat('pm_g0_spiral_master', 4),
      ...repeat('pm_g0_candy_clown', 4),
      // 14 Grade 1
      ...repeat('pm_g1_hades_hypnotist', 4),
      ...repeat('pm_g1_skull_juggler', 4),
      ...repeat('pm_g1_madcap_marionette', 3),
      ...repeat('pm_g1_starting_presenter', 3),
      // 11 Grade 2
      ...repeat('pm_g2_jumping_jill', 4),
      ...repeat('pm_g2_nitro_juggler', 4),
      ...repeat('pm_g2_big_league_bear', 3),
      // 8 Grade 3
      ...repeat('pm_g3_mistress_hurricane', 4),
      ...repeat('pm_g3_golden_beast_tamer', 4),
    ],
  };
}

export function getAliceMirrorDemonPaleMoonDeck() {
  return {
    starter: 'pm_g0_hades_ringmaster',
    deck: [
      // 16 Triggers
      ...repeat('pm_g0_dynamite_juggler', 4),
      ...repeat('pm_g0_skyhigh_walker', 4),
      ...repeat('pm_g0_hoop_magician', 4),
      ...repeat('pm_g0_candy_clown', 4),
      // 14 Grade 1
      ...repeat('pm_g1_hades_hypnotist', 4),
      ...repeat('pm_g1_midnight_bunny', 4),
      ...repeat('pm_g1_dark_metal_bicorn', 3),
      ...repeat('pm_g1_skull_juggler', 3),
      // 11 Grade 2
      ...repeat('pm_g2_mirror_demon', 4),
      ...repeat('pm_g2_jumping_jill', 4),
      ...repeat('pm_g2_hungry_clown', 3),
      // 8 Grade 3
      ...repeat('pm_g3_nightmare_doll_alice', 4),
      ...repeat('pm_g3_barking_manticore', 4),
    ],
  };
}

// ==========================================
// BERMUDA TRIANGLE PRESETS
// ==========================================
export function getRiviereBermudaDeck() {
  return {
    starter: 'bt_g0_bermuda_triangle_cadet_riviere',
    deck: [
      // 16 Triggers
      ...repeat('bt_g0_comical_rainie', 4),
      ...repeat('bt_g0_cooking_caspi', 4),
      ...repeat('bt_g0_sleeping_beauty_mousse', 4),
      ...repeat('bt_g0_drive_quartet_flows', 4),
      // 14 Grade 1
      ...repeat('bt_g1_mermaid_idol_riviere', 4),
      ...repeat('bt_g1_mermaid_idol_elly', 4),
      ...repeat('bt_g1_mermaid_idol_sedna', 3),
      ...repeat('bt_g1_blazer_idols', 3),
      // 11 Grade 2
      ...repeat('bt_g2_super_idol_riviere', 4),
      ...repeat('bt_g2_top_idol_aqua', 4),
      ...repeat('bt_g2_girls_rock_rio', 3),
      // 8 Grade 3
      ...repeat('bt_g3_top_idol_riviere', 4),
      ...repeat('bt_g3_bermuda_princess_lena', 4),
    ],
  };
}

export function getPacificaBermudaDeck() {
  return {
    starter: 'bt_g0_bermuda_triangle_cadet_weddell',
    deck: [
      // 16 Triggers
      ...repeat('bt_g0_drive_quartet_shuplu', 4),
      ...repeat('bt_g0_drive_quartet_bubblin', 4),
      ...repeat('bt_g0_drive_quartet_ressac', 4),
      ...repeat('bt_g0_drive_quartet_flows', 4),
      // 14 Grade 1
      ...repeat('bt_g1_mermaid_idol_elly', 4),
      ...repeat('bt_g1_pearl_sisters_perle', 4),
      ...repeat('bt_g1_mermaid_idol_sedna', 3),
      ...repeat('bt_g1_turquoise_blue_tyrrhenia', 3),
      // 11 Grade 2
      ...repeat('bt_g2_pearl_sisters_perla', 4),
      ...repeat('bt_g2_girls_rock_rio', 4),
      ...repeat('bt_g2_mermaid_idol_flute', 3),
      // 8 Grade 3
      ...repeat('bt_g3_top_idol_pacifica', 4),
      ...repeat('bt_g3_velvet_voice_raindear', 4),
    ],
  };
}

export function getRaindearLenaBermudaDeck() {
  return {
    starter: 'bt_g0_bermuda_triangle_cadet_shizuku',
    deck: [
      // 16 Triggers
      ...repeat('bt_g0_comical_rainie', 4),
      ...repeat('bt_g0_cooking_caspi', 4),
      ...repeat('bt_g0_sleeping_beauty_mousse', 4),
      ...repeat('bt_g0_drive_quartet_flows', 4),
      // 14 Grade 1
      ...repeat('bt_g1_mermaid_idol_elly', 4),
      ...repeat('bt_g1_mermaid_idol_felucca', 4),
      ...repeat('bt_g1_navy_dolphin_amur', 3),
      ...repeat('bt_g1_prism_on_the_water_myrtoa', 3),
      // 11 Grade 2
      ...repeat('bt_g2_intelli_idol_melville', 4),
      ...repeat('bt_g2_girls_rock_rio', 4),
      ...repeat('bt_g2_snow_white_of_the_corals_claire', 3),
      // 8 Grade 3
      ...repeat('bt_g3_velvet_voice_raindear', 4),
      ...repeat('bt_g3_rainbow_light_carine', 2),
      ...repeat('bt_g3_top_idol_flores', 2),
    ],
  };
}

export function getLenaCarineBermudaDeck() {
  return {
    starter: 'bt_g0_bermuda_triangle_cadet_weddell',
    deck: [
      // 16 Triggers
      ...repeat('bt_g0_comical_rainie', 4),
      ...repeat('bt_g0_cooking_caspi', 4),
      ...repeat('bt_g0_sleeping_beauty_mousse', 4),
      ...repeat('bt_g0_drive_quartet_flows', 4),
      // 2 Caravel
      ...repeat('bt_g0_bermuda_triangle_cadet_caravel', 2),
      // 13 Grade 1
      ...repeat('bt_g1_mermaid_idol_elly', 4),
      ...repeat('bt_g1_blazer_idols', 3),
      ...repeat('bt_g1_mermaid_idol_sedna', 3),
      ...repeat('bt_g1_turquoise_blue_tyrrhenia', 3),
      // 10 Grade 2
      ...repeat('bt_g2_girls_rock_rio', 4),
      ...repeat('bt_g2_snow_white_of_the_corals_claire', 3),
      ...repeat('bt_g2_diva_of_clear_waters_izumi', 3),
      // 8 Grade 3
      ...repeat('bt_g3_bermuda_princess_lena', 4),
      ...repeat('bt_g3_rainbow_light_carine', 4),
    ],
  };
}

export function getFloresPearlBermudaDeck() {
  return {
    starter: 'bt_g0_bermuda_triangle_cadet_shizuku',
    deck: [
      // 16 Triggers
      ...repeat('bt_g0_drive_quartet_shuplu', 4),
      ...repeat('bt_g0_drive_quartet_bubblin', 4),
      ...repeat('bt_g0_drive_quartet_ressac', 4),
      ...repeat('bt_g0_drive_quartet_flows', 4),
      // 14 Grade 1
      ...repeat('bt_g1_mermaid_idol_elly', 4),
      ...repeat('bt_g1_pearl_sisters_perle', 4),
      ...repeat('bt_g1_mermaid_idol_felucca', 3),
      ...repeat('bt_g1_navy_dolphin_amur', 3),
      // 11 Grade 2
      ...repeat('bt_g2_pearl_sisters_perla', 4),
      ...repeat('bt_g2_mermaid_idol_flute', 4),
      ...repeat('bt_g2_top_idol_aqua', 3),
      // 8 Grade 3
      ...repeat('bt_g3_top_idol_flores', 4),
      ...repeat('bt_g3_super_idol_ceram', 4),
    ],
  };
}

// ==========================================
// MEGACOLONY PRESETS
// ==========================================
export function getGiraffaMegacolonyDeck() {
  return {
    starter: 'mc_g0_larva_mutant_giraffa',
    deck: [
      // 16 Triggers
      ...repeat('mc_g0_sharp_nail_scorpio', 4),
      ...repeat('mc_g0_shelter_beetle', 4),
      ...repeat('mc_g0_raider_mantis', 4),
      ...repeat('mc_g0_medical_battler_ranpli', 4),
      // 14 Grade 1
      ...repeat('mc_g1_pupa_mutant_giraffa', 4),
      ...repeat('mc_g1_paralyze_madonna', 4),
      ...repeat('mc_g1_stealth_millipede', 3),
      ...repeat('mc_g1_karma_queen', 3),
      // 11 Grade 2
      ...repeat('mc_g2_elite_mutant_giraffa', 4),
      ...repeat('mc_g2_ironcutter_beetle', 4),
      ...repeat('mc_g2_water_gang', 3),
      // 8 Grade 3
      ...repeat('mc_g3_evil_armor_general_giraffa', 4),
      ...repeat('mc_g3_hell_spider', 4),
    ],
  };
}

export function getMachiningMegacolonyDeck() {
  return {
    starter: 'mc_g0_machining_worker_ant',
    deck: [
      // 16 Triggers
      ...repeat('mc_g0_sharp_nail_scorpio', 4),
      ...repeat('mc_g0_raider_mantis', 4),
      ...repeat('mc_g0_sonic_cicada', 4),
      ...repeat('mc_g0_medical_battler_ranpli', 4),
      // 14 Grade 1
      ...repeat('mc_g1_paralyze_madonna', 4),
      ...repeat('mc_g1_machining_hornet', 4),
      ...repeat('mc_g1_phantom_black', 3),
      ...repeat('mc_g1_megacolony_battler_b', 3),
      // 11 Grade 2
      ...repeat('mc_g2_machining_mantis', 4),
      ...repeat('mc_g2_bloody_hercules', 4),
      ...repeat('mc_g2_tail_joe', 3),
      // 8 Grade 3
      ...repeat('mc_g3_machining_stag_beetle', 4),
      ...repeat('mc_g3_death_warden_ant_lion', 4),
    ],
  };
}

export function getHellSpiderAntLionDeck() {
  return {
    starter: 'mc_g0_madame_mirage',
    deck: [
      // 16 Triggers
      ...repeat('mc_g0_sharp_nail_scorpio', 4),
      ...repeat('mc_g0_shelter_beetle', 4),
      ...repeat('mc_g0_raider_mantis', 4),
      ...repeat('mc_g0_medical_battler_ranpli', 4),
      // 2 Extra G0
      ...repeat('mc_g0_megacolony_battler_a', 2),
      // 13 Grade 1
      ...repeat('mc_g1_paralyze_madonna', 4),
      ...repeat('mc_g1_karma_queen', 3),
      ...repeat('mc_g1_gloom_flyman', 3),
      ...repeat('mc_g1_stealth_millipede', 3),
      // 10 Grade 2
      ...repeat('mc_g2_lady_bomb', 4),
      ...repeat('mc_g2_tail_joe', 3),
      ...repeat('mc_g2_water_gang', 3),
      // 8 Grade 3
      ...repeat('mc_g3_hell_spider', 4),
      ...repeat('mc_g3_death_warden_ant_lion', 2),
      ...repeat('mc_g3_violent_vesper', 2),
    ],
  };
}

export function getAntLionFraudeMegacolonyDeck() {
  return {
    starter: 'mc_g0_madame_mirage',
    deck: [
      // 16 Triggers
      ...repeat('mc_g0_sharp_nail_scorpio', 4),
      ...repeat('mc_g0_raider_mantis', 4),
      ...repeat('mc_g0_sonic_cicada', 4),
      ...repeat('mc_g0_medical_battler_ranpli', 4),
      // 3 Battler A for soul
      ...repeat('mc_g0_megacolony_battler_a', 3),
      // 12 Grade 1
      ...repeat('mc_g1_paralyze_madonna', 4),
      ...repeat('mc_g1_megacolony_battler_b', 4),
      ...repeat('mc_g1_phantom_black', 4),
      // 10 Grade 2
      ...repeat('mc_g2_water_gang', 4),
      ...repeat('mc_g2_bloody_hercules', 3),
      ...repeat('mc_g2_lady_bomb', 3),
      // 8 Grade 3
      ...repeat('mc_g3_death_warden_ant_lion', 4),
      ...repeat('mc_g3_master_fraude', 4),
    ],
  };
}

export function getViolentVesperMegacolonyDeck() {
  return {
    starter: 'mc_g0_machining_worker_ant',
    deck: [
      // 16 Triggers
      ...repeat('mc_g0_sharp_nail_scorpio', 4),
      ...repeat('mc_g0_shelter_beetle', 4),
      ...repeat('mc_g0_raider_mantis', 4),
      ...repeat('mc_g0_medical_battler_ranpli', 4),
      // 14 Grade 1
      ...repeat('mc_g1_paralyze_madonna', 4),
      ...repeat('mc_g1_gloom_flyman', 4),
      ...repeat('mc_g1_stealth_millipede', 3),
      ...repeat('mc_g1_karma_queen', 3),
      // 11 Grade 2
      ...repeat('mc_g2_tail_joe', 4),
      ...repeat('mc_g2_lady_bomb', 4),
      ...repeat('mc_g2_bloody_hercules', 3),
      // 8 Grade 3
      ...repeat('mc_g3_violent_vesper', 4),
      ...repeat('mc_g3_hell_spider', 4),
    ],
  };
}

// ==========================================
// MURAKUMO PRESETS
// ==========================================
export function getMandalaLordMurakumoDeck() {
  return {
    starter: 'mk_g0_stealth_beast_evil_ferret',
    deck: [
      // 16 Triggers
      ...repeat('mk_g0_stealth_beast_moon_edge', 4),
      ...repeat('mk_g0_stealth_beast_cat_rouge', 4),
      ...repeat('mk_g0_stealth_fiend_dart_spider', 4),
      ...repeat('mk_g0_stealth_fiend_yukihime', 4),
      // 14 Grade 1
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_beast_million_rat', 4),
      ...repeat('mk_g1_stealth_rogue_of_silence_shijimamaru', 3),
      ...repeat('mk_g1_stealth_beast_leaf_raccoon', 3),
      // 11 Grade 2
      ...repeat('mk_g2_stealth_fiend_midnight_crow', 4),
      ...repeat('mk_g2_stealth_beast_bloody_mist', 4),
      ...repeat('mk_g2_stealth_beast_white_mane', 3),
      // 8 Grade 3
      ...repeat('mk_g3_covert_demonic_dragon_mandala_lord', 4),
      ...repeat('mk_g3_stealth_dragon_voidgelga', 4),
    ],
  };
}

export function getZanbakuMurakumoDeck() {
  return {
    starter: 'mk_g0_stealth_beast_evil_ferret',
    deck: [
      // 16 Triggers
      ...repeat('mk_g0_stealth_beast_moon_edge', 4),
      ...repeat('mk_g0_stealth_beast_cat_rouge', 4),
      ...repeat('mk_g0_stealth_fiend_dart_spider', 4),
      ...repeat('mk_g0_stealth_fiend_yukihime', 4),
      // 14 Grade 1
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_rogue_of_silence_shijimamaru', 4),
      ...repeat('mk_g1_stealth_dragon_turbulent_edge', 3),
      ...repeat('mk_g1_stealth_beast_million_rat', 3),
      // 11 Grade 2
      ...repeat('mk_g2_left_arrester', 4),
      ...repeat('mk_g2_right_arrester', 4),
      ...repeat('mk_g2_swift_archer_fushimi', 3),
      // 8 Grade 3
      ...repeat('mk_g3_dueling_dragon_zanbaku', 4),
      ...repeat('mk_g3_stealth_fiend_kurama_lord', 4),
    ],
  };
}

export function getKuramaVoidgelgaMurakumoDeck() {
  return {
    starter: 'mk_g0_stealth_beast_evil_ferret',
    deck: [
      // 16 Triggers
      ...repeat('mk_g0_stealth_beast_moon_edge', 4),
      ...repeat('mk_g0_stealth_beast_cat_rouge', 4),
      ...repeat('mk_g0_stealth_fiend_dart_spider', 4),
      ...repeat('mk_g0_stealth_fiend_yukihime', 4),
      // 14 Grade 1
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_dragon_turbulent_edge', 4),
      ...repeat('mk_g1_stealth_beast_million_rat', 3),
      ...repeat('mk_g1_stealth_beast_leaf_raccoon', 3),
      // 11 Grade 2
      ...repeat('mk_g2_stealth_dragon_cursed_breath', 4),
      ...repeat('mk_g2_caped_stealth_rogue_shanaou', 4),
      ...repeat('mk_g2_stealth_fiend_midnight_crow', 3),
      // 8 Grade 3
      ...repeat('mk_g3_stealth_fiend_kurama_lord', 4),
      ...repeat('mk_g3_twin_swordsman_musashi', 2),
      ...repeat('mk_g3_stealth_dragon_voidgelga', 2),
    ],
  };
}

export function getVoidgelgaClonesMurakumoDeck() {
  return {
    starter: 'mk_g0_stealth_beast_evil_ferret',
    deck: [
      // 16 Triggers
      ...repeat('mk_g0_stealth_beast_moon_edge', 4),
      ...repeat('mk_g0_stealth_beast_cat_rouge', 4),
      ...repeat('mk_g0_stealth_fiend_dart_spider', 4),
      ...repeat('mk_g0_stealth_fiend_yukihime', 4),
      // 14 Grade 1
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_beast_million_rat', 4),
      ...repeat('mk_g1_stealth_dragon_turbulent_edge', 3),
      ...repeat('mk_g1_stealth_rogue_of_silence_shijimamaru', 3),
      // 11 Grade 2
      ...repeat('mk_g2_stealth_fiend_midnight_crow', 4),
      ...repeat('mk_g2_stealth_dragon_cursed_breath', 4),
      ...repeat('mk_g2_stealth_beast_white_mane', 3),
      // 8 Grade 3
      ...repeat('mk_g3_stealth_dragon_voidgelga', 4),
      ...repeat('mk_g3_covert_demonic_dragon_mandala_lord', 4),
    ],
  };
}

export function getMusashiFushimiMurakumoDeck() {
  return {
    starter: 'mk_g0_stealth_beast_evil_ferret',
    deck: [
      // 16 Triggers
      ...repeat('mk_g0_stealth_beast_moon_edge', 4),
      ...repeat('mk_g0_stealth_beast_cat_rouge', 4),
      ...repeat('mk_g0_stealth_fiend_dart_spider', 4),
      ...repeat('mk_g0_stealth_fiend_yukihime', 4),
      // 14 Grade 1
      ...repeat('mk_g1_stealth_beast_leaves_mirage', 4),
      ...repeat('mk_g1_stealth_beast_leaf_raccoon', 4),
      ...repeat('mk_g1_stealth_rogue_of_silence_shijimamaru', 3),
      ...repeat('mk_g1_stealth_beast_million_rat', 3),
      // 11 Grade 2
      ...repeat('mk_g2_swift_archer_fushimi', 4),
      ...repeat('mk_g2_caped_stealth_rogue_shanaou', 4),
      ...repeat('mk_g2_stealth_beast_bloody_mist', 3),
      // 8 Grade 3
      ...repeat('mk_g3_twin_swordsman_musashi', 4),
      ...repeat('mk_g3_dueling_dragon_zanbaku', 4),
    ],
  };
}

// ==========================================
// NEO NECTAR PRESETS
// ==========================================
export function getTrailingRoseNeoNectarDeck() {
  return {
    starter: 'nn_g0_shield_seed_squire',
    deck: [
      // 16 Triggers
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_dancing_sunflower', 4),
      ...repeat('nn_g0_watering_elf', 4),
      ...repeat('nn_g0_sweet_honey', 4),
      // 14 Grade 1
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_corolla_dragon', 4),
      ...repeat('nn_g1_blade_seed_squire', 3),
      ...repeat('nn_g1_lady_of_the_sunlight_forest', 3),
      // 11 Grade 2
      ...repeat('nn_g2_iris_knight', 4),
      ...repeat('nn_g2_glass_beads_dragon', 4),
      ...repeat('nn_g2_hey_yo_pineapple', 3),
      // 8 Grade 3
      ...repeat('nn_g3_maiden_of_trailing_rose', 4),
      ...repeat('nn_g3_avatar_of_the_plains_behemoth', 4),
    ],
  };
}

export function getHarvestGeneNeoNectarDeck() {
  return {
    starter: 'nn_g0_shield_seed_squire',
    deck: [
      // 16 Triggers
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_dancing_sunflower', 4),
      ...repeat('nn_g0_watering_elf', 4),
      ...repeat('nn_g0_sweet_honey', 4),
      // 14 Grade 1
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_blade_seed_squire', 4),
      ...repeat('nn_g1_lily_knight_of_the_valley', 3),
      ...repeat('nn_g1_corolla_dragon', 3),
      // 11 Grade 2
      ...repeat('nn_g2_knight_of_verdure_gene', 4),
      ...repeat('nn_g2_spiritual_tree_sage_irminsul', 4),
      ...repeat('nn_g2_colossal_wings_simurgh', 3),
      // 8 Grade 3
      ...repeat('nn_g3_knight_of_harvest_gene', 4),
      ...repeat('nn_g3_frontline_valkyrie_laurel', 4),
    ],
  };
}

export function getBehemothIrminsulNeoNectarDeck() {
  return {
    starter: 'nn_g0_pea_knight',
    deck: [
      // 16 Triggers
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_dancing_sunflower', 4),
      ...repeat('nn_g0_watering_elf', 4),
      ...repeat('nn_g0_sweet_honey', 4),
      // 14 Grade 1
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_corolla_dragon', 4),
      ...repeat('nn_g1_caramel_popcorn', 3),
      ...repeat('nn_g1_lady_of_the_sunlight_forest', 3),
      // 11 Grade 2
      ...repeat('nn_g2_spiritual_tree_sage_irminsul', 4),
      ...repeat('nn_g2_glass_beads_dragon', 4),
      ...repeat('nn_g2_hey_yo_pineapple', 3),
      // 8 Grade 3
      ...repeat('nn_g3_avatar_of_the_plains_behemoth', 4),
      ...repeat('nn_g3_frontline_valkyrie_laurel', 4),
    ],
  };
}

export function getLaurelPineappleNeoNectarDeck() {
  return {
    starter: 'nn_g0_pea_knight',
    deck: [
      // 16 Triggers
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_dancing_sunflower', 4),
      ...repeat('nn_g0_watering_elf', 4),
      ...repeat('nn_g0_sweet_honey', 4),
      // 14 Grade 1
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_corolla_dragon', 4),
      ...repeat('nn_g1_lady_of_the_sunlight_forest', 3),
      ...repeat('nn_g1_caramel_popcorn', 3),
      // 11 Grade 2
      ...repeat('nn_g2_hey_yo_pineapple', 4),
      ...repeat('nn_g2_glass_beads_dragon', 4),
      ...repeat('nn_g2_colossal_wings_simurgh', 3),
      // 8 Grade 3
      ...repeat('nn_g3_frontline_valkyrie_laurel', 4),
      ...repeat('nn_g3_maiden_of_trailing_rose', 4),
    ],
  };
}

export function getIrminsulRoseNeoNectarDeck() {
  return {
    starter: 'nn_g0_shield_seed_squire',
    deck: [
      // 16 Triggers
      ...repeat('nn_g0_chestnut_bullet', 4),
      ...repeat('nn_g0_dancing_sunflower', 4),
      ...repeat('nn_g0_watering_elf', 4),
      ...repeat('nn_g0_sweet_honey', 4),
      // 14 Grade 1
      ...repeat('nn_g1_maiden_of_blossom_rain', 4),
      ...repeat('nn_g1_blade_seed_squire', 4),
      ...repeat('nn_g1_lily_knight_of_the_valley', 3),
      ...repeat('nn_g1_caramel_popcorn', 3),
      // 11 Grade 2
      ...repeat('nn_g2_spiritual_tree_sage_irminsul', 4),
      ...repeat('nn_g2_knight_of_verdure_gene', 4),
      ...repeat('nn_g2_iris_knight', 3),
      // 8 Grade 3
      ...repeat('nn_g3_maiden_of_trailing_rose', 4),
      ...repeat('nn_g3_knight_of_harvest_gene', 4),
    ],
  };
}

export function getMajestyLordBlasterDeck() {
  return {
    starter: 'rp_g0_starter', // Wingal Brave
    deck: [
      // 16 Triggers
      ...repeat('rp_g0_epona', 4),
      ...repeat('rp_g0_stand', 4), // Alabaster Owl (Crit)
      ...repeat('rp_g0_draw', 4), // Margal
      ...repeat('rp_g0_heal', 4), // Elaine
      // 14 Grade 1
      ...repeat('rp_g1_pg', 4), // Iseult
      ...repeat('rp_g1_vanilla', 4), // Marron
      ...repeat('rp_g1_attacker', 3), // Kay
      ...repeat('rp_g1_lien', 3), // Lien
      // 11 Grade 2
      ...repeat('rp_g2_blaster_blade', 4),
      ...repeat('sp_g2_blaster_dark', 4),
      ...repeat('rp_g2_star_call', 3),
      // 8 Grade 3
      ...repeat('rp_g3_majesty_lord_blaster', 4),
      ...repeat('rp_g3_gancelot_lb4', 4),
    ],
  };
}

export function getGalahadPaladinDeck() {
  return {
    starter: 'rp_g0_drangal',
    deck: [
      // 16 Triggers
      ...repeat('rp_g0_epona', 4),
      ...repeat('rp_g0_stand', 4),
      ...repeat('rp_g0_draw', 4),
      ...repeat('rp_g0_heal', 4),
      // 14 Grade 1
      ...repeat('rp_g1_knight_of_quests_galahad', 4),
      ...repeat('rp_g1_pg', 4),
      ...repeat('rp_g1_borgal', 3),
      ...repeat('rp_g1_vanilla', 3),
      // 11 Grade 2
      ...repeat('rp_g2_knight_of_tribulations_galahad', 4),
      ...repeat('rp_g2_gigantech_dozer', 4),
      ...repeat('rp_g2_blaster_blade', 3),
      // 8 Grade 3
      ...repeat('rp_g3_knight_of_godly_speed_galahad', 4),
      ...repeat('rp_g3_soul_saver', 4),
    ],
  };
}

export function getAlephBlockadeKageroDeck() {
  return {
    starter: 'kg_g0_starter', // Conroe
    deck: [
      // 16 Triggers
      ...repeat('kg_g0_crit', 4), // Embodiment of Spear, Tahr
      ...repeat('kg_g0_blue_ray_dracokid', 4),
      ...repeat('kg_g0_draw', 4), // Gattling Claw
      ...repeat('kg_g0_heal', 4), // Genjo
      // 14 Grade 1
      ...repeat('kg_g1_vanilla', 4), // Embodiment of Armor, Bahr
      ...repeat('kg_g1_pg', 4), // Barri
      ...repeat('kg_g1_gojo', 3),
      ...repeat('kg_g1_demonic_dragon_madonna_joka', 3),
      // 11 Grade 2
      ...repeat('kg_g2_dragon_knight_aleph', 4),
      ...repeat('kg_g2_berserk', 4),
      ...repeat('kg_g2_prowling_dragon_striken', 3),
      // 8 Grade 3
      ...repeat('kg_g3_embodiment_of_victory_aleph', 4),
      ...repeat('kg_g3_seal_dragon_blockade', 4),
    ],
  };
}

export const SEASON1_EXPANSION_PRESETS: DeckPreset[] = [
  {
    id: 'rp_mlb',
    name: 'Majesty Lord Blaster',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_majesty_lord_blaster',
    subtitle: 'Majesty Lord Blaster • Blade & Dark Soul',
    getDeck: getMajestyLordBlasterDeck,
  },
  {
    id: 'rp_galahad',
    name: 'Galahad Ride Chain',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_knight_of_godly_speed_galahad',
    subtitle: 'Drangal • Knight of Godly Speed, Galahad',
    getDeck: getGalahadPaladinDeck,
  },
  {
    id: 'kg_aleph_blockade',
    name: 'Aleph & Seal Dragon Blockade',
    clan: 'Kagero',
    coverCardId: 'kg_g3_embodiment_of_victory_aleph',
    subtitle: 'Superior Ride Aleph • Blockade & Striken',
    getDeck: getAlephBlockadeKageroDeck,
  },
  {
    id: 'ott_tsukuyomi',
    name: 'Full Moon Tsukuyomi',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g3_goddess_of_the_full_moon_tsukuyomi',
    subtitle: 'Tsukuyomi Ride Chain • Silent Tom',
    getDeck: getTsukuyomiOttDeck,
  },
  {
    id: 'ott_amaterasu',
    name: 'CEO Amaterasu & Sakuya',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g3_ceo_amaterasu',
    subtitle: 'Amaterasu Megablast • Hand Advantage',
    getDeck: getAmaterasuOttDeck,
  },
  {
    id: 'ott_coco',
    name: 'Scarlet Witch, CoCo',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g3_scarlet_witch_coco',
    subtitle: 'CoCo & Apollon • Soul-less Draw Engine',
    getDeck: getScarletWitchCocoDeck,
  },
  {
    id: 'ott_imperial_daughter',
    name: 'Imperial Daughter Solo',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g3_imperial_daughter',
    subtitle: 'Imperial Daughter • Sakuya & Miss Mist',
    getDeck: getImperialDaughterOttDeck,
  },
  {
    id: 'ott_euryale',
    name: 'Evil-eye Princess, Euryale',
    clan: 'Oracle Think Tank',
    coverCardId: 'ott_g3_evil_eye_princess_euryale',
    subtitle: '6-Soul Hand Bind • Red Eye & Secretary Angel',
    getDeck: getEuryaleSoulOttDeck,
  },
  {
    id: 'ng_asura',
    name: 'Asura Kaiser Restand',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_asura_kaiser',
    subtitle: 'Asura Kaiser • Death Army & Gold Rutile',
    getDeck: getAsuraKaiserDeck,
  },
  {
    id: 'ng_blau',
    name: 'Stern Blaukluger Chain',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_stern_blaukluger',
    subtitle: 'Blau Ride Chain • Vanguard Restand',
    getDeck: getSternBlauklugerDeck,
  },
  {
    id: 'ng_raizer',
    name: 'Perfect Raizer',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_perfect_raizer',
    subtitle: 'Perfect Raizer • Battleraizer Soul Rush',
    getDeck: getPerfectRaizerDeck,
  },
  {
    id: 'ng_gold_rutile',
    name: 'Gold Rutile & Cat Butler',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_gold_rutile',
    subtitle: 'Cat Butler Restand • Counter Charge Engine',
    getDeck: getGoldRutileCatButlerDeck,
  },
  {
    id: 'ng_cosmo_lord',
    name: 'Cosmo Lord & Top Gun',
    clan: 'Nova Grappler',
    coverCardId: 'ng_g3_ultimate_lifeform_cosmo_lord',
    subtitle: 'Rest Synergy • Brutal Jack & Miss Splendor',
    getDeck: getCosmoLordTopGunDeck,
  },
  {
    id: 'gb_basskirk',
    name: 'Basskirk & Ruin Shade',
    clan: 'Granblue',
    coverCardId: 'gb_g3_king_of_demonic_seas_basskirk',
    subtitle: 'King of Demonic Seas • Drop Zone Revival',
    getDeck: getBasskirkGranblueDeck,
  },
  {
    id: 'gb_spirit_exceed',
    name: 'Spirit Exceed & Nightmist',
    clan: 'Granblue',
    coverCardId: 'gb_g3_spirit_exceed',
    subtitle: 'Superior Ride from Drop • Samurai Spirit',
    getDeck: getSpiritExceedGranblueDeck,
  },
  {
    id: 'gb_negromarl',
    name: 'Negromarl & Monster Frank',
    clan: 'Granblue',
    coverCardId: 'gb_g3_witch_doctor_of_the_abyss_negromarl',
    subtitle: 'Chappie Mill • Drop Zone Toolbox',
    getDeck: getNegromarlGranblueDeck,
  },
  {
    id: 'gb_nightmist',
    name: 'Captain Nightmist Revival',
    clan: 'Granblue',
    coverCardId: 'gb_g2_captain_nightmist',
    subtitle: 'Self-Revive Beatdown • Evil Shade & Ruin Shade',
    getDeck: getCaptainNightmistGranblueDeck,
  },
  {
    id: 'gb_monster_frank',
    name: 'Monster Frank Superior Ride',
    clan: 'Granblue',
    coverCardId: 'gb_g3_monster_frank',
    subtitle: 'Drop-Zone Ride • Dancing Cutlass & Blueblood',
    getDeck: getMonsterFrankGranblueDeck,
  },
  {
    id: 'sb_juggernaut',
    name: 'Juggernaut & Sky Diver',
    clan: 'Spike Brothers',
    coverCardId: 'sb_g3_juggernaut_maximum',
    subtitle: 'Highspeed Brakki • Multi-Attack Rush',
    getDeck: getJuggernautSpikeDeck,
  },
  {
    id: 'sb_seifried',
    name: 'General Seifried',
    clan: 'Spike Brothers',
    coverCardId: 'sb_g3_general_seifried',
    subtitle: 'Drive-Check Call • Unite Attacker',
    getDeck: getSeifriedSpikeDeck,
  },
  {
    id: 'sb_sky_diver',
    name: 'Sky Diver & Dudley Dan Blitz',
    clan: 'Spike Brothers',
    coverCardId: 'sb_g3_sky_diver',
    subtitle: 'Dudley Dan Search • Unite Attacker Megablast',
    getDeck: getSkyDiverBlitzSpikeDeck,
  },
  {
    id: 'sb_unite_attacker',
    name: 'Unite Attacker Megablast',
    clan: 'Spike Brothers',
    coverCardId: 'sb_g3_unite_attacker',
    subtitle: 'Redshoe Milly Soul • Full-Field Superior Call',
    getDeck: getUniteAttackerSpikeDeck,
  },
  {
    id: 'sb_highspeed_bouncer',
    name: 'Highspeed Rush & Bouncer',
    clan: 'Spike Brothers',
    coverCardId: 'sb_g2_highspeed_brakki',
    subtitle: 'Spike Bouncer & Assault Squad • Aggro Blitz',
    getDeck: getHighspeedBouncerSpikeDeck,
  },
  {
    id: 'tk_deathrex',
    name: 'Tyrant, Deathrex',
    clan: 'Tachikaze',
    coverCardId: 'tk_g3_tyrant_deathrex',
    subtitle: 'Deathrex & Gigarex • Retire Synergy',
    getDeck: getDeathrexTachikazeDeck,
  },
  {
    id: 'tk_dinochaos',
    name: 'Dinochaos & Blastsaurus',
    clan: 'Tachikaze',
    coverCardId: 'tk_g3_chaos_dragon_dinochaos',
    subtitle: 'Superior Ride • Raging Dragon Chain',
    getDeck: getDinochaosTachikazeDeck,
  },
  {
    id: 'tk_gigarex_savage',
    name: 'Gigarex & Savage King',
    clan: 'Tachikaze',
    coverCardId: 'tk_g3_ravenous_dragon_gigarex',
    subtitle: 'Savage Horde • Sacrifice Power Surge',
    getDeck: getGigarexSavageTachikazeDeck,
  },
  {
    id: 'tk_blastsaurus',
    name: 'Raging Dragon, Blastsaurus',
    clan: 'Tachikaze',
    coverCardId: 'tk_g3_raging_dragon_blastsaurus',
    subtitle: 'Sparksaurus & Blastsaurus • Self-Replacing Loop',
    getDeck: getBlastsaurusTachikazeDeck,
  },
  {
    id: 'tk_cannon_gear',
    name: 'Cannon Gear & Savage King',
    clan: 'Tachikaze',
    coverCardId: 'tk_g3_savage_king',
    subtitle: '11k G2 Pressure • Savage Warrior & Destroyer',
    getDeck: getCannonGearSavageTachikazeDeck,
  },
  {
    id: 'pm_golden_beast',
    name: 'Golden Beast Tamer & Alice',
    clan: 'Pale Moon',
    coverCardId: 'pm_g3_golden_beast_tamer',
    subtitle: 'Nightmare Doll Alice • Soul Swap Attacks',
    getDeck: getGoldenBeastTamerDeck,
  },
  {
    id: 'pm_manticore',
    name: 'Barking Manticore Circus',
    clan: 'Pale Moon',
    coverCardId: 'pm_g3_barking_manticore',
    subtitle: 'Crimson Beast Tamer • Mistress Hurricane',
    getDeck: getBarkingManticoreDeck,
  },
  {
    id: 'pm_robert_alice',
    name: 'Dusk Illusionist, Robert',
    clan: 'Pale Moon',
    coverCardId: 'pm_g3_dusk_illusionist_robert',
    subtitle: 'Robert Megablast • Lark Pigeon & Alice',
    getDeck: getRobertAlicePaleMoonDeck,
  },
  {
    id: 'pm_hurricane',
    name: 'Mistress Hurricane Soul Swarm',
    clan: 'Pale Moon',
    coverCardId: 'pm_g3_mistress_hurricane',
    subtitle: '8-Soul Toolbox • Jumping Jill & Nitro Juggler',
    getDeck: getMistressHurricanePaleMoonDeck,
  },
  {
    id: 'pm_alice_mirror',
    name: 'Nightmare Doll, Alice Loop',
    clan: 'Pale Moon',
    coverCardId: 'pm_g3_nightmare_doll_alice',
    subtitle: 'Alice & Mirror Demon • Multi-Attack Soul Chain',
    getDeck: getAliceMirrorDemonPaleMoonDeck,
  },
  {
    id: 'bt_riviere',
    name: 'Top Idol, Riviere Chain',
    clan: 'Bermuda Triangle',
    coverCardId: 'bt_g3_top_idol_riviere',
    subtitle: 'Riviere Ride Chain • Persona Blast',
    getDeck: getRiviereBermudaDeck,
  },
  {
    id: 'bt_pacifica',
    name: 'Top Idol, Pacifica',
    clan: 'Bermuda Triangle',
    coverCardId: 'bt_g3_top_idol_pacifica',
    subtitle: 'Pacifica & Pearl Sisters • Bounce Engine',
    getDeck: getPacificaBermudaDeck,
  },
  {
    id: 'bt_raindear',
    name: 'Velvet Voice, Raindear',
    clan: 'Bermuda Triangle',
    coverCardId: 'bt_g3_velvet_voice_raindear',
    subtitle: 'Shizuku G3 Search • Drive-Check Bounce',
    getDeck: getRaindearLenaBermudaDeck,
  },
  {
    id: 'bt_lena_carine',
    name: 'Bermuda Princess, Lena Bounce',
    clan: 'Bermuda Triangle',
    coverCardId: 'bt_g3_bermuda_princess_lena',
    subtitle: 'Full-Board Bounce • Carine & Rio Draw Engine',
    getDeck: getLenaCarineBermudaDeck,
  },
  {
    id: 'bt_flores_pearl',
    name: 'Top Idol, Flores & Pearl Sisters',
    clan: 'Bermuda Triangle',
    coverCardId: 'bt_g3_top_idol_flores',
    subtitle: 'Perle & Perla Combo • Drive Quartet Beatdown',
    getDeck: getFloresPearlBermudaDeck,
  },
  {
    id: 'mc_giraffa',
    name: 'Evil Armor General, Giraffa',
    clan: 'Megacolony',
    coverCardId: 'mc_g3_evil_armor_general_giraffa',
    subtitle: 'Giraffa Ride Chain • Paralyze Control',
    getDeck: getGiraffaMegacolonyDeck,
  },
  {
    id: 'mc_machining',
    name: 'Machining Stag Beetle',
    clan: 'Megacolony',
    coverCardId: 'mc_g3_machining_stag_beetle',
    subtitle: 'Machining Soul Call • Ant Lion Megablast',
    getDeck: getMachiningMegacolonyDeck,
  },
  {
    id: 'mc_hell_spider',
    name: 'Hell Spider & Ant Lion',
    clan: 'Megacolony',
    coverCardId: 'mc_g3_hell_spider',
    subtitle: 'Full-Board Stun • Lady Bomb & Karma Queen',
    getDeck: getHellSpiderAntLionDeck,
  },
  {
    id: 'mc_ant_lion',
    name: 'Death Warden Ant Lion Megablast',
    clan: 'Megacolony',
    coverCardId: 'mc_g3_death_warden_ant_lion',
    subtitle: 'Soul Charge Lock • Master Fraude & Water Gang',
    getDeck: getAntLionFraudeMegacolonyDeck,
  },
  {
    id: 'mc_violent_vesper',
    name: 'Violent Vesper Swarm',
    clan: 'Megacolony',
    coverCardId: 'mc_g3_violent_vesper',
    subtitle: 'Top-Deck Call • Tail Joe & Gloom Flyman',
    getDeck: getViolentVesperMegacolonyDeck,
  },
  {
    id: 'mk_mandala',
    name: 'Covert Demonic Dragon, Mandala Lord',
    clan: 'Murakumo',
    coverCardId: 'mk_g3_covert_demonic_dragon_mandala_lord',
    subtitle: 'Mandala Lord • Shadow Clone Swarm',
    getDeck: getMandalaLordMurakumoDeck,
  },
  {
    id: 'mk_zanbaku',
    name: 'Dueling Dragon, ZANBAKU',
    clan: 'Murakumo',
    coverCardId: 'mk_g3_dueling_dragon_zanbaku',
    subtitle: 'Ride Lock • Left & Right Arrester',
    getDeck: getZanbakuMurakumoDeck,
  },
  {
    id: 'mk_kurama',
    name: 'Stealth Fiend, Kurama Lord',
    clan: 'Murakumo',
    coverCardId: 'mk_g3_stealth_fiend_kurama_lord',
    subtitle: 'Kurama Megablast • Musashi & Voidgelga',
    getDeck: getKuramaVoidgelgaMurakumoDeck,
  },
  {
    id: 'mk_voidgelga',
    name: 'Stealth Dragon, Voidgelga Clones',
    clan: 'Murakumo',
    coverCardId: 'mk_g3_stealth_dragon_voidgelga',
    subtitle: 'Triple-Clone Engine • Million Rat & Midnight Crow',
    getDeck: getVoidgelgaClonesMurakumoDeck,
  },
  {
    id: 'mk_musashi',
    name: 'Twin Swordsman, MUSASHI',
    clan: 'Murakumo',
    coverCardId: 'mk_g3_twin_swordsman_musashi',
    subtitle: 'FUSHIMI Back-Row Snipe • Shanaou Bounce',
    getDeck: getMusashiFushimiMurakumoDeck,
  },
  {
    id: 'nn_trailing_rose',
    name: 'Maiden of Trailing Rose',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g3_maiden_of_trailing_rose',
    subtitle: 'Trailing Rose Persona Blast • Behemoth',
    getDeck: getTrailingRoseNeoNectarDeck,
  },
  {
    id: 'nn_harvest_gene',
    name: 'Knight of Harvest, Gene',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g3_knight_of_harvest_gene',
    subtitle: 'Seed Squire Chain • Superior Call Swarm',
    getDeck: getHarvestGeneNeoNectarDeck,
  },
  {
    id: 'nn_behemoth',
    name: 'Avatar of the Plains, Behemoth',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g3_avatar_of_the_plains_behemoth',
    subtitle: 'Behemoth Restand • Irminsul & Laurel',
    getDeck: getBehemothIrminsulNeoNectarDeck,
  },
  {
    id: 'nn_laurel',
    name: 'Frontline Valkyrie, Laurel',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g3_frontline_valkyrie_laurel',
    subtitle: 'Hey Yo Pineapple • Glass Beads Beatdown',
    getDeck: getLaurelPineappleNeoNectarDeck,
  },
  {
    id: 'nn_irminsul',
    name: 'Spiritual Tree Sage & Rose',
    clan: 'Neo Nectar',
    coverCardId: 'nn_g2_spiritual_tree_sage_irminsul',
    subtitle: 'Irminsul Top-Call • Gene & Trailing Rose Swarm',
    getDeck: getIrminsulRoseNeoNectarDeck,
  },
];
