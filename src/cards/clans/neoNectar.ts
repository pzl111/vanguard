import { CardDefinition } from '../../engine/types.ts';

export const NEO_NECTAR_CARDS: CardDefinition[] = [
  {
    "id": "nn_g0_chestnut_bullet",
    "name": "Chestnut Bullet",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "nn_g0_dancing_sunflower",
    "name": "Dancing Sunflower",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "nn_g0_pea_knight",
    "name": "Pea Knight",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 0,
    "basePower": 6000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "nn_g0_shield_seed_squire",
    "name": "Shield Seed Squire",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g0_shield_seed_squire_ab1",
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
        "description": "[AUTO]:When another «Neo Nectar» rides this unit, you may call this card to (RC).",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "nn_g0_shield_seed_squire_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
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
            "type": "PUT_SELF_TO_TOP_OF_DECK"
          }
        ],
        "description": "[AUTO](RC):[Put this unit on top of your deck] When this unit's attack hits a vanguard, if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Blade Seed Squire\", call it as [Rest] to (RC), and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Blade Seed Squire",
            "allowTrigger": true,
            "asRest": true
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g0_sweet_honey",
    "name": "Sweet Honey",
    "clan": "Neo Nectar",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "nn_g0_watering_elf",
    "name": "Watering Elf",
    "clan": "Neo Nectar",
    "race": "Elf",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "nn_g0_watering_elf_ab1",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] Choose up to one of your «Neo Nectar», and it gets [Power]+3000 until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Neo Nectar",
            "includeVanguard": true,
            "excludeSelf": false,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g1_blade_seed_squire",
    "name": "Blade Seed Squire",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_blade_seed_squire_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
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
            "type": "PUT_SELF_TO_TOP_OF_DECK"
          }
        ],
        "description": "[AUTO](RC):[Put this unit on top of your deck] When this unit's attack hits a vanguard, if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Knight of Verdure, Gene\", call it to (RC) as [Rest], and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Knight of Verdure, Gene",
            "allowTrigger": true,
            "asRest": true
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g1_caramel_popcorn",
    "name": "Caramel Popcorn",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_caramel_popcorn_ab1",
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
        "description": "[ACT](VC/RC): [Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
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
    "id": "nn_g1_corolla_dragon",
    "name": "Corolla Dragon",
    "clan": "Neo Nectar",
    "race": "Forest Dragon",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "nn_g1_lady_of_the_sunlight_forest",
    "name": "Lady of the Sunlight Forest",
    "clan": "Neo Nectar",
    "race": "Elf",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_lady_of_the_sunlight_forest_ab1",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_STANDING"
          }
        ],
        "costs": [
          {
            "type": "REST_SELF"
          },
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "description": "[ACT](VC/RC):[ [Rest] this unit & Choose a card from your hand, and discard it] Draw a card.",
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
    "id": "nn_g1_lily_knight_of_the_valley",
    "name": "Lily Knight of the Valley",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nn_g1_lily_knight_of_the_valley_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Iris Knight"
          }
        ],
        "description": "[AUTO](RC):When this unit boosts a card named \"Iris Knight\", the boosted unit gets [Power]+4000 until end of that battle.",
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
    "id": "nn_g1_maiden_of_blossom_rain",
    "name": "Maiden of Blossom Rain",
    "clan": "Neo Nectar",
    "race": "Dryad",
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
        "id": "nn_g1_maiden_of_blossom_rain_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Neo Nectar] When placed on GC, nullify the attack.",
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
    "id": "nn_g2_colossal_wings_simurgh",
    "name": "Colossal Wings, Simurgh",
    "clan": "Neo Nectar",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_colossal_wings_simurgh_ab1",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "description": "[AUTO]:When this unit intercepts, if you have a «Neo Nectar» vanguard, this unit gets [Shield]+5000 until end of that battle.",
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
    "id": "nn_g2_glass_beads_dragon",
    "name": "Glass Beads Dragon",
    "clan": "Neo Nectar",
    "race": "Forest Dragon",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_glass_beads_dragon_ab1",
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
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, draw a card.",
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
    "id": "nn_g2_hey_yo_pineapple",
    "name": "Hey Yo Pineapple",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_hey_yo_pineapple_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of  «Neo Nectar» vanguards and/or rear-guards you have is four or more, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "nn_g2_iris_knight",
    "name": "Iris Knight",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "nn_g2_knight_of_verdure_gene",
    "name": "Knight of Verdure, Gene",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_knight_of_verdure_gene_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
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
            "type": "PUT_SELF_TO_TOP_OF_DECK"
          }
        ],
        "description": "[AUTO](RC):[Put this unit on top of your deck] When this unit's attack hits a vanguard, if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Knight of Harvest, Gene\", call it to (RC) as [Rest], and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Knight of Harvest, Gene",
            "allowTrigger": true,
            "asRest": true
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g2_spiritual_tree_sage_irminsul",
    "name": "Spiritual Tree Sage, Irminsul",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nn_g2_spiritual_tree_sage_irminsul_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), reveal the top card of your deck. If the revealed card is a Grade 1 or 2 «Neo Nectar», call that card to a (RC), and if it is not, shuffle your deck.",
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Neo Nectar",
            "minGrade": 1,
            "maxGrade": 2
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_avatar_of_the_plains_behemoth",
    "name": "Avatar of the Plains, Behemoth",
    "clan": "Neo Nectar",
    "race": "High Beast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_avatar_of_the_plains_behemoth_ab1",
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
        "description": "[AUTO](VC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your «Neo Nectar» rear-guards, and stand it.",
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "clan": "Neo Nectar"
          }
        ]
      },
      {
        "id": "nn_g3_avatar_of_the_plains_behemoth_ab2",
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
        "description": "[AUTO](RC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your grade 1 or less «Neo Nectar» rear-guards, and stand it.",
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "maxGrade": 1,
            "clan": "Neo Nectar"
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_frontline_valkyrie_laurel",
    "name": "Frontline Valkyrie, Laurel",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_frontline_valkyrie_laurel_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Neo Nectar"
          }
        ],
        "description": "[AUTO](VC/RC):When this unit attacks a vanguard, if you have a «Neo Nectar» vanguard, this unit gets [Power]+2000 until end of that battle.",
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
    "id": "nn_g3_knight_of_harvest_gene",
    "name": "Knight of Harvest, Gene",
    "clan": "Neo Nectar",
    "race": "Bioroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_knight_of_harvest_gene_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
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
            "type": "PUT_SELF_TO_TOP_OF_DECK"
          }
        ],
        "description": "[AUTO](RC):[Put this unit on the top of your deck] When this unit's attack hits a vanguard, if you have a «Neo Nectar» vanguard, you may pay the cost. If you do, search your deck for up to two cards named \"Knight of Verdure, Gene\", call them as [Rest] to separate (RC), and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 2,
            "exactName": "Knight of Verdure, Gene",
            "allowTrigger": true,
            "asRest": true
          }
        ]
      }
    ]
  },
  {
    "id": "nn_g3_maiden_of_trailing_rose",
    "name": "Maiden of Trailing Rose",
    "clan": "Neo Nectar",
    "race": "Dryad",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nn_g3_maiden_of_trailing_rose_non_clan",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_NON_CLAN_UNIT",
            "clan": "Neo Nectar"
          }
        ],
        "description": "CONT [VC/RC]: If you have a non-Neo Nectar vanguard or rear-guard, this unit gets -2000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "nn_g3_maiden_of_trailing_rose_persona",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "exactName": "Maiden of Trailing Rose"
          }
        ],
        "description": "AUTO [VC]: [Counter Blast 1 & Discard a \"Maiden of Trailing Rose\"] When this unit's attack hits a vanguard, look at up to 5 cards from the top of your deck, search for up to 2 Neo Nectar from among them, call them to separate RC, and shuffle your deck.",
        "effects": [
          {
            "type": "LOOK_TOP_CALL_MULTIPLE",
            "count": 5,
            "maxCall": 2,
            "clan": "Neo Nectar"
          }
        ]
      }
    ]
  }
];
