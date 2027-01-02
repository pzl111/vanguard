import { CardDefinition } from '../../engine/types.ts';

/**
 * All 157 Season 2 cards for the 3 new Season 2 clans:
 * Gold Paladin (65), Aqua Force (48), and Angel Feather (44).
 */
export const SEASON2_NEW_CLAN_CARDS: CardDefinition[] = [
  {
    "id": "gp_g3_great_silver_wolf_garmore",
    "name": "Great Silver Wolf, Garmore",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_great_silver_wolf_garmore_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle.",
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
        "id": "gp_g3_great_silver_wolf_garmore_ride_call",
        "description": "[AUTO]: [Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, search your deck for up to one grade 2 or less «Gold Paladin», call it to (RC), and shuffle your deck.",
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
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "clan": "Gold Paladin",
            "maxGrade": 2
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_great_silver_wolf_garmore.webp"
  },
  {
    "id": "gp_g3_sleygal_double_edge",
    "name": "Sleygal Double Edge",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_sleygal_double_edge_act_pump",
        "description": "[ACT](VC/RC):[Counter Blast (1)] If the number of other «Gold Paladin» rear-guards you have is four or more, this unit gets [Power]+2000 until end of turn.",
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
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Gold Paladin",
            "count": 4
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_sleygal_double_edge.webp"
  },
  {
    "id": "gp_g3_battlefield_storm_sagramore",
    "name": "Battlefield Storm, Sagramore",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_battlefield_storm_sagramore_atk_0",
        "description": "[AUTO](VC/RC):[Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until the end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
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
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_battlefield_storm_sagramore.webp"
  },
  {
    "id": "gp_g2_knight_of_superior_skills_beaumains",
    "name": "Knight of Superior Skills, Beaumains",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g2_knight_of_superior_skills_beaumains.webp"
  },
  {
    "id": "gp_g2_sleygal_sword",
    "name": "Sleygal Sword",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_sleygal_sword_act_pump",
        "description": "[ACT](VC/RC):[Counter Blast (1)] If the number of other «Gold Paladin» rear-guards you have is four or more, this unit gets [Power]+2000 until end of turn.",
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
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Gold Paladin",
            "count": 4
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_sleygal_sword.webp"
  },
  {
    "id": "gp_g2_sacred_guardian_beast_nemean_lion",
    "name": "Sacred Guardian Beast, Nemean Lion",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_sacred_guardian_beast_nemean_lion_intercept",
        "description": "[AUTO]:When this unit intercepts, if you have a «Gold Paladin» vanguard, this unit gets [Shield]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_sacred_guardian_beast_nemean_lion.webp"
  },
  {
    "id": "gp_g2_charging_chariot_knight",
    "name": "Charging Chariot Knight",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_charging_chariot_knight_atk_0",
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of cards in your hand is less than your opponent's, this unit gets [Power]+3000 until end of that battle.",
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_charging_chariot_knight.webp"
  },
  {
    "id": "gp_g1_knight_of_elegant_skills_gareth",
    "name": "Knight of Elegant Skills, Gareth",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g1_knight_of_elegant_skills_gareth.webp"
  },
  {
    "id": "gp_g1_evil_slaying_swordsman_haugan",
    "name": "Evil Slaying Swordsman, Haugan",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_evil_slaying_swordsman_haugan_act_pump",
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_evil_slaying_swordsman_haugan.webp"
  },
  {
    "id": "gp_g1_precipice_whirlwind_sagramore",
    "name": "Precipice Whirlwind, Sagramore",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_precipice_whirlwind_sagramore_boost_filter",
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_precipice_whirlwind_sagramore.webp"
  },
  {
    "id": "gp_g1_charjgal",
    "name": "Charjgal",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_charjgal_boost_unit",
        "description": "[AUTO](RC): [Soul Blast (1)] When this unit boosts a unit named \"Great Silver Wolf, Garmore\", you may pay the cost. If you do, the boosted unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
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
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Great Silver Wolf, Garmore"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_charjgal.webp"
  },
  {
    "id": "gp_g1_blessing_owl",
    "name": "Blessing Owl",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_blessing_owl_place_buff",
        "description": "[AUTO]: When this unit is placed on (RC), choose another of your «Gold Paladin», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Gold Paladin",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_blessing_owl.webp"
  },
  {
    "id": "gp_g1_silver_fang_witch",
    "name": "Silver Fang Witch",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_silver_fang_witch_sb2_draw",
        "description": "[AUTO]:[Soul Blast (2)] When this unit is placed on (RC), if you have a «Gold Paladin» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_silver_fang_witch.webp"
  },
  {
    "id": "gp_g0_grassland_breeze_sagramore",
    "name": "Grassland Breeze, Sagramore",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 0,
    "basePower": 6000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_grassland_breeze_sagramore.webp"
  },
  {
    "id": "gp_g0_silent_punisher",
    "name": "Silent Punisher",
    "clan": "Gold Paladin",
    "race": "Demon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_silent_punisher.webp"
  },
  {
    "id": "gp_g0_weapons_dealer_gwydion",
    "name": "Weapons Dealer, Gwydion",
    "clan": "Gold Paladin",
    "race": "Gnome",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_weapons_dealer_gwydion.webp"
  },
  {
    "id": "gp_g0_fortune_bell",
    "name": "Fortune Bell",
    "clan": "Gold Paladin",
    "race": "Sylph",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_fortune_bell.webp"
  },
  {
    "id": "gp_g0_elixir_sommelier",
    "name": "Elixir Sommelier",
    "clan": "Gold Paladin",
    "race": "Elf",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_elixir_sommelier.webp"
  },
  {
    "id": "aqf_g3_navalgazer_dragon",
    "name": "Navalgazer Dragon",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_navalgazer_dragon_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] Until end of turn, this unit gets [Power]+3000 and \"[AUTO](VC): When this unit attacks a vanguard, if it is the third battle of that turn or more, choose one of your «Aqua Force» rear-guards, and [Stand] it.\".",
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
            "type": "GRANT_TEMP_ABILITY",
            "duration": "UNTIL_END_OF_TURN",
            "ability": {
              "id": "aqf_g3_navalgazer_dragon_lb4_stand",
              "description": "[AUTO](VC): When this unit attacks a vanguard, if it is the third battle of that turn or more, stand one of your «Aqua Force» rear-guards.",
              "type": "AUTO",
              "trigger": "ATTACK_DECLARED_VG",
              "zones": [
                "VC"
              ],
              "conditions": [
                {
                  "type": "BATTLE_COUNT_AT_LEAST",
                  "count": 3
                }
              ],
              "effects": [
                {
                  "type": "STAND_ALLY_RG",
                  "count": 1,
                  "clan": "Aqua Force"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "aqf_g3_navalgazer_dragon_atk",
        "description": "[AUTO](VC): When this unit attacks a vanguard, this unit gets [Power]+2000 until end of that battle.",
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
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_navalgazer_dragon.webp"
  },
  {
    "id": "aqf_g3_marine_general_of_the_full_tides_xenophon",
    "name": "Marine General of the Full Tides, Xenophon",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_marine_general_of_the_full_tides_xenophon_atk_0",
        "description": "[AUTO](VC):When this unit attacks, if it is the third battle of that turn or more, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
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
      },
      {
        "id": "aqf_g3_marine_general_of_the_full_tides_xenophon_atk_1",
        "description": "[AUTO](RC):When this unit attacks, if you have an «Aqua Force» vanguard, and if it is the third battle of that turn or more, this unit gets [Power]+1000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_marine_general_of_the_full_tides_xenophon.webp"
  },
  {
    "id": "aqf_g3_key_anchor_dabid",
    "name": "Key Anchor, Dabid",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_key_anchor_dabid_atk_0",
        "description": "[AUTO](VC/RC):[Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until the end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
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
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_key_anchor_dabid.webp"
  },
  {
    "id": "aqf_g2_tear_knight_lazarus",
    "name": "Tear Knight, Lazarus",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g2_tear_knight_lazarus.webp"
  },
  {
    "id": "aqf_g2_marine_general_of_the_restless_tides_algos",
    "name": "Marine General of the Restless Tides, Algos",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "aqf_g2_marine_general_of_the_restless_tides_algos_hit_draw",
        "description": "[AUTO](VC/RC): When this unit's attack hits a vanguard, if you have an «Aqua Force» vanguard, and if it is the fourth battle of that turn or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g2_marine_general_of_the_restless_tides_algos.webp"
  },
  {
    "id": "aqf_g2_coral_assault",
    "name": "Coral Assault",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "aqf_g2_coral_assault_atk_0",
        "description": "[AUTO](VC/RC):When this unit attacks, if you have an «Aqua Force» vanguard, and if it is the third battle of that turn or more, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g2_coral_assault.webp"
  },
  {
    "id": "aqf_g2_titan_of_the_infinite_trench",
    "name": "Titan of the Infinite Trench",
    "clan": "Aqua Force",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "aqf_g2_titan_of_the_infinite_trench_intercept",
        "description": "[AUTO]:When this unit intercepts, if you have an «Aqua Force» vanguard, this unit gets [Shield]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g2_titan_of_the_infinite_trench.webp"
  },
  {
    "id": "aqf_g1_tear_knight_theo",
    "name": "Tear Knight, Theo",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g1_tear_knight_theo.webp"
  },
  {
    "id": "aqf_g1_tear_knight_cyprus",
    "name": "Tear Knight, Cyprus",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_tear_knight_cyprus_act_pump",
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_tear_knight_cyprus.webp"
  },
  {
    "id": "aqf_g1_accelerated_command",
    "name": "Accelerated Command",
    "clan": "Aqua Force",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_accelerated_command_place_buff",
        "description": "[AUTO]:When this unit is placed on (RC), choose another of your «Aqua Force», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Aqua Force",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_accelerated_command.webp"
  },
  {
    "id": "aqf_g1_splash_assault",
    "name": "Splash Assault",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_splash_assault_atk_0",
        "description": "[AUTO](VC/RC):When this unit attacks, if you have an «Aqua Force» vanguard, and if it is the third battle of that turn or more, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_splash_assault.webp"
  },
  {
    "id": "aqf_g1_battle_siren_cynthia",
    "name": "Battle Siren, Cynthia",
    "clan": "Aqua Force",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_battle_siren_cynthia_boost_filter",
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_battle_siren_cynthia.webp"
  },
  {
    "id": "aqf_g1_battle_siren_dorothea",
    "name": "Battle Siren, Dorothea",
    "clan": "Aqua Force",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_battle_siren_dorothea_boost_cond",
        "description": "[AUTO](RC):When this unit boosts an «Aqua Force» vanguard, if it is the third battle of that turn or more, the boosted unit gets [Power]+4000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_battle_siren_dorothea.webp"
  },
  {
    "id": "aqf_g0_officer_cadet_of_the_first_battle",
    "name": "Officer Cadet of the First Battle",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 0,
    "basePower": 6000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_officer_cadet_of_the_first_battle.webp"
  },
  {
    "id": "aqf_g0_battleship_intelligence",
    "name": "Battleship Intelligence",
    "clan": "Aqua Force",
    "race": "Workeroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_battleship_intelligence.webp"
  },
  {
    "id": "aqf_g0_pyroxene_communications_sea_otter_soldier",
    "name": "Pyroxene Communications Sea Otter Soldier",
    "clan": "Aqua Force",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_pyroxene_communications_sea_otter_soldier.webp"
  },
  {
    "id": "aqf_g0_dolphin_soldier_of_high_speed_raids",
    "name": "Dolphin Soldier of High Speed Raids",
    "clan": "Aqua Force",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_dolphin_soldier_of_high_speed_raids.webp"
  },
  {
    "id": "aqf_g0_medical_officer_of_the_rainbow_elixir",
    "name": "Medical Officer of the Rainbow Elixir",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_medical_officer_of_the_rainbow_elixir.webp"
  },
  {
    "id": "af_g3_circular_saw_kiriel",
    "name": "Circular Saw, Kiriel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_circular_saw_kiriel_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle.",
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
        "id": "af_g3_circular_saw_kiriel_ride_call",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (VC), you may pay the cost. If you do, choose a face up «Angel Feather» from your damage zone, call it to (RC), and put the top card of your deck face down into your damage zone.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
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
            "type": "CALL_FROM_DAMAGE_TO_RC",
            "count": 1,
            "clan": "Angel Feather",
            "faceUpOnly": true,
            "replaceTopDeckFaceDown": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g3_circular_saw_kiriel.webp"
  },
  {
    "id": "af_g1_battle_cupid_nociel",
    "name": "Battle Cupid, Nociel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_battle_cupid_nociel_swap",
        "description": "[AUTO]: [Choose an «Angel Feather» from your hand, and put it into your damage zone] When this unit is placed on (GC), if you have an «Angel Feather» vanguard, you may pay the cost. If you do, choose a card from your damage zone, and put it into your hand.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "costs": [
          {
            "type": "PUT_HAND_TO_DAMAGE",
            "count": 1,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "TAKE_DAMAGE_TO_HAND",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g1_battle_cupid_nociel.webp"
  },
  {
    "id": "gp_g3_incandescent_lion_blond_ezel",
    "name": "Incandescent Lion, Blond Ezel",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_incandescent_lion_blond_ezel_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] Look at the top card of your deck, search for up to one «Gold Paladin» from among them, call it to an open (RC), put the rest on the bottom of your deck, and increase this unit's [Power] by the original [Power] of the unit called with this effect until end of turn.",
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
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin",
            "buffSelfByCalledPower": true
          }
        ]
      },
      {
        "id": "gp_g3_incandescent_lion_blond_ezel_cont",
        "description": "[CONT](VC): During your turn, this unit gets [Power]+1000 for each of your «Gold Paladin» rear-guards.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER_PER_ALLY_RG",
            "value": 1000
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_incandescent_lion_blond_ezel.webp"
  },
  {
    "id": "gp_g2_player_of_the_holy_bow_viviane",
    "name": "Player of the Holy Bow, Viviane",
    "clan": "Gold Paladin",
    "race": "Elf",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_player_of_the_holy_bow_viviane_hit_call",
        "description": "[AUTO](VC/RC): [Counter Blast (1)] When this unit's attack hits a vanguard, if this unit is boosted by a «Gold Paladin», you may pay the cost. If you do, look at the top card of your deck, search for up to one «Gold Paladin» from among them, call it to an open (RC), and put the rest on the bottom of your deck.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Gold Paladin"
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
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_player_of_the_holy_bow_viviane.webp"
  },
  {
    "id": "af_g3_cosmo_healer_ergodiel",
    "name": "Cosmo Healer, Ergodiel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_cosmo_healer_ergodiel_cont",
        "description": "[CONT](VC): If you have a card named \"Fate Healer, Ergodiel\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Fate Healer, Ergodiel"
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
        "id": "af_g3_cosmo_healer_ergodiel_heal",
        "description": "[AUTO](VC): [Counter Blast (2) & Choose a card named \"Cosmo Healer, Ergodiel\" from your hand, and discard it] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose a card from your damage zone, and heal it.",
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
          },
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "exactName": "Cosmo Healer, Ergodiel"
          }
        ],
        "effects": [
          {
            "type": "HEAL_DAMAGE",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g3_cosmo_healer_ergodiel.webp"
  },
  {
    "id": "af_g2_core_memory_armaros",
    "name": "Core Memory, Armaros",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_core_memory_armaros_hit_draw",
        "description": "[AUTO](VC/RC): [Counter Blast (2)] When this unit's attack hits, if you have an «Angel Feather» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g2_core_memory_armaros.webp"
  },
  {
    "id": "af_g2_love_machine_gun_nociel",
    "name": "Love Machine Gun, Nociel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_love_machine_gun_nociel_swap",
        "description": "[AUTO]: [Choose an «Angel Feather» from your hand, and put it into your damage zone] When this unit is placed on (RC), if you have an «Angel Feather» vanguard, you may pay the cost. If you do, choose a card from your damage zone, and put it into your hand.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "costs": [
          {
            "type": "PUT_HAND_TO_DAMAGE",
            "count": 1,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "TAKE_DAMAGE_TO_HAND",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g2_love_machine_gun_nociel.webp"
  },
  {
    "id": "af_g1_pure_keeper_requiel",
    "name": "Pure Keeper, Requiel",
    "clan": "Angel Feather",
    "race": "Angel",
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
        "id": "af_g1_pure_keeper_requiel_pg",
        "description": "[AUTO]:[Choose an «Angel Feather» from your hand, and discard it] When this unit is placed on (GC), you may pay the cost. If you do, choose one of your «Angel Feather» that is being attacked, and that unit cannot be hit until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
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
    ],
    "imageUrl": "cards/non-cutouts/af_g1_pure_keeper_requiel.webp"
  },
  {
    "id": "gp_g3_knight_of_fury_agravain",
    "name": "Knight of Fury, Agravain",
    "clan": "Gold Paladin",
    "race": "Demon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_knight_of_fury_agravain_main",
        "description": "[AUTO](VC): At the beginning of your main phase, Soul Charge (1), and this unit gets [Power]+2000 until end of turn.",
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
        "id": "gp_g3_knight_of_fury_agravain_megablast",
        "description": "[ACT](VC): [Soul Blast (8) & Counter Blast (5)] Until end of the game, this unit gets [Critical]+1, and gets \"[CONT](VC): This unit gets [Power]+1000 for each of your «Gold Paladin» rear-guards.\".",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 8
          },
          {
            "type": "COUNTER_BLAST",
            "count": 5
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "CRITICAL",
            "value": 1,
            "duration": "PERMANENT"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER_PER_ALLY_RG",
            "value": 1000,
            "duration": "PERMANENT"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_knight_of_fury_agravain.webp"
  },
  {
    "id": "gp_g1_sleygal_dagger",
    "name": "Sleygal Dagger",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_sleygal_dagger_act_pump",
        "description": "[ACT](VC/RC):[Counter Blast (1)] If you have four or more other «Gold Paladin» rear-guards, this unit gets [Power]+2000 until end of turn.",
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
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Gold Paladin",
            "count": 4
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_sleygal_dagger.webp"
  },
  {
    "id": "gp_g1_halo_shield_mark",
    "name": "Halo Shield, Mark",
    "clan": "Gold Paladin",
    "race": "Human",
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
        "id": "gp_g1_halo_shield_mark_pg",
        "description": "[AUTO]:[Choose a «Gold Paladin» from your hand, and discard it] When this unit is placed on (GC), you may pay the cost. If you do, choose one of your «Gold Paladin» that is being attacked, and that unit cannot be hit until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_halo_shield_mark.webp"
  },
  {
    "id": "af_g3_mobile_hospital_feather_palace",
    "name": "Mobile Hospital, Feather Palace",
    "clan": "Angel Feather",
    "race": "Golem",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_mobile_hospital_feather_palace_main",
        "description": "[AUTO](VC): At the beginning of your main phase, Soul Charge (1), and this unit gets [Power]+2000 until end of turn.",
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
        "id": "af_g3_mobile_hospital_feather_palace_megablast",
        "description": "[AUTO](VC): [Soul Blast (8) & Counter Blast (5)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose a card in your damage zone for each of your «Angel Feather» rear-guards, and heal them.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 8
          },
          {
            "type": "COUNTER_BLAST",
            "count": 5
          }
        ],
        "effects": [
          {
            "type": "HEAL_DAMAGE",
            "perAllyRgClan": "Angel Feather"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g3_mobile_hospital_feather_palace.webp"
  },
  {
    "id": "af_g3_drill_bullet_geniel",
    "name": "Drill Bullet, Geniel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_drill_bullet_geniel_atk_0",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have an «Angel Feather» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g3_drill_bullet_geniel.webp"
  },
  {
    "id": "af_g3_the_phoenix_calamity_flame",
    "name": "The Phoenix, Calamity Flame",
    "clan": "Angel Feather",
    "race": "Salamander",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_the_phoenix_calamity_flame_dmg_buff",
        "description": "[AUTO](VC/RC): When a card is put into your damage zone, if you have an «Angel Feather» vanguard, this unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_PUT_TO_DAMAGE",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g3_the_phoenix_calamity_flame.webp"
  },
  {
    "id": "af_g2_gattling_shot_barbiel",
    "name": "Gattling Shot, Barbiel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g2_gattling_shot_barbiel.webp"
  },
  {
    "id": "af_g2_fate_healer_ergodiel",
    "name": "Fate Healer, Ergodiel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_fate_healer_ergodiel_cont",
        "description": "[CONT](VC): If you have a card named \"Heavenly Injector\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Heavenly Injector"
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
        "id": "af_g2_fate_healer_ergodiel_swap",
        "description": "[AUTO]: [Choose two «Angel Feather» from your hand, and put them into your damage zone] When a card named \"Cosmo Healer, Ergodiel\" rides this unit, if you have a card named \"Heavenly Injector\" in your soul, you may pay the cost. If you do, choose two cards from your damage zone, and put them into your hand.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Cosmo Healer, Ergodiel"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Heavenly Injector"
          }
        ],
        "costs": [
          {
            "type": "PUT_HAND_TO_DAMAGE",
            "count": 2,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "TAKE_DAMAGE_TO_HAND",
            "count": 2
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g2_fate_healer_ergodiel.webp"
  },
  {
    "id": "af_g0_miracle_feather_nurse",
    "name": "Miracle Feather Nurse",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g0_miracle_feather_nurse_search",
        "description": "[AUTO]: When a card named \"Heavenly Injector\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Cosmo Healer, Ergodiel\" or \"Fate Healer, Ergodiel\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Heavenly Injector"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Cosmo Healer, Ergodiel",
              "Fate Healer, Ergodiel"
            ]
          }
        ]
      },
      {
        "id": "af_g0_miracle_feather_nurse_forerunner",
        "description": "[AUTO]: When an «Angel Feather» other than a card named \"Heavenly Injector\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Angel Feather",
            "excludeName": "Heavenly Injector"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g0_miracle_feather_nurse.webp"
  },
  {
    "id": "gp_g2_mage_of_calamity_tripp",
    "name": "Mage of Calamity, Tripp",
    "clan": "Gold Paladin",
    "race": "Angel",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_mage_of_calamity_tripp_hit_unflip",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have a «Gold Paladin» vanguard, choose a card from your damage zone, and turn it face up.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "COUNTER_CHARGE",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_mage_of_calamity_tripp.webp"
  },
  {
    "id": "gp_g1_player_of_the_holy_axe_nimue",
    "name": "Player of the Holy Axe, Nimue",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_player_of_the_holy_axe_nimue_hit_call",
        "description": "[AUTO](VC/RC): [Counter Blast (1)] When this unit's attack hits a vanguard, if this unit is boosted by a «Gold Paladin», you may pay the cost. If you do, look at the top card of your deck, search for up to one «Gold Paladin» from among them, call that card to an open (RC), and put the rest on the bottom of your deck.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Gold Paladin"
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
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_player_of_the_holy_axe_nimue.webp"
  },
  {
    "id": "gp_g0_crimson_lion_cub_kyrph",
    "name": "Crimson Lion Cub, Kyrph",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g0_crimson_lion_cub_kyrph_forerunner",
        "description": "[AUTO]: When another «Gold Paladin» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gp_g0_crimson_lion_cub_kyrph_sup_ride",
        "description": "[ACT](RC): [Choose a unit named \"Crimson Lion Cub, Kyrph\", and a unit named \"Knight of Elegant Skills, Gareth\" from your (RC), and put them into your soul] If you have a unit named \"Knight of Superior Skills, Beaumains\" on your (VC), search your deck for up to one card named \"Incandescent Lion, Blond Ezel\", ride it, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Knight of Superior Skills, Beaumains"
          }
        ],
        "costs": [
          {
            "type": "PUT_RC_NAMES_TO_SOUL",
            "cardNames": [
              "Crimson Lion Cub, Kyrph",
              "Knight of Elegant Skills, Gareth"
            ]
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_FROM_DECK",
            "exactName": "Incandescent Lion, Blond Ezel"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_crimson_lion_cub_kyrph.webp"
  },
  {
    "id": "af_g3_pulse_wave_adriel",
    "name": "Pulse Wave, Adriel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_pulse_wave_adriel_boosted",
        "description": "[AUTO](VC/RC):When this unit is boosted by an «Angel Feather», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Angel Feather"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g3_pulse_wave_adriel.webp"
  },
  {
    "id": "af_g2_million_ray_pegasus",
    "name": "Million Ray Pegasus",
    "clan": "Angel Feather",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_million_ray_pegasus_dmg_buff",
        "description": "[AUTO](VC/RC):When a card is put into your damage zone, if you have an «Angel Feather» vanguard, this unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_PUT_TO_DAMAGE",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g2_million_ray_pegasus.webp"
  },
  {
    "id": "af_g2_iron_heart_mastema",
    "name": "Iron Heart, Mastema",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_iron_heart_mastema_atk_0",
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of cards in your damage zone is more than or equal to your opponent's, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST_OPPONENT"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g2_iron_heart_mastema.webp"
  },
  {
    "id": "af_g2_holy_zone_penemue",
    "name": "Holy Zone, Penemue",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_holy_zone_penemue_intercept",
        "description": "[AUTO]: When this unit intercepts, if you have an «Angel Feather» vanguard, this unit gets [Shield]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g2_holy_zone_penemue.webp"
  },
  {
    "id": "af_g1_burst_shot_bethnael",
    "name": "Burst Shot, Bethnael",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g1_burst_shot_bethnael.webp"
  },
  {
    "id": "af_g1_thousand_ray_pegasus",
    "name": "Thousand Ray Pegasus",
    "clan": "Angel Feather",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_thousand_ray_pegasus_dmg_buff",
        "description": "[AUTO](VC/RC):When a card is put into your damage zone, if you have an «Angel Feather» vanguard, this unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_PUT_TO_DAMAGE",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g1_thousand_ray_pegasus.webp"
  },
  {
    "id": "af_g1_heavenly_injector",
    "name": "Heavenly Injector",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_heavenly_injector_cont",
        "description": "[CONT](VC): If you have a card named \"Miracle Feather Nurse\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Miracle Feather Nurse"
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
        "id": "af_g1_heavenly_injector_swap",
        "description": "[AUTO]: [Choose an «Angel Feather» from your hand, and put it into your damage zone] When a card named \"Fate Healer, Ergodiel\" rides this unit, if you have a card named \"Miracle Feather Nurse\" in your soul, you may pay the cost. If you do, choose a card from your damage zone, and put it into your hand.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Fate Healer, Ergodiel"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Miracle Feather Nurse"
          }
        ],
        "costs": [
          {
            "type": "PUT_HAND_TO_DAMAGE",
            "count": 1,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "TAKE_DAMAGE_TO_HAND",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g1_heavenly_injector.webp"
  },
  {
    "id": "af_g1_lancet_shooter",
    "name": "Lancet Shooter",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_lancet_shooter_act_pump",
        "description": "[ACT](VC/RC): [Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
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
    ],
    "imageUrl": "cards/non-cutouts/af_g1_lancet_shooter.webp"
  },
  {
    "id": "af_g1_carrier_of_the_life_water",
    "name": "Carrier of the Life Water",
    "clan": "Angel Feather",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_carrier_of_the_life_water_boost_bounce",
        "description": "[AUTO](RC): When an attack hits a vanguard during the battle that this unit boosted an «Angel Feather», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g1_carrier_of_the_life_water.webp"
  },
  {
    "id": "af_g1_clutch_rifle_angel",
    "name": "Clutch Rifle Angel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_clutch_rifle_angel_boost_cond",
        "description": "[AUTO](RC):When this unit boosts an «Angel Feather» vanguard, if the number of cards in your damage zone is more than or equal to your opponent's, the boosted unit gets [Power]+4000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          },
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Angel Feather"
          },
          {
            "type": "DAMAGE_AT_LEAST_OPPONENT"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g1_clutch_rifle_angel.webp"
  },
  {
    "id": "af_g1_lightning_charger",
    "name": "Lightning Charger",
    "clan": "Angel Feather",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_lightning_charger_boost_unit",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit boosts a unit named \"Circular Saw, Kiriel\", you may pay the cost. If you do, the boosted unit gets [Power]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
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
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Circular Saw, Kiriel"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g1_lightning_charger.webp"
  },
  {
    "id": "af_g0_thermometer_angel",
    "name": "Thermometer Angel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g0_thermometer_angel_forerunner",
        "description": "[AUTO]: When another «Angel Feather» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "af_g0_thermometer_angel_search_g3",
        "description": "[ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Angel Feather» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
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
            "clan": "Angel Feather",
            "grade": 3
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g0_thermometer_angel.webp"
  },
  {
    "id": "af_g0_rocket_dash_unicorn",
    "name": "Rocket Dash Unicorn",
    "clan": "Angel Feather",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g0_rocket_dash_unicorn.webp"
  },
  {
    "id": "af_g0_bouquet_toss_messenger",
    "name": "Bouquet Toss Messenger",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g0_bouquet_toss_messenger.webp"
  },
  {
    "id": "af_g0_aurora_ribbon_pigeon",
    "name": "Aurora Ribbon Pigeon",
    "clan": "Angel Feather",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g0_aurora_ribbon_pigeon.webp"
  },
  {
    "id": "af_g0_critical_hit_angel",
    "name": "Critical Hit Angel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "af_g0_critical_hit_angel_soul_buff",
        "description": "[ACT](RC): [Put this unit into your soul] Choose up to one of your «Angel Feather», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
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
            "clan": "Angel Feather",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g0_critical_hit_angel.webp"
  },
  {
    "id": "af_g0_happy_bell_nociel",
    "name": "Happy Bell, Nociel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "af_g0_happy_bell_nociel_swap",
        "description": "[AUTO]: [Choose an «Angel Feather» from your hand, and put it into your damage zone] When this unit is placed on (RC), if you have an «Angel Feather» vanguard, you may pay the cost. If you do, choose a card from your damage zone, and put it into your hand.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "costs": [
          {
            "type": "PUT_HAND_TO_DAMAGE",
            "count": 1,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "TAKE_DAMAGE_TO_HAND",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g0_happy_bell_nociel.webp"
  },
  {
    "id": "af_g0_sunny_smile_angel",
    "name": "Sunny Smile Angel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 3000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": [
      {
        "id": "af_g0_sunny_smile_angel_boost_return",
        "description": "[AUTO](RC): When this unit boosts, the boosted unit gets [Power]+3000 until end of that battle, and at the beginning of the end phase of that turn, return this unit to your deck, and shuffle your deck.",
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
    ],
    "imageUrl": "cards/non-cutouts/af_g0_sunny_smile_angel.webp"
  },
  {
    "id": "gp_g3_gigantech_crusher",
    "name": "Gigantech Crusher",
    "clan": "Gold Paladin",
    "race": "Giant",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g3_gigantech_crusher.webp"
  },
  {
    "id": "gp_g3_holy_mage_manawydan",
    "name": "Holy Mage, Manawydan",
    "clan": "Gold Paladin",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g3_holy_mage_manawydan.webp"
  },
  {
    "id": "gp_g2_gigantech_commander",
    "name": "Gigantech Commander",
    "clan": "Gold Paladin",
    "race": "Giant",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g2_gigantech_commander.webp"
  },
  {
    "id": "gp_g2_sacred_guardian_beast_elephas",
    "name": "Sacred Guardian Beast, Elephas",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_sacred_guardian_beast_elephas_call_g0",
        "description": "[AUTO]: [Counter Blast (2)] When this unit is placed on (VC) or (RC), if you have a «Gold Paladin» vanguard, you may pay the cost. If you do, search your deck for up to one grade 0 «Gold Paladin» normal unit, call it to (RC), and shuffle your deck.",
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
            "clan": "Gold Paladin"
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
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "clan": "Gold Paladin",
            "maxGrade": 0
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_sacred_guardian_beast_elephas.webp"
  },
  {
    "id": "gp_g2_providence_strategist",
    "name": "Providence Strategist",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_providence_strategist_hit_draw",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if the number of other «Gold Paladin» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Gold Paladin",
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_providence_strategist.webp"
  },
  {
    "id": "gp_g1_waving_owl",
    "name": "Waving Owl",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_waving_owl_boost_bounce",
        "description": "[AUTO](RC): When an attack hits a vanguard during the battle that this unit boosted a «Gold Paladin», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_waving_owl.webp"
  },
  {
    "id": "gp_g1_little_battler_tron",
    "name": "Little Battler, Tron",
    "clan": "Gold Paladin",
    "race": "Giant",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_little_battler_tron_boost_cond",
        "description": "[AUTO](RC): When this unit boosts a «Gold Paladin» vanguard, if the number of rear-guards you have is more than your opponent's, the boosted unit gets [Power]+4000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
          },
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Gold Paladin"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_little_battler_tron.webp"
  },
  {
    "id": "gp_g0_little_fighter_cron",
    "name": "Little Fighter, Cron",
    "clan": "Gold Paladin",
    "race": "Giant",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g0_little_fighter_cron_forerunner",
        "description": "[AUTO]: When another «Gold Paladin» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gp_g0_little_fighter_cron_search_g3",
        "description": "[ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Gold Paladin» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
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
            "clan": "Gold Paladin",
            "grade": 3
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_little_fighter_cron.webp"
  },
  {
    "id": "gp_g0_greeting_drummer",
    "name": "Greeting Drummer",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_greeting_drummer.webp"
  },
  {
    "id": "gp_g0_flame_of_victory",
    "name": "Flame of Victory",
    "clan": "Gold Paladin",
    "race": "Salamander",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "gp_g0_flame_of_victory_soul_buff",
        "description": "[ACT](RC):[Put this unit into your soul] Choose up to one of your «Gold Paladin», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
          }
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
            "clan": "Gold Paladin",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_flame_of_victory.webp"
  },
  {
    "id": "gp_g0_coongal",
    "name": "Coongal",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g0_coongal_gc_soul",
        "description": "[AUTO]: When this unit is put into the drop zone from (GC), put this unit into your soul.",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_GC",
        "zones": [
          "GC",
          "DROP"
        ],
        "effects": [
          {
            "type": "PUT_SELF_FROM_DROP_TO_SOUL"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_coongal.webp"
  },
  {
    "id": "gp_g2_battle_flag_knight_laudine",
    "name": "Battle Flag Knight, Laudine",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_battle_flag_knight_laudine_place_buff",
        "description": "[AUTO]:When this unit is placed on (RC), choose another of your «Gold Paladin», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Gold Paladin",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_battle_flag_knight_laudine.webp"
  },
  {
    "id": "gp_g3_satellitefall_dragon",
    "name": "Satellitefall Dragon",
    "clan": "Gold Paladin",
    "race": "Cosmo Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_satellitefall_dragon_g3_place",
        "description": "[AUTO](VC/RC): When another of your grade 3 «Gold Paladin» is placed on (RC), this unit gets [Power]+3000 until the end of turn.",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_PLACED_ON_RC",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "PLACED_UNIT_CLAN_GRADE",
            "clan": "Gold Paladin",
            "grade": 3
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_satellitefall_dragon.webp"
  },
  {
    "id": "gp_g3_white_hare_in_the_moon_s_shadow_pellinore",
    "name": "White Hare in the Moon's Shadow, Pellinore",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_white_hare_in_the_moon_s_shadow_pellinore_lb4",
        "description": "[AUTO](RC) Limit Break 4: [Choose two of your «Gold Paladin» rear-guards, and put them on the bottom of your deck in any order] When this unit is placed on (RC) from your deck, if you have a «Gold Paladin» vanguard, you may pay the cost. If you do, ride this card as [Stand].",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_DECK",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "costs": [
          {
            "type": "PUT_ALLY_RGS_TO_BOTTOM_OF_DECK",
            "count": 2,
            "clan": "Gold Paladin",
            "excludeSelf": true
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_SELF_FROM_RC_STAND"
          }
        ]
      },
      {
        "id": "gp_g3_white_hare_in_the_moon_s_shadow_pellinore_atk",
        "description": "[AUTO](VC): When this unit attacks, if the number of «Gold Paladin» rear-guards you have is more than your opponent's rear-guards, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_white_hare_in_the_moon_s_shadow_pellinore.webp"
  },
  {
    "id": "af_g3_chief_nurse_shamsiel",
    "name": "Chief Nurse, Shamsiel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_chief_nurse_shamsiel_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Choose an «Angel Feather» from your hand, and put it into your damage zone] When this unit attacks a vanguard, you may pay the cost. If you do, choose a card from your damage zone, and put it into your hand.",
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
            "type": "PUT_HAND_TO_DAMAGE",
            "count": 1,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "TAKE_DAMAGE_TO_HAND",
            "count": 1
          }
        ]
      },
      {
        "id": "af_g3_chief_nurse_shamsiel_dmg_buff",
        "description": "[AUTO](VC): When a card is put into your damage zone, this unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "CARD_PUT_TO_DAMAGE",
        "zones": [
          "VC"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g3_chief_nurse_shamsiel.webp"
  },
  {
    "id": "gp_g1_listener_of_truth_dindrane",
    "name": "Listener of Truth, Dindrane",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_listener_of_truth_dindrane_deck_draw",
        "description": "[AUTO]: [Soul Blast (1)] When this unit is placed on (RC) from your deck, if you have a «Gold Paladin» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_DECK",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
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
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_listener_of_truth_dindrane.webp"
  },
  {
    "id": "gp_g3_photon_archer_griflet",
    "name": "Photon Archer, Griflet",
    "clan": "Gold Paladin",
    "race": "Giant",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_photon_archer_griflet_vc_stand",
        "description": "[AUTO](VC): [Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your «Gold Paladin» rear-guards, and [Stand] it.",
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
            "clan": "Gold Paladin"
          }
        ]
      },
      {
        "id": "gp_g3_photon_archer_griflet_rc_stand",
        "description": "[AUTO](RC): [Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your grade 1 or less «Gold Paladin» rear-guards, and [Stand] it.",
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
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_photon_archer_griflet.webp"
  },
  {
    "id": "gp_g2_lop_ear_shooter",
    "name": "Lop Ear Shooter",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_lop_ear_shooter_deck_call",
        "description": "[AUTO]: [Counter Blast (1) & Choose a card from your hand, and put it on the bottom of your deck] When this unit is placed on (RC) from your deck, if you have a «Gold Paladin» vanguard, you may pay the cost. If you do, look at up to three cards from the top of your deck, search for up to one «Gold Paladin» from among them, call it to an open (RC), and put the rest on the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_FROM_DECK",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 3,
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_lop_ear_shooter.webp"
  },
  {
    "id": "gp_g0_spring_breeze_messenger",
    "name": "Spring Breeze Messenger",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g0_spring_breeze_messenger_forerunner",
        "description": "[AUTO]: Forerunner (When a unit of the same clan rides this unit, you may call this card to (RC)).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gp_g0_spring_breeze_messenger_boost_hit",
        "description": "[AUTO](RC): [Put this unit into your soul] When an attack hits a vanguard during the battle that this unit boosted a «Gold Paladin», you may pay the cost. If you do, look at up to three cards from the top of your deck, search for up to one «Gold Paladin» from among them, call it to an open (RC) as [Rest], and put the rest on the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 3,
            "clan": "Gold Paladin",
            "restCalled": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_spring_breeze_messenger.webp"
  },
  {
    "id": "gp_g2_master_of_pain",
    "name": "Master of Pain",
    "clan": "Gold Paladin",
    "race": "Elf",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g2_master_of_pain.webp"
  },
  {
    "id": "gp_g1_disciple_of_pain",
    "name": "Disciple of Pain",
    "clan": "Gold Paladin",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g1_disciple_of_pain.webp"
  },
  {
    "id": "gp_g0_speeder_hound",
    "name": "Speeder Hound",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_speeder_hound.webp"
  },
  {
    "id": "af_g2_doctroid_megalos",
    "name": "Doctroid Megalos",
    "clan": "Angel Feather",
    "race": "Workeroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g2_doctroid_megalos.webp"
  },
  {
    "id": "af_g1_doctroid_micros",
    "name": "Doctroid Micros",
    "clan": "Angel Feather",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g1_doctroid_micros.webp"
  },
  {
    "id": "af_g0_hope_child_turiel",
    "name": "Hope Child, Turiel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g0_hope_child_turiel_forerunner",
        "description": "[AUTO]: When another «Angel Feather» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "af_g0_hope_child_turiel_swap",
        "description": "[ACT](RC): [Counter Blast (1) & Put this unit into your soul & Choose an «Angel Feather» from your hand, and put it into your damage zone] If you have an «Angel Feather» vanguard, choose a card from your damage zone, and put it into your hand.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          },
          {
            "type": "PUT_HAND_TO_DAMAGE",
            "count": 1,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "TAKE_DAMAGE_TO_HAND",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g0_hope_child_turiel.webp"
  },
  {
    "id": "aqf_g3_blue_storm_dragon_maelstrom",
    "name": "Blue Storm Dragon, Maelstrom",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_blue_storm_dragon_maelstrom_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, if it is the fourth battle of that turn or more, until end of that battle, this unit gets [Power]+5000, and \"[AUTO](VC): [Counter Blast (1)] When this unit's attack hits, you may pay the cost. If you do, draw a card, choose one of your opponent's rear-guards, and retire it.\".",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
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
          },
          {
            "type": "GRANT_TEMP_ABILITY",
            "duration": "UNTIL_END_OF_BATTLE",
            "ability": {
              "id": "aqf_g3_blue_storm_dragon_maelstrom_lb4_hit",
              "description": "[AUTO](VC): [Counter Blast (1)] When this unit's attack hits, draw a card and retire one of your opponent's rear-guards.",
              "type": "AUTO",
              "trigger": "ATTACK_HIT",
              "zones": [
                "VC"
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
                  "type": "DRAW",
                  "count": 1
                },
                {
                  "type": "RETIRE_OPPONENT_RG",
                  "count": 1
                }
              ]
            }
          }
        ]
      },
      {
        "id": "aqf_g3_blue_storm_dragon_maelstrom_boost",
        "description": "[AUTO](VC): When this unit is boosted by an «Aqua Force», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Aqua Force"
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_blue_storm_dragon_maelstrom.webp"
  },
  {
    "id": "aqf_g3_hydro_hurricane_dragon",
    "name": "Hydro Hurricane Dragon",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_hydro_hurricane_dragon_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2)] Until end of turn, this unit gets [Power]+3000 and \"[AUTO](VC): When this unit's attack hits a vanguard, if it is the fourth battle of that turn or more, retire all of your opponent's rear-guards.\".",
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
            "type": "GRANT_TEMP_ABILITY",
            "duration": "UNTIL_END_OF_TURN",
            "ability": {
              "id": "aqf_g3_hydro_hurricane_dragon_lb4_wipe",
              "description": "[AUTO](VC): When this unit's attack hits a vanguard on the 4th battle or more, retire all opponent rear-guards.",
              "type": "AUTO",
              "trigger": "ATTACK_HIT_VG",
              "zones": [
                "VC"
              ],
              "conditions": [
                {
                  "type": "BATTLE_COUNT_AT_LEAST",
                  "count": 4
                }
              ],
              "effects": [
                {
                  "type": "RETIRE_ALL_OPPONENT_RGS"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "aqf_g3_hydro_hurricane_dragon_atk",
        "description": "[AUTO](VC): When this unit attacks a vanguard, this unit gets [Power]+2000 until end of that battle.",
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
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_hydro_hurricane_dragon.webp"
  },
  {
    "id": "aqf_g2_storm_rider_basil",
    "name": "Storm Rider, Basil",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "aqf_g2_storm_rider_basil_swap",
        "description": "[AUTO](RC): When this unit attacks a vanguard, if you have an «Aqua Force» vanguard, and if it is the first battle of that turn, this unit gets [Power]+2000 until end of that battle, and at the beginning of the close step of that battle, choose another of your «Aqua Force» rear-guards in the same column as this unit, and exchange positions with this unit.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_EXACT",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "EXCHANGE_SAME_COLUMN_RG",
            "clan": "Aqua Force",
            "atCloseStep": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g2_storm_rider_basil.webp"
  },
  {
    "id": "aqf_g2_tear_knight_valeria",
    "name": "Tear Knight, Valeria",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "aqf_g2_tear_knight_valeria_hit_retire",
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have an «Aqua Force» vanguard, and if it is the fourth battle of that turn or more, choose one of your opponent's rear-guards, and retire it.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "RETIRE_OPPONENT_RG",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g2_tear_knight_valeria.webp"
  },
  {
    "id": "aqf_g1_emerald_shield_paschal",
    "name": "Emerald Shield, Paschal",
    "clan": "Aqua Force",
    "race": "Aquaroid",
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
        "id": "aqf_g1_emerald_shield_paschal_pg",
        "description": "[AUTO]:[Choose an «Aqua Force» from your hand, and discard it] When this unit is placed on (GC), you may pay the cost. If you do, choose one of your «Aqua Force» that is being attacked, and that unit cannot be hit until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_emerald_shield_paschal.webp"
  },
  {
    "id": "aqf_g3_storm_rider_diamantes",
    "name": "Storm Rider, Diamantes",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_storm_rider_diamantes_swap",
        "description": "[AUTO](RC): When this unit attacks a vanguard, if you have an «Aqua Force» vanguard, and if it is the first battle of that turn, this unit gets [Power]+2000 until end of that battle, and at the beginning of the close step of that battle, choose another of your «Aqua Force» rear-guards in the same column as this unit, and exchange positions with this unit.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_EXACT",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "EXCHANGE_SAME_COLUMN_RG",
            "clan": "Aqua Force",
            "atCloseStep": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_storm_rider_diamantes.webp"
  },
  {
    "id": "aqf_g1_storm_rider_eugen",
    "name": "Storm Rider, Eugen",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_storm_rider_eugen_swap",
        "description": "[AUTO](RC): When this unit attacks a vanguard, if you have an «Aqua Force» vanguard, and if it is the first battle of that turn, this unit gets [Power]+2000 until end of that battle, and at the beginning of the close step of that battle, choose another of your «Aqua Force» rear-guards in the same column as this unit, and exchange positions with this unit.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_EXACT",
            "count": 1
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "EXCHANGE_SAME_COLUMN_RG",
            "clan": "Aqua Force",
            "atCloseStep": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_storm_rider_eugen.webp"
  },
  {
    "id": "aqf_g1_torpedo_rush_dragon",
    "name": "Torpedo Rush Dragon",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_torpedo_rush_dragon_boost_cond",
        "description": "[AUTO](RC): When this unit boosts an «Aqua Force», if you have an «Aqua Force» vanguard, if the number of battles during this turn is four or more, the boosted unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 4
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_torpedo_rush_dragon.webp"
  },
  {
    "id": "aqf_g0_aqua_breath_dracokid",
    "name": "Aqua Breath Dracokid",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g0_aqua_breath_dracokid_forerunner",
        "description": "[AUTO]: When another «Aqua Force» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Aqua Force"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "aqf_g0_aqua_breath_dracokid_grant",
        "description": "[ACT](RC): [Put this unit into your soul] Choose up to one of your «Aqua Force», and until end of turn, that unit gets [Power]+1000 and \"[AUTO](VC/RC): When this unit's attack hits a vanguard, if you have an «Aqua Force» vanguard, and if it is the fourth battle of that turn or more, draw a card.\".",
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
            "clan": "Aqua Force",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 1000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g0_aqua_breath_dracokid.webp"
  },
  {
    "id": "aqf_g3_titan_of_the_pyroxene_mine",
    "name": "Titan of the Pyroxene Mine",
    "clan": "Aqua Force",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_titan_of_the_pyroxene_mine_boosted",
        "description": "[AUTO](VC/RC): When this unit is boosted by an «Aqua Force», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Aqua Force"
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_titan_of_the_pyroxene_mine.webp"
  },
  {
    "id": "aqf_g3_distant_sea_advisor_vassilis",
    "name": "Distant Sea Advisor, Vassilis",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g3_distant_sea_advisor_vassilis.webp"
  },
  {
    "id": "aqf_g2_veteran_strategic_commander",
    "name": "Veteran Strategic Commander",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g2_veteran_strategic_commander.webp"
  },
  {
    "id": "aqf_g2_whale_supply_fleet_kairin_maru",
    "name": "Whale Supply Fleet, Kairin Maru",
    "clan": "Aqua Force",
    "race": "High Beast",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "aqf_g2_whale_supply_fleet_kairin_maru_hit_draw",
        "description": "[AUTO](VC/RC): When this unit's attack hits a vanguard, if the number of other «Aqua Force» rear-guards you have is four or more, draw a card.",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OTHER_ALLY_RG_CLAN_AT_LEAST",
            "clan": "Aqua Force",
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g2_whale_supply_fleet_kairin_maru.webp"
  },
  {
    "id": "aqf_g1_stream_trooper",
    "name": "Stream Trooper",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_stream_trooper_boost_bounce",
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Aqua Force», you may return this unit to your hand.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Aqua Force"
          }
        ],
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_stream_trooper.webp"
  },
  {
    "id": "aqf_g1_reliable_strategic_commander",
    "name": "Reliable Strategic Commander",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g1_reliable_strategic_commander.webp"
  },
  {
    "id": "aqf_g0_officer_cadet_erikk",
    "name": "Officer Cadet, Erikk",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g0_officer_cadet_erikk_forerunner",
        "description": "[AUTO]:When another «Aqua Force» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Aqua Force"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "aqf_g0_officer_cadet_erikk_search_g3",
        "description": "[ACT](RC):[Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one grade 3 or greater «Aqua Force» from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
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
            "clan": "Aqua Force",
            "grade": 3
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g0_officer_cadet_erikk.webp"
  },
  {
    "id": "aqf_g0_mothership_intelligence",
    "name": "Mothership Intelligence",
    "clan": "Aqua Force",
    "race": "Workeroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_mothership_intelligence.webp"
  },
  {
    "id": "aqf_g0_enemy_seeking_seagull_soldier",
    "name": "Enemy Seeking Seagull Soldier",
    "clan": "Aqua Force",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_enemy_seeking_seagull_soldier.webp"
  },
  {
    "id": "aqf_g3_blue_storm_supreme_dragon_glory_maelstrom",
    "name": "Blue Storm Supreme Dragon, Glory Maelstrom",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_blue_storm_supreme_dragon_glory_maelstrom_lb5",
        "description": "[AUTO](VC) Limit Break 5: [Counter Blast (1)] When this unit attacks a vanguard, you may pay the cost. If you do, until end of that battle, this unit gets [Power]+5000, and your opponent cannot call grade 1 or greater units to (GC) from his or her hand.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 5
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
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "CANNOT_CALL_G1_OR_HIGHER_GUARD",
            "value": true,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      },
      {
        "id": "aqf_g3_blue_storm_supreme_dragon_glory_maelstrom_crossride",
        "description": "[CONT](VC): If you have a card named \"Blue Storm Dragon, Maelstrom\" in your soul, this unit gets [Power]+2000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Blue Storm Dragon, Maelstrom"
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
        "id": "aqf_g3_blue_storm_supreme_dragon_glory_maelstrom_lord",
        "description": "[CONT](VC/RC): Lord (If you have a unit without a same clan as this unit, this unit cannot attack).",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Aqua Force"
          }
        ],
        "contModifiers": [
          {
            "stat": "CANNOT_ATTACK",
            "value": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_blue_storm_supreme_dragon_glory_maelstrom.webp"
  },
  {
    "id": "af_g3_crimson_impact_metatron",
    "name": "Crimson Impact, Metatron",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_crimson_impact_metatron_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (1) & Choose two of your «Angel Feather» rear-guards, and put them into your damage zone] Choose up to two face up «Angel Feather» from your damage zone, and call them to separate (RC). This ability cannot be used for the rest of that turn.",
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
            "type": "PUT_ALLY_RGS_TO_DAMAGE",
            "count": 2,
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "CALL_FROM_DAMAGE_TO_RC",
            "count": 2,
            "clan": "Angel Feather",
            "faceUpOnly": true
          }
        ]
      },
      {
        "id": "af_g3_crimson_impact_metatron_atk",
        "description": "[AUTO](VC): When this unit attacks a vanguard, this unit gets [Power]+3000 until end of that battle.",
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
    ],
    "imageUrl": "cards/non-cutouts/af_g3_crimson_impact_metatron.webp"
  },
  {
    "id": "gp_g3_blazing_lion_platina_ezel",
    "name": "Blazing Lion, Platina Ezel",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_blazing_lion_platina_ezel_lb5",
        "description": "[ACT](VC) Limit Break 5: [Counter Blast (3)] Choose up to five of your «Gold Paladin» rear-guards, and those units get [Power]+5000 until end of turn, and if the number of «Gold Paladin» rear-guards you have is five, this unit gets [Critical]+1 until end of turn.",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 5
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
            "type": "PLATINA_EZEL_LB5",
            "clan": "Gold Paladin",
            "power": 5000
          }
        ]
      },
      {
        "id": "gp_g3_blazing_lion_platina_ezel_crossride",
        "description": "[CONT](VC): If you have a card named \"Incandescent Lion, Blond Ezel\" in your soul, this unit gets [Power]+2000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Incandescent Lion, Blond Ezel"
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
        "id": "gp_g3_blazing_lion_platina_ezel_lord",
        "description": "[CONT](VC/RC): Lord (If you have a unit without a same clan as this unit, this unit cannot attack).",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Gold Paladin"
          }
        ],
        "contModifiers": [
          {
            "stat": "CANNOT_ATTACK",
            "value": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_blazing_lion_platina_ezel.webp"
  },
  {
    "id": "gp_g3_conviction_dragon_chromejailer_dragon",
    "name": "Conviction Dragon, Chromejailer Dragon",
    "clan": "Gold Paladin",
    "race": "Abyss Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_conviction_dragon_chromejailer_dragon_lb4",
        "description": "[ACT](VC) Limit Break 4: [Counter Blast (2) & Choose two of your «Gold Paladin» rear-guards, and retire them] This unit gets [Power]+10000/[Critical]+1 until end of turn.",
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
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 2,
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 10000,
            "duration": "UNTIL_END_OF_TURN"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "CRITICAL",
            "value": 1,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "gp_g3_conviction_dragon_chromejailer_dragon_boost",
        "description": "[AUTO](VC): When this unit is boosted by a «Gold Paladin», this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Gold Paladin"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_conviction_dragon_chromejailer_dragon.webp"
  },
  {
    "id": "aqf_g3_tri_stinger_dragon",
    "name": "Tri-stinger Dragon",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_tri_stinger_dragon_lb4",
        "description": "[AUTO](VC) Limit Break 4: When this unit attacks a vanguard, if it is the third battle of that turn or more, choose up to two cards from your damage zone, and turn them face up.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "DAMAGE_AT_LEAST",
            "count": 4
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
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
        "id": "aqf_g3_tri_stinger_dragon_act",
        "description": "[ACT](VC): [Counter Blast (2)] Choose one of your «Aqua Force» rear-guards, and that unit gets [Power]+3000 until end of turn.",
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
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Aqua Force",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_tri_stinger_dragon.webp"
  },
  {
    "id": "aqf_g3_storm_rider_lysander",
    "name": "Storm Rider, Lysander",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "aqf_g3_storm_rider_lysander_swap",
        "description": "[AUTO](RC): [Counter Blast (1)] At the end of the battle that this unit attacked a vanguard, if you have an «Aqua Force» vanguard, you may pay the cost. If you do, choose another of your «Aqua Force» rear-guards in the same column as this unit, and exchange positions with this unit.",
        "type": "AUTO",
        "trigger": "CLOSE_STEP_SELF_ATTACKED_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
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
            "type": "EXCHANGE_SAME_COLUMN_RG",
            "clan": "Aqua Force"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g3_storm_rider_lysander.webp"
  },
  {
    "id": "aqf_g2_storm_rider_damon",
    "name": "Storm Rider, Damon",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g2_storm_rider_damon.webp"
  },
  {
    "id": "aqf_g2_battle_siren_theresa",
    "name": "Battle Siren, Theresa",
    "clan": "Aqua Force",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "aqf_g2_battle_siren_theresa_vg_buff",
        "description": "[AUTO](RC): When this unit attacks, if you have an «Aqua Force» vanguard, and if it is the third battle of that turn or more, choose your vanguard, and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_VG",
            "power": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g2_battle_siren_theresa.webp"
  },
  {
    "id": "aqf_g1_storm_rider_nicolas",
    "name": "Storm Rider, Nicolas",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_storm_rider_nicolas_swap",
        "description": "[AUTO](RC): [Counter Blast (1)] At the end of the battle that this unit attacked a vanguard, if you have an «Aqua Force» vanguard, you may pay the cost. If you do, choose another of your «Aqua Force» rear-guards in the same column as this unit, and exchange positions with this unit.",
        "type": "AUTO",
        "trigger": "CLOSE_STEP_SELF_ATTACKED_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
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
            "type": "EXCHANGE_SAME_COLUMN_RG",
            "clan": "Aqua Force"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_storm_rider_nicolas.webp"
  },
  {
    "id": "aqf_g0_tri_holl_dracokid",
    "name": "Tri-holl Dracokid",
    "clan": "Aqua Force",
    "race": "Tear Dragon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g0_tri_holl_dracokid_atk_0",
        "description": "[AUTO](RC): When this unit attacks, if you have an «Aqua Force» vanguard, and if it is the third battle of that turn or more, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          },
          {
            "type": "BATTLE_COUNT_AT_LEAST",
            "count": 3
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g0_tri_holl_dracokid.webp"
  },
  {
    "id": "af_g3_mobile_hospital_elysium",
    "name": "Mobile Hospital, Elysium",
    "clan": "Angel Feather",
    "race": "Golem",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "af_g3_mobile_hospital_elysium_atk_0",
        "description": "[AUTO](VC):[Choose an «Angel Feather» from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+6000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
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
        "id": "af_g3_mobile_hospital_elysium_atk_1",
        "description": "[AUTO](RC):[Choose an «Angel Feather» from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g3_mobile_hospital_elysium.webp"
  },
  {
    "id": "gp_g2_knight_of_passion_bagdemagus",
    "name": "Knight of Passion, Bagdemagus",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_knight_of_passion_bagdemagus_atk_0",
        "description": "[AUTO](RC):When this unit attacks, if you have a vanguard with \"Ezel\" in its card name, this unit gets [Power]+3000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_knight_of_passion_bagdemagus.webp"
  },
  {
    "id": "gp_g1_advance_of_the_black_chains_kahedin",
    "name": "Advance of the Black Chains, Kahedin",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_advance_of_the_black_chains_kahedin_forerunner",
        "description": "[AUTO]: When another «Gold Paladin» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gp_g1_advance_of_the_black_chains_kahedin_boost_hit",
        "description": "[AUTO](RC): [Counter Blast (1) & Choose another of your «Gold Paladin» rear-guards, and retire it] When an attack hits a vanguard during the battle that this unit boosted a «Gold Paladin», you may pay the cost. If you do, look at the top card of your deck, search for up to one «Gold Paladin» from among them, call it to an open (RC) as [Rest], and put the rest on the bottom of your deck.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "clan": "Gold Paladin",
            "excludeSelf": true
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin",
            "restCalled": true
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_advance_of_the_black_chains_kahedin.webp"
  },
  {
    "id": "gp_g0_dreaming_sage_corron",
    "name": "Dreaming Sage, Corron",
    "clan": "Gold Paladin",
    "race": "Giant",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g0_dreaming_sage_corron_forerunner",
        "description": "[AUTO]: When another «Gold Paladin» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gp_g0_dreaming_sage_corron_search_ezel",
        "description": "[ACT](RC): [Counter Blast (1) & Put this unit into your soul] Look at up to five cards from the top of your deck, search for up to one card with \"Ezel\" in its card name, reveal it to your opponent, put it into your hand, and shuffle your deck.",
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
            "nameContains": "Ezel"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_dreaming_sage_corron.webp"
  },
  {
    "id": "aqf_g1_deck_sweeper",
    "name": "Deck Sweeper",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 1,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_deck_sweeper_boost_unit",
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit boosts a unit with \"Maelstrom\" in its card name, you may pay the cost. If you do, the boosted unit gets [Power]+6000 until end of that battle.",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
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
        "conditions": [
          {
            "type": "BOOSTED_UNIT_NAME_CONTAINS",
            "substring": "Maelstrom"
          }
        ],
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 6000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_deck_sweeper.webp"
  },
  {
    "id": "aqf_g1_light_signals_penguin_soldier",
    "name": "Light Signals Penguin Soldier",
    "clan": "Aqua Force",
    "race": "High Beast",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "aqf_g1_light_signals_penguin_soldier_sb2_draw",
        "description": "[AUTO]:[Soul Blast (2)] When this unit is placed on (RC), if you have an «Aqua Force» vanguard, you may pay the cost. If you do, draw a card.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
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
    ],
    "imageUrl": "cards/non-cutouts/aqf_g1_light_signals_penguin_soldier.webp"
  },
  {
    "id": "aqf_g0_officer_cadet_astraea",
    "name": "Officer Cadet, Astraea",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_officer_cadet_astraea.webp"
  },
  {
    "id": "aqf_g0_pyroxene_beam_blue_dragon_soldier",
    "name": "Pyroxene Beam Blue Dragon Soldier",
    "clan": "Aqua Force",
    "race": "Dragonman",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/aqf_g0_pyroxene_beam_blue_dragon_soldier.webp"
  },
  {
    "id": "aqf_g0_supersonic_sailor",
    "name": "Supersonic Sailor",
    "clan": "Aqua Force",
    "race": "Aquaroid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "aqf_g0_supersonic_sailor_unflip",
        "description": "[ACT](RC):[Put this unit into your soul] If you have a «Aqua Force» vanguard, choose up to one card from your damage zone, and turn it face up.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Aqua Force"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "effects": [
          {
            "type": "COUNTER_CHARGE",
            "count": 1
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/aqf_g0_supersonic_sailor.webp"
  },
  {
    "id": "af_g2_crimson_drive_aphrodite",
    "name": "Crimson Drive, Aphrodite",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_crimson_drive_aphrodite_dmg_act",
        "description": "[ACT](Damage Zone): [Turn this card from face up to face down] Choose your «Angel Feather» vanguard, and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "DAMAGE"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "costs": [
          {
            "type": "FLIP_SELF_FACEDOWN_IN_DAMAGE"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_VG",
            "power": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g2_crimson_drive_aphrodite.webp"
  },
  {
    "id": "af_g2_examine_angel",
    "name": "Examine Angel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "af_g2_examine_angel_reveal_call",
        "description": "[AUTO]: When this unit is placed on (VC) or (RC), reveal the top card of your deck. If the revealed card is a grade 1 or 2 «Angel Feather», call that card to (RC), and if it is not, shuffle your deck.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Angel Feather",
            "minGrade": 1,
            "maxGrade": 2
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g2_examine_angel.webp"
  },
  {
    "id": "af_g1_crimson_mind_baruch",
    "name": "Crimson Mind, Baruch",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_crimson_mind_baruch_dmg_act",
        "description": "[ACT](Damage Zone): [Turn this card from face up to face down] Choose your «Angel Feather» vanguard, and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "DAMAGE"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "costs": [
          {
            "type": "FLIP_SELF_FACEDOWN_IN_DAMAGE"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_VG",
            "power": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g1_crimson_mind_baruch.webp"
  },
  {
    "id": "af_g1_emergency_vehicle",
    "name": "Emergency Vehicle",
    "clan": "Angel Feather",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_emergency_vehicle_gc_shield",
        "description": "[AUTO]: [Counter Blast (1)] When this unit is placed on (GC), if you have an «Angel Feather» vanguard, you may pay the cost. If you do, this unit gets [Shield]+5000 until end of that battle.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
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
    ],
    "imageUrl": "cards/non-cutouts/af_g1_emergency_vehicle.webp"
  },
  {
    "id": "af_g1_candlelight_angel",
    "name": "Candlelight Angel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g1_candlelight_angel_boost_filter",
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
    ],
    "imageUrl": "cards/non-cutouts/af_g1_candlelight_angel.webp"
  },
  {
    "id": "af_g0_crimson_heart_nahas",
    "name": "Crimson Heart, Nahas",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "af_g0_crimson_heart_nahas_forerunner",
        "description": "[AUTO]: When another «Angel Feather» rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "af_g0_crimson_heart_nahas_sup_ride",
        "description": "[ACT](RC): [Put this unit into your soul & Choose a unit named \"Crimson Mind, Baruch\" from your (RC), and put it into your soul] If you have a unit named \"Crimson Drive, Aphrodite\" on your (VC), search your deck for up to one card named \"Crimson Impact, Metatron\", ride it, and shuffle your deck.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_CONTAINS",
            "substring": "Crimson Drive, Aphrodite"
          }
        ],
        "costs": [
          {
            "type": "PUT_RC_NAMES_TO_SOUL",
            "cardNames": [
              "Crimson Heart, Nahas",
              "Crimson Mind, Baruch"
            ]
          }
        ],
        "effects": [
          {
            "type": "SUPERIOR_RIDE_FROM_DECK",
            "exactName": "Crimson Impact, Metatron"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g0_crimson_heart_nahas.webp"
  },
  {
    "id": "af_g0_rampage_cart_angel",
    "name": "Rampage Cart Angel",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/af_g0_rampage_cart_angel.webp"
  },
  {
    "id": "af_g0_fever_therapy_nurse",
    "name": "Fever Therapy Nurse",
    "clan": "Angel Feather",
    "race": "Angel",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [
      {
        "id": "af_g0_fever_therapy_nurse_dmg_act",
        "description": "[ACT](Damage Zone): [Turn this card from face up to face down] Choose your «Angel Feather» vanguard, and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "DAMAGE"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Angel Feather"
          }
        ],
        "costs": [
          {
            "type": "FLIP_SELF_FACEDOWN_IN_DAMAGE"
          }
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_VG",
            "power": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/af_g0_fever_therapy_nurse.webp"
  },
  {
    "id": "gp_g1_holy_mage_of_the_gale",
    "name": "Holy Mage of the Gale",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_holy_mage_of_the_gale_place_buff",
        "description": "[AUTO]: When this unit is placed on (RC), choose another of your grade 3 «Gold Paladin», and that unit gets [Power]+3000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Gold Paladin",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_holy_mage_of_the_gale.webp"
  },
  {
    "id": "gp_g0_stronghold_of_the_black_chains_hoel",
    "name": "Stronghold of the Black Chains, Hoel",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g0_stronghold_of_the_black_chains_hoel_soul_buff",
        "description": "[ACT](RC):[Put this unit into your soul] Choose up to one of your «Gold Paladin», and that unit gets [Power]+3000 until end of turn.",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
          }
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
            "clan": "Gold Paladin",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_stronghold_of_the_black_chains_hoel.webp"
  },
  {
    "id": "gp_g0_dantegal",
    "name": "Dantegal",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_dantegal.webp"
  },
  {
    "id": "gp_g0_runebau",
    "name": "Runebau",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g0_runebau.webp"
  },
  {
    "id": "gp_g3_spectral_duke_dragon",
    "name": "Spectral Duke Dragon",
    "clan": "Gold Paladin",
    "race": "Abyss Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_spectral_duke_dragon_lb4",
        "description": "[AUTO](VC) Limit Break 4: [Counter Blast (2) & Choose three of your «Gold Paladin» rear-guards, and retire them] At the beginning of the close step of the battle that this unit attacked, you may pay the cost. If you do, [Stand] this unit, and this unit loses \"Twin Drive!!\" until end of turn.",
        "type": "AUTO",
        "trigger": "CLOSE_STEP_SELF_ATTACKED_VG",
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
            "count": 3,
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "STAND_SELF"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "LOSE_TWIN_DRIVE",
            "value": true,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "gp_g3_spectral_duke_dragon_cont",
        "description": "[CONT](VC): If you have a card named \"Black Dragon Knight, Vortimer\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Black Dragon Knight, Vortimer"
          }
        ],
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_spectral_duke_dragon.webp"
  },
  {
    "id": "gp_g3_gigantech_destroyer",
    "name": "Gigantech Destroyer",
    "clan": "Gold Paladin",
    "race": "Giant",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gp_g3_gigantech_destroyer_atk_0",
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Gold Paladin» vanguard, this unit gets [Power]+2000 until end of that battle.",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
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
    ],
    "imageUrl": "cards/non-cutouts/gp_g3_gigantech_destroyer.webp"
  },
  {
    "id": "gp_g2_black_dragon_knight_vortimer",
    "name": "Black Dragon Knight, Vortimer",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gp_g2_black_dragon_knight_vortimer_cont",
        "description": "[CONT](VC): If you have a card named \"Scout of Darkness, Vortimer\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Scout of Darkness, Vortimer"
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
        "id": "gp_g2_black_dragon_knight_vortimer_ride_call",
        "description": "[AUTO]: [Choose one of your «Gold Paladin» rear-guards, and retire it] When a card named \"Spectral Duke Dragon\" rides this unit, if you have a card named \"Scout of Darkness, Vortimer\" in your soul, you may pay the cost. If you do, look at up to two cards from the top of your deck, search for up to two «Gold Paladin» from among them, call them to separate open (RC), and put the rest on the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Spectral Duke Dragon"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Scout of Darkness, Vortimer"
          }
        ],
        "costs": [
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin"
          },
          {
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g2_black_dragon_knight_vortimer.webp"
  },
  {
    "id": "gp_g0_black_dragon_whelp_vortimer",
    "name": "Black Dragon Whelp, Vortimer",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g0_black_dragon_whelp_vortimer_search",
        "description": "[AUTO]: When a card named \"Scout of Darkness, Vortimer\" rides this unit, look at up to seven cards from the top of your deck, search for up to one card named \"Spectral Duke Dragon\" or \"Black Dragon Knight, Vortimer\" from among them, reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Scout of Darkness, Vortimer"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Spectral Duke Dragon",
              "Black Dragon Knight, Vortimer"
            ]
          }
        ]
      },
      {
        "id": "gp_g0_black_dragon_whelp_vortimer_forerunner",
        "description": "[AUTO]: When a «Gold Paladin» other than a card named \"Scout of Darkness, Vortimer\" rides this unit, you may call this card to (RC).",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Gold Paladin",
            "excludeName": "Scout of Darkness, Vortimer"
          }
        ],
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_black_dragon_whelp_vortimer.webp"
  },
  {
    "id": "gp_g2_flash_edge_valkyrie",
    "name": "Flash Edge Valkyrie",
    "clan": "Gold Paladin",
    "race": "Elf",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [],
    "imageUrl": "cards/non-cutouts/gp_g2_flash_edge_valkyrie.webp"
  },
  {
    "id": "gp_g1_scout_of_darkness_vortimer",
    "name": "Scout of Darkness, Vortimer",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_scout_of_darkness_vortimer_cont",
        "description": "[CONT](VC): If you have a card named \"Black Dragon Whelp, Vortimer\" in your soul, this unit gets [Power]+1000.",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Black Dragon Whelp, Vortimer"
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
        "id": "gp_g1_scout_of_darkness_vortimer_ride_call",
        "description": "[AUTO]: [Choose one of your «Gold Paladin» rear-guards, and retire it] When a card named \"Black Dragon Knight, Vortimer\" rides this unit, if you have a card named \"Black Dragon Whelp, Vortimer\" in your soul, you may pay the cost. If you do, look at up to two cards from the top of your deck, search for up to two «Gold Paladin» from among them, call them to separate open (RC), and put the rest on the bottom of your deck in any order.",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Black Dragon Knight, Vortimer"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Black Dragon Whelp, Vortimer"
          }
        ],
        "costs": [
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin"
          },
          {
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_scout_of_darkness_vortimer.webp"
  },
  {
    "id": "gp_g1_blade_feather_valkyrie",
    "name": "Blade Feather Valkyrie",
    "clan": "Gold Paladin",
    "race": "Elf",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_blade_feather_valkyrie_boost_hit",
        "description": "[AUTO](RC): [Counter Blast (1)] When an attack hits a vanguard during the battle that this unit boosted a unit named \"Flash Edge Valkyrie\", if you have a «Gold Paladin» vanguard, you may pay the cost. If you do, look at the top card of your deck, search for up to one «Gold Paladin» from among them, call it to an open (RC), and put the rest on the bottom of your deck.",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Gold Paladin"
          },
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Flash Edge Valkyrie"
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
            "type": "LOOK_TOP_CALL_OPEN_RC",
            "count": 1,
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_blade_feather_valkyrie.webp"
  },
  {
    "id": "gp_g1_war_horse_raging_storm",
    "name": "War-horse, Raging Storm",
    "clan": "Gold Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gp_g1_war_horse_raging_storm_hand_soul",
        "description": "[AUTO]: When this unit is placed on (VC) or (RC), if you have a «Gold Paladin» vanguard, choose up to one «Gold Paladin» from your hand, and put it into your soul.",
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
            "clan": "Gold Paladin"
          }
        ],
        "effects": [
          {
            "type": "PUT_HAND_TO_SOUL",
            "clan": "Gold Paladin"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g1_war_horse_raging_storm.webp"
  },
  {
    "id": "gp_g0_falcon_knight_of_the_azure",
    "name": "Falcon Knight of the Azure",
    "clan": "Gold Paladin",
    "race": "Human",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [
      {
        "id": "gp_g0_falcon_knight_of_the_azure_place_buff",
        "description": "[AUTO]:When this unit is placed on (RC) from your deck, choose another of your «Gold Paladin», and that unit gets [Power]+2000 until end of turn.",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Gold Paladin",
            "includeVanguard": true,
            "excludeSelf": true,
            "stat": "POWER",
            "value": 2000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ],
    "imageUrl": "cards/non-cutouts/gp_g0_falcon_knight_of_the_azure.webp"
  }
];
