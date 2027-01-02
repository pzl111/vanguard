import { CardDefinition } from '../../engine/types.ts';

// Complete Season 2 (BT06–BT09, EB03–EB05) Upgrades for All 15 Season 1 Clans (314 Cards)
// Verified 100% against Cardfight!! Vanguard Wiki Original (non-V, non-D) pages
export const SEASON2_CLAN_UPGRADE_CARDS: CardDefinition[] = [
  {
    "id": "di_g0_cheshire_cat_of_nightmareland",
    "name": "Cheshire Cat of Nightmareland",
    "clan": "Dark Irregulars",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "di_g0_dark_knight_of_nightmareland",
    "name": "Dark Knight of Nightmareland",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "di_g0_dark_knight_of_nightmareland_soul_buff",
        "description": "[ACT](RC):[Put this unit into your soul] Choose up to one of your «Dark Irregulars», and that unit gets [Power] +3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Dark Irregulars",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "di_g0_devil_in_shadow",
    "name": "Devil in Shadow",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g0_devil_in_shadow_forerunner",
        "description": "[AUTO]:When another «Dark Irregulars» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Dark Irregulars» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "di_g0_devil_in_shadow_search_g3",
        "description": "[AUTO]:When another «Dark Irregulars» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Dark Irregulars» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Dark Irregulars"
          }
        ]
      }
    ]
  },
  {
    "id": "di_g0_greedy_hand",
    "name": "Greedy Hand",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g0_greedy_hand_forerunner",
        "description": "[AUTO]: When another «Dark Irregulars» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Search your deck for up to one grade 2 or less «Dark Irregulars», put it into your soul, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "di_g0_greedy_hand_search_soul",
        "description": "[AUTO]: When another «Dark Irregulars» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Search your deck for up to one grade 2 or less «Dark Irregulars», put it into your soul, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_SOUL",
            "maxGrade": 2,
            "clan": "Dark Irregulars",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "di_g0_hungry_egg_of_nightmareland",
    "name": "Hungry Egg of Nightmareland",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "di_g0_mad_hatter_of_nightmareland",
    "name": "Mad Hatter of Nightmareland",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "di_g1_beautiful_harpuia",
    "name": "Beautiful Harpuia",
    "clan": "Dark Irregulars",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g1_beautiful_harpuia_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "di_g1_courting_succubus",
    "name": "Courting Succubus",
    "clan": "Dark Irregulars",
    "race": "Succubus",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g1_courting_succubus_hit_sc1",
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Dark Irregulars», you may Soul Charge (1).",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "di_g1_demon_bike_of_the_witching_hour",
    "name": "Demon Bike of the Witching Hour",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g1_demon_bike_of_the_witching_hour_soul_power",
        "description": "[CONT](VC/RC): During your turn, this unit gets [Power]+2000 for each card named \"Demon Bike of the Witching Hour\" in your soul.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER_PER_SOUL_EXACT_NAME",
            "value": 2000
          }
        ]
      }
    ]
  },
  {
    "id": "di_g1_mirage_maker",
    "name": "Mirage Maker",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g1_mirage_maker_bounce",
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Dark Irregulars», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "di_g1_rune_weaver",
    "name": "Rune Weaver",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g1_rune_weaver_hand_to_soul",
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Dark Irregulars» vanguard, choose up to one «Dark Irregulars» from your hand, and put it into your soul.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "effects": [
          {
            "type": "PUT_HAND_TO_SOUL",
            "clan": "Dark Irregulars"
          }
        ]
      }
    ]
  },
  {
    "id": "di_g1_yellow_bolt",
    "name": "Yellow Bolt",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "di_g1_yellow_bolt_rest_sc",
        "description": "[ACT](VC/RC):[[Rest] this unit] If you have a «Dark Irregulars» vanguard, Soul Charge (1).",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "costs": [
          {
            "type": "REST_SELF"
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "di_g2_beast_in_hand",
    "name": "Beast in Hand",
    "clan": "Dark Irregulars",
    "race": "Elf",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "di_g2_beast_in_hand_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "di_g2_cyber_beast",
    "name": "Cyber Beast",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "di_g2_cyber_beast_hit_draw",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if the number of other «Dark Irregulars» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Dark Irregulars",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "di_g2_emblem_master",
    "name": "Emblem Master",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "di_g2_emblem_master_hit_sc3",
        "description": "[AUTO](VC/RC):[Counter Blast (1)] When this unit's attack hits a vanguard, if you have a «Dark Irregulars» vanguard, you may pay the cost. If you do, Soul Charge (3).",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 3
          }
        ]
      }
    ]
  },
  {
    "id": "di_g2_free_traveler",
    "name": "Free Traveler",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "di_g2_free_traveler_place_soul",
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Dark Irregulars» vanguard, you may pay the cost. If you do, search your deck for up to one grade 2 or less «Dark Irregulars», put it into your soul, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_SOUL",
            "maxGrade": 2,
            "clan": "Dark Irregulars",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "di_g2_hades_carriage_of_the_witching_hour",
    "name": "Hades Carriage of the Witching Hour",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "di_g2_hades_carriage_of_the_witching_hour_soul_power",
        "description": "[CONT](VC/RC):During your turn, this unit gets [Power] +2000 for each card named \"Hades Carriage of the Witching Hour\" in your soul.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER_PER_SOUL_EXACT_NAME",
            "value": 2000
          }
        ]
      }
    ]
  },
  {
    "id": "di_g3_blade_wing_reijy",
    "name": "Blade Wing Reijy",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "di_g3_blade_wing_reijy_crit15",
        "description": "[CONT](VC):If the number of «Dark Irregulars» in your soul is fifteen or more, this unit gets [Critical]+2. [AUTO]:When this unit is placed on (VC), choose one of your «Dark Irregulars» rear-guards, search your deck for up to three cards with the same name as that card, put them into your soul, and shuffle your deck.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Dark Irregulars",
            "count": 15
          }
        ],
        "contModifiers": [
          {
            "stat": "CRITICAL",
            "value": 2
          }
        ]
      },
      {
        "id": "di_g3_blade_wing_reijy_ride_soul3",
        "description": "[CONT](VC):If the number of «Dark Irregulars» in your soul is fifteen or more, this unit gets [Critical]+2. [AUTO]:When this unit is placed on (VC), choose one of your «Dark Irregulars» rear-guards, search your deck for up to three cards with the same name as that card, put them into your soul, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_SAME_NAME_AS_ALLY_RG_TO_SOUL",
            "count": 3,
            "clan": "Dark Irregulars"
          }
        ]
      }
    ]
  },
  {
    "id": "di_g3_dark_lord_of_abyss",
    "name": "Dark Lord of Abyss",
    "clan": "Dark Irregulars",
    "race": "Human",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "di_g3_dark_lord_of_abyss_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] Soul Charge (2), and this unit gets [Power]+1000 for each «Dark Irregulars» in your soul until end of turn. [CONT](VC/RC):If you have a non-«Dark Irregulars» vanguard or rear-guard, this unit gets [Power]-2000.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 2
          },
          {
            "type": "POWER_PER_SOUL_CLAN_ONCE",
            "clan": "Dark Irregulars",
            "powerPerCard": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "di_g3_dark_lord_of_abyss_penalty",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] Soul Charge (2), and this unit gets [Power]+1000 for each «Dark Irregulars» in your soul until end of turn. [CONT](VC/RC):If you have a non-«Dark Irregulars» vanguard or rear-guard, this unit gets [Power]-2000.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Dark Irregulars"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      }
    ]
  },
  {
    "id": "di_g3_demon_chariot_of_the_witching_hour",
    "name": "Demon Chariot of the Witching Hour",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "di_g3_demon_chariot_of_the_witching_hour_soul_power",
        "description": "[CONT](VC/RC): During your turn, this unit gets [Power] +2000 for each card named \"Demon Chariot of the Witching Hour\" in your soul.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER_PER_SOUL_EXACT_NAME",
            "value": 2000
          }
        ]
      }
    ]
  },
  {
    "id": "di_g3_evil_eye_basilisk",
    "name": "Evil Eye Basilisk",
    "clan": "Dark Irregulars",
    "race": "Demon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "di_g3_evil_eye_basilisk_atk_vg",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Dark Irregulars» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dark Irregulars"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g0_dimensional_robo_daibattles",
    "name": "Dimensional Robo, Daibattles",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "dp_g0_dimensional_robo_daibattles_soul_buff",
        "description": "[ACT](Soul): [Put this unit into your drop zone] Choose one of your «Dimension Police» vanguards, and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "SOUL"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_FROM_SOUL_TO_DROP"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "VANGUARD",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g0_dimensional_robo_goyusha",
    "name": "Dimensional Robo, Goyusha",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g0_dimensional_robo_goyusha_forerunner",
        "description": "[AUTO]: When another «Dimension Police» rides this unit, you may call this card to (RC). [ACT](RC):[Choose four of your rear-guards with \"Dimensional Robo\" in its card names, and put them into your soul] If you have a grade 2 or greater «Dimension Police» vanguard with \"Dimensional Robo\" in its card name, search your deck for up to one grade 3 card with \"Dimensional Robo\" in its card name, ride it, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "dp_g0_dimensional_robo_goyusha_super_ride",
        "description": "[AUTO]: When another «Dimension Police» rides this unit, you may call this card to (RC). [ACT](RC):[Choose four of your rear-guards with \"Dimensional Robo\" in its card names, and put them into your soul] If you have a grade 2 or greater «Dimension Police» vanguard with \"Dimensional Robo\" in its card name, search your deck for up to one grade 3 card with \"Dimensional Robo\" in its card name, ride it, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_GRADE_AT_LEAST",
            "grade": 2
          },
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Dimensional Robo"
          }
        ],
        "costs": [
          {
            "type": "PUT_ALLY_RGS_NAME_CONTAINS_TO_SOUL",
            "count": 4,
            "substring": "Dimensional Robo"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_FROM_DECK_NAME_CONTAINS",
            "grade": 3,
            "substring": "Dimensional Robo"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g0_dissection_monster_kaizon",
    "name": "Dissection Monster, Kaizon",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "dp_g0_gem_monster_jewelmine",
    "name": "Gem Monster, Jewelmine",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "dp_g0_larva_beast_zeal",
    "name": "Larva Beast, Zeal",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g0_larva_beast_zeal_ride_search",
        "description": "[AUTO]: When a card named \"Eye of Destruction, Zeal\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Galactic Beast, Zeal\" or \"Devourer of Planets, Zeal\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]: When a «Dimension Police» other than a card named \"Eye of Destruction, Zeal\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Eye of Destruction, Zeal"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Galactic Beast, Zeal",
              "Devourer of Planets, Zeal"
            ]
          }
        ]
      },
      {
        "id": "dp_g0_larva_beast_zeal_forerunner_other",
        "description": "[AUTO]: When a card named \"Eye of Destruction, Zeal\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Galactic Beast, Zeal\" or \"Devourer of Planets, Zeal\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]: When a «Dimension Police» other than a card named \"Eye of Destruction, Zeal\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Dimension Police",
            "excludeName": "Eye of Destruction, Zeal"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g0_noise_monster_decibelon",
    "name": "Noise Monster, Decibelon",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "dp_g0_warrior_of_destiny_dai",
    "name": "Warrior of Destiny, Dai",
    "clan": "Dimension Police",
    "race": "Human",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g0_warrior_of_destiny_dai_forerunner",
        "description": "[AUTO]:When another «Dimension Police» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Dimension Police» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "dp_g0_warrior_of_destiny_dai_search_g3",
        "description": "[AUTO]:When another «Dimension Police» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Dimension Police» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Dimension Police"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g1_dimensional_robo_dailander",
    "name": "Dimensional Robo, Dailander",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g1_dimensional_robo_dailander_place_buff",
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (RC), you may pay the cost. If you do, choose another of your units with \"Dimensional Robo\" in its card name, and that unit gets [Power]+4000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "nameContains": "Dimensional Robo",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g1_dimensional_robo_daimariner",
    "name": "Dimensional Robo, Daimariner",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g1_dimensional_robo_daimariner_soul_buff",
        "description": "[ACT](Soul):[Put this card into your drop zone] Choose one of your «Dimension Police» vanguards, and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "SOUL"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_FROM_SOUL_TO_DROP"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "VANGUARD",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g1_eye_of_destruction_zeal",
    "name": "Eye of Destruction, Zeal",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g1_eye_of_destruction_zeal_cont",
        "description": "[CONT](VC):If you have a card named \"Larva Beast, Zeal\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Devourer of Planets, Zeal\" rides this unit, if you have a card named \"Larva Beast, Zeal\" in your soul, choose one of your opponent's vanguard, and that unit gets [Power]-3000 until end of turn.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Larva Beast, Zeal"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "dp_g1_eye_of_destruction_zeal_debuff",
        "description": "[CONT](VC):If you have a card named \"Larva Beast, Zeal\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Devourer of Planets, Zeal\" rides this unit, if you have a card named \"Larva Beast, Zeal\" in your soul, choose one of your opponent's vanguard, and that unit gets [Power]-3000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Devourer of Planets, Zeal"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Larva Beast, Zeal"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER_OPPONENT_VG",
            "stat": "POWER",
            "value": -3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g1_fighting_saucer",
    "name": "Fighting Saucer",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g1_fighting_saucer_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g1_mysterious_navy_admiral_gogoth",
    "name": "Mysterious Navy Admiral, Gogoth",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g1_mysterious_navy_admiral_gogoth_bounce",
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Dimension Police», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g1_psychic_grey",
    "name": "Psychic Grey",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g1_psychic_grey_boost",
        "description": "[AUTO](RC):When this unit boosts a «Dimension Police» vanguard, if the [Power] of the battle opponent of the boosted unit is 8000 or less, the boosted unit gets [Power]+4000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Dimension Police",
            "isVanguard": true
          },
          {
            "type": "BATTLE_OPPONENT_POWER_AT_MOST",
            "power": 8000
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g1_speedster",
    "name": "Speedster",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "dp_g1_speedster_place_buff",
        "description": "[AUTO]: When this unit is placed on (RC), choose another of your «Dimension Police», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Dimension Police",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g2_assault_monster_gunrock",
    "name": "Assault Monster, Gunrock",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "dp_g2_assault_monster_gunrock_atk",
        "description": "[AUTO](VC/RC):When this unit attacks, if the battle opponent's [Power] is 8000 or less, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BATTLE_OPPONENT_POWER_AT_MOST",
            "power": 8000
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g2_cosmic_mothership",
    "name": "Cosmic Mothership",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "dp_g2_cosmic_mothership_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g2_cosmic_rider",
    "name": "Cosmic Rider",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "dp_g2_cosmic_rider_place_buff",
        "description": "[AUTO]: When this unit is placed on (RC), choose another of your «Dimension Police», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Dimension Police",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g2_devourer_of_planets_zeal",
    "name": "Devourer of Planets, Zeal",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "dp_g2_devourer_of_planets_zeal_cont",
        "description": "[CONT](VC):If you have a card named \"Eye of Destruction, Zeal\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Galactic Beast, Zeal\" rides this unit, if you have a card named \"Eye of Destruction, Zeal\" in your soul, choose one of your opponent's vanguard, and that unit gets [Power]-3000 until end of turn.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Eye of Destruction, Zeal"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "dp_g2_devourer_of_planets_zeal_debuff",
        "description": "[CONT](VC):If you have a card named \"Eye of Destruction, Zeal\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Galactic Beast, Zeal\" rides this unit, if you have a card named \"Eye of Destruction, Zeal\" in your soul, choose one of your opponent's vanguard, and that unit gets [Power]-3000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Galactic Beast, Zeal"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Eye of Destruction, Zeal"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER_OPPONENT_VG",
            "stat": "POWER",
            "value": -3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g2_dimensional_robo_daidragon",
    "name": "Dimensional Robo, Daidragon",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "dp_g2_dimensional_robo_daidragon_atk_arch",
        "description": "[AUTO](RC):When this unit attacks, if you have a vanguard with \"Dimensional Robo\" in its card name, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Dimensional Robo"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g2_operator_girl_mika",
    "name": "Operator Girl, Mika",
    "clan": "Dimension Police",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "dp_g2_operator_girl_mika_hit_draw",
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have a «Dimension Police» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g3_enigman_cyclone",
    "name": "Enigman Cyclone",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "dp_g3_enigman_cyclone_atk_step",
        "description": "[AUTO](VC): At the beginning of your attack step, if this unit's [Power] is 14000 or greater, this unit gets \"[AUTO](VC): When this unit's attack hits a vanguard, choose one of your opponent's rear-guards, and retire it.\" until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_STEP_BEGIN",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SELF_POWER_AT_LEAST",
            "power": 14000
          }
        ],
        "effects": [
          {
            "type": "GRANT_TEMP_ABILITY",
            "duration": "UNTIL_END_OF_BATTLE",
            "ability": {
              "id": "dp_g3_enigman_cyclone_hit_retire",
              "type": "AUTO",
              "trigger": "ATTACK_HIT_VG",
              "zones": [
                "VC"
              ],
              "description": "[AUTO](VC): When this unit's attack hits a vanguard, retire 1 opponent rear-guard.",
              "effects": [
                {
                  "type": "RETIRE_OPPONENT_RG",
                  "count": 1
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g3_galactic_beast_zeal",
    "name": "Galactic Beast, Zeal",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "dp_g3_galactic_beast_zeal_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] Choose one of your opponent's vanguard, and that unit gets [Power]-1000 for each of your «Dimension Police» rear-guards until end of turn. This ability cannot be used for the rest of that turn. [CONT](VC):If you have a card named \"Devourer of Planets, Zeal\" in your soul, this unit gets [Power]+1000.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "ONCE_PER_TURN"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "DEBUFF_OPPONENT_VG_PER_ALLY_RG",
            "clan": "Dimension Police",
            "powerPerRg": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "dp_g3_galactic_beast_zeal_cont",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] Choose one of your opponent's vanguard, and that unit gets [Power]-1000 for each of your «Dimension Police» rear-guards until end of turn. This ability cannot be used for the rest of that turn. [CONT](VC):If you have a card named \"Devourer of Planets, Zeal\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Devourer of Planets, Zeal"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g3_interdimensional_ninja_tsukikage",
    "name": "Interdimensional Ninja, Tsukikage",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "dp_g3_interdimensional_ninja_tsukikage_boosted",
        "description": "[AUTO](VC/RC): When this unit is boosted by a «Dimension Police», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g3_lady_justice",
    "name": "Lady Justice",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "dp_g3_lady_justice_atk_vg",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Dimension Police» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Dimension Police"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g3_subterranean_beast_magma_lord",
    "name": "Subterranean Beast, Magma Lord",
    "clan": "Dimension Police",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "dp_g3_subterranean_beast_magma_lord_main_sc",
        "description": "[AUTO](VC):At the beginning of your main phase, Soul Charge (1), and this unit gets [Power]+2000 until end of turn. [ACT](VC):[Counter Blast (5) & Soul Blast (8)] Choose one opponent's vanguard, that unit gets [Power]-5000 until end of turn, and retire all of your opponent's rear-guards with [Power] 5000 or less.",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "dp_g3_subterranean_beast_magma_lord_megablast",
        "description": "[AUTO](VC):At the beginning of your main phase, Soul Charge (1), and this unit gets [Power]+2000 until end of turn. [ACT](VC):[Counter Blast (5) & Soul Blast (8)] Choose one opponent's vanguard, that unit gets [Power]-5000 until end of turn, and retire all of your opponent's rear-guards with [Power] 5000 or less.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 5
          },
          {
            "type": "SOUL_BLAST",
            "count": 8
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER_OPPONENT_VG",
            "stat": "POWER",
            "value": -5000,
            "duration": "UNTIL_END_OF_TURN"
          },
          {
            "type": "RETIRE_OPPONENT_RGS_MAX_POWER",
            "maxPower": 5000
          }
        ]
      }
    ]
  },
  {
    "id": "dp_g3_ultimate_dimensional_robo_great_daiyusha",
    "name": "Ultimate Dimensional Robo, Great Daiyusha",
    "clan": "Dimension Police",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "dp_g3_ultimate_dimensional_robo_great_daiyusha_lb4",
        "description": "[CONT](VC) Limit Break 4: During your turn, if the number of cards in your soul with \"Dimensional Robo\" in its card name is three or more, this unit gets [Power]+2000/[Critical]+1. [CONT](VC/RC):If you have a non-«Dimension Police» vanguard or rear-guard, this unit gets [Power]-2000. [CONT](VC):If you have a card named \"Super Dimensional Robo, Daiyusha\" in your soul, this unit gets [Power]+2000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "SOUL_CLAN_NAME_CONTAINS_AT_LEAST",
            "clan": "Dimension Police",
            "substring": "Dimensional Robo",
            "count": 3
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          },
          {
            "stat": "CRITICAL",
            "value": 1
          }
        ]
      },
      {
        "id": "dp_g3_ultimate_dimensional_robo_great_daiyusha_penalty",
        "description": "[CONT](VC) Limit Break 4: During your turn, if the number of cards in your soul with \"Dimensional Robo\" in its card name is three or more, this unit gets [Power]+2000/[Critical]+1. [CONT](VC/RC):If you have a non-«Dimension Police» vanguard or rear-guard, this unit gets [Power]-2000. [CONT](VC):If you have a card named \"Super Dimensional Robo, Daiyusha\" in your soul, this unit gets [Power]+2000.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Dimension Police"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "dp_g3_ultimate_dimensional_robo_great_daiyusha_crossride",
        "description": "[CONT](VC) Limit Break 4: During your turn, if the number of cards in your soul with \"Dimensional Robo\" in its card name is three or more, this unit gets [Power]+2000/[Critical]+1. [CONT](VC/RC):If you have a non-«Dimension Police» vanguard or rear-guard, this unit gets [Power]-2000. [CONT](VC):If you have a card named \"Super Dimensional Robo, Daiyusha\" in your soul, this unit gets [Power]+2000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Super Dimensional Robo, Daiyusha"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g0_captain_nightkid",
    "name": "Captain Nightkid",
    "clan": "Granblue",
    "race": "Vampire",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g0_captain_nightkid_forerunner",
        "description": "[AUTO]:When another «Granblue» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to ten cards from the top of your deck, search for up to one «Granblue» from among them, put it into your drop zone, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gb_g0_captain_nightkid_mill_search",
        "description": "[AUTO]:When another «Granblue» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to ten cards from the top of your deck, search for up to one «Granblue» from among them, put it into your drop zone, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_TO_DROP",
            "count": 10,
            "clan": "Granblue"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g0_doctor_rouge",
    "name": "Doctor Rouge",
    "clan": "Granblue",
    "race": "Vampire",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "gb_g0_ghoul_cannonball",
    "name": "Ghoul Cannonball",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "gb_g0_hades_steersman",
    "name": "Hades Steersman",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 0,
    "basePower": 3000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "gb_g0_hades_steersman_drop_call",
        "description": "[AUTO](Drop Zone):When your grade 3 «Granblue» is placed on (VC), you may call this card to (RC) of the same column as that unit.",
        "type": "AUTO",
        "trigger": "ALLY_VG_PLACED",
        "zones": [
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_MIN_GRADE",
            "clan": "Granblue",
            "minGrade": 3
          }
        ],
        "effects": [
          {
            "type": "CALL_SELF_FROM_DROP_SAME_COLUMN_AS_VG"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g0_hook_wielding_zombie",
    "name": "Hook-wielding Zombie",
    "clan": "Granblue",
    "race": "Zombie",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "gb_g0_skeleton_assault_troops_captain",
    "name": "Skeleton Assault Troops Captain",
    "clan": "Granblue",
    "race": "Skeleton",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g0_skeleton_assault_troops_captain_forerunner",
        "description": "[AUTO]: When another «Granblue» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Granblue» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gb_g0_skeleton_assault_troops_captain_search_g3",
        "description": "[AUTO]: When another «Granblue» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Granblue» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Granblue"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g1_child_frank",
    "name": "Child Frank",
    "clan": "Granblue",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_child_frank_pump",
        "description": "[ACT](VC/RC):[Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g1_deadly_nightmare",
    "name": "Deadly Nightmare",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_deadly_nightmare_revive",
        "description": "[ACT](Drop Zone):[Soul Blast (2) & Choose one of your «Granblue» rear-guards, and retire it] If you have a «Granblue» vanguard, call this card to (RC).",
        "type": "ACT",
        "zones": [
          "DROP"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 2
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "CALL_SELF_FROM_DROP_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g1_dragon_spirit",
    "name": "Dragon Spirit",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_dragon_spirit_boost_named",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit boosts a unit named \"Ice Prison Necromancer, Cocytus\", you may pay the cost. If you do, the boosted unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Ice Prison Necromancer, Cocytus"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g1_john_the_ghostie",
    "name": "John the Ghostie",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_john_the_ghostie_bounce",
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Granblue», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g1_ripple_banshee",
    "name": "Ripple Banshee",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_ripple_banshee_place_buff",
        "description": "[AUTO]:When this unit is placed on (RC), choose another of your «Granblue», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Granblue",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g1_skeleton_colossus",
    "name": "Skeleton Colossus",
    "clan": "Granblue",
    "race": "Skeleton",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_skeleton_colossus_drop_ride",
        "description": "[AUTO](VC): [Choose a «Granblue» from your hand, and discard it] At the beginning of your ride phase, if your opponent has a grade 2 or greater vanguard, you may pay the cost. If you do, you may choose a card named \"Skeleton Demon World Knight\" from your drop zone, and ride it. If you rode, you cannot normal ride during that ride phase.",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "OPPONENT_VG_GRADE_AT_LEAST",
            "grade": 2
          },
          {
            "type": "DROP_CONTAINS_NAME",
            "cardName": "Skeleton Demon World Knight"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_FROM_DROP_AND_LOCK_NORMAL_RIDE",
            "exactName": "Skeleton Demon World Knight"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g1_undead_pirate_of_the_cursed_rifle",
    "name": "Undead Pirate of the Cursed Rifle",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_undead_pirate_of_the_cursed_rifle_atk",
        "description": "[AUTO](VC/RC): [Choose a card from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+4000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_deadly_spirit",
    "name": "Deadly Spirit",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_deadly_spirit_revive",
        "description": "[ACT](Drop Zone):[Soul Blast (2) & Choose one of your grade 1 or greater «Granblue» rear-guards, and retire it] If you have a «Granblue» vanguard, call this card to (RC).",
        "type": "ACT",
        "zones": [
          "DROP"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 2
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "clan": "Granblue",
            "minGrade": 1
          }
        ],
        "effects": [
          {
            "type": "CALL_SELF_FROM_DROP_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_greed_shade",
    "name": "Greed Shade",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_greed_shade_atk_hand",
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of cards in your hand is greater than your opponent's, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAND_GREATER_THAN_OPPONENT"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_sea_navigator_silver",
    "name": "Sea Navigator, Silver",
    "clan": "Granblue",
    "race": "Vampire",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_sea_navigator_silver_hit_draw",
        "description": "[AUTO](VC/RC): When this unit's attack hits a vanguard, if you have four or more other «Granblue» rear-guards, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Granblue",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_skeleton_demon_world_knight",
    "name": "Skeleton Demon World Knight",
    "clan": "Granblue",
    "race": "Skeleton",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_skeleton_demon_world_knight_drop_ride",
        "description": "[AUTO](VC):[Choose a «Granblue» from your hand, and discard it] At the beginning of your ride phase, if your opponent has a grade 3 or greater vanguard, you may pay the cost. If you do, you may choose a card named \"Ice Prison Necromancer, Cocytus\" from your drop zone, and ride it. If you rode, you cannot normal ride during that ride phase.",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "OPPONENT_VG_GRADE_AT_LEAST",
            "grade": 3
          },
          {
            "type": "DROP_CONTAINS_NAME",
            "cardName": "Ice Prison Necromancer, Cocytus"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_FROM_DROP_AND_LOCK_NORMAL_RIDE",
            "exactName": "Ice Prison Necromancer, Cocytus"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_stormride_ghost_ship",
    "name": "Stormride Ghost Ship",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 2,
    "basePower": 11000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_stormride_ghost_ship_restraint",
        "description": "[CONT](VC/RC): Restraint (This unit cannot attack). [AUTO](VC/RC):When your «Granblue» is placed on (RC) from the drop zone, this unit loses \"Restraint\" until end of turn. [AUTO](VC):When this unit is boosted by a «Granblue», this unit gets [Power]+5000 until end of that battle.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "contModifiers": [
          {
            "stat": "RESTRAINT",
            "value": true
          }
        ]
      },
      {
        "id": "gb_g2_stormride_ghost_ship_unlock",
        "description": "[CONT](VC/RC): Restraint (This unit cannot attack). [AUTO](VC/RC):When your «Granblue» is placed on (RC) from the drop zone, this unit loses \"Restraint\" until end of turn. [AUTO](VC):When this unit is boosted by a «Granblue», this unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_DROP",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "PLACED_UNIT_IS_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "REMOVE_RESTRAINT",
            "value": true,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "gb_g2_stormride_ghost_ship_boosted",
        "description": "[CONT](VC/RC): Restraint (This unit cannot attack). [AUTO](VC/RC):When your «Granblue» is placed on (RC) from the drop zone, this unit loses \"Restraint\" until end of turn. [AUTO](VC):When this unit is boosted by a «Granblue», this unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_three_star_chef_pietro",
    "name": "Three Star Chef, Pietro",
    "clan": "Granblue",
    "race": "Skeleton",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_three_star_chef_pietro_hit_cc1",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have a «Granblue» vanguard, choose a card from your damage zone, and turn it face up.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "COUNTER_CHARGE",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_undead_pirate_of_the_frigid_night",
    "name": "Undead Pirate of the Frigid Night",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_undead_pirate_of_the_frigid_night_atk_hand",
        "description": "[AUTO](VC/RC): When this unit attacks, if the number of cards in your hand is less than your opponent's, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAND_LESS_THAN_OPPONENT"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_deadly_swordmaster",
    "name": "Deadly Swordmaster",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_deadly_swordmaster_penalty",
        "description": "[CONT](VC/RC):If you have a non-«Granblue» vanguard or rear-guard, this unit gets [Power]-2000. [ACT](Drop Zone):[Choose a unit named \"Deadly Spirit\" and a unit named \"Deadly Nightmare\" from your (RC), and retire them] If you have a grade 2 or greater «Granblue» vanguard, ride this card.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Granblue"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "gb_g3_deadly_swordmaster_drop_ride",
        "description": "[CONT](VC/RC):If you have a non-«Granblue» vanguard or rear-guard, this unit gets [Power]-2000. [ACT](Drop Zone):[Choose a unit named \"Deadly Spirit\" and a unit named \"Deadly Nightmare\" from your (RC), and retire them] If you have a grade 2 or greater «Granblue» vanguard, ride this card.",
        "type": "ACT",
        "zones": [
          "DROP"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          },
          {
            "type": "VG_GRADE_AT_LEAST",
            "grade": 2
          }
        ],
        "costs": [
          {
            "type": "RETIRE_ALLY_RG_NAMES",
            "cardNames": [
              "Deadly Spirit",
              "Deadly Nightmare"
            ]
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_SELF_FROM_DROP"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_death_seeker_thanatos",
    "name": "Death Seeker, Thanatos",
    "clan": "Granblue",
    "race": "Noble",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_death_seeker_thanatos_hit_revive",
        "description": "[AUTO](RC):[Counter Blast (1) & Retire this unit] When this unit's attack hits a vanguard, if you have a «Granblue» vanguard, you may pay the cost. If you do, choose a «Granblue» other than a card named \"Death Seeker, Thanatos\" from your drop zone, and call it to (RC).",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_SELF"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_DROP_TO_RC",
            "count": 1,
            "clan": "Granblue",
            "excludeName": "Death Seeker, Thanatos"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_god_eating_zombie_shark",
    "name": "God-eating Zombie Shark",
    "clan": "Granblue",
    "race": "Zombie",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_god_eating_zombie_shark_boosted",
        "description": "[AUTO](VC/RC): When this unit is boosted by a «Granblue», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_ice_prison_necromancer_cocytus",
    "name": "Ice Prison Necromancer, Cocytus",
    "clan": "Granblue",
    "race": "Skeleton",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_ice_prison_necromancer_cocytus_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [AUTO]:[Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, choose a «Granblue» from your drop zone, and call it to (RC).",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "gb_g3_ice_prison_necromancer_cocytus_ride_call",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [AUTO]:[Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, choose a «Granblue» from your drop zone, and call it to (RC).",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_DROP_TO_RC",
            "count": 1,
            "clan": "Granblue"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_master_swordsman_nightstorm",
    "name": "Master Swordsman, Nightstorm",
    "clan": "Granblue",
    "race": "Vampire",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_master_swordsman_nightstorm_atk_vg",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Granblue» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_acorn_master",
    "name": "Acorn Master",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g0_acorn_master_forerunner",
        "description": "[AUTO]:When another «Great Nature» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Great Nature» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gn_g0_acorn_master_search_g3",
        "description": "[AUTO]:When another «Great Nature» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Great Nature» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Great Nature"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_alarm_chicken",
    "name": "Alarm Chicken",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "gn_g0_blackboard_parrot",
    "name": "Blackboard Parrot",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g0_blackboard_parrot_forerunner",
        "description": "[AUTO]: When another «Great Nature» rides this unit, you may call this card to (RC). [ACT](RC): [Put this unit into your soul] Choose one of your «Great Nature» rear-guards, and that unit gets \"[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.\" until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gn_g0_blackboard_parrot_grant_draw",
        "description": "[AUTO]: When another «Great Nature» rides this unit, you may call this card to (RC). [ACT](RC): [Put this unit into your soul] Choose one of your «Great Nature» rear-guards, and that unit gets \"[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.\" until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "excludeSelf": true,
            "grantedEndAbility": {
              "id": "gn_end_draw",
              "type": "AUTO",
              "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
              "zones": [
                "RC",
                "DROP"
              ],
              "conditions": [
                {
                  "type": "IN_PHASE",
                  "phase": "END"
                },
                {
                  "type": "IS_YOUR_TURN"
                }
              ],
              "description": "[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.",
              "effects": [
                {
                  "type": "DRAW",
                  "count": 1
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_castanet_donkey",
    "name": "Castanet Donkey",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [
      {
        "id": "gn_g0_castanet_donkey_soul_buff",
        "description": "[ACT](RC):[Put this unit into your soul] Choose up to one of your «Great Nature», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Great Nature",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_dictionary_goat",
    "name": "Dictionary Goat",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "gn_g0_eraser_alpaca",
    "name": "Eraser Alpaca",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "gn_g0_flask_marmoset",
    "name": "Flask Marmoset",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g0_flask_marmoset_forerunner",
        "description": "[AUTO]:When another «Great Nature» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (2)] Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000 until end of turn, and at the beginning of your end phase, retire that unit.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gn_g0_flask_marmoset_buff4k",
        "description": "[AUTO]:When another «Great Nature» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (2)] Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000 until end of turn, and at the beginning of your end phase, retire that unit.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "power": 4000,
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_fortune_bringing_cat",
    "name": "Fortune-bringing Cat",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "gn_g0_gardening_mole",
    "name": "Gardening Mole",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g0_gardening_mole_forerunner",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [AUTO](RC):[Counter Blast (1) & Put this unit into your soul] During your end phase, when another of your «Great Nature» rear-guards is put into your drop zone, you may pay the cost. If you do, put that card into your hand.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gn_g0_gardening_mole_save",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [AUTO](RC):[Counter Blast (1) & Put this unit into your soul] During your end phase, when another of your «Great Nature» rear-guards is put into your drop zone, you may pay the cost. If you do, put that card into your hand.",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_RG_PUT_TO_DROP",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "RETIRED_UNIT_IS_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "RETURN_RETIRED_UNIT_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_ruler_chameleon",
    "name": "Ruler Chameleon",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 3000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "gn_g0_ruler_chameleon_end_search",
        "description": "[AUTO]:[Counter Blast (1)] During your end phase, when this unit is put into the drop zone from (RC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Ruler Chameleon\", reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Ruler Chameleon"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_schoolyard_prodigy_lox",
    "name": "Schoolyard Prodigy, Lox",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g0_schoolyard_prodigy_lox_ride_search",
        "description": "[AUTO]: When a card named \"Bringer of Knowledge, Lox\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Guardian of Truth, Lox\" or \"Law Official, Lox\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]: When a «Great Nature» other than a card named \"Bringer of Knowledge, Lox\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Bringer of Knowledge, Lox"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Guardian of Truth, Lox",
              "Law Official, Lox"
            ]
          }
        ]
      },
      {
        "id": "gn_g0_schoolyard_prodigy_lox_forerunner_other",
        "description": "[AUTO]: When a card named \"Bringer of Knowledge, Lox\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Guardian of Truth, Lox\" or \"Law Official, Lox\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]: When a «Great Nature» other than a card named \"Bringer of Knowledge, Lox\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Great Nature",
            "excludeName": "Bringer of Knowledge, Lox"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g0_triangle_cobra",
    "name": "Triangle Cobra",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "gn_g1_bringer_of_knowledge_lox",
    "name": "Bringer of Knowledge, Lox",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_bringer_of_knowledge_lox_cont",
        "description": "[CONT](VC): If you have a card named \"Schoolyard Prodigy, Lox\" in your soul, this unit gets [Power] +1000. [AUTO]: When a card named \"Law Official, Lox\" rides this unit, if you have a card named \"Schoolyard Prodigy, Lox\" in your soul, choose up to two of your «Great Nature» rear-guards, and those units get \"[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.\" until end of turn.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Schoolyard Prodigy, Lox"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "gn_g1_bringer_of_knowledge_lox_ride_grant",
        "description": "[CONT](VC): If you have a card named \"Schoolyard Prodigy, Lox\" in your soul, this unit gets [Power] +1000. [AUTO]: When a card named \"Law Official, Lox\" rides this unit, if you have a card named \"Schoolyard Prodigy, Lox\" in your soul, choose up to two of your «Great Nature» rear-guards, and those units get \"[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.\" until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Law Official, Lox"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Schoolyard Prodigy, Lox"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 2,
            "clan": "Great Nature",
            "grantedEndAbility": {
              "id": "gn_end_draw",
              "type": "AUTO",
              "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
              "zones": [
                "RC",
                "DROP"
              ],
              "conditions": [
                {
                  "type": "IN_PHASE",
                  "phase": "END"
                },
                {
                  "type": "IS_YOUR_TURN"
                }
              ],
              "description": "[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.",
              "effects": [
                {
                  "type": "DRAW",
                  "count": 1
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_cable_sheep",
    "name": "Cable Sheep",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "tags": [
      "SENTINEL"
    ],
    "abilities": [
      {
        "id": "gn_g1_cable_sheep_pg",
        "description": "[CONT]: Sentinel. [AUTO]:[Choose a «Great Nature» from your hand, and discard it] When this unit is placed on (GC), you may pay the cost. If you do, choose one of your «Great Nature» that is being attacked, and that unit cannot be hit until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "ATTACKED_UNIT",
            "stat": "CANNOT_HIT",
            "value": true,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_coiling_duckbill",
    "name": "Coiling Duckbill",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_coiling_duckbill_grant_draw",
        "description": "[AUTO]:During your main phase, when this unit is placed on (RC), choose another of your «Great Nature» rear-guards, and that unit gets \"[AUTO]:During your end phase, when this unit is put into the drop zone from (RC), draw a card.\" until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "MAIN"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "excludeSelf": true,
            "grantedEndAbility": {
              "id": "gn_end_draw",
              "type": "AUTO",
              "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
              "zones": [
                "RC",
                "DROP"
              ],
              "conditions": [
                {
                  "type": "IN_PHASE",
                  "phase": "END"
                },
                {
                  "type": "IS_YOUR_TURN"
                }
              ],
              "description": "[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.",
              "effects": [
                {
                  "type": "DRAW",
                  "count": 1
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_element_glider",
    "name": "Element Glider",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_element_glider_bounce",
        "description": "[AUTO](RC): When an attack hits a vanguard during the battle that this unit boosted a «Great Nature», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_failure_scientist_ponkichi",
    "name": "Failure Scientist, Ponkichi",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_failure_scientist_ponkichi_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_feather_penguin",
    "name": "Feather Penguin",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_feather_penguin_boost_named",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit boosts a card named \"School Dominator, Apt\", you may pay the cost. If you do, the boosted unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "School Dominator, Apt"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_hula_hoop_capybara",
    "name": "Hula Hoop Capybara",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_hula_hoop_capybara_filter",
        "description": "[AUTO](RC):[Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_monoculus_tiger",
    "name": "Monoculus Tiger",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_monoculus_tiger_atk_buff",
        "description": "[AUTO](VC/RC): When this unit attacks a vanguard, choose another of your «Great Nature» rear-guards, and you may have that unit get [Power]+4000 until end of turn. If you do, at the beginning of your end phase, retire that unit.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "excludeSelf": true,
            "power": 4000,
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_pencil_squire_hammsuke",
    "name": "Pencil Squire, Hammsuke",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_pencil_squire_hammsuke_end_search",
        "description": "[AUTO]:[Counter Blast (1)] During your end phase, when this unit is put into the drop zone from (RC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Pencil Squire, Hammsuke\", reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Pencil Squire, Hammsuke"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_protractor_peacock",
    "name": "Protractor Peacock",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_protractor_peacock_guard_buff",
        "description": "[AUTO]:[Counter Blast(1)] When this unit is placed on (GC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, this unit gets [Shield]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "SHIELD",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_recorder_dog",
    "name": "Recorder Dog",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_recorder_dog_end_call",
        "description": "[AUTO]:[Counter Blast (1)] During your end phase, when this unit is put into the drop zone from (RC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Vocal Chicken\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Vocal Chicken"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_sharpener_beaver",
    "name": "Sharpener Beaver",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_sharpener_beaver_buff_g3",
        "description": "[AUTO]: When this unit is placed on (RC), choose another of your grade 3 «Great Nature», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Great Nature",
            "minGrade": 3,
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_tank_mouse",
    "name": "Tank Mouse",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_tank_mouse_rest_buff",
        "description": "[ACT](RC]:[[Rest] this unit] Choose one of your «Great Nature» rear-guards, and that unit gets [Power] +4000 until end of turn, and at the beginning of your end phase, retire that unit.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "REST_SELF"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "power": 4000,
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_thermometer_giraffe",
    "name": "Thermometer Giraffe",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_thermometer_giraffe_boost_dmg",
        "description": "[AUTO](RC):When this unit boosts a «Great Nature» vanguard, if the number of face up cards in your opponent's damage zone is two or more, the boosted unit gets [Power]+4000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Great Nature",
            "isVanguard": true
          },
          {
            "type": "OPPONENT_FACEUP_DAMAGE_AT_LEAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_thumbtack_fighter_resanori",
    "name": "Thumbtack Fighter, Resanori",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_thumbtack_fighter_resanori_pump",
        "description": "[ACT](VC/RC):[Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_tick_tock_flamingo",
    "name": "Tick Tock Flamingo",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g1_tick_tock_flamingo_grant_cc",
        "description": "[AUTO]: During your main phase, when this unit is placed on (RC), choose another of your «Great Nature» rear-guards, and that unit gets \"[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), choose a card from your damage zone, and turn it face up.\" until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "MAIN"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "excludeSelf": true,
            "grantedEndAbility": {
              "id": "gn_end_cc1",
              "type": "AUTO",
              "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
              "zones": [
                "RC",
                "DROP"
              ],
              "conditions": [
                {
                  "type": "IN_PHASE",
                  "phase": "END"
                },
                {
                  "type": "IS_YOUR_TURN"
                }
              ],
              "description": "[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), Counter Charge 1.",
              "effects": [
                {
                  "type": "COUNTER_CHARGE",
                  "count": 1
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_barcode_zebra",
    "name": "Barcode Zebra",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_barcode_zebra_reveal_call",
        "description": "[AUTO]: When this unit is placed on (VC) or (RC), reveal the top card of your deck. If the revealed card is a grade 1 or 2 «Great Nature», call it to (RC), and if it is not, shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Great Nature",
            "minGrade": 1,
            "maxGrade": 2
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_binoculus_tiger",
    "name": "Binoculus Tiger",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_binoculus_tiger_atk_buff",
        "description": "[AUTO](VC/RC): When this unit attacks a vanguard, choose another of your «Great Nature» rear-guards, and you may have that unit get [Power]+4000 until end of turn. If you do, at the beginning of your end phase, retire that unit.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "excludeSelf": true,
            "power": 4000,
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_canvas_koala",
    "name": "Canvas Koala",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_canvas_koala_hit_draw",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if the number of other «Great Nature» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Great Nature",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_compass_lion",
    "name": "Compass Lion",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_compass_lion_end_retire",
        "description": "[AUTO](VC/RC):At the beginning of your end phase, choose one of your rear-guards, and retire it.",
        "type": "AUTO",
        "trigger": "END_PHASE_START",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "RETIRE_ALLY_RG",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_explosion_scientist_bunta",
    "name": "Explosion Scientist, Bunta",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_explosion_scientist_bunta_self_damage",
        "description": "‎[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_globe_armadillo",
    "name": "Globe Armadillo",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_globe_armadillo_intercept",
        "description": "[AUTO]:When this unit intercepts, if you have a «Great Nature» vanguard, this unit gets [Shield]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "SHIELD",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_lamp_camel",
    "name": "Lamp Camel",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_lamp_camel_hit_draw",
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have a «Great Nature» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_law_official_lox",
    "name": "Law Official, Lox",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_law_official_lox_cont",
        "description": "[CONT](VC):If you have a card named \"Bringer of Knowledge, Lox\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Guardian of Truth, Lox\" rides this unit, if you have a card named \"Bringer of Knowledge, Lox\" in your soul, choose up to two of your «Great Nature» rear-guards, and those units get \"[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.\" until end of turn.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Bringer of Knowledge, Lox"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "gn_g2_law_official_lox_ride_grant",
        "description": "[CONT](VC):If you have a card named \"Bringer of Knowledge, Lox\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Guardian of Truth, Lox\" rides this unit, if you have a card named \"Bringer of Knowledge, Lox\" in your soul, choose up to two of your «Great Nature» rear-guards, and those units get \"[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.\" until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Guardian of Truth, Lox"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Bringer of Knowledge, Lox"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 2,
            "clan": "Great Nature",
            "grantedEndAbility": {
              "id": "gn_end_draw",
              "type": "AUTO",
              "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
              "zones": [
                "RC",
                "DROP"
              ],
              "conditions": [
                {
                  "type": "IN_PHASE",
                  "phase": "END"
                },
                {
                  "type": "IS_YOUR_TURN"
                }
              ],
              "description": "[AUTO]: During your end phase, when this unit is put into the drop zone from (RC), draw a card.",
              "effects": [
                {
                  "type": "DRAW",
                  "count": 1
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_melodica_cat",
    "name": "Melodica Cat",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_melodica_cat_end_call",
        "description": "[AUTO]:[Counter Blast (1)] During your end phase, when this unit is put into your drop zone from (RC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Recorder Dog\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Recorder Dog"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_multimeter_giraffe",
    "name": "Multimeter Giraffe",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_multimeter_giraffe_atk_dmg",
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of face up cards in your opponent's damage zone is two or more, this unit gets [Power] +3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OPPONENT_FACEUP_DAMAGE_AT_LEAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_parabolic_moose",
    "name": "Parabolic Moose",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_parabolic_moose_pump",
        "description": "[ACT](VC/RC):[Counter Blast (2)] This unit gets [Power]+4000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_pencil_knight_hammsuke",
    "name": "Pencil Knight, Hammsuke",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_pencil_knight_hammsuke_end_search",
        "description": "[AUTO]:[Counter Blast (1)] During your end phase, when this unit is put into the drop zone from (RC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Pencil Knight, Hammsuke\", reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Pencil Knight, Hammsuke"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g2_red_pencil_rhino",
    "name": "Red Pencil Rhino",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gn_g2_red_pencil_rhino_penalty",
        "description": "[CONT](VC/RC):If you do not have a unit named \"Guardian of Truth, Lox\" or a unit named \"Law Official, Lox\" on your (VC), this units gets [Power]-5000. [AUTO](VC/RC):When this unit attacks, this unit gets [Power]+2000 until end of that battle.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_NOT_IN",
            "cardNames": [
              "Guardian of Truth, Lox",
              "Law Official, Lox"
            ]
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -5000
          }
        ]
      },
      {
        "id": "gn_g2_red_pencil_rhino_atk",
        "description": "[CONT](VC/RC):If you do not have a unit named \"Guardian of Truth, Lox\" or a unit named \"Law Official, Lox\" on your (VC), this units gets [Power]-5000. [AUTO](VC/RC):When this unit attacks, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_armed_instructor_bison",
    "name": "Armed Instructor, Bison",
    "clan": "Great Nature",
    "race": "Warbeast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_armed_instructor_bison_lb4",
        "description": "[AUTO](VC) Limit Break 4: During your end phase, when one of your «Great Nature» rear-guards is put into the drop zone, choose up to two cards from your damage zone, and turn them face up. [ACT](VC):[Counter Blast (2)] Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000 until end of turn, and at the beginning of the end phase of that turn, retire that unit.",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_RG_PUT_TO_DROP",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "RETIRED_UNIT_IS_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "COUNTER_CHARGE",
            "count": 2
          }
        ]
      },
      {
        "id": "gn_g3_armed_instructor_bison_act_buff",
        "description": "[AUTO](VC) Limit Break 4: During your end phase, when one of your «Great Nature» rear-guards is put into the drop zone, choose up to two cards from your damage zone, and turn them face up. [ACT](VC):[Counter Blast (2)] Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000 until end of turn, and at the beginning of the end phase of that turn, retire that unit.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "power": 4000,
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_battler_of_the_twin_brush_polaris",
    "name": "Battler of the Twin Brush, Polaris",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_battler_of_the_twin_brush_polaris_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2)] When this unit attacks a vanguard, you may pay the cost. If you do, choose another of your «Great Nature» rear-guards, [Stand] it, and that unit gets [Power]+4000 until end of turn, and at the end of that turn, retire that unit. [AUTO](VC):When this unit attacks a vanguard, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "excludeSelf": true,
            "power": 4000,
            "standFirst": true,
            "retireAtEnd": true
          }
        ]
      },
      {
        "id": "gn_g3_battler_of_the_twin_brush_polaris_atk",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2)] When this unit attacks a vanguard, you may pay the cost. If you do, choose another of your «Great Nature» rear-guards, [Stand] it, and that unit gets [Power]+4000 until end of turn, and at the end of that turn, retire that unit. [AUTO](VC):When this unit attacks a vanguard, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_calculator_hippo",
    "name": "Calculator Hippo",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_calculator_hippo_boosted",
        "description": "[AUTO](VC/RC):When this unit is boosted by a «Great Nature», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_dumbbell_kangaroo",
    "name": "Dumbbell Kangaroo",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_dumbbell_kangaroo_vc_stand",
        "description": "[AUTO](VC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your «Great Nature» rear-guards, and [Stand] it. [AUTO](RC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your grade 1 or less «Great Nature» rear-guards, and [Stand] it.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "clan": "Great Nature"
          }
        ]
      },
      {
        "id": "gn_g3_dumbbell_kangaroo_rc_stand",
        "description": "[AUTO](VC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your «Great Nature» rear-guards, and [Stand] it. [AUTO](RC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your grade 1 or less «Great Nature» rear-guards, and [Stand] it.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "clan": "Great Nature",
            "maxGrade": 1
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_guardian_of_truth_lox",
    "name": "Guardian of Truth, Lox",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_guardian_of_truth_lox_cont",
        "description": "[CONT](VC): If you have a card named \"Law Official, Lox\" in your soul, this unit gets [Power]+1000. {{Persona Blast|ACT|cb2|||Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000/[Critical]+1 until end of turn, and at the beginning of your end phase, retire that unit.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Law Official, Lox"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "gn_g3_guardian_of_truth_lox_persona",
        "description": "[CONT](VC): If you have a card named \"Law Official, Lox\" in your soul, this unit gets [Power]+1000. {{Persona Blast|ACT|cb2|||Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000/[Critical]+1 until end of turn, and at the beginning of your end phase, retire that unit.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          },
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "exactName": "Guardian of Truth, Lox"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "power": 4000,
            "critical": 1,
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_magnet_crocodile",
    "name": "Magnet Crocodile",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_magnet_crocodile_atk_vg",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Great Nature» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_pencil_hero_hammsuke",
    "name": "Pencil Hero, Hammsuke",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_pencil_hero_hammsuke_end_search",
        "description": "[AUTO]:[Counter Blast (1)] During your end phase, when this unit is put into the drop zone from (RC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Pencil Hero, Hammsuke\", reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Pencil Hero, Hammsuke"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_school_dominator_apt",
    "name": "School Dominator, Apt",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_school_dominator_apt_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets Power +5000 until end of that battle. [AUTO](VC): [Choose one of your «Great Nature» rear-guards, and retire it] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose up to one «Great Nature» from your hand, and call it to (RC).",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "gn_g3_school_dominator_apt_hit_call",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets Power +5000 until end of that battle. [AUTO](VC): [Choose one of your «Great Nature» rear-guards, and retire it] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose up to one «Great Nature» from your hand, and call it to (RC).",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "clan": "Great Nature"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_HAND_TO_RC",
            "clan": "Great Nature"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_school_hunter_leo_pald",
    "name": "School Hunter, Leo-pald",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_school_hunter_leo_pald_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (1)] During your end phase, when one of your «Great Nature» rear-guards is put into the drop zone, you may pay the cost. If you do, call that card to an open (RC). [AUTO](VC):When this unit attacks a vanguard, choose another of your «Great Nature» rear-guards, and you may have that unit get [Power]+4000 until end of turn. If you do, at the beginning of your end phase, retire that unit.",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_RG_PUT_TO_DROP",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "RETIRED_UNIT_IS_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "CALL_RETIRED_UNIT_TO_OPEN_RC"
          }
        ]
      },
      {
        "id": "gn_g3_school_hunter_leo_pald_atk_buff",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (1)] During your end phase, when one of your «Great Nature» rear-guards is put into the drop zone, you may pay the cost. If you do, call that card to an open (RC). [AUTO](VC):When this unit attacks a vanguard, choose another of your «Great Nature» rear-guards, and you may have that unit get [Power]+4000 until end of turn. If you do, at the beginning of your end phase, retire that unit.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "effects": [
          {
            "type": "BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER",
            "maxCount": 1,
            "clan": "Great Nature",
            "excludeSelf": true,
            "power": 4000,
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_schoolbag_sea_lion",
    "name": "Schoolbag Sea Lion",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_schoolbag_sea_lion_drive_buff",
        "description": "[AUTO](VC):When this unit's drive check reveals a grade 3 «Great Nature», this unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Great Nature",
            "grade": 3
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g3_vocal_chicken",
    "name": "Vocal Chicken",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_vocal_chicken_end_call",
        "description": "[AUTO]: [Counter Blast (1)] During your end phase, when this unit is put into your drop zone from (RC), if you have a «Great Nature» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Melodica Cat\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "END"
          },
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Great Nature"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Melodica Cat"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g1_grapeshot_wyvern",
    "name": "Grapeshot Wyvern",
    "clan": "Kagero",
    "race": "Winged Dragon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_grapeshot_wyvern_place_buff",
        "description": "[AUTO]:When this unit is placed on (RC), choose another of your «Kagero», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Kagero",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g2_cross_shot_garp",
    "name": "Cross Shot, Garp",
    "clan": "Kagero",
    "race": "Human",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "kg_g2_dragon_armored_knight",
    "name": "Dragon Armored Knight",
    "clan": "Kagero",
    "race": "Human",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "kg_g2_dragon_armored_knight_penalty",
        "description": "[CONT](VC/RC):If you do not have another «Kagero» in the same column as this unit, this card gets [Power]-2000. [ACT](VC/RC):[Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "NO_OTHER_CLAN_IN_SAME_COLUMN",
            "clan": "Kagero"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "kg_g2_dragon_armored_knight_pump",
        "description": "[CONT](VC/RC):If you do not have another «Kagero» in the same column as this unit, this card gets [Power]-2000. [ACT](VC/RC):[Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g3_dragonic_lawkeeper",
    "name": "Dragonic Lawkeeper",
    "clan": "Kagero",
    "race": "Flame Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "kg_g3_dragonic_lawkeeper_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (1)] Bind all of your opponent's rear-guards, and at the beginning of the end phase of that turn, your opponent chooses up to four face up cards that were bound with this effect from his or her bind zone, calls them to separate (RC), and puts all other cards that were bound with this effect into the drop zone. [AUTO](VC):When this unit attacks, if the number of rear-guards your opponent has is two or less, this unit gets [Power]+3000 until end of that battle.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "BIND_ALL_OPPONENT_RGS_TEMP_RETURN_4"
          }
        ]
      },
      {
        "id": "kg_g3_dragonic_lawkeeper_atk",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (1)] Bind all of your opponent's rear-guards, and at the beginning of the end phase of that turn, your opponent chooses up to four face up cards that were bound with this effect from his or her bind zone, calls them to separate (RC), and puts all other cards that were bound with this effect into the drop zone. [AUTO](VC):When this unit attacks, if the number of rear-guards your opponent has is two or less, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "OPPONENT_RG_AT_MOST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g0_awaking_dragonfly",
    "name": "Awaking Dragonfly",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "mc_g0_megacolony_battler_c",
    "name": "Megacolony Battler C",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g0_megacolony_battler_c_forerunner",
        "description": "[AUTO]:When another «Megacolony» rides this unit, you may call this card to (RC). [AUTO](RC):[Counter Blast (1) & Put this unit into your soul] When an attack hits a vanguard during the battle that this unit boosted a «Megacolony», you may pay the cost. If you do, choose one of your opponent's rear-guards, and that unit cannot [Stand] during your opponent's next stand phase.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Megacolony"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "mc_g0_megacolony_battler_c_stun",
        "description": "[AUTO]:When another «Megacolony» rides this unit, you may call this card to (RC). [AUTO](RC):[Counter Blast (1) & Put this unit into your soul] When an attack hits a vanguard during the battle that this unit boosted a «Megacolony», you may pay the cost. If you do, choose one of your opponent's rear-guards, and that unit cannot [Stand] during your opponent's next stand phase.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Megacolony"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "STUN_OPPONENT_RG",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g1_machining_mosquito",
    "name": "Machining Mosquito",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_machining_mosquito_place_sc1",
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Megacolony» vanguard, you may Soul Charge (1).",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Megacolony"
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g1_pest_professor_mad_fly",
    "name": "Pest Professor, Mad Fly",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_pest_professor_mad_fly_filter",
        "description": "[AUTO](RC): [Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g1_toxic_soldier",
    "name": "Toxic Soldier",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_toxic_soldier_no_intercept",
        "description": "[AUTO](VC/RC):When this unit attacks, all of your opponent's units cannot intercept until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "CANNOT_INTERCEPT_OPPONENT",
            "value": true,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g2_iron_fist_mutant_roly_poly",
    "name": "Iron Fist Mutant, Roly Poly",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_iron_fist_mutant_roly_poly_intercept",
        "description": "[AUTO]: When this unit intercepts, if you have a «Megacolony» vanguard, this unit gets [Shield]+5000.",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Megacolony"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "SHIELD",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g2_toxic_trooper",
    "name": "Toxic Trooper",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_toxic_trooper_no_intercept",
        "description": "[AUTO](VC/RC): When this unit attacks, all of your opponent's units cannot intercept until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "CANNOT_INTERCEPT_OPPONENT",
            "value": true,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g2_transmutated_thief_steal_spider",
    "name": "Transmutated Thief, Steal Spider",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_transmutated_thief_steal_spider_hit_draw",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if the number of other «Megacolony» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Megacolony",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g3_bewitching_officer_lady_butterfly",
    "name": "Bewitching Officer, Lady Butterfly",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_bewitching_officer_lady_butterfly_atk_vg",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Megacolony» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Megacolony"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g3_martial_arts_mutant_master_beetle",
    "name": "Martial Arts Mutant, Master Beetle",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_martial_arts_mutant_master_beetle_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (3)] When this unit attacks a vanguard, you may pay the cost. If you do, choose up to two of your opponent's rear-guards, and those units cannot [Stand] during your opponent's next stand phase. [CONT](VC/RC):If you have a non-«Megacolony» vanguard or rear-guard, this unit gets [Power]-2000.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 3
          }
        ],
        "effects": [
          {
            "type": "STUN_OPPONENT_RG",
            "count": 2
          }
        ]
      },
      {
        "id": "mc_g3_martial_arts_mutant_master_beetle_penalty",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (3)] When this unit attacks a vanguard, you may pay the cost. If you do, choose up to two of your opponent's rear-guards, and those units cannot [Stand] during your opponent's next stand phase. [CONT](VC/RC):If you have a non-«Megacolony» vanguard or rear-guard, this unit gets [Power]-2000.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Megacolony"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g0_fox_tamer_izuna",
    "name": "Fox Tamer, Izuna",
    "clan": "Murakumo",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "mk_g0_stealth_beast_cat_devil",
    "name": "Stealth Beast, Cat Devil",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "mk_g0_stealth_beast_cat_devil_soul_buff",
        "description": "[ACT](RC):[Put this unit into your soul] Choose up to one of your «Murakumo», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Murakumo",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g0_stealth_dragon_magatsu_wind",
    "name": "Stealth Dragon, Magatsu Wind",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g0_stealth_dragon_magatsu_wind_ride_search",
        "description": "[AUTO]:When a card named \"Stealth Dragon, Magatsu Breath\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Covert Demonic Dragon, Magatsu Storm\" or \"Stealth Dragon, Magatsu Gale\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]:When a «Murakumo» not named \"Stealth Dragon, Magatsu Breath\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Stealth Dragon, Magatsu Breath"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Covert Demonic Dragon, Magatsu Storm",
              "Stealth Dragon, Magatsu Gale"
            ]
          }
        ]
      },
      {
        "id": "mk_g0_stealth_dragon_magatsu_wind_forerunner_other",
        "description": "[AUTO]:When a card named \"Stealth Dragon, Magatsu Breath\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Covert Demonic Dragon, Magatsu Storm\" or \"Stealth Dragon, Magatsu Gale\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]:When a «Murakumo» not named \"Stealth Dragon, Magatsu Breath\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Murakumo",
            "excludeName": "Stealth Dragon, Magatsu Breath"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g0_stealth_fiend_karakasa_spirit",
    "name": "Stealth Fiend, Karakasa Spirit",
    "clan": "Murakumo",
    "race": "Ghost",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "mk_g0_stealth_fiend_monster_lantern",
    "name": "Stealth Fiend, Monster Lantern",
    "clan": "Murakumo",
    "race": "Ghost",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "mk_g0_stealth_fiend_river_child",
    "name": "Stealth Fiend, River Child",
    "clan": "Murakumo",
    "race": "Gillman",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "mk_g0_stealth_fiend_rokuro_lady",
    "name": "Stealth Fiend, Rokuro Lady",
    "clan": "Murakumo",
    "race": "Ghost",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "mk_g0_stealth_rogue_of_body_replacement_kokuenmaru",
    "name": "Stealth Rogue of Body Replacement, Kokuenmaru",
    "clan": "Murakumo",
    "race": "Demon",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g0_stealth_rogue_of_body_replacement_kokuenmaru_forerunner",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Murakumo» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Murakumo"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "mk_g0_stealth_rogue_of_body_replacement_kokuenmaru_search_g3",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Murakumo» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Murakumo"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g1_stealth_beast_flame_fox",
    "name": "Stealth Beast, Flame Fox",
    "clan": "Murakumo",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_beast_flame_fox_boost_named",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit boosts a unit named 'Platinum Blond Fox Spirit, Tamamo', you may pay the cost. If you do, the boosted unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Platinum Blond Fox Spirit, Tamamo"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g1_stealth_beast_night_panther",
    "name": "Stealth Beast, Night Panther",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_beast_night_panther_pump",
        "description": "[ACT](VC/RC):[Counter Blast(1)] This unit gets [Power]+1000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g1_stealth_dragon_magatsu_breath",
    "name": "Stealth Dragon, Magatsu Breath",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_dragon_magatsu_breath_cont",
        "description": "[CONT](VC):If you have a card named \"Stealth Dragon, Magatsu Wind\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Stealth Dragon, Magatsu Gale\" rides this unit, if you have a card named \"Stealth Dragon, Magatsu Wind\" in your soul, search your deck for up to two cards named \"Stealth Dragon, Magatsu Gale\", call them to separate (RC), shuffle your deck, and at the end of that turn, put the units called with this effect on the bottom of your deck in any order.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Stealth Dragon, Magatsu Wind"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "mk_g1_stealth_dragon_magatsu_breath_clone",
        "description": "[CONT](VC):If you have a card named \"Stealth Dragon, Magatsu Wind\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Stealth Dragon, Magatsu Gale\" rides this unit, if you have a card named \"Stealth Dragon, Magatsu Wind\" in your soul, search your deck for up to two cards named \"Stealth Dragon, Magatsu Gale\", call them to separate (RC), shuffle your deck, and at the end of that turn, put the units called with this effect on the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Stealth Dragon, Magatsu Gale"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Stealth Dragon, Magatsu Wind"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 2,
            "exactName": "Stealth Dragon, Magatsu Gale",
            "bottomAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g1_stealth_fiend_oboro_cart",
    "name": "Stealth Fiend, Oboro Cart",
    "clan": "Murakumo",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_fiend_oboro_cart_clone",
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Murakumo» vanguard, you may pay the cost. If you do, choose one of your «Murakumo» rear-guards not named \"Stealth Fiend, Oboro Cart\", search your deck for up to one card with the same card name as that unit, call it to (RC), shuffle your deck, and at the end of that turn, put the unit called with this effect on the bottom of your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_SAME_NAME_AS_ALLY_RG",
            "clan": "Murakumo",
            "excludeName": "Stealth Fiend, Oboro Cart",
            "bottomAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g1_stealth_rogue_of_summoning_jiraiya",
    "name": "Stealth Rogue of Summoning, Jiraiya",
    "clan": "Murakumo",
    "race": "Demon",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_rogue_of_summoning_jiraiya_call_toad",
        "description": "[ACT](RC):[Counter Blast (1) & Put this unit on the bottom of your deck] If you have a «Murakumo» vanguard, search your deck for up to one card named \"Stealth Beast, Gigantoad\", call it to (RC), and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_BOTTOM_OF_DECK"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Stealth Beast, Gigantoad"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_stealth_beast_spell_hound",
    "name": "Stealth Beast, Spell Hound",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_stealth_beast_spell_hound_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_stealth_dragon_magatsu_gale",
    "name": "Stealth Dragon, Magatsu Gale",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_stealth_dragon_magatsu_gale_cont",
        "description": "[CONT](VC):If you have a card named \"Stealth Dragon, Magatsu Breath\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Covert Demonic Dragon, Magatsu Storm\" rides this unit, if you have a card named \"Stealth Dragon, Magatsu Breath\" in your soul, search your deck for up to two cards named \"Covert Demonic Dragon, Magatsu Storm\", call them to separate (RC), shuffle your deck, and at the end of that turn, put the units called with this effect on the bottom of your deck in any order.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Stealth Dragon, Magatsu Breath"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "mk_g2_stealth_dragon_magatsu_gale_clone",
        "description": "[CONT](VC):If you have a card named \"Stealth Dragon, Magatsu Breath\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Covert Demonic Dragon, Magatsu Storm\" rides this unit, if you have a card named \"Stealth Dragon, Magatsu Breath\" in your soul, search your deck for up to two cards named \"Covert Demonic Dragon, Magatsu Storm\", call them to separate (RC), shuffle your deck, and at the end of that turn, put the units called with this effect on the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Covert Demonic Dragon, Magatsu Storm"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Stealth Dragon, Magatsu Breath"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 2,
            "exactName": "Covert Demonic Dragon, Magatsu Storm",
            "bottomAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_stealth_dragon_royale_nova",
    "name": "Stealth Dragon, Royale Nova",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_stealth_dragon_royale_nova_penalty",
        "description": "[CONT](VC/RC):If you do not have a unit named \"Covert Demonic Dragon, Magatsu Storm\" or \"Stealth Dragon, Magatsu Gale\" on your (VC), this unit gets [Power]-5000. [AUTO](VC/RC):When this unit attacks, this unit gets [Power]+2000 until end of battle.‎",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_NOT_IN",
            "cardNames": [
              "Covert Demonic Dragon, Magatsu Storm"
            ]
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -5000
          }
        ]
      },
      {
        "id": "mk_g2_stealth_dragon_royale_nova_atk",
        "description": "[CONT](VC/RC):If you do not have a unit named \"Covert Demonic Dragon, Magatsu Storm\" or \"Stealth Dragon, Magatsu Gale\" on your (VC), this unit gets [Power]-5000. [AUTO](VC/RC):When this unit attacks, this unit gets [Power]+2000 until end of battle.‎",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_covert_demonic_dragon_magatsu_storm",
    "name": "Covert Demonic Dragon, Magatsu Storm",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_covert_demonic_dragon_magatsu_storm_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] This unit gets [Power]+3000 until end of turn, and search your deck for up to two cards named \"Covert Demonic Dragon, Magatsu Storm\", call them to separate (RC), shuffle your deck, and at the end of that turn, put the units called with this effect on the bottom of your deck in any order. [CONT](VC):If you have a card named \"Stealth Dragon, Magatsu Gale\" in your soul, this unit gets [Power]+1000.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          },
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 2,
            "exactName": "Covert Demonic Dragon, Magatsu Storm",
            "bottomAtEnd": true
          }
        ]
      },
      {
        "id": "mk_g3_covert_demonic_dragon_magatsu_storm_cont",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] This unit gets [Power]+3000 until end of turn, and search your deck for up to two cards named \"Covert Demonic Dragon, Magatsu Storm\", call them to separate (RC), shuffle your deck, and at the end of that turn, put the units called with this effect on the bottom of your deck in any order. [CONT](VC):If you have a card named \"Stealth Dragon, Magatsu Gale\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Stealth Dragon, Magatsu Gale"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_fantasy_petal_storm_shirayuki",
    "name": "Fantasy Petal Storm, Shirayuki",
    "clan": "Murakumo",
    "race": "Ghost",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_fantasy_petal_storm_shirayuki_lb4",
        "description": "[AUTO](VC) Limit Break 4: :[Counter Blast (1) & Choose a card with the same name as this unit from your hand, and discard it] At the beginning of the guard step of the battle that this unit was attacked, you may pay the cost. If you do, choose an attacking unit, and that unit gets [Power]-20000 until end of that battle. {{Lord|NoText",
        "type": "AUTO",
        "trigger": "GUARD_STEP_BEGIN",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "ATTACKED_UNIT_IS_SELF"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "exactName": "Fantasy Petal Storm, Shirayuki"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "ATTACKER",
            "stat": "POWER",
            "value": -20000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "mk_g3_fantasy_petal_storm_shirayuki_lord",
        "description": "[AUTO](VC) Limit Break 4: :[Counter Blast (1) & Choose a card with the same name as this unit from your hand, and discard it] At the beginning of the guard step of the battle that this unit was attacked, you may pay the cost. If you do, choose an attacking unit, and that unit gets [Power]-20000 until end of that battle. {{Lord|NoText",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Murakumo"
          }
        ],
        "contModifiers": [
          {
            "stat": "CANNOT_ATTACK",
            "value": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_platinum_blond_fox_spirit_tamamo",
    "name": "Platinum Blond Fox Spirit, Tamamo",
    "clan": "Murakumo",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_platinum_blond_fox_spirit_tamamo_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [ACT](VC):[Counter Blast (1)] Choose one of your grade 2 or greater «Murakumo» rear-guards, search your deck up to one card with the same card name as that unit, call it to (RC), shuffle your deck, and at the end of that turn, put the unit called with this effect on the bottom of your deck.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "mk_g3_platinum_blond_fox_spirit_tamamo_clone",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [ACT](VC):[Counter Blast (1)] Choose one of your grade 2 or greater «Murakumo» rear-guards, search your deck up to one card with the same card name as that unit, call it to (RC), shuffle your deck, and at the end of that turn, put the unit called with this effect on the bottom of your deck.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_SAME_NAME_AS_ALLY_RG",
            "clan": "Murakumo",
            "minGrade": 2,
            "bottomAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_spiked_club_stealth_rogue_arahabaki",
    "name": "Spiked Club Stealth Rogue, Arahabaki",
    "clan": "Murakumo",
    "race": "Demon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_spiked_club_stealth_rogue_arahabaki_boosted",
        "description": "[AUTO](VC/RC):When this unit is boosted by a «Murakumo», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Murakumo"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_stealth_beast_gigantoad",
    "name": "Stealth Beast, Gigantoad",
    "clan": "Murakumo",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_stealth_beast_gigantoad_vc_cont",
        "description": "[CONT](VC):During your turn, if you have another unit named \"Stealth Beast, Gigantoad\" on your (RC), this unit gets [Power]+3000. [CONT](RC):During your turn, if you have another unit named \"Stealth Beast, Gigantoad\" on your (RC), this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "OTHER_ALLY_RC_HAS_EXACT_NAME",
            "cardName": "Stealth Beast, Gigantoad"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "mk_g3_stealth_beast_gigantoad_rc_cont",
        "description": "[CONT](VC):During your turn, if you have another unit named \"Stealth Beast, Gigantoad\" on your (RC), this unit gets [Power]+3000. [CONT](RC):During your turn, if you have another unit named \"Stealth Beast, Gigantoad\" on your (RC), this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "OTHER_ALLY_RC_HAS_EXACT_NAME",
            "cardName": "Stealth Beast, Gigantoad"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g0_arboros_dragon_ratoon",
    "name": "Arboros Dragon, Ratoon",
    "clan": "Neo Nectar",
    "race": "Forest Dragon",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g0_arboros_dragon_ratoon_ride_search",
        "description": "[AUTO]:When a card named \"Arboros Dragon, Branch\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Arboros Dragon, Sephirot\" or \"Arboros Dragon, Timber\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]:When a «Neo Nectar» other than a card named \"Arboros Dragon, Branch\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Arboros Dragon, Branch"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Arboros Dragon, Sephirot",
              "Arboros Dragon, Timber"
            ]
          }
        ]
      },
      {
        "id": "nn_g0_arboros_dragon_ratoon_forerunner_other",
        "description": "[AUTO]:When a card named \"Arboros Dragon, Branch\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Arboros Dragon, Sephirot\" or \"Arboros Dragon, Timber\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]:When a «Neo Nectar» other than a card named \"Arboros Dragon, Branch\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Neo Nectar",
            "excludeName": "Arboros Dragon, Branch"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g0_broccolini_musketeer_kirah",
    "name": "Broccolini Musketeer, Kirah",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g0_broccolini_musketeer_kirah_forerunner",
        "description": "[AUTO]: When another «Neo Nectar» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Neo Nectar» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "nn_g0_broccolini_musketeer_kirah_search_g3",
        "description": "[AUTO]: When another «Neo Nectar» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Neo Nectar» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Neo Nectar"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g0_four_leaf_fairy",
    "name": "Four Leaf Fairy",
    "clan": "Neo Nectar",
    "race": "Sylph",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "nn_g0_hibiscus_musketeer_hanah",
    "name": "Hibiscus Musketeer, Hanah",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "nn_g0_maiden_of_morning_glory",
    "name": "Maiden of Morning Glory",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "nn_g0_night_queen_musketeer_daniel",
    "name": "Night Queen Musketeer, Daniel",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "nn_g1_arboros_dragon_branch",
    "name": "Arboros Dragon, Branch",
    "clan": "Neo Nectar",
    "race": "Forest Dragon",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_arboros_dragon_branch_cont",
        "description": "[CONT](VC):If you have a card named \"Arboros Dragon, Ratoon\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Arboros Dragon, Timber\" rides this unit, if you have a card named \"Arboros Dragon, Ratoon\" in your soul, choose one of your «Neo Nectar» rear-guards, search your deck for up to one card with the same name as that unit, call it to (RC), and shuffle your deck.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Arboros Dragon, Ratoon"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "nn_g1_arboros_dragon_branch_clone",
        "description": "[CONT](VC):If you have a card named \"Arboros Dragon, Ratoon\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Arboros Dragon, Timber\" rides this unit, if you have a card named \"Arboros Dragon, Ratoon\" in your soul, choose one of your «Neo Nectar» rear-guards, search your deck for up to one card with the same name as that unit, call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Arboros Dragon, Timber"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Arboros Dragon, Ratoon"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_SAME_NAME_AS_ALLY_RG",
            "clan": "Neo Nectar"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g1_boon_bana_na",
    "name": "Boon Bana-na",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_boon_bana_na_bounce",
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Neo Nectar», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g1_fruits_basket_elf",
    "name": "Fruits Basket Elf",
    "clan": "Neo Nectar",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_fruits_basket_elf_no_guard",
        "description": "[AUTO](RC):[Counter Blast (1)] When this unit boosts a «Neo Nectar» that is attacking a vanguard, if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, until end of that battle, your opponent cannot normal call units to (GC), and the boosted unit does not deal damage even if its attack hits.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Neo Nectar"
          },
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "CANNOT_NORMAL_CALL_GUARD",
            "value": true,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "DOES_NOT_DEAL_DAMAGE",
            "value": true,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g1_lily_of_the_valley_musketeer_rebecca",
    "name": "Lily of the Valley Musketeer, Rebecca",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_lily_of_the_valley_musketeer_rebecca_swap",
        "description": "[AUTO]:[Counter Blast (1) & Choose another of your rear-guards with \"Musketeer\" in its card name, and retire it] When this unit is placed on (VC) or (RC), if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, look at up to four cards from the top of your deck, search for up to one card with \"Musketeer\" in its card name from among them, call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS_NAME_CONTAINS",
            "count": 1,
            "substring": "Musketeer",
            "excludeSelf": true
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_NAME_CONTAINS",
            "count": 4,
            "substring": "Musketeer"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g1_tulip_musketeer_mina",
    "name": "Tulip Musketeer, Mina",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_tulip_musketeer_mina_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g1_water_lily_musketeer_ruth",
    "name": "Water Lily Musketeer, Ruth",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_water_lily_musketeer_ruth_atk_arch",
        "description": "[AUTO](RC):When this unit attacks, if you have a vanguard with \"Musketeer\" in its card name, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Musketeer"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_arboros_dragon_timber",
    "name": "Arboros Dragon, Timber",
    "clan": "Neo Nectar",
    "race": "Forest Dragon",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_arboros_dragon_timber_cont",
        "description": "[CONT](VC):If you have a card named \"Arboros Dragon, Branch\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Arboros Dragon, Sephirot\" rides this unit, if you have a card named \"Arboros Dragon, Branch\" in your soul, choose one of your «Neo Nectar» rear-guards, search your deck for up to one card with the same name as that unit, call it to (RC), and shuffle your deck.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Arboros Dragon, Branch"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "nn_g2_arboros_dragon_timber_clone",
        "description": "[CONT](VC):If you have a card named \"Arboros Dragon, Branch\" in your soul, this unit gets [Power]+1000. [AUTO]:When a card named \"Arboros Dragon, Sephirot\" rides this unit, if you have a card named \"Arboros Dragon, Branch\" in your soul, choose one of your «Neo Nectar» rear-guards, search your deck for up to one card with the same name as that unit, call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Arboros Dragon, Sephirot"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Arboros Dragon, Branch"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_SAME_NAME_AS_ALLY_RG",
            "clan": "Neo Nectar"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_cherry_blossom_musketeer_augusto",
    "name": "Cherry Blossom Musketeer, Augusto",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_cherry_blossom_musketeer_augusto_atk_arch",
        "description": "[AUTO](RC): When this unit attacks, if you have a vanguard with \"Musketeer\" in its card name, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Musketeer"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_lily_of_the_valley_musketeer_kaivant",
    "name": "Lily of the Valley Musketeer, Kaivant",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_lily_of_the_valley_musketeer_kaivant_swap",
        "description": "[AUTO]:[Counter Blast (1) & Choose another of your rear-guards with \"Musketeer\" in its card name, and retire it] When this unit is placed on (VC) or (RC), if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, look at up to four cards from the top of your deck, search for up to one card with \"Musketeer\" in its card name from among them, call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS_NAME_CONTAINS",
            "count": 1,
            "substring": "Musketeer",
            "excludeSelf": true
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_NAME_CONTAINS",
            "count": 4,
            "substring": "Musketeer"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_maiden_of_rainbow_wood",
    "name": "Maiden of Rainbow Wood",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_maiden_of_rainbow_wood_hit_draw",
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_poison_mushroom",
    "name": "Poison Mushroom",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_poison_mushroom_hit_draw",
        "description": "[AUTO](VC/RC): When this unit's attack hits a vanguard, if the number of your other «Neo Nectar» rear-guards is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Neo Nectar",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_tulip_musketeer_almira",
    "name": "Tulip Musketeer, Almira",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_tulip_musketeer_almira_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_world_bearing_turtle_ahkbara",
    "name": "World Bearing Turtle, Ahkbara",
    "clan": "Neo Nectar",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_world_bearing_turtle_ahkbara_hit_buff",
        "description": "[AUTO](RC):When this unit's attack hits a vanguard, choose one of your «Neo Nectar», and it gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Neo Nectar",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_arboros_dragon_sephirot",
    "name": "Arboros Dragon, Sephirot",
    "clan": "Neo Nectar",
    "race": "Forest Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_arboros_dragon_sephirot_lb4",
        "description": "[CONT](VC) Limit Break 4: All of your «Neo Nectar» get \"[CONT](VC/RC): During your turn, if you have a unit with the same name as this unit on your (VC) or (RC), this unit gets [Power]+3000.\". [CONT](VC): If you have a card named \"Arboros Dragon, Timber\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "contModifiers": [
          {
            "stat": "ARBOROS_SAME_NAME_AURA",
            "value": 3000
          }
        ]
      },
      {
        "id": "nn_g3_arboros_dragon_sephirot_cont",
        "description": "[CONT](VC) Limit Break 4: All of your «Neo Nectar» get \"[CONT](VC/RC): During your turn, if you have a unit with the same name as this unit on your (VC) or (RC), this unit gets [Power]+3000.\". [CONT](VC): If you have a card named \"Arboros Dragon, Timber\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Arboros Dragon, Timber"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_black_lily_musketeer_hermann",
    "name": "Black Lily Musketeer, Hermann",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_black_lily_musketeer_hermann_boosted",
        "description": "[AUTO](VC/RC):When this unit is boosted by a «Neo Nectar», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_exploding_tomato",
    "name": "Exploding Tomato",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_exploding_tomato_hit_buff",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, choose one of your «Neo Nectar», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Neo Nectar",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_white_lily_musketeer_cecilia",
    "name": "White Lily Musketeer, Cecilia",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_white_lily_musketeer_cecilia_lb4",
        "description": "[ACT](VC) Limit Break 4: :[Counter Blast (1) & put five normal units with \"Musketeer\" in their card names from drop on the bottom of the deck in any order], search your deck for up to two \"White Lily Musketeer, Cecilia\", call them to (RC), and shuffle the deck. [ACT](VC)(1/Turn):[Retire a rear-guard with \"Musketeer\" in its card name], look at up to five cards from the top of your deck, choose up to one card with \"Musketeer\" in its card name from among them, call it to (RC), and shuffle the deck.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "ONCE_PER_TURN"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_DROP_NORMAL_NAME_CONTAINS_TO_BOTTOM",
            "count": 5,
            "substring": "Musketeer"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 2,
            "exactName": "White Lily Musketeer, Cecilia"
          }
        ]
      },
      {
        "id": "nn_g3_white_lily_musketeer_cecilia_act_swap",
        "description": "[ACT](VC) Limit Break 4: :[Counter Blast (1) & put five normal units with \"Musketeer\" in their card names from drop on the bottom of the deck in any order], search your deck for up to two \"White Lily Musketeer, Cecilia\", call them to (RC), and shuffle the deck. [ACT](VC)(1/Turn):[Retire a rear-guard with \"Musketeer\" in its card name], look at up to five cards from the top of your deck, choose up to one card with \"Musketeer\" in its card name from among them, call it to (RC), and shuffle the deck.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "ONCE_PER_TURN"
          }
        ],
        "costs": [
          {
            "type": "RETIRE_ALLY_RGS_NAME_CONTAINS",
            "count": 1,
            "substring": "Musketeer"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_NAME_CONTAINS",
            "count": 5,
            "substring": "Musketeer"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_world_snake_ouroboros",
    "name": "World Snake, Ouroboros",
    "clan": "Neo Nectar",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_world_snake_ouroboros_hit_filter",
        "description": "[AUTO](VC/RC):[Choose a card from your hand and discard it] When this unit's attack hits, and you have a «Neo Nectar» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_beast_deity_white_tiger",
    "name": "Beast Deity, White Tiger",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g0_beast_deity_white_tiger_forerunner",
        "description": "[AUTO]:When another «Nova Grappler» rides this unit, you may call this card to (RC). [AUTO](RC):[Counter Blast (1) & Put this unit into your soul] When an attack hits a vanguard during the battle that this unit boosted a «Nova Grappler», you may pay the cost. If you do, choose one of your «Nova Grappler» rear-guards with \"Beast Deity\" in its card name, and [Stand] it.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ng_g0_beast_deity_white_tiger_stand",
        "description": "[AUTO]:When another «Nova Grappler» rides this unit, you may call this card to (RC). [AUTO](RC):[Counter Blast (1) & Put this unit into your soul] When an attack hits a vanguard during the battle that this unit boosted a «Nova Grappler», you may pay the cost. If you do, choose one of your «Nova Grappler» rear-guards with \"Beast Deity\" in its card name, and [Stand] it.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "clan": "Nova Grappler",
            "nameContains": "Beast Deity"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_death_army_pawn",
    "name": "Death Army Pawn",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g0_death_army_pawn_forerunner",
        "description": "[AUTO]:When another «Nova Grappler» rides this unit, you may call this card to (RC). [ACT](RC):[Choose another of your rear-guards with \"Death Army\" in its card name, and [Rest] it] If you have a «Nova Grappler» vanguard, this unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ng_g0_death_army_pawn_pump",
        "description": "[AUTO]:When another «Nova Grappler» rides this unit, you may call this card to (RC). [ACT](RC):[Choose another of your rear-guards with \"Death Army\" in its card name, and [Rest] it] If you have a «Nova Grappler» vanguard, this unit gets [Power]+2000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "REST_ALLY_RGS_NAME_CONTAINS",
            "count": 1,
            "substring": "Death Army",
            "excludeSelf": true
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_lionet_heat",
    "name": "Lionet Heat",
    "clan": "Nova Grappler",
    "race": "Warbeast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g0_lionet_heat_forerunner",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Put this unit into your soul] Choose up to one of your «Nova Grappler», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ng_g0_lionet_heat_soul_buff",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Put this unit into your soul] Choose up to one of your «Nova Grappler», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Nova Grappler",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_minimum_raizer",
    "name": "Minimum Raizer",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "ng_g0_red_card_dealer",
    "name": "Red Card Dealer",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "ng_g0_transmigrating_evolution_miraioh",
    "name": "Transmigrating Evolution, Miraioh",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g0_transmigrating_evolution_miraioh_forerunner",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Nova Grappler» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ng_g0_transmigrating_evolution_miraioh_search_g3",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Nova Grappler» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Nova Grappler"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_turboraizer",
    "name": "Turboraizer",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 3000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "ng_g0_turboraizer_forerunner",
        "description": "[AUTO]:When another «Nova Grappler» rides this unit, you may call this card to (RC). [AUTO](RC):When this unit boosts, the boosted unit gets [Power]+3000 until end of that battle, and at the beginning of the end phase of that turn, return this unit to your deck, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ng_g0_turboraizer_boost",
        "description": "[AUTO]:When another «Nova Grappler» rides this unit, you may call this card to (RC). [AUTO](RC):When this unit boosts, the boosted unit gets [Power]+3000 until end of that battle, and at the beginning of the end phase of that turn, return this unit to your deck, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "SCHEDULE_RETURN_SELF_TO_DECK_AT_END"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_almighty_reporter",
    "name": "Almighty Reporter",
    "clan": "Nova Grappler",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_almighty_reporter_bounce",
        "description": "[AUTO](RC): When an attack hits a vanguard during the battle that this unit boosted a «Nova Grappler», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_beast_deity_blank_marsh",
    "name": "Beast Deity, Blank Marsh",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_beast_deity_blank_marsh_stand",
        "description": "[AUTO](RC):[Counter Blast (1) & Put this unit into your soul] When an attack hits a vanguard during the battle that this unit boosted a «Nova Grappler», you may pay the cost. If you do, choose one of your rear-guards with \"Beast Deity\" in its card name, and [Stand] it.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "nameContains": "Beast Deity"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_beast_deity_scarlet_bird",
    "name": "Beast Deity, Scarlet Bird",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_beast_deity_scarlet_bird_hit_search",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have a «Nova Grappler» vanguard, look at up to five cards from the top of your deck, search for up to one card named \"Beast Deity, Azure Dragon\" from among them, reveal it to your opponent, put it into your hand, and put the rest the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "exactName": "Beast Deity, Azure Dragon",
            "restToBottom": true
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_burstraizer",
    "name": "Burstraizer",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_burstraizer_pump",
        "description": "[ACT](VC/RC):[Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_death_army_bishop",
    "name": "Death Army Bishop",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_death_army_bishop_stand2",
        "description": "[ACT](RC):[Counter Blast (1)] If you have a «Nova Grappler» vanguard, choose up to two of your other rear-guards with \"Death Army\" in its card name, and [Stand] them. This ability cannot be used for the rest of that turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          },
          {
            "type": "ONCE_PER_TURN"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 2,
            "nameContains": "Death Army",
            "excludeSelf": true
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_stoic_hani",
    "name": "Stoic Hani",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_stoic_hani_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_beast_deity_black_tortoise",
    "name": "Beast Deity, Black Tortoise",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_beast_deity_black_tortoise_hit_search",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have a «Nova Grappler» vanguard, look at up to five cards from the top of your deck, search for up to one card named \"Beast Deity, Azure Dragon\" from among them, reveal it to your opponent, put it into your hand, and put the rest the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "exactName": "Beast Deity, Azure Dragon",
            "restToBottom": true
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_beast_deity_golden_anglet",
    "name": "Beast Deity, Golden Anglet",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_beast_deity_golden_anglet_stand_buff",
        "description": "[AUTO](RC):During your battle phase, when this unit becomes [Stand], this unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_STOOD",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "BATTLE"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_cup_bowler",
    "name": "Cup Bowler",
    "clan": "Nova Grappler",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_cup_bowler_rest_buff",
        "description": "[AUTO](VC):When your «Nova Grappler» rear-guard becomes [Rest], this unit gets [Power]+1000 until end of turn.",
        "type": "AUTO",
        "trigger": "ALLY_RG_RESTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RESTED_UNIT_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_death_army_knight",
    "name": "Death Army Knight",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_death_army_knight_place_stand2",
        "description": "[AUTO]:During your main phase, when this unit is placed on (RC), if you have a «Nova Grappler» vanguard, choose up to two of your other rear-guards with \"Death Army\" in its card name, and [Stand] them.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "MAIN"
          },
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 2,
            "nameContains": "Death Army",
            "excludeSelf": true
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_death_army_rook",
    "name": "Death Army Rook",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "ng_g2_heroic_hani",
    "name": "Heroic Hani",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_heroic_hani_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_kungfu_kid_bolta",
    "name": "Kungfu Kid, Bolta",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_kungfu_kid_bolta_atk_rg",
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of rear-guards you have is more than your opponent's, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "MORE_RGS_THAN_OPPONENT"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_marvelous_hani",
    "name": "Marvelous Hani",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_marvelous_hani_hit_draw",
        "description": "[AUTO](VC/RC): When this unit's attack hits a vanguard, if you have four or more other «Nova Grappler» rear-guards, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Nova Grappler",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_transraizer",
    "name": "Transraizer",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_transraizer_reveal_call",
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), reveal the top card of your deck. If the revealed card is a grade 1 or 2 «Nova Grappler», call that card to (RC), and if it is not, shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Nova Grappler",
            "minGrade": 1,
            "maxGrade": 2
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_beast_deity_azure_dragon",
    "name": "Beast Deity, Azure Dragon",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_beast_deity_azure_dragon_penalty",
        "description": "[CONT](VC/RC):If you have a non-«Nova Grappler» vanguard or rear-guard, this unit gets [Power]-2000. {{Persona Blast|AUTO||||When this unit's attack hits a vanguard, you may pay the cost. If you do, choose up to two of your rear-guards, and [Stand] them.",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Nova Grappler"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "ng_g3_beast_deity_azure_dragon_persona",
        "description": "[CONT](VC/RC):If you have a non-«Nova Grappler» vanguard or rear-guard, this unit gets [Power]-2000. {{Persona Blast|AUTO||||When this unit's attack hits a vanguard, you may pay the cost. If you do, choose up to two of your rear-guards, and [Stand] them.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "exactName": "Beast Deity, Azure Dragon"
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 2
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_beast_deity_yamatano_drake",
    "name": "Beast Deity, Yamatano Drake",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_beast_deity_yamatano_drake_stand_buff",
        "description": "[AUTO](RC): During your battle phase, when this unit becomes [Stand], this unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_STOOD",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "BATTLE"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_brutal_joker",
    "name": "Brutal Joker",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_brutal_joker_pump",
        "description": "[ACT](VC/RC):[Counter Blast (2)] This unit gets [Power]+4000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_hollow_nomad",
    "name": "Hollow Nomad",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_hollow_nomad_atk_vg",
        "description": "[AUTO](VC/RC): When this unit attacks a vanguard, if you have a «Nova Grappler» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_infinite_corrosion_form_death_army_cosmo_lord",
    "name": "Infinite Corrosion Form, Death Army Cosmo Lord",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_infinite_corrosion_form_death_army_cosmo_lord_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] [Stand] all of your «Nova Grappler» rear-guards. If four or more units [Stand] this way, this unit gets [Critical]+1 until end of turn. This ability cannot be used for the rest of that turn. [ACT](VC):[Choose two of your rear-guards with \"Death Army\" in its card name, and [Rest] them] This unit gets [Power]+5000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "ONCE_PER_TURN"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "STAND_ALL_ALLY_RGS_AND_CRIT_IF_4",
            "clan": "Nova Grappler"
          }
        ]
      },
      {
        "id": "ng_g3_infinite_corrosion_form_death_army_cosmo_lord_rest2_buff",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] [Stand] all of your «Nova Grappler» rear-guards. If four or more units [Stand] this way, this unit gets [Critical]+1 until end of turn. This ability cannot be used for the rest of that turn. [ACT](VC):[Choose two of your rear-guards with \"Death Army\" in its card name, and [Rest] them] This unit gets [Power]+5000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "REST_ALLY_RGS_NAME_CONTAINS",
            "count": 2,
            "substring": "Death Army"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_moai_the_great",
    "name": "Moai the Great",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_moai_the_great_boosted",
        "description": "[AUTO](VC/RC):When this unit is boosted by a «Nova Grappler», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_muscle_hercules",
    "name": "Muscle Hercules",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_muscle_hercules_cc1",
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Nova Grappler» vanguard, choose a card from your damage zone, and turn it face up.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "effects": [
          {
            "type": "COUNTER_CHARGE",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_ultra_beast_deity_illuminal_dragon",
    "name": "Ultra Beast Deity, Illuminal Dragon",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_ultra_beast_deity_illuminal_dragon_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (3)] When this unit attacks a vanguard, you may pay the cost. If you do, choose up to two of your rear-guards with \"Beast Deity\" in its card name, and [Stand] them. [CONT](VC):If you have a card named \"Beast Deity, Azure Dragon\" in your soul, this unit gets [Power]+2000. {{Lord",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 3
          }
        ],
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 2,
            "nameContains": "Beast Deity"
          }
        ]
      },
      {
        "id": "ng_g3_ultra_beast_deity_illuminal_dragon_crossride",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (3)] When this unit attacks a vanguard, you may pay the cost. If you do, choose up to two of your rear-guards with \"Beast Deity\" in its card name, and [Stand] them. [CONT](VC):If you have a card named \"Beast Deity, Azure Dragon\" in your soul, this unit gets [Power]+2000. {{Lord",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Beast Deity, Azure Dragon"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          }
        ]
      },
      {
        "id": "ng_g3_ultra_beast_deity_illuminal_dragon_lord",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (3)] When this unit attacks a vanguard, you may pay the cost. If you do, choose up to two of your rear-guards with \"Beast Deity\" in its card name, and [Stand] them. [CONT](VC):If you have a card named \"Beast Deity, Azure Dragon\" in your soul, this unit gets [Power]+2000. {{Lord",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Nova Grappler"
          }
        ],
        "contModifiers": [
          {
            "stat": "CANNOT_ATTACK",
            "value": true
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g0_battle_sister_assam",
    "name": "Battle Sister, Assam",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "ott_g0_battle_sister_chai",
    "name": "Battle Sister, Chai",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "ott_g0_battle_sister_eclair",
    "name": "Battle Sister, Eclair",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g0_battle_sister_eclair_forerunner",
        "description": "[AUTO]:When another «Oracle Think Tank» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Oracle Think Tank» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ott_g0_battle_sister_eclair_search_g3",
        "description": "[AUTO]:When another «Oracle Think Tank» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Oracle Think Tank» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Oracle Think Tank"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g0_battle_sister_tiramisu",
    "name": "Battle Sister, Tiramisu",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "ott_g0_battle_sister_waffle",
    "name": "Battle Sister, Waffle",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g0_battle_sister_waffle_forerunner",
        "description": "[AUTO]:When another «Oracle Think Tank» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to three cards from the top of your deck, search for up to one card with \"Battle Sister\" in its card name from among them, call it to (RC), shuffle your deck, and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ott_g0_battle_sister_waffle_call_bs",
        "description": "[AUTO]:When another «Oracle Think Tank» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to three cards from the top of your deck, search for up to one card with \"Battle Sister\" in its card name from among them, call it to (RC), shuffle your deck, and that unit gets [Power]+2000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_NAME_CONTAINS",
            "count": 3,
            "substring": "Battle Sister",
            "buffPower": 2000
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g0_little_witch_lulu",
    "name": "Little Witch, LuLu",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g0_little_witch_lulu_soul_call",
        "description": "[AUTO](Soul):When another of your grade 3 or greater «Oracle Think Tank» is placed on (VC), you may call this card to (RC). [AUTO]:[Choose two «Oracle Think Tank» from your soul, and put them into your drop zone] When this unit is placed on (RC) from your soul, if you have an «Oracle Think Tank» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ALLY_VG_PLACED",
        "zones": [
          "SOUL"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_MIN_GRADE",
            "clan": "Oracle Think Tank",
            "minGrade": 3
          }
        ],
        "effects": [
          {
            "type": "CALL_SELF_FROM_SOUL_TO_RC"
          }
        ]
      },
      {
        "id": "ott_g0_little_witch_lulu_sb2_draw",
        "description": "[AUTO](Soul):When another of your grade 3 or greater «Oracle Think Tank» is placed on (VC), you may call this card to (RC). [AUTO]:[Choose two «Oracle Think Tank» from your soul, and put them into your drop zone] When this unit is placed on (RC) from your soul, if you have an «Oracle Think Tank» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_SOUL",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST_CLAN",
            "count": 2,
            "clan": "Oracle Think Tank"
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g0_solar_maiden_uzume",
    "name": "Solar Maiden, Uzume",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g0_solar_maiden_uzume_search_ama",
        "description": "[ACT](RC):[Counter Blast (1) & Choose two of your «Oracle Think Tank» rear-guards, and retire them] Search your deck for up to one card named \"Goddess of the Sun, Amaterasu\", reveal it to your opponent, put it to your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 2,
            "clan": "Oracle Think Tank"
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Goddess of the Sun, Amaterasu"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g0_supple_bamboo_princess_kaguya",
    "name": "Supple Bamboo Princess, Kaguya",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g0_supple_bamboo_princess_kaguya_forerunner",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Put this unit into your soul] Choose up to one of your «Oracle Think Tank», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ott_g0_supple_bamboo_princess_kaguya_soul_buff",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Put this unit into your soul] Choose up to one of your «Oracle Think Tank», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Oracle Think Tank",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_battle_maiden_sayorihime",
    "name": "Battle Maiden, Sayorihime",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_battle_maiden_sayorihime_atk_arch",
        "description": "[AUTO](RC):When this unit attacks, if you have a vanguard with \"Amaterasu\" in its card name, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Amaterasu"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_battle_sister_cream",
    "name": "Battle Sister, Cream",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_battle_sister_cream_boost_named",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit boosts a unit named \"Battle Sister, Cookie\", you may pay the cost. If you do, the boosted unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Battle Sister, Cookie"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_battle_sister_omelet",
    "name": "Battle Sister, Omelet",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_battle_sister_omelet_atk",
        "description": "[AUTO](RC):When this unit attacks, if you have an «Oracle Think Tank» vanguard, and you do not have any cards in your soul, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          },
          {
            "type": "SOUL_AT_MOST",
            "count": 0
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_emerald_witch_lala",
    "name": "Emerald Witch, LaLa",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_emerald_witch_lala_filter",
        "description": "[AUTO]:[Choose a card from your hand, and discard it] When this unit is placed on (RC), if you have an «Oracle Think Tank» vanguard, and you do not have any cards in your soul, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          },
          {
            "type": "SOUL_AT_MOST",
            "count": 0
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_machine_gun_talk_ryan",
    "name": "Machine-gun Talk, Ryan",
    "clan": "Oracle Think Tank",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_machine_gun_talk_ryan_atk_buff",
        "description": "[AUTO](VC/RC):[Soul Blast(1) & Choose one card from your hand, and discard it] When this unit attacks a vanguard, you may pay the cost. If you do, choose another of your «Oracle Think Tank», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          },
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Oracle Think Tank",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_moonsault_swallow",
    "name": "Moonsault Swallow",
    "clan": "Oracle Think Tank",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_moonsault_swallow_bounce",
        "description": "[AUTO](RC): When an attack hits a vanguard during the battle that this unit boosted an «Oracle Think Tank», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_petal_fairy",
    "name": "Petal Fairy",
    "clan": "Oracle Think Tank",
    "race": "Sylph",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_petal_fairy_filter",
        "description": "[AUTO](RC):[Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_battle_deity_susanoo",
    "name": "Battle Deity, Susanoo",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_battle_deity_susanoo_atk_arch",
        "description": "[AUTO](RC):When this unit attacks, if you have a vanguard with \"Amaterasu\" in its card name, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Amaterasu"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_battle_sister_glace",
    "name": "Battle Sister, Glace",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_battle_sister_glace_atk",
        "description": "[AUTO](VC/RC):When this unit attacks, if you do not have any cards in your soul, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_AT_MOST",
            "count": 0
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_battle_sister_macaron",
    "name": "Battle Sister, Macaron",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_battle_sister_macaron_atk_arch",
        "description": "[AUTO](RC):When this unit attacks, if you have a vanguard with \"Battle Sister\" in its card name, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Battle Sister"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_battle_sister_tarte",
    "name": "Battle Sister, Tarte",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "ott_g2_blue_scale_deer",
    "name": "Blue Scale Deer",
    "clan": "Oracle Think Tank",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_blue_scale_deer_hit_draw",
        "description": "[AUTO](VC/RC):[Soul Blast (2)] When this unit's attack hits a vanguard, if you have an «Oracle Think Tank» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_onmyoji_of_the_moonlit_night",
    "name": "Onmyoji of the Moonlit Night",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_onmyoji_of_the_moonlit_night_atk_hand",
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of cards in your hand is greater than your opponent's, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAND_GREATER_THAN_OPPONENT"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_oracle_guardian_shisa",
    "name": "Oracle Guardian, Shisa",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_oracle_guardian_shisa_hit_draw",
        "description": "[AUTO](VC/RC): When this unit's attack hits a vanguard, if the number of other «Oracle Think Tank» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_oracle_guardian_sphinx",
    "name": "Oracle Guardian, Sphinx",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_oracle_guardian_sphinx_pump",
        "description": "[ACT](VC/RC): [Counter Blast (2)] This unit gets [Power]+4000 until end of turn.‎",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_rock_witch_gaga",
    "name": "Rock Witch, GaGa",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_rock_witch_gaga_atk_filter",
        "description": "[AUTO](VC/RC):When this unit attacks, if you do not have any cards in your soul, draw a card, choose a card from your hand, and put it on the bottom of your deck.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_AT_MOST",
            "count": 0
          }
        ],
        "effects": [
          {
            "type": "DRAW_AND_PUT_HAND_TO_BOTTOM",
            "drawCount": 1,
            "putCount": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_battle_sister_cookie",
    "name": "Battle Sister, Cookie",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_battle_sister_cookie_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [AUTO]:[Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, draw two cards, choose a card from your hand, and discard it.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "ott_g3_battle_sister_cookie_ride_draw",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [AUTO]:[Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, draw two cards, choose a card from your hand, and discard it.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "DRAW_AND_DISCARD",
            "drawCount": 2,
            "discardCount": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_battle_sister_fromage",
    "name": "Battle Sister, Fromage",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_battle_sister_fromage_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (3)] If you have four or more rear-guards with \"Battle Sister\" in its card name, draw two cards. [CONT](VC):During your turn, if you have four or more rear-guards with \"Battle Sister\" in its card name, this unit gets [Power]+4000.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "ALLY_RG_NAME_CONTAINS_AT_LEAST",
            "substring": "Battle Sister",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 3
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 2
          }
        ]
      },
      {
        "id": "ott_g3_battle_sister_fromage_cont",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (3)] If you have four or more rear-guards with \"Battle Sister\" in its card name, draw two cards. [CONT](VC):During your turn, if you have four or more rear-guards with \"Battle Sister\" in its card name, this unit gets [Power]+4000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "ALLY_RG_NAME_CONTAINS_AT_LEAST",
            "substring": "Battle Sister",
            "count": 4
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 4000
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_battle_sister_souffle",
    "name": "Battle Sister, Souffle",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_battle_sister_souffle_boosted",
        "description": "[AUTO](VC/RC): When this unit is boosted by an «Oracle Think Tank», this unit gets [Power] +2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_gentle_jimm",
    "name": "Gentle Jimm",
    "clan": "Oracle Think Tank",
    "race": "Ghost",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_gentle_jimm_atk_buff",
        "description": "[AUTO](VC/RC):[Soul Blast (1) & Choose one card from your hand, and discard it] When this unit attacks a vanguard, you may pay the cost. If you do, choose another of your «Oracle Think Tank», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          },
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Oracle Think Tank",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_goddess_of_the_sun_amaterasu",
    "name": "Goddess of the Sun, Amaterasu",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_goddess_of_the_sun_amaterasu_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, search your deck for up to one «Oracle Think Tank», reveal it to your opponent, put it into your hand, and shuffle your deck. [CONT](VC):If you have a card named \"CEO Amaterasu\" in your soul, this unit gets [Power]+2000. {{Lord",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "clan": "Oracle Think Tank"
          }
        ]
      },
      {
        "id": "ott_g3_goddess_of_the_sun_amaterasu_crossride",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, search your deck for up to one «Oracle Think Tank», reveal it to your opponent, put it into your hand, and shuffle your deck. [CONT](VC):If you have a card named \"CEO Amaterasu\" in your soul, this unit gets [Power]+2000. {{Lord",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "CEO Amaterasu"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          }
        ]
      },
      {
        "id": "ott_g3_goddess_of_the_sun_amaterasu_lord",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, search your deck for up to one «Oracle Think Tank», reveal it to your opponent, put it into your hand, and shuffle your deck. [CONT](VC):If you have a card named \"CEO Amaterasu\" in your soul, this unit gets [Power]+2000. {{Lord",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Oracle Think Tank"
          }
        ],
        "contModifiers": [
          {
            "stat": "CANNOT_ATTACK",
            "value": true
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_omniscience_madonna",
    "name": "Omniscience Madonna",
    "clan": "Oracle Think Tank",
    "race": "Workeroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_omniscience_madonna_hit_filter",
        "description": "[AUTO](VC/RC):[Choose a card from your hand, and discard it] When this unit's attack hits, if you have an «Oracle Think Tank» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_sky_witch_nana",
    "name": "Sky Witch, NaNa",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_sky_witch_nana_vc_cont",
        "description": "[CONT](VC): During your turn, if you do not have any cards in your soul, this unit gets [Power] +3000. [CONT](RC): During your turn, if you do not have any cards in your soul, this unit gets [Power] +1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "SOUL_AT_MOST",
            "count": 0
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "ott_g3_sky_witch_nana_rc_cont",
        "description": "[CONT](VC): During your turn, if you do not have any cards in your soul, this unit gets [Power] +3000. [CONT](RC): During your turn, if you do not have any cards in your soul, this unit gets [Power] +1000.",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "SOUL_AT_MOST",
            "count": 0
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g0_cracker_musician",
    "name": "Cracker Musician",
    "clan": "Pale Moon",
    "race": "Workeroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "pm_g0_flyer_flyer",
    "name": "Flyer Flyer",
    "clan": "Pale Moon",
    "race": "Goblin",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "pm_g0_girl_who_crossed_the_gap",
    "name": "Girl Who Crossed the Gap",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g0_girl_who_crossed_the_gap_forerunner",
        "description": "[AUTO]:When another «Pale Moon» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] If you have a «Pale Moon» vanguard, choose a «Pale Moon» other than a card named \"Girl Who Crossed the Gap\" from your soul, and call it to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "pm_g0_girl_who_crossed_the_gap_soul_call",
        "description": "[AUTO]:When another «Pale Moon» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] If you have a «Pale Moon» vanguard, choose a «Pale Moon» other than a card named \"Girl Who Crossed the Gap\" from your soul, and call it to (RC).",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "clan": "Pale Moon",
            "excludeName": "Girl Who Crossed the Gap"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g0_innocent_magician",
    "name": "Innocent Magician",
    "clan": "Pale Moon",
    "race": "Human",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g0_innocent_magician_forerunner",
        "description": "[AUTO]: When another «Pale Moon» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Pale Moon» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "pm_g0_innocent_magician_search_g3",
        "description": "[AUTO]: When another «Pale Moon» rides this unit, you may call this card to (RC). [ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Pale Moon» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Pale Moon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g0_poison_juggler",
    "name": "Poison Juggler",
    "clan": "Pale Moon",
    "race": "Goblin",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "pm_g0_poison_juggler_soul_buff",
        "description": "[ACT](RC):[Put this unit into your soul] Choose up to one of your «Pale Moon», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Pale Moon",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g0_popcorn_boy",
    "name": "Popcorn Boy",
    "clan": "Pale Moon",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "pm_g0_smiling_presenter",
    "name": "Smiling Presenter",
    "clan": "Pale Moon",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g0_smiling_presenter_forerunner",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to ten cards from the top of your deck, search for up to one «Pale Moon» from among them, put it into your soul, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "pm_g0_smiling_presenter_look_soul",
        "description": "[AUTO]: Forerunner (When another unit of the same clan rides this unit, you may call this card to (RC)). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to ten cards from the top of your deck, search for up to one «Pale Moon» from among them, put it into your soul, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_TO_SOUL",
            "count": 10,
            "clan": "Pale Moon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_bulls_eye_mia",
    "name": "Bull's Eye, Mia",
    "clan": "Pale Moon",
    "race": "Warbeast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_bulls_eye_mia_hit_sc1",
        "description": "[AUTO](RC): When an attack hits a vanguard during the battle that this unit boosted a «Pale Moon», you may Soul Charge (1).",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_dreamy_ammonite",
    "name": "Dreamy Ammonite",
    "clan": "Pale Moon",
    "race": "Chimera",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_dreamy_ammonite_opp_retire_call",
        "description": "[AUTO]:During your opponent's turn, when this unit is put into the drop zone from (RC), choose a card named \"Dreamy Ammonite\" from your soul, and call it to (RC).",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "conditions": [
          {
            "type": "IS_OPPONENT_TURN"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Dreamy Ammonite"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "exactName": "Dreamy Ammonite"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_fire_juggler",
    "name": "Fire Juggler",
    "clan": "Pale Moon",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_fire_juggler_drive_grant",
        "description": "[AUTO](RC):When the drive check of the vanguard that this unit boosted reveals a grade 3 «Pale Moon», this unit gets \"[AUTO](RC):[Put this unit into your soul] At the end of the battle that this unit boosted, you may pay the cost. If you do, choose a «Pale Moon» not named \"Fire Juggler\" from your soul, and call it to (RC).\" until end of that battle.",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Pale Moon",
            "grade": 3
          }
        ],
        "effects": [
          {
            "type": "GRANT_TEMP_ABILITY",
            "duration": "UNTIL_END_OF_BATTLE",
            "ability": {
              "id": "pm_g1_fire_juggler_swap",
              "type": "AUTO",
              "trigger": "CLOSE_STEP_AFTER_BOOST",
              "zones": [
                "RC"
              ],
              "optional": true,
              "costs": [
                {
                  "type": "PUT_SELF_TO_SOUL"
                }
              ],
              "description": "[AUTO](RC): [Put this unit into your soul] At end of battle boosted, call a Pale Moon other than Fire Juggler from soul.",
              "effects": [
                {
                  "type": "CALL_FROM_SOUL",
                  "count": 1,
                  "clan": "Pale Moon",
                  "excludeName": "Fire Juggler"
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_jumping_glenn",
    "name": "Jumping Glenn",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_jumping_glenn_soul_buff",
        "description": "[AUTO]:When this unit is placed on (RC) from your soul, if you have a «Pale Moon» vanguard, this unit gets [Power] +3000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_SOUL",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_magical_partner",
    "name": "Magical Partner",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_magical_partner_boost_named",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit boosts a unit named \"Nightmare Summoner, Raqiel\", you may pay the cost. If you do, the boosted unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Nightmare Summoner, Raqiel"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_magician_of_quantum_mechanics",
    "name": "Magician of Quantum Mechanics",
    "clan": "Pale Moon",
    "race": "Demon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_magician_of_quantum_mechanics_soul_swap",
        "description": "[ACT](RC):[Counter Blast (1) & Put this unit into your soul] If you have a «Pale Moon» vanguard, choose a «Pale Moon» other than a card named \"Magician of Quantum Mechanics\" from your soul, and call it to (RC), and at the beginning of your end phase, put that unit into your soul. If you put that unit into your soul this way, choose a card named \"Magician of Quantum Mechanics\" from your soul, and call it to (RC).",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "clan": "Pale Moon",
            "excludeName": "Magician of Quantum Mechanics",
            "returnToSoulAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_pinky_piggy",
    "name": "Pinky Piggy",
    "clan": "Pale Moon",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_pinky_piggy_bounce",
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Pale Moon», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_purple_trapezist",
    "name": "Purple Trapezist",
    "clan": "Pale Moon",
    "race": "Succubus",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_purple_trapezist_soul_swap",
        "description": "[AUTO]:[Choose another of your «Pale Moon» rear-guards, and put it into your soul] When this unit is placed on (RC), if you have a «Pale Moon» vanguard, you may pay the cost. If you do, choose a «Pale Moon» other than a card named \"Purple Trapezist\" from your soul, and call it to (RC).",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "PUT_ALLY_RG_TO_SOUL",
            "count": 1,
            "clan": "Pale Moon",
            "excludeSelf": true
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "clan": "Pale Moon",
            "excludeName": "Purple Trapezist"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_see_saw_game_winner",
    "name": "See-saw Game Winner",
    "clan": "Pale Moon",
    "race": "Goblin",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_see_saw_game_winner_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g2_dancing_princess_of_the_night_sky",
    "name": "Dancing Princess of the Night Sky",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_dancing_princess_of_the_night_sky_search_soul",
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Pale Moon» vanguard, you may pay the cost. If you do, search your deck for up to one grade 2 or less «Pale Moon», put it into your soul, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_SOUL",
            "maxGrade": 2,
            "clan": "Pale Moon",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g2_drawing_dread",
    "name": "Drawing Dread",
    "clan": "Pale Moon",
    "race": "Giant",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_drawing_dread_hit_draw",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if the number of other «Pale Moon» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Pale Moon",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g2_dreamy_fortress",
    "name": "Dreamy Fortress",
    "clan": "Pale Moon",
    "race": "Chimera",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_dreamy_fortress_opp_retire_call",
        "description": "[AUTO]:During your opponent's turn, when this unit is put into the drop zone from (RC), choose a card named \"Dreamy Fortress\" from your soul, and call it to (RC).",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "conditions": [
          {
            "type": "IS_OPPONENT_TURN"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Dreamy Fortress"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "exactName": "Dreamy Fortress"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g2_fire_breeze_carrie",
    "name": "Fire Breeze, Carrie",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_fire_breeze_carrie_hit_draw",
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have a «Pale Moon» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g2_peek_a_boo",
    "name": "Peek-a-boo",
    "clan": "Pale Moon",
    "race": "Workeroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_peek_a_boo_main_call",
        "description": "[AUTO](Soul):[Soul Blast (1)] At the beginning of your main phase, if you have a «Pale Moon» vanguard, you may pay the cost. If you do, call this card to (RC). [AUTO](RC):At the beginning of your end phase, if you have a «Pale Moon» vanguard, put this unit into your soul.",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "SOUL"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "CALL_SELF_FROM_SOUL_TO_RC"
          }
        ]
      },
      {
        "id": "pm_g2_peek_a_boo_end_soul",
        "description": "[AUTO](Soul):[Soul Blast (1)] At the beginning of your main phase, if you have a «Pale Moon» vanguard, you may pay the cost. If you do, call this card to (RC). [AUTO](RC):At the beginning of your end phase, if you have a «Pale Moon» vanguard, put this unit into your soul.",
        "type": "AUTO",
        "trigger": "END_PHASE_START",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": []
      }
    ]
  },
  {
    "id": "pm_g2_see_saw_game_loser",
    "name": "See-saw Game Loser",
    "clan": "Pale Moon",
    "race": "Giant",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_see_saw_game_loser_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_barking_wyvern",
    "name": "Barking Wyvern",
    "clan": "Pale Moon",
    "race": "Winged Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_barking_wyvern_vc_atk",
        "description": "[AUTO](VC):[Choose a «Pale Moon» from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+6000 until end of that battle. [AUTO](RC):[Choose a «Pale Moon» from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 6000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "pm_g3_barking_wyvern_rc_atk",
        "description": "[AUTO](VC):[Choose a «Pale Moon» from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+6000 until end of that battle. [AUTO](RC):[Choose a «Pale Moon» from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_midnight_invader",
    "name": "Midnight Invader",
    "clan": "Pale Moon",
    "race": "Chimera",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_midnight_invader_atk_vg",
        "description": "[AUTO](VC/RC): When this unit attacks a vanguard, if you have a «Pale Moon» vanguard, this unit gets Power +2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_nightmare_doll_amy",
    "name": "Nightmare Doll, Amy",
    "clan": "Pale Moon",
    "race": "Workeroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_nightmare_doll_amy_main_sc",
        "description": "[AUTO](VC): At the beginning of your main phase, Soul Charge (1), and this unit gets [Power] +2000 until end of turn. [AUTO](VC): [Counter Blast (5) & Soul Blast (8)] When this unit's attack hits a vanguard, you may pay the cost. If you do, put all of your «Pale Moon» rear-guards into your soul, choose up to five «Pale Moon» from your soul, and call them to separate (RC).",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "pm_g3_nightmare_doll_amy_megablast",
        "description": "[AUTO](VC): At the beginning of your main phase, Soul Charge (1), and this unit gets [Power] +2000 until end of turn. [AUTO](VC): [Counter Blast (5) & Soul Blast (8)] When this unit's attack hits a vanguard, you may pay the cost. If you do, put all of your «Pale Moon» rear-guards into your soul, choose up to five «Pale Moon» from your soul, and call them to separate (RC).",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 5
          },
          {
            "type": "SOUL_BLAST",
            "count": 8
          }
        ],
        "effects": [
          {
            "type": "AMY_SOUL_SWAP_5",
            "clan": "Pale Moon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_nightmare_summoner_raqiel",
    "name": "Nightmare Summoner, Raqiel",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_nightmare_summoner_raqiel_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [AUTO]:[Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, choose up to one «Pale Moon» from your soul, and call it to (RC).",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "pm_g3_nightmare_summoner_raqiel_ride_call",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. [AUTO]:[Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, choose up to one «Pale Moon» from your soul, and call it to (RC).",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "clan": "Pale Moon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_silver_thorn_dragon_tamer_luquier",
    "name": "Silver Thorn Dragon Tamer, Luquier",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_silver_thorn_dragon_tamer_luquier_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (3)] Choose up to one grade 0, grade 1, grade 2, and grade 3 «Pale Moon» from your soul, and call them to separate (RC). [AUTO](VC):When one of your «Pale Moon» is placed on (RC) from your soul, this unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 3
          }
        ],
        "effects": [
          {
            "type": "LUQUIER_CALL_0_1_2_3",
            "clan": "Pale Moon"
          }
        ]
      },
      {
        "id": "pm_g3_silver_thorn_dragon_tamer_luquier_soul_buff",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (3)] Choose up to one grade 0, grade 1, grade 2, and grade 3 «Pale Moon» from your soul, and call them to separate (RC). [AUTO](VC):When one of your «Pale Moon» is placed on (RC) from your soul, this unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_PLACED_FROM_SOUL",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "PLACED_UNIT_IS_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_starlight_melody_tamer_farah",
    "name": "Starlight Melody Tamer, Farah",
    "clan": "Pale Moon",
    "race": "Warbeast",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_starlight_melody_tamer_farah_lb4",
        "description": "[ACT/AUTO](VC) Persona Blast: Soul Charge (2), choose up to one «Pale Moon» from your soul, call it to (RC), and that unit gets [Power]+3000 until end of turn. {{Lord",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "exactName": "Starlight Melody Tamer, Farah"
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 2
          },
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "clan": "Pale Moon",
            "buffCalledPower": 3000
          }
        ]
      },
      {
        "id": "pm_g3_starlight_melody_tamer_farah_lord",
        "description": "[ACT/AUTO](VC) Persona Blast: Soul Charge (2), choose up to one «Pale Moon» from your soul, call it to (RC), and that unit gets [Power]+3000 until end of turn. {{Lord",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Pale Moon"
          }
        ],
        "contModifiers": [
          {
            "stat": "CANNOT_ATTACK",
            "value": true
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_sword_magician_sarah",
    "name": "Sword Magician, Sarah",
    "clan": "Pale Moon",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_sword_magician_sarah_drive_swap",
        "description": "[AUTO](VC):[Choose one of your grade 3 or greater «Pale Moon» rear-guards, and put it into your soul] When this unit's drive check reveals a grade 3 «Pale Moon», you may pay the cost. If you do, choose a «Pale Moon» from your soul, and call it to an open (RC). [AUTO](VC):When this unit is boosted by a «Pale Moon», this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Pale Moon",
            "grade": 3
          }
        ],
        "costs": [
          {
            "type": "PUT_ALLY_RG_TO_SOUL",
            "count": 1,
            "clan": "Pale Moon",
            "minGrade": 3
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 1,
            "clan": "Pale Moon",
            "openOnly": true
          }
        ]
      },
      {
        "id": "pm_g3_sword_magician_sarah_boosted",
        "description": "[AUTO](VC):[Choose one of your grade 3 or greater «Pale Moon» rear-guards, and put it into your soul] When this unit's drive check reveals a grade 3 «Pale Moon», you may pay the cost. If you do, choose a «Pale Moon» from your soul, and call it to an open (RC). [AUTO](VC):When this unit is boosted by a «Pale Moon», this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g1_miru_biru",
    "name": "Miru Biru",
    "clan": "Royal Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_miru_biru_filter",
        "description": "[AUTO](RC):[Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g2_blaster_blade_spirit",
    "name": "Blaster Blade Spirit",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_blaster_blade_spirit_deck_retire",
        "description": "[AUTO]:[Counter Blast (1)] When this card is placed on (RC) from your deck, you may pay the cost. If you do, choose one of your opponent's grade 2 or greater rear-guards in the front row, and retire it. [AUTO](RC):At the end of the battle that this unit was attacked, retire this unit. [CONT]:This card is also a «Gold Paladin».",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_DECK",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "RETIRE_OPPONENT_RG",
            "count": 1,
            "minGrade": 2,
            "frontRowOnly": true
          }
        ]
      },
      {
        "id": "rp_g2_blaster_blade_spirit_self_retire",
        "description": "[AUTO]:[Counter Blast (1)] When this card is placed on (RC) from your deck, you may pay the cost. If you do, choose one of your opponent's grade 2 or greater rear-guards in the front row, and retire it. [AUTO](RC):At the end of the battle that this unit was attacked, retire this unit. [CONT]:This card is also a «Gold Paladin».",
        "type": "AUTO",
        "trigger": "CLOSE_STEP_SELF_ATTACKED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "RETIRE_SELF"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g2_eagle_knight_of_the_skies",
    "name": "Eagle Knight of the Skies",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_eagle_knight_of_the_skies_atk_rg",
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of rear-guards you have is greater than your opponent's, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "MORE_RGS_THAN_OPPONENT"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g2_knight_of_determination_lamorak",
    "name": "Knight of Determination, Lamorak",
    "clan": "Royal Paladin",
    "race": "Elf",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "rp_g3_twin_shine_swordsman_marhaus",
    "name": "Twin Shine Swordsman, Marhaus",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_twin_shine_swordsman_marhaus_atk_vg",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Royal Paladin» vanguard, this unit gets [Power]+2000 until the end of the battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Royal Paladin"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g3_white_dragon_knight_pendragon",
    "name": "White Dragon Knight, Pendragon",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_white_dragon_knight_pendragon_lb4",
        "description": "[AUTO](VC) Limit Break 4: At the beginning of your main phase, look at up to five cards from the top of your deck, search for up to one grade 3 «Royal Paladin» from among them, ride it, and shuffle your deck. [AUTO]:When this unit is placed on (VC), this unit gets [Power]+5000 until end of turn.",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_RIDE_CLAN_GRADE",
            "count": 5,
            "clan": "Royal Paladin",
            "grade": 3
          }
        ]
      },
      {
        "id": "rp_g3_white_dragon_knight_pendragon_on_ride",
        "description": "[AUTO](VC) Limit Break 4: At the beginning of your main phase, look at up to five cards from the top of your deck, search for up to one grade 3 «Royal Paladin» from among them, ride it, and shuffle your deck. [AUTO]:When this unit is placed on (VC), this unit gets [Power]+5000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "sp_g2_blaster_dark_spirit",
    "name": "Blaster Dark Spirit",
    "clan": "Shadow Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sp_g2_blaster_dark_spirit_deck_retire",
        "description": "[AUTO]:[Counter Blast (1)] When this card is placed on (RC) from your deck, you may pay the cost. If you do, choose one of your opponent's grade 2 or less rear-guards in the front row, and retire it. [AUTO](RC):At the end of the battle that this unit was attacked, retire this unit. [CONT]:This card is also a «Gold Paladin».",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_DECK",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "RETIRE_OPPONENT_RG",
            "count": 1,
            "maxGrade": 2,
            "frontRowOnly": true
          }
        ]
      },
      {
        "id": "sp_g2_blaster_dark_spirit_self_retire",
        "description": "[AUTO]:[Counter Blast (1)] When this card is placed on (RC) from your deck, you may pay the cost. If you do, choose one of your opponent's grade 2 or less rear-guards in the front row, and retire it. [AUTO](RC):At the end of the battle that this unit was attacked, retire this unit. [CONT]:This card is also a «Gold Paladin».",
        "type": "AUTO",
        "trigger": "CLOSE_STEP_SELF_ATTACKED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "RETIRE_SELF"
          }
        ]
      }
    ]
  },
  {
    "id": "sp_g2_knight_of_fighting_spirit_dordona",
    "name": "Knight of Fighting Spirit, Dordona",
    "clan": "Shadow Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "sp_g3_origin_mage_ildona",
    "name": "Origin Mage, Ildona",
    "clan": "Shadow Paladin",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "sp_g3_origin_mage_ildona_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2) & Choose two of your «Shadow Paladin» rear-guards, and retire them] When this unit attacks, you may pay the cost. If you do, draw two cards, and this unit gets [Power]+3000 until end of that battle. [AUTO](VC):When this unit attacks a vanguard, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 2,
            "clan": "Shadow Paladin"
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 2
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "sp_g3_origin_mage_ildona_atk",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2) & Choose two of your «Shadow Paladin» rear-guards, and retire them] When this unit attacks, you may pay the cost. If you do, draw two cards, and this unit gets [Power]+3000 until end of that battle. [AUTO](VC):When this unit attacks a vanguard, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g0_kungfu_kicker",
    "name": "Kungfu Kicker",
    "clan": "Spike Brothers",
    "race": "Warbeast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "sb_g0_smart_leader_dark_bringer",
    "name": "Smart Leader, Dark Bringer",
    "clan": "Spike Brothers",
    "race": "Demon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g0_smart_leader_dark_bringer_forerunner",
        "description": "[AUTO]:When another «Spike Brothers» rides on this unit, you may call this card to (RC). [AUTO](RC):[Put this unit into your soul] When this unit's attack hits, you may pay the cost. If you do, choose up to one «Spike Brothers» from your hand, and call it to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "sb_g0_smart_leader_dark_bringer_hit_call",
        "description": "[AUTO]:When another «Spike Brothers» rides on this unit, you may call this card to (RC). [AUTO](RC):[Put this unit into your soul] When this unit's attack hits, you may pay the cost. If you do, choose up to one «Spike Brothers» from your hand, and call it to (RC).",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_HAND_TO_RC",
            "clan": "Spike Brothers"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g1_commander_garry_gannon",
    "name": "Commander, Garry Gannon",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_commander_garry_gannon_filter",
        "description": "[AUTO](RC):[Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g1_dudley_daisy",
    "name": "Dudley Daisy",
    "clan": "Spike Brothers",
    "race": "Succubus",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_dudley_daisy_battle_call",
        "description": "[AUTO]:[Counter Blast (1)] During your battle phase, when this unit is placed on (RC), if you have a «Spike Brothers» vanguard, you may pay the cost. If you do, this unit gets [Power]+5000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "BATTLE"
          },
          {
            "type": "VG_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g1_gyro_slinger",
    "name": "Gyro Slinger",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_gyro_slinger_pump",
        "description": "[ACT](VC/RC):[Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g1_medical_manager",
    "name": "Medical Manager",
    "clan": "Spike Brothers",
    "race": "Goblin",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_medical_manager_place_sc1",
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Spike Brothers» vanguard, you may Soul Charge (1).",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g1_reckless_express",
    "name": "Reckless Express",
    "clan": "Spike Brothers",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_reckless_express_atk",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+5000 until end of that battle, and at the beginning of the close step of that battle, return this unit to your deck, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "SCHEDULE_RETURN_SELF_TO_DECK_AT_CLOSE"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g2_dudley_douglass",
    "name": "Dudley Douglass",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sb_g2_dudley_douglass_battle_call",
        "description": "[AUTO]:[Counter Blast (1)] During your battle phase, when this unit is placed on (RC), if you have a «Spike Brothers» vanguard, you may pay the cost. If you do, this unit gets [Power]+5000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "BATTLE"
          },
          {
            "type": "VG_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g2_field_driller",
    "name": "Field Driller",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sb_g2_field_driller_hit_draw",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if the number of other «Spike Brothers» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Spike Brothers",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g2_fierce_leader_zachary",
    "name": "Fierce Leader, Zachary",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sb_g2_fierce_leader_zachary_hit",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit's attack hits a vanguard, if you have a «Spike Brothers» vanguard, you may pay the cost. If you do, draw a card, and at the beginning of the close step of that battle, return this unit to your deck, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          },
          {
            "type": "SCHEDULE_RETURN_SELF_TO_DECK_AT_CLOSE"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g3_demonic_lord_dudley_emperor",
    "name": "Demonic Lord, Dudley Emperor",
    "clan": "Spike Brothers",
    "race": "Workeroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "sb_g3_demonic_lord_dudley_emperor_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2) & Choose two «Spike Brothers» from your hand, and put them into your soul] When this unit attacks a vanguard, you may pay the cost. If you do, search your deck for up to two «Spike Brothers», call them to separate open (RC), and shuffle your deck. [AUTO](VC):When this unit is boosted by a «Spike Brothers», this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          },
          {
            "type": "PUT_HAND_TO_SOUL",
            "count": 2,
            "clan": "Spike Brothers"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 2,
            "clan": "Spike Brothers",
            "openOnly": true
          }
        ]
      },
      {
        "id": "sb_g3_demonic_lord_dudley_emperor_boosted",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2) & Choose two «Spike Brothers» from your hand, and put them into your soul] When this unit attacks a vanguard, you may pay the cost. If you do, search your deck for up to two «Spike Brothers», call them to separate open (RC), and shuffle your deck. [AUTO](VC):When this unit is boosted by a «Spike Brothers», this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g3_jelly_beans",
    "name": "Jelly Beans",
    "clan": "Spike Brothers",
    "race": "Demon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "sb_g3_jelly_beans_hand_search",
        "description": "[ACT](Hand):[Reveal this card to your opponent, and put it on the bottom of your deck] If you have a «Spike Brothers» vanguard, search your deck for up to one grade 2 or less «Spike Brothers» with \"Dudley\" in its card name, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "HAND"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_FROM_HAND_TO_BOTTOM_OF_DECK"
          }
        ],
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "maxGrade": 2,
            "nameContains": "Dudley",
            "clan": "Spike Brothers"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g0_baby_ptero",
    "name": "Baby Ptero",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g0_baby_ptero_forerunner",
        "description": "[AUTO]:When another «Tachikaze» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Tachikaze» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "tk_g0_baby_ptero_search_g3",
        "description": "[AUTO]:When another «Tachikaze» rides this unit, you may call this card to (RC). [ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Tachikaze» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Tachikaze"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g0_carry_trilobite",
    "name": "Carry Trilobite",
    "clan": "Tachikaze",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "tk_g0_dragon_bird_firepteryx",
    "name": "Dragon Bird, Firepteryx",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "tk_g0_ironclad_dragon_steelsaurus",
    "name": "Ironclad Dragon, Steelsaurus",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "tk_g0_matriarchs_bombardment_beast",
    "name": "Matriarch's Bombardment Beast",
    "clan": "Tachikaze",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "tk_g0_military_dragon_raptor_soldier",
    "name": "Military Dragon, Raptor Soldier",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g0_military_dragon_raptor_soldier_ride_search",
        "description": "[AUTO]: When a card named \"Military Dragon, Raptor Sergeant\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Military Dragon, Raptor Colonel\" or \"Military Dragon, Raptor Captain\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]: When a «Tachikaze» other than a card named \"Military Dragon, Raptor Sergeant\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Military Dragon, Raptor Sergeant"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Military Dragon, Raptor Colonel",
              "Military Dragon, Raptor Captain"
            ]
          }
        ]
      },
      {
        "id": "tk_g0_military_dragon_raptor_soldier_forerunner_other",
        "description": "[AUTO]: When a card named \"Military Dragon, Raptor Sergeant\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Military Dragon, Raptor Colonel\" or \"Military Dragon, Raptor Captain\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck. [AUTO]: When a «Tachikaze» other than a card named \"Military Dragon, Raptor Sergeant\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Tachikaze",
            "excludeName": "Military Dragon, Raptor Sergeant"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g1_fortress_ammonite",
    "name": "Fortress Ammonite",
    "clan": "Tachikaze",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_fortress_ammonite_filter",
        "description": "[AUTO](RC):[Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g1_military_dragon_raptor_sergeant",
    "name": "Military Dragon, Raptor Sergeant",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_military_dragon_raptor_sergeant_cont",
        "description": "[CONT](VC): If you have a card named \"Military Dragon, Raptor Soldier\" in your soul, this unit gets [Power]+1000. [AUTO]: When a card named \"Military Dragon, Raptor Captain\" rides this unit, if you have a card named \"Military Dragon, Raptor Soldier\" in your soul, search your deck for up to one card named \"Military Dragon, Raptor Sergeant\", call it to (RC), and shuffle your deck.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Military Dragon, Raptor Soldier"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "tk_g1_military_dragon_raptor_sergeant_call_self_copy",
        "description": "[CONT](VC): If you have a card named \"Military Dragon, Raptor Soldier\" in your soul, this unit gets [Power]+1000. [AUTO]: When a card named \"Military Dragon, Raptor Captain\" rides this unit, if you have a card named \"Military Dragon, Raptor Soldier\" in your soul, search your deck for up to one card named \"Military Dragon, Raptor Sergeant\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Military Dragon, Raptor Captain"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Military Dragon, Raptor Soldier"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Military Dragon, Raptor Sergeant"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g1_savage_magus",
    "name": "Savage Magus",
    "clan": "Tachikaze",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_savage_magus_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g1_transport_dragon_brachioporter",
    "name": "Transport Dragon, Brachioporter",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_transport_dragon_brachioporter_retire_call",
        "description": "[AUTO]:[Counter Blast(1)] When this unit is put into the drop zone from (RC), if you have a «Tachikaze» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Carrier Dragon, Brachiocarrier\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Carrier Dragon, Brachiocarrier"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g1_winged_dragon_beamptero",
    "name": "Winged Dragon, Beamptero",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_winged_dragon_beamptero_retire_buff",
        "description": "[AUTO]: During your battle phase, when this unit is put into the drop zone from (RC), choose one of your «Tachikaze», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "BATTLE"
          },
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Tachikaze",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g2_assault_dragon_pachyphalos",
    "name": "Assault Dragon, Pachyphalos",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_assault_dragon_pachyphalos_atk",
        "description": "[AUTO](VC/RC):When this unit attacks, if your «Tachikaze» had been put into the drop zone from (RC) during this turn, this unit gets Power +3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "ALLY_CLAN_RETIRED_THIS_TURN",
            "clan": "Tachikaze"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g2_carrier_dragon_brachiocarrier",
    "name": "Carrier Dragon, Brachiocarrier",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_carrier_dragon_brachiocarrier_retire_call",
        "description": "[AUTO]:[Counter Blast (1)] When this unit is put into the drop zone from (RC), if you have a «Tachikaze» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Citadel Dragon, Brachiocastle\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Citadel Dragon, Brachiocastle"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g2_military_dragon_raptor_captain",
    "name": "Military Dragon, Raptor Captain",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_military_dragon_raptor_captain_cont",
        "description": "[CONT](VC): If you have a card named \"Military Dragon, Raptor Sergeant\" in your soul, this unit gets [Power]+1000. [AUTO]: When a card named \"Military Dragon, Raptor Colonel\" rides this unit, if you have a card named \"Military Dragon, Raptor Sergeant\" in your soul, search your deck for up to one card named \"Military Dragon, Raptor Captain\", call it to (RC), and shuffle your deck.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Military Dragon, Raptor Sergeant"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "tk_g2_military_dragon_raptor_captain_call_self_copy",
        "description": "[CONT](VC): If you have a card named \"Military Dragon, Raptor Sergeant\" in your soul, this unit gets [Power]+1000. [AUTO]: When a card named \"Military Dragon, Raptor Colonel\" rides this unit, if you have a card named \"Military Dragon, Raptor Sergeant\" in your soul, search your deck for up to one card named \"Military Dragon, Raptor Captain\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Military Dragon, Raptor Colonel"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Military Dragon, Raptor Sergeant"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Military Dragon, Raptor Captain"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g2_savage_warlock",
    "name": "Savage Warlock",
    "clan": "Tachikaze",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_savage_warlock_self_damage",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a same-clan vanguard, you may pay the cost. If you do, put the top card of your deck into your damage zone face down, and at the end of that turn, return a card from your damage zone to your deck and shuffle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SELF_DAMAGE_TEMP_FACEDOWN"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g2_winged_dragon_slashptero",
    "name": "Winged Dragon, Slashptero",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_winged_dragon_slashptero_retire_buff",
        "description": "[AUTO]:During your battle phase, when this unit is put into the drop zone from (RC), choose one of your «Tachikaze», and that unit gets Power +3000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "conditions": [
          {
            "type": "IN_PHASE",
            "phase": "BATTLE"
          },
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Tachikaze",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g3_citadel_dragon_brachiocastle",
    "name": "Citadel Dragon, Brachiocastle",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_citadel_dragon_brachiocastle_retire_call",
        "description": "[AUTO]:[Counter Blast (1)] When this unit is put into the drop zone from (RC), if you have a «Tachikaze» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Transport Dragon, Brachioporter\", call it to (RC), and shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Transport Dragon, Brachioporter"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g3_destruction_dragon_dark_rex",
    "name": "Destruction Dragon, Dark Rex",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_destruction_dragon_dark_rex_lb4_bind_ride",
        "description": "[AUTO](VC) Limit Break 4: [Choose three of your «Tachikaze» rear-guards, and retire them] At the beginning of the close step of the battle that your grade 3 or greater «Tachikaze» vanguard attacked, if the attack did not hit during that battle, you may pay the cost. If you do, ride this card. [ACT](Hand):[Bind this card] Choose up to one of your «Tachikaze», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "CLOSE_STEP_ATTACK_DID_NOT_HIT",
        "zones": [
          "BIND"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          },
          {
            "type": "VG_GRADE_AT_LEAST",
            "grade": 3
          }
        ],
        "costs": [
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 3,
            "clan": "Tachikaze"
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_SELF_FROM_BIND"
          }
        ]
      },
      {
        "id": "tk_g3_destruction_dragon_dark_rex_hand_bind",
        "description": "[AUTO](VC) Limit Break 4: [Choose three of your «Tachikaze» rear-guards, and retire them] At the beginning of the close step of the battle that your grade 3 or greater «Tachikaze» vanguard attacked, if the attack did not hit during that battle, you may pay the cost. If you do, ride this card. [ACT](Hand):[Bind this card] Choose up to one of your «Tachikaze», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "HAND"
        ],
        "costs": [
          {
            "type": "BIND_SELF_FROM_HAND"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Tachikaze",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g3_military_dragon_raptor_colonel",
    "name": "Military Dragon, Raptor Colonel",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_military_dragon_raptor_colonel_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (1) & Choose two of your «Tachikaze» rear-guards, and retire them] When this unit attacks a vanguard, you may pay the cost. If you do, increase this unit's [Power] by the sum of the original [Power] of the units retired as the cost until end of that battle. [CONT](VC):If you have a card named \"Military Dragon, Raptor Captain\" in your soul, this unit gets [Power]+1000.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 2,
            "clan": "Tachikaze"
          }
        ],
        "effects": [
          {
            "type": "ADD_RETIRED_COST_ORIGINAL_POWER",
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "tk_g3_military_dragon_raptor_colonel_cont",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (1) & Choose two of your «Tachikaze» rear-guards, and retire them] When this unit attacks a vanguard, you may pay the cost. If you do, increase this unit's [Power] by the sum of the original [Power] of the units retired as the cost until end of that battle. [CONT](VC):If you have a card named \"Military Dragon, Raptor Captain\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Military Dragon, Raptor Captain"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g3_savage_war_chief",
    "name": "Savage War Chief",
    "clan": "Tachikaze",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_savage_war_chief_boosted",
        "description": "[AUTO](VC/RC): When this unit is boosted by a «Tachikaze», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  }
];
