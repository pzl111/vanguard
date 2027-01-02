import { DeckConfig } from '../registry.ts';
import type { DeckPreset } from '../starterDecks.ts';

function copies(cardId: string, count: number): string[] {
  return Array.from({ length: count }, () => cardId);
}

// ==========================================
// GOLD PALADIN PRESETS (3)
// ==========================================

export function getEzelCrossrideDeck(): DeckConfig {
  return {
    starter: 'gp_g0_crimson_lion_cub_kyrph',
    deck: [
      // Grade 3 (8)
      ...copies('gp_g3_incandescent_lion_blond_ezel', 4),
      ...copies('gp_g3_blazing_lion_platina_ezel', 4),
      // Grade 2 (11)
      ...copies('gp_g2_knight_of_superior_skills_beaumains', 4),
      ...copies('gp_g2_player_of_the_holy_bow_viviane', 4),
      ...copies('gp_g2_lop_ear_shooter', 3),
      // Grade 1 (14)
      ...copies('gp_g1_halo_shield_mark', 4),
      ...copies('gp_g1_knight_of_elegant_skills_gareth', 4),
      ...copies('gp_g1_player_of_the_holy_axe_nimue', 3),
      ...copies('gp_g1_listener_of_truth_dindrane', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('gp_g0_silent_punisher', 4),
      ...copies('gp_g0_flame_of_victory', 4),
      ...copies('gp_g0_weapons_dealer_gwydion', 4),
      ...copies('gp_g0_elixir_sommelier', 4),
    ],
  };
}

export function getSpectralDukeDeck(): DeckConfig {
  return {
    starter: 'gp_g0_black_dragon_whelp_vortimer',
    deck: [
      // Grade 3 (8)
      ...copies('gp_g3_spectral_duke_dragon', 4),
      ...copies('gp_g3_white_hare_in_the_moon_s_shadow_pellinore', 4),
      // Grade 2 (11)
      ...copies('gp_g2_black_dragon_knight_vortimer', 4),
      ...copies('gp_g2_player_of_the_holy_bow_viviane', 4),
      ...copies('gp_g2_mage_of_calamity_tripp', 3),
      // Grade 1 (14)
      ...copies('gp_g1_scout_of_darkness_vortimer', 4),
      ...copies('gp_g1_halo_shield_mark', 4),
      ...copies('gp_g1_listener_of_truth_dindrane', 3),
      ...copies('gp_g1_silver_fang_witch', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('gp_g0_silent_punisher', 4),
      ...copies('gp_g0_dantegal', 4),
      ...copies('gp_g0_falcon_knight_of_the_azure', 4),
      ...copies('gp_g0_elixir_sommelier', 4),
    ],
  };
}

export function getGarmoreWolfDeck(): DeckConfig {
  return {
    starter: 'gp_g0_spring_breeze_messenger',
    deck: [
      // Grade 3 (8)
      ...copies('gp_g3_great_silver_wolf_garmore', 4),
      ...copies('gp_g3_conviction_dragon_chromejailer_dragon', 4),
      // Grade 2 (11)
      ...copies('gp_g2_sleygal_sword', 4),
      ...copies('gp_g2_sacred_guardian_beast_nemean_lion', 4),
      ...copies('gp_g2_lop_ear_shooter', 3),
      // Grade 1 (14)
      ...copies('gp_g1_halo_shield_mark', 4),
      ...copies('gp_g1_charjgal', 4),
      ...copies('gp_g1_sleygal_dagger', 3),
      ...copies('gp_g1_blessing_owl', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('gp_g0_flame_of_victory', 4),
      ...copies('gp_g0_silent_punisher', 4),
      ...copies('gp_g0_weapons_dealer_gwydion', 4),
      ...copies('gp_g0_elixir_sommelier', 4),
    ],
  };
}

// ==========================================
// ANGEL FEATHER PRESETS (3)
// ==========================================

export function getMetatronCrimsonDeck(): DeckConfig {
  return {
    starter: 'af_g0_crimson_heart_nahas',
    deck: [
      // Grade 3 (8)
      ...copies('af_g3_crimson_impact_metatron', 4),
      ...copies('af_g3_circular_saw_kiriel', 4),
      // Grade 2 (11)
      ...copies('af_g2_crimson_drive_aphrodite', 4),
      ...copies('af_g2_love_machine_gun_nociel', 4),
      ...copies('af_g2_million_ray_pegasus', 3),
      // Grade 1 (14)
      ...copies('af_g1_pure_keeper_requiel', 4),
      ...copies('af_g1_crimson_mind_baruch', 4),
      ...copies('af_g1_battle_cupid_nociel', 3),
      ...copies('af_g1_thousand_ray_pegasus', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('af_g0_critical_hit_angel', 4),
      ...copies('af_g0_rocket_dash_unicorn', 4),
      ...copies('af_g0_fever_therapy_nurse', 4),
      ...copies('af_g0_sunny_smile_angel', 4),
    ],
  };
}

export function getShamsielDamageDeck(): DeckConfig {
  return {
    starter: 'af_g0_hope_child_turiel',
    deck: [
      // Grade 3 (8)
      ...copies('af_g3_chief_nurse_shamsiel', 4),
      ...copies('af_g3_the_phoenix_calamity_flame', 4),
      // Grade 2 (11)
      ...copies('af_g2_love_machine_gun_nociel', 4),
      ...copies('af_g2_million_ray_pegasus', 4),
      ...copies('af_g2_iron_heart_mastema', 3),
      // Grade 1 (14)
      ...copies('af_g1_pure_keeper_requiel', 4),
      ...copies('af_g1_battle_cupid_nociel', 4),
      ...copies('af_g1_thousand_ray_pegasus', 4),
      ...copies('af_g1_carrier_of_the_life_water', 2),
      // Grade 0 Triggers (16: 8 Crit, 4 Stand, 4 Heal)
      ...copies('af_g0_critical_hit_angel', 4),
      ...copies('af_g0_rampage_cart_angel', 4),
      ...copies('af_g0_happy_bell_nociel', 4),
      ...copies('af_g0_sunny_smile_angel', 4),
    ],
  };
}

export function getErgodielChainDeck(): DeckConfig {
  return {
    starter: 'af_g0_miracle_feather_nurse',
    deck: [
      // Grade 3 (8)
      ...copies('af_g3_cosmo_healer_ergodiel', 4),
      ...copies('af_g3_mobile_hospital_feather_palace', 4),
      // Grade 2 (11)
      ...copies('af_g2_fate_healer_ergodiel', 4),
      ...copies('af_g2_million_ray_pegasus', 4),
      ...copies('af_g2_core_memory_armaros', 3),
      // Grade 1 (14)
      ...copies('af_g1_heavenly_injector', 4),
      ...copies('af_g1_pure_keeper_requiel', 4),
      ...copies('af_g1_thousand_ray_pegasus', 3),
      ...copies('af_g1_battle_cupid_nociel', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('af_g0_rocket_dash_unicorn', 4),
      ...copies('af_g0_critical_hit_angel', 4),
      ...copies('af_g0_bouquet_toss_messenger', 4),
      ...copies('af_g0_sunny_smile_angel', 4),
    ],
  };
}

// ==========================================
// AQUA FORCE PRESETS (3)
// ==========================================

export function getGloryMaelstromDeck(): DeckConfig {
  return {
    starter: 'aqf_g0_officer_cadet_erikk',
    deck: [
      // Grade 3 (8)
      ...copies('aqf_g3_blue_storm_dragon_maelstrom', 4),
      ...copies('aqf_g3_blue_storm_supreme_dragon_glory_maelstrom', 4),
      // Grade 2 (11)
      ...copies('aqf_g2_storm_rider_basil', 4),
      ...copies('aqf_g2_tear_knight_valeria', 4),
      ...copies('aqf_g2_coral_assault', 3),
      // Grade 1 (14)
      ...copies('aqf_g1_emerald_shield_paschal', 4),
      ...copies('aqf_g1_deck_sweeper', 4),
      ...copies('aqf_g1_storm_rider_eugen', 3),
      ...copies('aqf_g1_torpedo_rush_dragon', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('aqf_g0_supersonic_sailor', 4),
      ...copies('aqf_g0_battleship_intelligence', 4),
      ...copies('aqf_g0_pyroxene_communications_sea_otter_soldier', 4),
      ...copies('aqf_g0_medical_officer_of_the_rainbow_elixir', 4),
    ],
  };
}

export function getNavalgazerWavesDeck(): DeckConfig {
  return {
    starter: 'aqf_g0_aqua_breath_dracokid',
    deck: [
      // Grade 3 (8)
      ...copies('aqf_g3_navalgazer_dragon', 4),
      ...copies('aqf_g3_hydro_hurricane_dragon', 4),
      // Grade 2 (11)
      ...copies('aqf_g2_storm_rider_basil', 4),
      ...copies('aqf_g2_tear_knight_lazarus', 4),
      ...copies('aqf_g2_tear_knight_valeria', 3),
      // Grade 1 (14)
      ...copies('aqf_g1_emerald_shield_paschal', 4),
      ...copies('aqf_g1_tear_knight_theo', 4),
      ...copies('aqf_g1_battle_siren_dorothea', 3),
      ...copies('aqf_g1_light_signals_penguin_soldier', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Stand, 4 Heal)
      ...copies('aqf_g0_battleship_intelligence', 4),
      ...copies('aqf_g0_mothership_intelligence', 4),
      ...copies('aqf_g0_dolphin_soldier_of_high_speed_raids', 4),
      ...copies('aqf_g0_medical_officer_of_the_rainbow_elixir', 4),
    ],
  };
}

export function getTriStingerStormDeck(): DeckConfig {
  return {
    starter: 'aqf_g0_officer_cadet_erikk',
    deck: [
      // Grade 3 (8)
      ...copies('aqf_g3_tri_stinger_dragon', 4),
      ...copies('aqf_g3_storm_rider_diamantes', 4),
      // Grade 2 (11)
      ...copies('aqf_g2_storm_rider_basil', 4),
      ...copies('aqf_g2_battle_siren_theresa', 4),
      ...copies('aqf_g2_whale_supply_fleet_kairin_maru', 3),
      // Grade 1 (14)
      ...copies('aqf_g1_emerald_shield_paschal', 4),
      ...copies('aqf_g1_storm_rider_nicolas', 4),
      ...copies('aqf_g1_stream_trooper', 3),
      ...copies('aqf_g1_torpedo_rush_dragon', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('aqf_g0_supersonic_sailor', 4),
      ...copies('aqf_g0_mothership_intelligence', 4),
      ...copies('aqf_g0_pyroxene_communications_sea_otter_soldier', 4),
      ...copies('aqf_g0_medical_officer_of_the_rainbow_elixir', 4),
    ],
  };
}

export function getPellinoreRideDeck(): DeckConfig {
  return {
    starter: 'gp_g0_spring_breeze_messenger',
    deck: [
      // Grade 3 (8)
      ...copies('gp_g3_white_hare_in_the_moon_s_shadow_pellinore', 4),
      ...copies('gp_g3_incandescent_lion_blond_ezel', 4),
      // Grade 2 (11)
      ...copies('gp_g2_player_of_the_holy_bow_viviane', 4),
      ...copies('gp_g2_lop_ear_shooter', 4),
      ...copies('gp_g2_mage_of_calamity_tripp', 3),
      // Grade 1 (14)
      ...copies('gp_g1_halo_shield_mark', 4),
      ...copies('gp_g1_player_of_the_holy_axe_nimue', 4),
      ...copies('gp_g1_listener_of_truth_dindrane', 3),
      ...copies('gp_g1_precipice_whirlwind_sagramore', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('gp_g0_silent_punisher', 4),
      ...copies('gp_g0_flame_of_victory', 4),
      ...copies('gp_g0_falcon_knight_of_the_azure', 4),
      ...copies('gp_g0_elixir_sommelier', 4),
    ],
  };
}

export function getChromejailerCritDeck(): DeckConfig {
  return {
    starter: 'gp_g0_dreaming_sage_corron',
    deck: [
      // Grade 3 (8)
      ...copies('gp_g3_conviction_dragon_chromejailer_dragon', 4),
      ...copies('gp_g3_battlefield_storm_sagramore', 4),
      // Grade 2 (11)
      ...copies('gp_g2_knight_of_passion_bagdemagus', 4),
      ...copies('gp_g2_player_of_the_holy_bow_viviane', 4),
      ...copies('gp_g2_sacred_guardian_beast_nemean_lion', 3),
      // Grade 1 (14)
      ...copies('gp_g1_halo_shield_mark', 4),
      ...copies('gp_g1_advance_of_the_black_chains_kahedin', 4),
      ...copies('gp_g1_listener_of_truth_dindrane', 3),
      ...copies('gp_g1_silver_fang_witch', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Stand, 4 Heal)
      ...copies('gp_g0_dantegal', 4),
      ...copies('gp_g0_silent_punisher', 4),
      ...copies('gp_g0_fortune_bell', 4),
      ...copies('gp_g0_elixir_sommelier', 4),
    ],
  };
}

export function getAgravainMegablastDeck(): DeckConfig {
  return {
    starter: 'gp_g0_spring_breeze_messenger',
    deck: [
      // Grade 3 (8)
      ...copies('gp_g3_knight_of_fury_agravain', 4),
      ...copies('gp_g3_photon_archer_griflet', 4),
      // Grade 2 (11)
      ...copies('gp_g2_sleygal_sword', 4),
      ...copies('gp_g2_charging_chariot_knight', 4),
      ...copies('gp_g2_mage_of_calamity_tripp', 3),
      // Grade 1 (14)
      ...copies('gp_g1_halo_shield_mark', 4),
      ...copies('gp_g1_war_horse_raging_storm', 4),
      ...copies('gp_g1_blessing_owl', 3),
      ...copies('gp_g1_sleygal_dagger', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('gp_g0_flame_of_victory', 4),
      ...copies('gp_g0_dantegal', 4),
      ...copies('gp_g0_weapons_dealer_gwydion', 4),
      ...copies('gp_g0_elixir_sommelier', 4),
    ],
  };
}

export function getKirielCallDeck(): DeckConfig {
  return {
    starter: 'af_g0_hope_child_turiel',
    deck: [
      // Grade 3 (8)
      ...copies('af_g3_circular_saw_kiriel', 4),
      ...copies('af_g3_pulse_wave_adriel', 4),
      // Grade 2 (11)
      ...copies('af_g2_examine_angel', 4),
      ...copies('af_g2_core_memory_armaros', 4),
      ...copies('af_g2_holy_zone_penemue', 3),
      // Grade 1 (14)
      ...copies('af_g1_pure_keeper_requiel', 4),
      ...copies('af_g1_thousand_ray_pegasus', 4),
      ...copies('af_g1_emergency_vehicle', 3),
      ...copies('af_g1_candlelight_angel', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('af_g0_critical_hit_angel', 4),
      ...copies('af_g0_rampage_cart_angel', 4),
      ...copies('af_g0_bouquet_toss_messenger', 4),
      ...copies('af_g0_sunny_smile_angel', 4),
    ],
  };
}

export function getFeatherPalaceHealDeck(): DeckConfig {
  return {
    starter: 'af_g0_hope_child_turiel',
    deck: [
      // Grade 3 (8)
      ...copies('af_g3_mobile_hospital_feather_palace', 4),
      ...copies('af_g3_drill_bullet_geniel', 4),
      // Grade 2 (11)
      ...copies('af_g2_million_ray_pegasus', 4),
      ...copies('af_g2_love_machine_gun_nociel', 4),
      ...copies('af_g2_crimson_drive_aphrodite', 3),
      // Grade 1 (14)
      ...copies('af_g1_pure_keeper_requiel', 4),
      ...copies('af_g1_carrier_of_the_life_water', 4),
      ...copies('af_g1_crimson_mind_baruch', 3),
      ...copies('af_g1_lancet_shooter', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('af_g0_rocket_dash_unicorn', 4),
      ...copies('af_g0_critical_hit_angel', 4),
      ...copies('af_g0_fever_therapy_nurse', 4),
      ...copies('af_g0_sunny_smile_angel', 4),
    ],
  };
}

export function getPhoenixPegasusDeck(): DeckConfig {
  return {
    starter: 'af_g0_hope_child_turiel',
    deck: [
      // Grade 3 (8)
      ...copies('af_g3_the_phoenix_calamity_flame', 4),
      ...copies('af_g3_chief_nurse_shamsiel', 4),
      // Grade 2 (11)
      ...copies('af_g2_million_ray_pegasus', 4),
      ...copies('af_g2_love_machine_gun_nociel', 4),
      ...copies('af_g2_iron_heart_mastema', 3),
      // Grade 1 (14)
      ...copies('af_g1_pure_keeper_requiel', 4),
      ...copies('af_g1_thousand_ray_pegasus', 4),
      ...copies('af_g1_battle_cupid_nociel', 4),
      ...copies('af_g1_clutch_rifle_angel', 2),
      // Grade 0 Triggers (16: 8 Crit, 4 Stand, 4 Heal)
      ...copies('af_g0_rampage_cart_angel', 4),
      ...copies('af_g0_rocket_dash_unicorn', 4),
      ...copies('af_g0_happy_bell_nociel', 4),
      ...copies('af_g0_sunny_smile_angel', 4),
    ],
  };
}

export function getHydroHurricaneDeck(): DeckConfig {
  return {
    starter: 'aqf_g0_aqua_breath_dracokid',
    deck: [
      // Grade 3 (8)
      ...copies('aqf_g3_hydro_hurricane_dragon', 4),
      ...copies('aqf_g3_storm_rider_diamantes', 4),
      // Grade 2 (11)
      ...copies('aqf_g2_storm_rider_basil', 4),
      ...copies('aqf_g2_tear_knight_valeria', 4),
      ...copies('aqf_g2_coral_assault', 3),
      // Grade 1 (14)
      ...copies('aqf_g1_emerald_shield_paschal', 4),
      ...copies('aqf_g1_storm_rider_eugen', 4),
      ...copies('aqf_g1_torpedo_rush_dragon', 3),
      ...copies('aqf_g1_stream_trooper', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Stand, 4 Heal)
      ...copies('aqf_g0_supersonic_sailor', 4),
      ...copies('aqf_g0_battleship_intelligence', 4),
      ...copies('aqf_g0_dolphin_soldier_of_high_speed_raids', 4),
      ...copies('aqf_g0_medical_officer_of_the_rainbow_elixir', 4),
    ],
  };
}

export function getMaelstromPureDeck(): DeckConfig {
  return {
    starter: 'aqf_g0_officer_cadet_erikk',
    deck: [
      // Grade 3 (8)
      ...copies('aqf_g3_blue_storm_dragon_maelstrom', 4),
      ...copies('aqf_g3_titan_of_the_pyroxene_mine', 4),
      // Grade 2 (11)
      ...copies('aqf_g2_storm_rider_basil', 4),
      ...copies('aqf_g2_tear_knight_valeria', 4),
      ...copies('aqf_g2_tear_knight_lazarus', 3),
      // Grade 1 (14)
      ...copies('aqf_g1_emerald_shield_paschal', 4),
      ...copies('aqf_g1_deck_sweeper', 4),
      ...copies('aqf_g1_tear_knight_theo', 3),
      ...copies('aqf_g1_light_signals_penguin_soldier', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Draw, 4 Heal)
      ...copies('aqf_g0_battleship_intelligence', 4),
      ...copies('aqf_g0_mothership_intelligence', 4),
      ...copies('aqf_g0_pyroxene_communications_sea_otter_soldier', 4),
      ...copies('aqf_g0_medical_officer_of_the_rainbow_elixir', 4),
    ],
  };
}

export function getStormRiderBlitzDeck(): DeckConfig {
  return {
    starter: 'aqf_g0_aqua_breath_dracokid',
    deck: [
      // Grade 3 (8)
      ...copies('aqf_g3_storm_rider_diamantes', 4),
      ...copies('aqf_g3_storm_rider_lysander', 4),
      // Grade 2 (11)
      ...copies('aqf_g2_storm_rider_basil', 4),
      ...copies('aqf_g2_marine_general_of_the_restless_tides_algos', 4),
      ...copies('aqf_g2_battle_siren_theresa', 3),
      // Grade 1 (14)
      ...copies('aqf_g1_emerald_shield_paschal', 4),
      ...copies('aqf_g1_storm_rider_eugen', 4),
      ...copies('aqf_g1_storm_rider_nicolas', 3),
      ...copies('aqf_g1_battle_siren_cynthia', 3),
      // Grade 0 Triggers (16: 8 Crit, 4 Stand, 4 Heal)
      ...copies('aqf_g0_supersonic_sailor', 4),
      ...copies('aqf_g0_mothership_intelligence', 4),
      ...copies('aqf_g0_enemy_seeking_seagull_soldier', 4),
      ...copies('aqf_g0_medical_officer_of_the_rainbow_elixir', 4),
    ],
  };
}

export const SEASON2_NEW_CLAN_PRESETS: DeckPreset[] = [
  {
    id: 'gp_ezel_crossride',
    name: 'Blazing Lion Ezel',
    clan: 'Gold Paladin',
    subtitle: 'Kyrph Superior Ride, Blond Ezel & Platina Ezel LB5',
    coverCardId: 'gp_g3_blazing_lion_platina_ezel',
    getDeck: getEzelCrossrideDeck,
  },
  {
    id: 'gp_spectral_duke',
    name: 'Spectral Duke Dragon',
    clan: 'Gold Paladin',
    subtitle: 'Vortimer Ride Chain, Pellinore & Restanding Vanguard',
    coverCardId: 'gp_g3_spectral_duke_dragon',
    getDeck: getSpectralDukeDeck,
  },
  {
    id: 'gp_garmore_wolf',
    name: 'Great Silver Wolf',
    clan: 'Gold Paladin',
    subtitle: 'Garmore Deck Call, Charjgal & Chromejailer Dragon',
    coverCardId: 'gp_g3_great_silver_wolf_garmore',
    getDeck: getGarmoreWolfDeck,
  },
  {
    id: 'gp_pellinore_ride',
    name: 'White Hare, Pellinore',
    clan: 'Gold Paladin',
    subtitle: 'Battle-Phase Deck-Call Superior Ride & Viviane/Lop Ear',
    coverCardId: 'gp_g3_white_hare_in_the_moon_s_shadow_pellinore',
    getDeck: getPellinoreRideDeck,
  },
  {
    id: 'gp_chromejailer_crit',
    name: 'Conviction Dragon, Chromejailer',
    clan: 'Gold Paladin',
    subtitle: 'LB4 +10k/+1 Crit Finisher & Kahedin Deck Call',
    coverCardId: 'gp_g3_conviction_dragon_chromejailer_dragon',
    getDeck: getChromejailerCritDeck,
  },
  {
    id: 'gp_agravain_megablast',
    name: 'Knight of Fury, Agravain',
    clan: 'Gold Paladin',
    subtitle: 'Permanent Megablast +1 Crit & Griflet Restand',
    coverCardId: 'gp_g3_knight_of_fury_agravain',
    getDeck: getAgravainMegablastDeck,
  },
  {
    id: 'af_metatron_crimson',
    name: 'Crimson Impact Metatron',
    clan: 'Angel Feather',
    subtitle: 'Nahas Superior Ride, Damage Swap & Pegasus Buffs',
    coverCardId: 'af_g3_crimson_impact_metatron',
    getDeck: getMetatronCrimsonDeck,
  },
  {
    id: 'af_shamsiel_damage',
    name: 'Chief Nurse Shamsiel',
    clan: 'Angel Feather',
    subtitle: 'Shamsiel LB4, Nociel Hand-Damage Swap & Pegasus',
    coverCardId: 'af_g3_chief_nurse_shamsiel',
    getDeck: getShamsielDamageDeck,
  },
  {
    id: 'af_ergodiel_chain',
    name: 'Cosmo Healer Ergodiel',
    clan: 'Angel Feather',
    subtitle: 'Ergodiel Ride Chain & Feather Palace Mega-Heal',
    coverCardId: 'af_g3_cosmo_healer_ergodiel',
    getDeck: getErgodielChainDeck,
  },
  {
    id: 'af_kiriel_call',
    name: 'Circular Saw, Kiriel',
    clan: 'Angel Feather',
    subtitle: 'Damage-Zone Superior Call, Examine Angel & Armaros',
    coverCardId: 'af_g3_circular_saw_kiriel',
    getDeck: getKirielCallDeck,
  },
  {
    id: 'af_feather_palace_heal',
    name: 'Mobile Hospital, Feather Palace',
    clan: 'Angel Feather',
    subtitle: 'Megablast Mass-Heal & Damage-Zone Power Boosters',
    coverCardId: 'af_g3_mobile_hospital_feather_palace',
    getDeck: getFeatherPalaceHealDeck,
  },
  {
    id: 'af_phoenix_pegasus',
    name: 'The Phoenix, Calamity Flame',
    clan: 'Angel Feather',
    subtitle: 'Pegasus +2k Stack Engine & Nociel Damage Cycling',
    coverCardId: 'af_g3_the_phoenix_calamity_flame',
    getDeck: getPhoenixPegasusDeck,
  },
  {
    id: 'aqf_glory_maelstrom',
    name: 'Glory Maelstrom Armada',
    clan: 'Aqua Force',
    subtitle: 'Maelstrom Crossride, Glory LB5 Guard Lock & Storm Riders',
    coverCardId: 'aqf_g3_blue_storm_supreme_dragon_glory_maelstrom',
    getDeck: getGloryMaelstromDeck,
  },
  {
    id: 'aqf_navalgazer_waves',
    name: 'Navalgazer Multi-Attack',
    clan: 'Aqua Force',
    subtitle: 'Navalgazer Restand, Hydro Hurricane & 4th-Battle Waves',
    coverCardId: 'aqf_g3_navalgazer_dragon',
    getDeck: getNavalgazerWavesDeck,
  },
  {
    id: 'aqf_tristinger_storm',
    name: 'Tri-stinger & Storm Riders',
    clan: 'Aqua Force',
    subtitle: 'Column-Swapping Storm Riders & Unflip Pressure',
    coverCardId: 'aqf_g3_tri_stinger_dragon',
    getDeck: getTriStingerStormDeck,
  },
  {
    id: 'aqf_hydro_hurricane',
    name: 'Hydro Hurricane Wipe',
    clan: 'Aqua Force',
    subtitle: 'LB4 4th-Battle Full-Board Retire & Storm Rider Setup',
    coverCardId: 'aqf_g3_hydro_hurricane_dragon',
    getDeck: getHydroHurricaneDeck,
  },
  {
    id: 'aqf_maelstrom_pure',
    name: 'Blue Storm Dragon, Maelstrom',
    clan: 'Aqua Force',
    subtitle: 'Classic 4th-Battle Draw/Retire & Deck Sweeper Boost',
    coverCardId: 'aqf_g3_blue_storm_dragon_maelstrom',
    getDeck: getMaelstromPureDeck,
  },
  {
    id: 'aqf_storm_rider_blitz',
    name: 'Storm Rider Column Blitz',
    clan: 'Aqua Force',
    subtitle: 'All 5 Column-Swapping Storm Riders & Battle Sirens',
    coverCardId: 'aqf_g3_storm_rider_diamantes',
    getDeck: getStormRiderBlitzDeck,
  },
];
