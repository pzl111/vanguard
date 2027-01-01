import { CardDefinition } from '../../engine/types.ts';

export const GRANBLUE_CARDS: CardDefinition[] = [
  {
    "id": "gb_g0_chappie_the_ghostie",
    "name": "Chappie the Ghostie",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g0_chappie_the_ghostie_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "description": "[AUTO]: When this unit is placed on (GC), search your deck for up to one «Granblue», put it into your drop zone, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_DROP",
            "clan": "Granblue"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g0_guiding_zombie",
    "name": "Guiding Zombie",
    "clan": "Granblue",
    "race": "Zombie",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g0_guiding_zombie_ab1",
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
        "description": "[AUTO]:When another «Granblue» rides this unit, you may call this card to (RC).",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "gb_g0_guiding_zombie_ab2",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] Put three cards from the top of your deck into your drop zone.",
        "effects": [
          {
            "type": "MILL_DECK",
            "count": 3
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g0_knight_spirit",
    "name": "Knight Spirit",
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
    "id": "gb_g0_rick_the_ghostie",
    "name": "Rick the Ghostie",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "gb_g0_rough_seas_banshee",
    "name": "Rough Seas Banshee",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "gb_g0_rough_seas_banshee_ab1",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] If you have a «Granblue» vanguard, draw up to one card.",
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
    "id": "gb_g0_skeleton_lookout",
    "name": "Skeleton Lookout",
    "clan": "Granblue",
    "race": "Skeleton",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "gb_g1_dancing_cutlass",
    "name": "Dancing Cutlass",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_dancing_cutlass_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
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
            "type": "SOUL_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO]:[Soul Blast (2)] When this unit is placed on (RC), if you have a «Granblue» vanguard, you may pay the cost. If you do, draw a card.",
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
    "id": "gb_g1_dandy_guy_romario",
    "name": "Dandy Guy, Romario",
    "clan": "Granblue",
    "race": "Zombie",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "gb_g1_evil_shade",
    "name": "Evil Shade",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_evil_shade_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Granblue",
            "isVanguard": true
          }
        ],
        "costs": [
          {
            "type": "MILL_DECK",
            "count": 2
          }
        ],
        "description": "[AUTO](RC):[Put two cards from the top of your deck into your drop zone] When this unit boosts a «Granblue» vanguard, you may pay the cost. If you do, the boosted unit gets [Power]+4000 until end of that battle.",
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
    "id": "gb_g1_gust_jinn",
    "name": "Gust Jinn",
    "clan": "Granblue",
    "race": "Demon",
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
        "id": "gb_g1_gust_jinn_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Granblue"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Granblue] When placed on GC, nullify the attack.",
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
    "id": "gb_g1_samurai_spirit",
    "name": "Samurai Spirit",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gb_g1_samurai_spirit_ab1",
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
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "clan": "Granblue"
          }
        ],
        "description": "[ACT](Drop Zone):[Counter Blast (1) & Choose one of your «Granblue» rear-guards, and retire it] If you have a «Granblue» vanguard, call this card to (RC).",
        "effects": [
          {
            "type": "CALL_SELF_FROM_DROP_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_captain_nightmist",
    "name": "Captain Nightmist",
    "clan": "Granblue",
    "race": "Vampire",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_captain_nightmist_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "DROP_CONTAINS_NAME",
            "cardName": "Captain Nightmist"
          }
        ],
        "description": "[CONT](VC):During your turn, if you have a card named \"Captain Nightmist\" in your drop zone, this unit gets [Power]+3000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "gb_g2_captain_nightmist_ab2",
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
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "minGrade": 1,
            "clan": "Granblue"
          }
        ],
        "description": "[ACT](Drop Zone):[Counter Blast (1) & Choose one of your grade 1 or greater «Granblue» rear-guards, and retire it] If you have a «Granblue» vanguard, call this card to (RC).",
        "effects": [
          {
            "type": "CALL_SELF_FROM_DROP_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g2_commodore_blueblood",
    "name": "Commodore Blueblood",
    "clan": "Granblue",
    "race": "Vampire",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "gb_g2_ruin_shade",
    "name": "Ruin Shade",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_ruin_shade_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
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
            "type": "MILL_DECK",
            "count": 2
          }
        ],
        "description": "[AUTO](VC/RC):[Put two cards from the top of your deck into your drop zone] When this unit attacks, if you have a «Granblue» vanguard, you may pay the cost. If you do, this unit gets [Power]+2000 until end of that battle.",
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
    "id": "gb_g2_skeleton_swordsman",
    "name": "Skeleton Swordsman",
    "clan": "Granblue",
    "race": "Skeleton",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "gb_g2_skeleton_swordsman_ab1",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Granblue"
          }
        ],
        "description": "[AUTO]:When this unit intercepts, if you have a «Granblue» vanguard, this unit gets [Shield]+5000 until end of that battle.",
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
    "id": "gb_g3_king_of_demonic_seas_basskirk",
    "name": "King of Demonic Seas, Basskirk",
    "clan": "Granblue",
    "race": "Gillman",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_king_of_demonic_seas_basskirk_ab1",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your main phase, Soul Charge (1), and this unit gets [Power]+2000 until end of turn.",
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
        "id": "gb_g3_king_of_demonic_seas_basskirk_ab2",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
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
        "description": "[ACT](VC/RC):[Soul Blast (8) & Counter Blast (5)] Choose up to five «Granblue» from your drop zone, and call them to separate (RC).",
        "effects": [
          {
            "type": "CALL_FROM_DROP_TO_RC",
            "count": 5,
            "clan": "Granblue"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_monster_frank",
    "name": "Monster Frank",
    "clan": "Granblue",
    "race": "Workeroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_monster_frank_drop_ride",
        "type": "ACT",
        "zones": [
          "DROP"
        ],
        "conditions": [
          {
            "type": "VG_GRADE_EXACT",
            "grade": 2
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 3
          }
        ],
        "description": "ACT [Drop Zone]: [Counter Blast 3] If you have a Grade 2 vanguard, ride this card.",
        "effects": [
          {
            "type": "SUPERIOR_RIDE_SELF_FROM_DROP"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_spirit_exceed",
    "name": "Spirit Exceed",
    "clan": "Granblue",
    "race": "Ghost",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_spirit_exceed_drop_ride",
        "type": "ACT",
        "zones": [
          "DROP"
        ],
        "conditions": [
          {
            "type": "VG_GRADE_AT_LEAST",
            "grade": 2
          }
        ],
        "costs": [
          {
            "type": "PUT_RC_NAMES_TO_SOUL",
            "cardNames": [
              "Samurai Spirit",
              "Knight Spirit"
            ]
          }
        ],
        "description": "ACT [Drop Zone]: [Put a \"Samurai Spirit\" and a \"Knight Spirit\" from your RC into your soul] If you have a Grade 2 or greater vanguard, ride this card.",
        "effects": [
          {
            "type": "SUPERIOR_RIDE_SELF_FROM_DROP"
          }
        ]
      }
    ]
  },
  {
    "id": "gb_g3_witch_doctor_of_the_abyss_negromarl",
    "name": "Witch Doctor of the Abyss, Negromarl",
    "clan": "Granblue",
    "race": "Demon",
    "grade": 3,
    "basePower": 8000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gb_g3_witch_doctor_of_the_abyss_negromarl_ab1",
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
            "clan": "Granblue"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO]:[Counter Blast (2)] When this unit is placed on (VC) or (RC), if you have a «Granblue» vanguard, you may pay the cost. If you do, choose a card from your drop zone, and call it to (RC).",
        "effects": [
          {
            "type": "CALL_FROM_DROP_TO_RC",
            "count": 1
          }
        ]
      }
    ]
  }
];
