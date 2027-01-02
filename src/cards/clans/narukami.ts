import { CardDefinition } from '../../engine/types.ts';
import type { DeckPreset } from '../starterDecks.ts';

function repeat(id: string, count: number): string[] {
  return Array.from({ length: count }, () => id);
}

export const NARUKAMI_CARDS: CardDefinition[] = [
  // ==========================================
  // NARUKAMI — Season 2 (TD06, BT06, BT08, BT09)
  // Verified Original / Limit Break Stats & Skills
  // ==========================================

  // --- GRADE 0 (Starters & Triggers) ---
  {
    id: 'nk_g0_lizard_soldier_saishin',
    name: 'Lizard Soldier, Saishin',
    clan: 'Narukami',
    race: 'Dragonman',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_saishin_forerunner',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC): When another «Narukami» rides this unit, you may call this card to (RC).',
        effects: [{ type: 'MOVE_SELF_TO_RC' }],
      },
      {
        id: 'nk_saishin_retire_g0',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT_VG',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Narukami', isVanguard: true }],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }, { type: 'PUT_SELF_TO_SOUL' }],
        description:
          '[AUTO](RC): [Counter Blast (1) & Put this unit into your soul] When an attack hits a vanguard during the battle that this unit boosted a «Narukami» vanguard, you may pay the cost. If you do, choose one of your opponent\'s grade 0 rear-guards, and retire it.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, maxGrade: 0 }],
      },
    ],
  },
  {
    id: 'nk_g0_spark_kid_dragoon',
    name: 'Spark Kid Dragoon',
    clan: 'Narukami',
    race: 'Human',
    grade: 0,
    basePower: 4000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_spark_kid_forerunner',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC): When another «Narukami» rides this unit, you may call this card to (RC).',
        effects: [{ type: 'MOVE_SELF_TO_RC' }],
      },
      {
        id: 'nk_spark_kid_search_g3',
        type: 'ACT',
        zones: ['RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }, { type: 'PUT_SELF_TO_SOUL' }],
        description:
          '[ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 «Narukami» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.',
        effects: [{ type: 'LOOK_TOP_SEARCH_TO_HAND', count: 5, grade: 3, clan: 'Narukami' }],
      },
    ],
  },
  {
    id: 'nk_g0_malevolent_djinn',
    name: 'Malevolent Djinn',
    clan: 'Narukami',
    race: 'Demon',
    grade: 0,
    basePower: 4000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [
      {
        id: 'nk_malevolent_djinn_soul_buff',
        type: 'ACT',
        zones: ['RC'],
        costs: [{ type: 'PUT_SELF_TO_SOUL' }],
        description:
          '[ACT](RC): [Put this unit into your soul] Choose up to one of your «Narukami», and that unit gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Narukami',
            includeVanguard: true,
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g0_yellow_gem_carbuncle',
    name: 'Yellow Gem Carbuncle',
    clan: 'Narukami',
    race: 'High Beast',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'nk_g0_spark_edge_dracokid',
    name: 'Spark Edge Dracokid',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'nk_g0_old_dragon_mage',
    name: 'Old Dragon Mage',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 0,
    basePower: 5000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [],
  },
  {
    id: 'nk_g0_zephyr_kid_hayate',
    name: 'Zephyr Kid, Hayate',
    clan: 'Narukami',
    race: 'Demon',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [],
  },
  {
    id: 'nk_g0_dragon_dancer_catharina',
    name: 'Dragon Dancer, Catharina',
    clan: 'Narukami',
    race: 'Human',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [],
  },
  {
    id: 'nk_g0_demonic_dragon_nymph_seiobo',
    name: 'Demonic Dragon Nymph, Seiobo',
    clan: 'Narukami',
    race: 'Dragonman',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'HEAL',
    abilities: [],
  },
  {
    id: 'nk_g0_deity_sealing_kid_soh_koh',
    name: 'Deity Sealing Kid, Soh Koh',
    clan: 'Narukami',
    race: 'Demon',
    grade: 0,
    basePower: 6000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_soh_koh_forerunner',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC): Forerunner (When a unit of the same clan rides this unit, you may call this unit to (RC)).',
        effects: [{ type: 'MOVE_SELF_TO_RC' }],
      },
      {
        id: 'nk_soh_koh_restraint',
        type: 'CONT',
        zones: ['VC', 'RC'],
        description: '[CONT](VC/RC): Restraint (This unit cannot attack).',
        contModifiers: [{ stat: 'RESTRAINT', value: true }],
      },
      {
        id: 'nk_soh_koh_no_boost_rg',
        type: 'CONT',
        zones: ['RC'],
        description: '[CONT](RC): This unit cannot boost a rear-guard.',
        contModifiers: [{ stat: 'CANNOT_BOOST_RG', value: true }],
      },
    ],
  },
  {
    id: 'nk_g0_exorcist_mage_koh_koh',
    name: 'Exorcist Mage, Koh Koh',
    clan: 'Narukami',
    race: 'Human',
    grade: 0,
    basePower: 3000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_koh_koh_forerunner',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC): When another «Narukami» rides this unit, you may call this card to (RC).',
        effects: [{ type: 'MOVE_SELF_TO_RC' }],
      },
      {
        id: 'nk_koh_koh_exorcise',
        type: 'ACT',
        zones: ['RC'],
        costs: [{ type: 'SOUL_BLAST', count: 1 }],
        description:
          '[ACT](RC): [Soul Blast (1)] Choose a [CONT] of one of your «Narukami» vanguard or rear-guards, and that ability is lost until end of turn.',
        effects: [
          {
            type: 'LOSE_ALLY_CONT_ABILITIES',
            clan: 'Narukami',
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g0_exorcist_mage_lin_lin',
    name: 'Exorcist Mage, Lin Lin',
    clan: 'Narukami',
    race: 'Human',
    grade: 0,
    basePower: 4000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [
      {
        id: 'nk_lin_lin_exorcise',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        description:
          '[AUTO]: When this unit is placed on (VC) or (RC), choose a [CONT] of one of your «Narukami» vanguard or rear-guards, and that ability is lost until end of turn.',
        effects: [
          {
            type: 'LOSE_ALLY_CONT_ABILITIES',
            clan: 'Narukami',
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g0_lizard_soldier_sishin',
    name: 'Lizard Soldier, Sishin',
    clan: 'Narukami',
    race: 'Dragonman',
    grade: 0,
    basePower: 6000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'nk_g0_mischievous_girl_kyon_she',
    name: 'Mischievous Girl, Kyon-she',
    clan: 'Narukami',
    race: 'Zombie',
    grade: 0,
    basePower: 5000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [],
  },

  // --- GRADE 1 ---
  {
    id: 'nk_g1_wyvern_guard_guld',
    name: 'Wyvern Guard, Guld',
    clan: 'Narukami',
    race: 'Winged Dragon',
    grade: 1,
    basePower: 6000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'BOOST',
    tags: ['SENTINEL'],
    abilities: [
      {
        id: 'nk_guld_pg',
        type: 'AUTO',
        trigger: 'UNIT_PLACED_ON_GC',
        zones: ['GC'],
        optional: true,
        conditions: [{ type: 'ATTACKED_UNIT_IS_CLAN', clan: 'Narukami' }],
        costs: [{ type: 'DISCARD_HAND', count: 1, sameClan: true }],
        description:
          '[AUTO]: [Choose a «Narukami» from your hand, and discard it] When this unit is placed on (GC), you may pay the cost. If you do, choose one of your «Narukami» that is being attacked, and that unit cannot be hit until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'ATTACKED_UNIT',
            stat: 'CANNOT_HIT',
            value: true,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_red_river_dragoon',
    name: 'Red River Dragoon',
    clan: 'Narukami',
    race: 'Human',
    grade: 1,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'nk_g1_rising_phoenix',
    name: 'Rising Phoenix',
    clan: 'Narukami',
    race: 'High Beast',
    grade: 1,
    basePower: 5000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_rising_phoenix_draw',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        costs: [{ type: 'SOUL_BLAST', count: 2 }],
        description:
          '[AUTO]: [Soul Blast (2)] When this unit is placed on (RC), if you have a «Narukami» vanguard, you may pay the cost. If you do, draw a card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'nk_g1_photon_bomber_wyvern',
    name: 'Photon Bomber Wyvern',
    clan: 'Narukami',
    race: 'Winged Dragon',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_photon_bomber_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [
          { type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Narukami', isVanguard: true },
          { type: 'OPPONENT_DAMAGE_AT_LEAST', count: 3 },
        ],
        description:
          '[AUTO](RC): When this unit boosts a «Narukami» vanguard, if the number of cards in your opponent\'s damage zone is three or more, the boosted unit gets +4000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'BOOSTED_UNIT',
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_desert_gunner_raien',
    name: 'Desert Gunner, Raien',
    clan: 'Narukami',
    race: 'Human',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_raien_no_intercept',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO]: When this unit is placed on (VC) or (RC), if you have a «Narukami» vanguard, choose one of your opponent\'s rear-guards, and that unit cannot intercept until end of turn.',
        effects: [
          {
            type: 'DISABLE_OPPONENT_RG_INTERCEPT',
            count: 1,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_lightning_of_hope_helena',
    name: 'Lightning of Hope, Helena',
    clan: 'Narukami',
    race: 'Sylph',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_helena_filter',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT',
        zones: ['RC'],
        optional: true,
        costs: [{ type: 'DISCARD_HAND', count: 1 }],
        description:
          '[AUTO](RC): [Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'nk_g1_lizard_soldier_riki',
    name: 'Lizard Soldier, Riki',
    clan: 'Narukami',
    race: 'Dragonman',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_riki_pump',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description: '[ACT](VC/RC): [Counter Blast (1)] This unit gets +1000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 1000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_dragon_dancer_rairai',
    name: 'Dragon Dancer, RaiRai',
    clan: 'Narukami',
    race: 'Human',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_rairai_boost_tbd',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'BOOSTED_UNIT_EXACT_NAME', cardName: 'Thunder Break Dragon' }],
        costs: [{ type: 'SOUL_BLAST', count: 1 }],
        description:
          '[AUTO](RC): [Soul Blast (1)] When this unit boosts a unit named "Thunder Break Dragon", you may pay the cost. If you do, the boosted unit gets +5000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'BOOSTED_UNIT',
            stat: 'POWER',
            value: 5000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_wyvern_supply_unit',
    name: 'Wyvern Supply Unit',
    clan: 'Narukami',
    race: 'Winged Dragon',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_wyvern_supply_buff',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        description:
          '[AUTO]: When this unit is placed on (RC), choose another of your «Narukami», and that unit gets +2000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Narukami',
            includeVanguard: true,
            excludeSelf: true,
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_dragon_monk_ginkaku',
    name: 'Dragon Monk, Ginkaku',
    clan: 'Narukami',
    race: 'Demon',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_ginkaku_self_damage',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          '[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Narukami» vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the beginning of the end phase of that turn, choose a card from your damage zone, return it to your deck, and shuffle your deck.',
        effects: [{ type: 'SELF_DAMAGE_TEMP_FACEDOWN' }],
      },
    ],
  },
  {
    id: 'nk_g1_djinn_of_the_lightning_spark',
    name: 'Djinn of the Lightning Spark',
    clan: 'Narukami',
    race: 'Demon',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_spark_no_atk_rg',
        type: 'CONT',
        zones: ['VC', 'RC'],
        description: '[CONT](VC/RC): This unit cannot attack a rear-guard.',
        contModifiers: [{ stat: 'CANNOT_ATTACK_RG', value: true }],
      },
      {
        id: 'nk_spark_vc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        description: '[AUTO](VC): When this unit attacks, this unit gets +4000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
      {
        id: 'nk_spark_rc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](RC): When this unit attacks, if you have a «Narukami» vanguard, this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_exorcist_demonic_dragon_indigo',
    name: 'Exorcist Demonic Dragon, Indigo',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_indigo_no_boost_g2',
        type: 'CONT',
        zones: ['RC'],
        description: '[CONT](RC): This unit cannot boost grade 2 or less units.',
        contModifiers: [{ stat: 'CANNOT_BOOST_MAX_GRADE_2', value: true }],
      },
      {
        id: 'nk_indigo_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](RC): When this unit boosts a «Narukami», the boosted unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'BOOSTED_UNIT',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_exorcist_mage_roh_roh',
    name: 'Exorcist Mage, Roh Roh',
    clan: 'Narukami',
    race: 'Human',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_roh_roh_exorcise',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        description:
          '[AUTO]: When this unit is placed on (VC) or (RC), choose a [CONT] of one of your «Narukami» vanguard or rear-guards, and that ability is lost until end of turn.',
        effects: [
          {
            type: 'LOSE_ALLY_CONT_ABILITIES',
            clan: 'Narukami',
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_lightning_sword_wielding_exorcist_knight',
    name: 'Lightning Sword Wielding Exorcist Knight',
    clan: 'Narukami',
    race: 'Human',
    grade: 1,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_lightning_sword_penalty',
        type: 'CONT',
        zones: ['RC'],
        description: '[CONT](RC): This unit gets -4000 Power.',
        contModifiers: [{ stat: 'POWER', value: -4000 }],
      },
      {
        id: 'nk_lightning_sword_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC/RC): When this unit attacks, if you have a «Narukami» vanguard, this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_lizard_soldier_yowsh',
    name: 'Lizard Soldier, Yowsh',
    clan: 'Narukami',
    race: 'Dragonman',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_yowsh_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        costs: [{ type: 'SOUL_BLAST', count: 1 }],
        description:
          '[AUTO](VC/RC): [Soul Blast (1)] When this unit attacks, if you have a «Narukami» vanguard, you may pay the cost. If you do, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g1_stealth_fighter',
    name: 'Stealth Fighter',
    clan: 'Narukami',
    race: 'Demon',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nk_stealth_fighter_bounce',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT_VG',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](RC): When an attack hits a vanguard during the battle that this unit boosted a «Narukami», you may return this unit to your hand.',
        effects: [{ type: 'RETURN_SELF_TO_HAND' }],
      },
    ],
  },

  // --- GRADE 2 ---
  {
    id: 'nk_g2_thunderstorm_dragoon',
    name: 'Thunderstorm Dragoon',
    clan: 'Narukami',
    race: 'Human',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [],
  },
  {
    id: 'nk_g2_dragonic_deathscythe',
    name: 'Dragonic Deathscythe',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_deathscythe_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          '[AUTO]: [Counter Blast (2)] When this unit is placed on (VC) or (RC), if you have a «Narukami» vanguard, you may pay the cost. If you do, choose one of your opponent\'s grade 2 or less rear-guards, and retire it.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, maxGrade: 2 }],
      },
    ],
  },
  {
    id: 'nk_g2_demonic_dragon_berserker_garuda',
    name: 'Demonic Dragon Berserker, Garuda',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_garuda_cc1',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC/RC): When this unit\'s attack hits a vanguard, if you have a «Narukami» vanguard, Counter Charge 1.',
        effects: [{ type: 'COUNTER_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'nk_g2_desert_gunner_shiden',
    name: 'Desert Gunner, Shiden',
    clan: 'Narukami',
    race: 'Human',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_shiden_no_intercept',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO]: When this unit is placed on (VC) or (RC), if you have a «Narukami» vanguard, choose one of your opponent\'s rear-guards, and that unit cannot intercept until end of turn.',
        effects: [
          {
            type: 'DISABLE_OPPONENT_RG_INTERCEPT',
            count: 1,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g2_dusty_plasma_dragon',
    name: 'Dusty Plasma Dragon',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_dusty_plasma_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_NAME_CONTAINS', substring: 'Vermillion' }],
        description:
          '[AUTO](RC): When this unit attacks, if you have a vanguard with "Vermillion" in its card name, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g2_hex_cannon_wyvern',
    name: 'Hex Cannon Wyvern',
    clan: 'Narukami',
    race: 'Winged Dragon',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_hex_cannon_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'OPPONENT_DAMAGE_AT_LEAST', count: 3 }],
        description:
          '[AUTO](VC/RC): When this unit attacks, if the number of cards in your opponent\'s damage zone is three or more, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g2_shieldblade_dragoon',
    name: 'Shieldblade Dragoon',
    clan: 'Narukami',
    race: 'Human',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_shieldblade_intercept',
        type: 'AUTO',
        trigger: 'UNIT_INTERCEPTED',
        zones: ['GC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO]: When this unit intercepts, if you have a «Narukami» vanguard, this unit gets +5000 Shield until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'SHIELD',
            value: 5000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g2_brightjet_dragon',
    name: 'Brightjet Dragon',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_brightjet_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'HAND_LESS_THAN_OPPONENT' }],
        description:
          '[AUTO](VC/RC): When this unit attacks, if the number of cards in your hand is less than your opponent\'s, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g2_brightlance_dragoon',
    name: 'Brightlance Dragoon',
    clan: 'Narukami',
    race: 'Human',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_brightlance_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'NO_OTHER_CLAN_IN_SAME_COLUMN', clan: 'Narukami' }],
        description:
          '[CONT](VC/RC): If you do not have another «Narukami» in the same column as this unit, this unit gets -2000 Power.',
        contModifiers: [{ stat: 'POWER', value: -2000 }],
      },
      {
        id: 'nk_brightlance_pump',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description: '[ACT](VC/RC): [Counter Blast (1)] This unit gets +1000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 1000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g2_djinn_of_the_lightning_flare',
    name: 'Djinn of the Lightning Flare',
    clan: 'Narukami',
    race: 'Demon',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_flare_no_atk_rg',
        type: 'CONT',
        zones: ['VC', 'RC'],
        description: '[CONT](VC/RC): This unit cannot attack a rear-guard.',
        contModifiers: [{ stat: 'CANNOT_ATTACK_RG', value: true }],
      },
      {
        id: 'nk_flare_vc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        description: '[AUTO](VC): When this unit attacks, this unit gets +4000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
      {
        id: 'nk_flare_rc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](RC): When this unit attacks, if you have a «Narukami» vanguard, this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g2_dragon_monk_ensei',
    name: 'Dragon Monk, Ensei',
    clan: 'Narukami',
    race: 'Human',
    grade: 2,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_ensei_draw',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'OTHER_ALLY_RG_CLAN_AT_LEAST', clan: 'Narukami', count: 4 }],
        description:
          '[AUTO](VC/RC): When this unit\'s attack hits a vanguard, if you have four or more other «Narukami» rear-guards, draw a card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'nk_g2_dragon_monk_kinkaku',
    name: 'Dragon Monk, Kinkaku',
    clan: 'Narukami',
    race: 'Demon',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_kinkaku_self_damage',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          '[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Narukami» vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the beginning of the end phase of that turn, choose a card from your damage zone, return it to your deck, and shuffle your deck.',
        effects: [{ type: 'SELF_DAMAGE_TEMP_FACEDOWN' }],
      },
    ],
  },
  {
    id: 'nk_g2_storm_bring_dragon',
    name: 'Storm Bring Dragon',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_storm_bring_search',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['VC', 'RC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          '[AUTO](VC/RC): [Counter Blast (1)] When this unit\'s attack hits a vanguard, you may pay the cost. If you do, look at up to five cards from the top of your deck, search for up to one grade 3 «Narukami» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.',
        effects: [{ type: 'LOOK_TOP_SEARCH_TO_HAND', count: 5, grade: 3, clan: 'Narukami' }],
      },
    ],
  },
  {
    id: 'nk_g2_thunder_spear_wielding_exorcist_knight',
    name: 'Thunder Spear Wielding Exorcist Knight',
    clan: 'Narukami',
    race: 'Human',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nk_thunder_spear_restraint',
        type: 'CONT',
        zones: ['VC', 'RC'],
        description: '[CONT](VC/RC): Restraint (This unit cannot attack).',
        contModifiers: [{ stat: 'RESTRAINT', value: true }],
      },
      {
        id: 'nk_thunder_spear_unlock',
        type: 'ACT',
        zones: ['VC', 'RC'],
        conditions: [
          { type: 'VG_CLAN', clan: 'Narukami' },
          { type: 'HAS_RESTRAINT' },
        ],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          '[ACT](VC/RC): [Counter Blast (1)] If you have a «Narukami» vanguard, this unit loses "Restraint" until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'REMOVE_RESTRAINT',
            value: true,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'nk_thunder_spear_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC/RC): When this unit attacks, if you have a «Narukami» vanguard, this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },

  // --- GRADE 3 ---
  {
    id: 'nk_g3_dragonic_kaiser_vermillion',
    name: 'Dragonic Kaiser Vermillion',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 3,
    basePower: 11000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_vermillion_lb4',
        type: 'ACT',
        zones: ['VC'],
        conditions: [{ type: 'DAMAGE_AT_LEAST', count: 4 }],
        costs: [{ type: 'COUNTER_BLAST', count: 3 }],
        description:
          '[ACT](VC) Limit Break 4: [Counter Blast (3)] Until end of turn, this unit gets +2000 Power, and "[CONT](VC): This unit battles every unit in your opponent\'s front row in one attack."',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_TURN',
          },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'ATTACK_ALL_FRONT_ROW',
            value: true,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'nk_vermillion_clan_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'HAS_NON_CLAN_UNIT', clan: 'Narukami' }],
        description:
          '[CONT](VC/RC): If you have a non-«Narukami» vanguard or rear-guard, this unit gets -2000 Power.',
        contModifiers: [{ stat: 'POWER', value: -2000 }],
      },
    ],
  },
  {
    id: 'nk_g3_dragonic_kaiser_vermillion_the_blood',
    name: 'Dragonic Kaiser Vermillion "THE BLOOD"',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 3,
    basePower: 11000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_the_blood_lb5',
        type: 'ACT',
        zones: ['VC'],
        conditions: [{ type: 'DAMAGE_AT_LEAST', count: 5 }],
        costs: [{ type: 'COUNTER_BLAST', count: 3 }],
        description:
          '[ACT](VC) Limit Break 5: [Counter Blast (3)] Until end of turn, this unit gets +5000 Power / +1 Critical, and "[CONT](VC): This unit battles all of your opponent\'s units in the front row in one attack."',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 5000,
            duration: 'UNTIL_END_OF_TURN',
          },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'CRITICAL',
            value: 1,
            duration: 'UNTIL_END_OF_TURN',
          },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'ATTACK_ALL_FRONT_ROW',
            value: true,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'nk_the_blood_crossride',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Dragonic Kaiser Vermillion' }],
        description:
          '[CONT](VC): If you have a card named "Dragonic Kaiser Vermillion" in your soul, this unit gets +2000 Power.',
        contModifiers: [{ stat: 'POWER', value: 2000 }],
      },
      {
        id: 'nk_the_blood_lord',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'HAS_NON_CLAN_UNIT', clan: 'Narukami' }],
        description:
          '[CONT](VC/RC): Lord (If you have a unit without a same clan as this unit, this unit cannot attack).',
        contModifiers: [{ stat: 'CANNOT_ATTACK', value: true }],
      },
    ],
  },
  {
    id: 'nk_g3_thunder_break_dragon',
    name: 'Thunder Break Dragon',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_thunder_break_lb4',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED_VG',
        zones: ['VC'],
        conditions: [{ type: 'DAMAGE_AT_LEAST', count: 4 }],
        description:
          '[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets +5000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 5000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
      {
        id: 'nk_thunder_break_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          '[AUTO]: [Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, choose one of your opponent\'s grade 2 or less rear-guards, and retire it.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, maxGrade: 2 }],
      },
    ],
  },
  {
    id: 'nk_g3_vajra_emperor_indra',
    name: 'Vajra Emperor, Indra',
    clan: 'Narukami',
    race: 'Noble',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_indra_crit',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          '[AUTO](VC): [Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets +1 Critical for each unit named "Vajra Emperor, Indra" on your (RC) until end of that battle.',
        effects: [
          {
            type: 'ADD_CRIT_PER_ALLY_RC_NAME',
            cardName: 'Vajra Emperor, Indra',
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_plasmabite_dragon',
    name: 'Plasmabite Dragon',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_plasmabite_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          '[AUTO](VC/RC): [Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_sealed_demon_dragon_dungaree',
    name: 'Sealed Demon Dragon, Dungaree',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 3,
    basePower: 11000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_dungaree_lb4',
        type: 'ACT',
        zones: ['VC'],
        conditions: [
          { type: 'DAMAGE_AT_LEAST', count: 4 },
          { type: 'ONCE_PER_TURN' },
        ],
        costs: [
          { type: 'COUNTER_BLAST', count: 1 },
          { type: 'PUT_BIND_TO_BOTTOM_OF_DECK', count: 1 },
        ],
        description:
          '[ACT](VC) Limit Break 4 (1/Turn): [Counter Blast (1) & Put a bound card on the bottom of your deck] Choose one of your opponent\'s rear-guards in the front row, and retire it.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, frontRowOnly: true }],
      },
      {
        id: 'nk_dungaree_seal_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'BIND_COUNT_EXACT', count: 0 }],
        description:
          '[CONT](VC/RC): If you do not have any cards in your bind zone, this unit gets -2000 Power.',
        contModifiers: [{ stat: 'POWER', value: -2000 }],
      },
      {
        id: 'nk_dungaree_bind_on_ride',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC'],
        description: '[AUTO]: When this unit is placed on (VC), bind two cards from the top of your deck.',
        effects: [{ type: 'BIND_TOP_DECK', count: 2 }],
      },
    ],
  },
  {
    id: 'nk_g3_black_celestial_maiden_kali',
    name: 'Black Celestial Maiden, Kali',
    clan: 'Narukami',
    race: 'Noble',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_kali_vc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        conditions: [{ type: 'MORE_RGS_THAN_OPPONENT' }],
        description:
          '[AUTO](VC): When this unit attacks, if the number of rear-guards you have is more than your opponent\'s, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
      {
        id: 'nk_kali_rc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'MORE_RGS_THAN_OPPONENT' }],
        description:
          '[AUTO](RC): When this unit attacks, if the number of rear-guards you have is more than your opponent\'s, this unit gets +1000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 1000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_breakthrough_dragon',
    name: 'Breakthrough Dragon',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_breakthrough_boosted',
        type: 'AUTO',
        trigger: 'UNIT_BOOSTED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'BOOSTER_IS_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](VC/RC): When this unit is boosted by a «Narukami», this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_demonic_dragon_berserker_vasuki',
    name: 'Demonic Dragon Berserker, Vasuki',
    clan: 'Narukami',
    race: 'Dragonman',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_vasuki_ride_buff',
        type: 'AUTO',
        trigger: 'ALLY_VG_PLACED',
        zones: ['RC'],
        conditions: [{ type: 'RODE_BY_CLAN_MIN_GRADE', clan: 'Narukami', minGrade: 3 }],
        description:
          '[AUTO](RC): When your grade 3 «Narukami» is placed on (VC), this unit gets +10000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 10000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_djinn_of_the_lightning_flash',
    name: 'Djinn of the Lightning Flash',
    clan: 'Narukami',
    race: 'Demon',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_flash_no_atk_rg',
        type: 'CONT',
        zones: ['VC', 'RC'],
        description: '[CONT](VC/RC): This unit cannot attack a rear-guard.',
        contModifiers: [{ stat: 'CANNOT_ATTACK_RG', value: true }],
      },
      {
        id: 'nk_flash_vc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        description: '[AUTO](VC): When this unit attacks, this unit gets +4000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
      {
        id: 'nk_flash_rc_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Narukami' }],
        description:
          '[AUTO](RC): When this unit attacks, if you have a «Narukami» vanguard, this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_dreadcharge_dragon',
    name: 'Dreadcharge Dragon',
    clan: 'Narukami',
    race: 'Thunder Dragon',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_dreadcharge_g3_call',
        type: 'AUTO',
        trigger: 'OTHER_ALLY_PLACED_ON_RC',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'PLACED_UNIT_CLAN_GRADE', clan: 'Narukami', grade: 3 }],
        description:
          '[AUTO](VC/RC): When another of your grade 3 «Narukami» is placed on (RC), this unit gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_lord_of_the_demonic_winds_vayu',
    name: 'Lord of the Demonic Winds, Vayu',
    clan: 'Narukami',
    race: 'Noble',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_vayu_power',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          '[AUTO](VC): [Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets +10000 Power for each unit named "Lord of the Demonic Winds, Vayu" on your (RC) until end of that battle.',
        effects: [
          {
            type: 'ADD_POWER_PER_ALLY_RC_NAME',
            cardName: 'Lord of the Demonic Winds, Vayu',
            powerPerUnit: 10000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'nk_g3_riot_general_gyras',
    name: 'Riot General, Gyras',
    clan: 'Narukami',
    race: 'Human',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'nk_gyras_sc1',
        type: 'AUTO',
        trigger: 'MAIN_PHASE_START',
        zones: ['VC'],
        description:
          '[AUTO](VC): At the beginning of your main phase, Soul Charge (1), and this unit gets +2000 Power until end of turn.',
        effects: [
          { type: 'SOUL_CHARGE', count: 1 },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'nk_gyras_megablast',
        type: 'ACT',
        zones: ['VC'],
        costs: [
          { type: 'SOUL_BLAST', count: 8 },
          { type: 'COUNTER_BLAST', count: 5 },
        ],
        description:
          '[ACT](VC): [Soul Blast (8) & Counter Blast (5)] Until end of turn, this unit gets "[AUTO](VC): When your «Narukami» attacks, put the top card of your deck into your drop zone. If a «Narukami» is put into your drop zone this way, the attacking unit gets +3000 Power / +1 Critical until end of that battle."',
        effects: [
          {
            type: 'GRANT_TEMP_ABILITY',
            duration: 'UNTIL_END_OF_TURN',
            ability: {
              id: 'nk_gyras_megablast_granted',
              type: 'AUTO',
              trigger: 'ALLY_UNIT_ATTACK_DECLARED',
              zones: ['VC'],
              conditions: [{ type: 'ATTACKER_IS_CLAN', clan: 'Narukami' }],
              description:
                '[AUTO](VC): When your «Narukami» attacks, mill 1; if it is «Narukami», the attacking unit gets +3000 Power / +1 Critical.',
              effects: [
                {
                  type: 'MILL_AND_BUFF_ATTACKER_IF_CLAN',
                  clan: 'Narukami',
                  power: 3000,
                  critical: 1,
                  duration: 'UNTIL_END_OF_BATTLE',
                },
              ],
            },
          },
        ],
      },
    ],
  },
];

// ==========================================
// SEASON 2 NARUKAMI DECK PRESETS
// ==========================================

export function getVermillionNarukamiDeck() {
  return {
    starter: 'nk_g0_lizard_soldier_saishin',
    deck: [
      // 16 Triggers
      ...repeat('nk_g0_malevolent_djinn', 4),
      ...repeat('nk_g0_yellow_gem_carbuncle', 4),
      ...repeat('nk_g0_old_dragon_mage', 4),
      ...repeat('nk_g0_demonic_dragon_nymph_seiobo', 4),
      // 14 Grade 1
      ...repeat('nk_g1_wyvern_guard_guld', 4),
      ...repeat('nk_g1_red_river_dragoon', 4),
      ...repeat('nk_g1_rising_phoenix', 3),
      ...repeat('nk_g1_photon_bomber_wyvern', 3),
      // 11 Grade 2
      ...repeat('nk_g2_dragonic_deathscythe', 4),
      ...repeat('nk_g2_demonic_dragon_berserker_garuda', 4),
      ...repeat('nk_g2_desert_gunner_shiden', 3),
      // 8 Grade 3
      ...repeat('nk_g3_dragonic_kaiser_vermillion', 4),
      ...repeat('nk_g3_thunder_break_dragon', 4),
    ],
  };
}

export function getTheBloodNarukamiDeck() {
  return {
    starter: 'nk_g0_spark_kid_dragoon',
    deck: [
      // 16 Triggers
      ...repeat('nk_g0_malevolent_djinn', 4),
      ...repeat('nk_g0_spark_edge_dracokid', 4),
      ...repeat('nk_g0_old_dragon_mage', 4),
      ...repeat('nk_g0_demonic_dragon_nymph_seiobo', 4),
      // 14 Grade 1
      ...repeat('nk_g1_wyvern_guard_guld', 4),
      ...repeat('nk_g1_red_river_dragoon', 4),
      ...repeat('nk_g1_dragon_monk_ginkaku', 3),
      ...repeat('nk_g1_rising_phoenix', 3),
      // 11 Grade 2
      ...repeat('nk_g2_dusty_plasma_dragon', 4),
      ...repeat('nk_g2_demonic_dragon_berserker_garuda', 4),
      ...repeat('nk_g2_thunderstorm_dragoon', 3),
      // 8 Grade 3
      ...repeat('nk_g3_dragonic_kaiser_vermillion_the_blood', 4),
      ...repeat('nk_g3_dragonic_kaiser_vermillion', 4),
    ],
  };
}

export function getThunderBreakNarukamiDeck() {
  return {
    starter: 'nk_g0_lizard_soldier_saishin',
    deck: [
      // 16 Triggers
      ...repeat('nk_g0_yellow_gem_carbuncle', 4),
      ...repeat('nk_g0_old_dragon_mage', 4),
      ...repeat('nk_g0_zephyr_kid_hayate', 4),
      ...repeat('nk_g0_demonic_dragon_nymph_seiobo', 4),
      // 14 Grade 1
      ...repeat('nk_g1_red_river_dragoon', 4),
      ...repeat('nk_g1_lizard_soldier_riki', 3),
      ...repeat('nk_g1_lightning_of_hope_helena', 3),
      ...repeat('nk_g1_dragon_dancer_rairai', 2),
      ...repeat('nk_g1_wyvern_supply_unit', 2),
      // 11 Grade 2
      ...repeat('nk_g2_thunderstorm_dragoon', 4),
      ...repeat('nk_g2_shieldblade_dragoon', 4),
      ...repeat('nk_g2_brightjet_dragon', 3),
      // 8 Grade 3
      ...repeat('nk_g3_thunder_break_dragon', 4),
      ...repeat('nk_g3_plasmabite_dragon', 4),
    ],
  };
}

export function getIndraNarukamiDeck() {
  return {
    starter: 'nk_g0_spark_kid_dragoon',
    deck: [
      // 16 Triggers
      ...repeat('nk_g0_malevolent_djinn', 4),
      ...repeat('nk_g0_yellow_gem_carbuncle', 4),
      ...repeat('nk_g0_dragon_dancer_catharina', 4),
      ...repeat('nk_g0_demonic_dragon_nymph_seiobo', 4),
      // 14 Grade 1
      ...repeat('nk_g1_wyvern_guard_guld', 4),
      ...repeat('nk_g1_desert_gunner_raien', 4),
      ...repeat('nk_g1_photon_bomber_wyvern', 3),
      ...repeat('nk_g1_red_river_dragoon', 3),
      // 11 Grade 2
      ...repeat('nk_g2_hex_cannon_wyvern', 4),
      ...repeat('nk_g2_desert_gunner_shiden', 4),
      ...repeat('nk_g2_demonic_dragon_berserker_garuda', 3),
      // 8 Grade 3
      ...repeat('nk_g3_vajra_emperor_indra', 4),
      ...repeat('nk_g3_dragonic_kaiser_vermillion', 4),
    ],
  };
}

export function getDungareeNarukamiDeck() {
  return {
    starter: 'nk_g0_exorcist_mage_koh_koh',
    deck: [
      // 16 Triggers
      ...repeat('nk_g0_malevolent_djinn', 4),
      ...repeat('nk_g0_spark_edge_dracokid', 4),
      ...repeat('nk_g0_mischievous_girl_kyon_she', 4),
      ...repeat('nk_g0_demonic_dragon_nymph_seiobo', 4),
      // 14 Grade 1
      ...repeat('nk_g1_wyvern_guard_guld', 4),
      ...repeat('nk_g1_exorcist_mage_roh_roh', 4),
      ...repeat('nk_g1_exorcist_demonic_dragon_indigo', 3),
      ...repeat('nk_g1_lightning_sword_wielding_exorcist_knight', 3),
      // 11 Grade 2
      ...repeat('nk_g2_thunder_spear_wielding_exorcist_knight', 4),
      ...repeat('nk_g2_dragon_monk_kinkaku', 4),
      ...repeat('nk_g2_storm_bring_dragon', 3),
      // 8 Grade 3
      ...repeat('nk_g3_sealed_demon_dragon_dungaree', 4),
      ...repeat('nk_g3_black_celestial_maiden_kali', 4),
    ],
  };
}

export function getGyrasVayuNarukamiDeck() {
  return {
    starter: 'nk_g0_deity_sealing_kid_soh_koh',
    deck: [
      // 16 Triggers
      ...repeat('nk_g0_malevolent_djinn', 4),
      ...repeat('nk_g0_exorcist_mage_lin_lin', 4),
      ...repeat('nk_g0_old_dragon_mage', 4),
      ...repeat('nk_g0_demonic_dragon_nymph_seiobo', 4),
      // 14 Grade 1
      ...repeat('nk_g1_wyvern_guard_guld', 4),
      ...repeat('nk_g1_stealth_fighter', 4),
      ...repeat('nk_g1_lizard_soldier_yowsh', 3),
      ...repeat('nk_g1_djinn_of_the_lightning_spark', 3),
      // 11 Grade 2
      ...repeat('nk_g2_brightlance_dragoon', 4),
      ...repeat('nk_g2_dragon_monk_ensei', 4),
      ...repeat('nk_g2_djinn_of_the_lightning_flare', 3),
      // 8 Grade 3
      ...repeat('nk_g3_riot_general_gyras', 4),
      ...repeat('nk_g3_lord_of_the_demonic_winds_vayu', 4),
    ],
  };
}

export const NARUKAMI_SEASON2_PRESETS: DeckPreset[] = [
  {
    id: 'nk_vermillion',
    name: 'Dragonic Kaiser Vermillion',
    clan: 'Narukami',
    coverCardId: 'nk_g3_dragonic_kaiser_vermillion',
    subtitle: 'Season 2 Asia Circuit • LB4 Front-Row Sweep & Garuda Unflip',
    getDeck: getVermillionNarukamiDeck,
  },
  {
    id: 'nk_the_blood',
    name: 'Vermillion "THE BLOOD"',
    clan: 'Narukami',
    coverCardId: 'nk_g3_dragonic_kaiser_vermillion_the_blood',
    subtitle: 'Season 2 Finals • 13k Crossride LB5 +1 Crit Front-Row Sweep',
    getDeck: getTheBloodNarukamiDeck,
  },
  {
    id: 'nk_dungaree',
    name: 'Sealed Demon Dragon, Dungaree',
    clan: 'Narukami',
    coverCardId: 'nk_g3_sealed_demon_dragon_dungaree',
    subtitle: 'Season 2 BT08/BT09 • Bind-Zone Front-Row Retire & Exorcists',
    getDeck: getDungareeNarukamiDeck,
  },
  {
    id: 'nk_thunder_break',
    name: 'Resonance of Thunder Dragon',
    clan: 'Narukami',
    coverCardId: 'nk_g3_thunder_break_dragon',
    subtitle: 'Season 2 TD06 • Thunder Break Dragon LB4 & Retire',
    getDeck: getThunderBreakNarukamiDeck,
  },
  {
    id: 'nk_vajra_indra',
    name: 'Vajra Emperor, Indra',
    clan: 'Narukami',
    coverCardId: 'nk_g3_vajra_emperor_indra',
    subtitle: 'Season 2 BT06 • Multi-Critical Pressure & Intercept Lock',
    getDeck: getIndraNarukamiDeck,
  },
  {
    id: 'nk_gyras_vayu',
    name: 'Riot General, Gyras & Vayu',
    clan: 'Narukami',
    coverCardId: 'nk_g3_riot_general_gyras',
    subtitle: 'Season 2 BT06/BT09 • Megablast +3k/+1 Crit & Vayu Surge',
    getDeck: getGyrasVayuNarukamiDeck,
  },
];
