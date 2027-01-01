import { CardDefinition } from '../../engine/types.ts';

export const NOVA_GRAPPLER_CARDS: CardDefinition[] = [
  {
    "id": "ng_g0_battleraizer",
    "name": "Battleraizer",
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
        "id": "ng_g0_battleraizer_ab1",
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
        "description": "[AUTO]:When another «Nova Grappler» rides this unit, you may call this card to (RC).",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ng_g0_battleraizer_ab2",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "description": "[AUTO](RC):When this unit boosts, the boosted unit gets [Power]+3000 until end of that battle, and at the beginning of the end phase of that turn, return this unit to your deck, and shuffle your deck.",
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
    "id": "ng_g0_blaujunger",
    "name": "Blaujunger",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g0_blaujunger_ride_search",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Blaupanzer"
          }
        ],
        "description": "AUTO: When \"Blaupanzer\" rides this unit, search your deck for up to one \"Blaukluger\", add it to your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Blaukluger"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_cannon_ball",
    "name": "Cannon Ball",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "ng_g0_cat_butler",
    "name": "Cat Butler",
    "clan": "Nova Grappler",
    "race": "Warbeast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g0_cat_butler_restand_vg",
        "type": "AUTO",
        "trigger": "CLOSE_STEP_ATTACK_DID_NOT_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          },
          {
            "type": "VG_GRADE_AT_MOST",
            "grade": 2
          }
        ],
        "costs": [
          {
            "type": "RETIRE_SELF"
          }
        ],
        "description": "AUTO [RC]: [Retire this unit] At the beginning of the close step of the battle that your vanguard attacked, if the attack did not hit, stand your Grade 2 or less Nova Grappler vanguard.",
        "effects": [
          {
            "type": "STAND_VANGUARD"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_fighting_battleship_prometheus",
    "name": "Fighting Battleship, Prometheus",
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
    "id": "ng_g0_grapple_mania",
    "name": "Grapple Mania",
    "clan": "Nova Grappler",
    "race": "Workeroid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "ng_g0_grapple_mania_ab1",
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
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Nova Grappler», you may choose a card from your damage zone, and turn it face up. If you do, at the beginning of the end phase of that turn, return this unit to your deck, and shuffle your deck.",
        "effects": [
          {
            "type": "COUNTER_CHARGE",
            "count": 1
          },
          {
            "type": "SCHEDULE_RETURN_SELF_TO_DECK_AT_END"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g0_lucky_girl",
    "name": "Lucky Girl",
    "clan": "Nova Grappler",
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
    "id": "ng_g0_red_lightning",
    "name": "Red Lightning",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "ng_g0_red_lightning_ab1",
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
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] If you have a «Nova Grappler» vanguard, choose up to one card from your damage zone, and turn it face up.",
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
    "id": "ng_g0_ring_girl_clara",
    "name": "Ring Girl, Clara",
    "clan": "Nova Grappler",
    "race": "Workeroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "ng_g0_shining_lady",
    "name": "Shining Lady",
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
    "id": "ng_g0_the_gong",
    "name": "The Gong",
    "clan": "Nova Grappler",
    "race": "Workeroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "ng_g0_three_minutes",
    "name": "Three Minutes",
    "clan": "Nova Grappler",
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
    "id": "ng_g0_wall_boy",
    "name": "Wall Boy",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "ng_g1_anthrodroid",
    "name": "Anthrodroid",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_anthrodroid_ab1",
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
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[ACT](RC):[Counter Blast (1)] If you have a «Nova Grappler» vanguard, [Stand] this unit.",
        "effects": [
          {
            "type": "STAND_SELF"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_battering_minotaur",
    "name": "Battering Minotaur",
    "clan": "Nova Grappler",
    "race": "Warbeast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_battering_minotaur_ab1",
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
        "description": "[AUTO](VC/RC):[Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "ng_g1_blaupanzer",
    "name": "Blaupanzer",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_blaupanzer_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Blaujunger"
          }
        ],
        "description": "[CONT](VC):If you have a card named \"Blaujunger\" in your soul, this unit gets [Power]+2000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          }
        ]
      },
      {
        "id": "ng_g1_blaupanzer_ab2",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "grade": 3,
            "sameClan": true
          }
        ],
        "description": "[AUTO]:[Choose a grade 3 «Nova Grappler» from your hand, and discard it] When this unit is placed on (RC), you may pay the cost. If you do, search your deck for up to one card named \"Stern Blaukluger\", reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Stern Blaukluger"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_clay_doll_mechanic",
    "name": "Clay-doll Mechanic",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_clay_doll_mechanic_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "description": "[AUTO]:When this unit is placed on (RC), if you have a «Nova Grappler» vanguard, choose a card from your damage zone, and turn it face up.",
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
    "id": "ng_g1_cray_soldier",
    "name": "Cray Soldier",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 1,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_cray_soldier_ab1",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "description": "[AUTO](RC):When an attack hits during the battle that this unit boosted a «Nova Grappler», [Stand] this unit.",
        "effects": [
          {
            "type": "STAND_SELF"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_dancing_wolf",
    "name": "Dancing Wolf",
    "clan": "Nova Grappler",
    "race": "Warbeast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_dancing_wolf_ab1",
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
        "description": "[AUTO](RC):During your battle phase, when this unit becomes [Stand], this unit gets [Power]+3000 until end of turn.",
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
    "id": "ng_g1_death_army_guy",
    "name": "Death Army Guy",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_death_army_guy_ab1",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Nova Grappler",
            "grade": 3
          }
        ],
        "description": "[AUTO](RC): When your vanguard's drive check reveals a grade 3 «Nova Grappler», [Stand] this unit.",
        "effects": [
          {
            "type": "STAND_SELF"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_oasis_girl",
    "name": "Oasis Girl",
    "clan": "Nova Grappler",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_oasis_girl_ab1",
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
        "description": "[ACT](VC/RC):[Counter Blast (1)] This unit gets [Power]+1000 until end of turn.",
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
    "id": "ng_g1_queen_of_heart",
    "name": "Queen of Heart",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_queen_of_heart_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "King of Sword"
          }
        ],
        "description": "[AUTO](RC):When this unit boosts a unit named \"King of Sword\", the boosted unit gets [Power]+4000 until end of that battle.",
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
    "id": "ng_g1_raizer_custom",
    "name": "Raizer Custom",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_raizer_custom_ab1",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "BACK_ROW_SAME_COLUMN_NAME",
            "cardName": "Battleraizer"
          }
        ],
        "description": "[CONT](VC/RC):During your turn, if you have a unit named \"Battleraizer\" in the back row of the same column as this unit, this unit gets [Power]+6000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 6000
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g1_rocket_hammer_man",
    "name": "Rocket Hammer Man",
    "clan": "Nova Grappler",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_rocket_hammer_man_ab1",
        "type": "ACT",
        "zones": [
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
          }
        ],
        "description": "[ACT](RC):[ [Rest] this unit] Choose another of your «Nova Grappler», and that unit gets [Power]+2000 until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Nova Grappler",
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
    "id": "ng_g1_screamin_and_dancin_announcer_shout",
    "name": "Screamin' and Dancin' Announcer, Shout",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_screamin_and_dancin_announcer_shout_ab1",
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
        "description": "[ACT](VC/RC):[[Rest] this unit & Choose a card from your hand, and discard it] Draw a card.",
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
    "id": "ng_g1_toolkit_boy",
    "name": "Toolkit Boy",
    "clan": "Nova Grappler",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ng_g1_toolkit_boy_ab1",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Nova Grappler",
            "isVanguard": true
          }
        ],
        "description": "[AUTO](RC):When an attack hits a vanguard during the battle that this unit boosted a «Nova Grappler» vanguard, choose a card from your damage zone, and turn it face up.",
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
    "id": "ng_g1_tough_boy",
    "name": "Tough Boy",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "ng_g1_twin_blader",
    "name": "Twin Blader",
    "clan": "Nova Grappler",
    "race": "Battleroid",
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
        "id": "ng_g1_twin_blader_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Nova Grappler] When placed on GC, nullify the attack.",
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
    "id": "ng_g2_blaukluger",
    "name": "Blaukluger",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_blaukluger_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Blaupanzer"
          }
        ],
        "description": "[CONT](VC):If you have a card named \"Blaupanzer\" in your soul, this unit gets [Power]+1000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "ng_g2_blaukluger_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):When this unit's attack hits a vanguard, choose a card from your damage zone, and turn it face up.",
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
    "id": "ng_g2_boomerang_thrower",
    "name": "Boomerang Thrower",
    "clan": "Nova Grappler",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_boomerang_thrower_backrow_atk",
        "type": "AUTO",
        "trigger": "RODE_CLAN_UNIT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_OVER_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "description": "AUTO: When this unit rides a Nova Grappler, until end of turn it may attack an opponent's unit in the back row.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "CAN_ATTACK_BACK_ROW",
            "value": true,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_brutal_jack",
    "name": "Brutal Jack",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 11000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_brutal_jack_ab1",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "CONT [VC/RC]: Restraint",
        "contModifiers": [
          {
            "stat": "RESTRAINT",
            "value": true
          }
        ]
      },
      {
        "id": "ng_g2_brutal_jack_ab2",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAS_RESTRAINT"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[ACT](VC/RC):[Counter Blast (1)] Until end of turn, this unit loses \"Restraint\".",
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
        "id": "ng_g2_brutal_jack_ab3",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "description": "[AUTO](VC):When this unit is boosted by a «Nova Grappler», this unit gets [Power]+5000 until end of that battle.",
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
    "id": "ng_g2_death_army_lady",
    "name": "Death Army Lady",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_death_army_lady_ab1",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Nova Grappler",
            "grade": 3
          }
        ],
        "description": "[AUTO](RC):When your vanguard's drive check reveals a grade 3 «Nova Grappler», [Stand] this unit.",
        "effects": [
          {
            "type": "STAND_SELF"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_eisenkugel",
    "name": "Eisenkugel",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_eisenkugel_penalty",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_NOT_IN",
            "cardNames": [
              "Blaukluger",
              "Stern Blaukluger"
            ]
          }
        ],
        "description": "CONT [VC/RC]: If you do not have \"Blaukluger\" or \"Stern Blaukluger\" on your VC, this unit gets -5000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -5000
          }
        ]
      },
      {
        "id": "ng_g2_eisenkugel_atk",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "AUTO [VC/RC]: When this unit attacks, this unit gets +2000 Power until end of that battle.",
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
    "id": "ng_g2_hi_powered_raizer_custom",
    "name": "Hi-powered Raizer Custom",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_hi_powered_raizer_custom_ab1",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "BACK_ROW_SAME_COLUMN_NAME",
            "cardName": "Battleraizer"
          }
        ],
        "description": "[CONT](VC/RC):During your turn, if you have a unit named \"Battleraizer\" in the back row of the same column as this unit, this unit gets [Power]+8000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 8000
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g2_hungry_dumpty",
    "name": "Hungry Dumpty",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_hungry_dumpty_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "description": "[AUTO]: When this unit is placed on (RC), if you have a «Nova Grappler» vanguard, choose a card from your damage zone, and turn it face up.",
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
    "id": "ng_g2_king_of_sword",
    "name": "King of Sword",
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
    "id": "ng_g2_magician_girl_kirara",
    "name": "Magician Girl, Kirara",
    "clan": "Nova Grappler",
    "race": "Workeroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_magician_girl_kirara_ab1",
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
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have a «Nova Grappler» vanguard, you may pay the cost. If you do, draw a card.",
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
    "id": "ng_g2_ngm_prototype",
    "name": "NGM Prototype",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_ngm_prototype_ab1",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "description": "[AUTO]:When this unit intercepts, if you have a «Nova Grappler» vanguard, this unit gets [Shield]+5000 until end of that battle.",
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
    "id": "ng_g2_street_bouncer",
    "name": "Street Bouncer",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_street_bouncer_draw",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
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
            "type": "REST_SELF"
          },
          {
            "type": "REST_SAME_COLUMN_RG",
            "clan": "Nova Grappler"
          }
        ],
        "description": "AUTO: [Rest this unit & Rest another Nova Grappler RG in the same column] When this unit is placed on RC, if you have a Nova Grappler vanguard, draw 1 card.",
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
    "id": "ng_g2_super_electromagnetic_lifeform_storm",
    "name": "Super Electromagnetic Lifeform, Storm",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ng_g2_super_electromagnetic_lifeform_storm_ab1",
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
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have a «Nova Grappler» vanguard, choose a card from your damage zone, and turn it face up.",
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
    "id": "ng_g3_armored_fairy_shubiela",
    "name": "Armored Fairy, Shubiela",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_armored_fairy_shubiela_ab1",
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
            "clan": "Nova Grappler"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 3
          }
        ],
        "description": "[AUTO](VC/RC):[Soul Blast (3)] When this unit's attack hits, if you have a «Nova Grappler» vanguard, you may pay the cost. If you do, draw a card.",
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      },
      {
        "id": "ng_g3_armored_fairy_shubiela_ab2",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Nova Grappler"
          }
        ],
        "description": "[AUTO](VC): When this unit is boosted by a «Nova Grappler», this unit gets [Power]+3000 until end of that battle.",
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
    "id": "ng_g3_asura_kaiser",
    "name": "Asura Kaiser",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_asura_kaiser_ab1",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "NO_OTHER_SAME_CLAN_UNIT"
          }
        ],
        "description": "[CONT](VC/RC):If you do not have another «Nova Grappler» vanguard or rear-guard, this unit gets [Power]-2000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "ng_g3_asura_kaiser_ab2",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Nova Grappler",
            "grade": 3
          }
        ],
        "description": "[AUTO](VC):When this unit's drive check reveals a grade 3 «Nova Grappler», choose one of your rear-guards, and [Stand] it.",
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_death_metal_droid",
    "name": "Death Metal Droid",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_death_metal_droid_ab1",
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
        "description": "[AUTO](VC/RC):[Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "ng_g3_gold_rutile",
    "name": "Gold Rutile",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_gold_rutile_ab1",
        "type": "AUTO",
        "trigger": "ALLY_RG_ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):When your rear-guard's attack hits a vanguard, choose a card from your damage zone, and turn it face up.",
        "effects": [
          {
            "type": "COUNTER_CHARGE",
            "count": 1
          }
        ]
      },
      {
        "id": "ng_g3_gold_rutile_ab2",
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
        "description": "[AUTO](VC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your «Nova Grappler» rear-guards, and [Stand] it.",
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "clan": "Nova Grappler"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_lion_heat",
    "name": "Lion Heat",
    "clan": "Nova Grappler",
    "race": "Warbeast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_lion_heat_ab1",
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
        "description": "[AUTO](VC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your «Nova Grappler» rear-guards, and [Stand] it.",
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "clan": "Nova Grappler"
          }
        ]
      },
      {
        "id": "ng_g3_lion_heat_ab2",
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
        "description": "[AUTO](RC):[Counter Blast (2)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose one of your grade 1 or less «Nova Grappler» rear-guards, and [Stand] it.",
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "maxGrade": 1,
            "clan": "Nova Grappler"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_miss_splendor",
    "name": "Miss Splendor",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_miss_splendor_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO](VC/RC):When this unit attacks, your opponent's units cannot intercept until end of that battle.",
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
    "id": "ng_g3_mr_invincible",
    "name": "Mr. Invincible",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_mr_invincible_ab1",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your main phase, Soul Charge (1), choose a card from your damage zone, and turn it face up.",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "COUNTER_CHARGE",
            "count": 1
          }
        ]
      },
      {
        "id": "ng_g3_mr_invincible_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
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
        "description": "[AUTO](VC/RC):[Soul Blast (8) & Counter Blast (5)] When this unit's attack hits, you may pay the cost. If you do, [Stand] all of your units.",
        "effects": [
          {
            "type": "STAND_ALL_UNITS"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_perfect_raizer",
    "name": "Perfect Raizer",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_perfect_raizer_lone",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "NO_OTHER_NAME_CONTAINS_UNIT",
            "substring": "Raizer"
          }
        ],
        "description": "CONT [VC/RC]: If you do not have another card with \"Raizer\" in its card name on your VC or RC, this unit gets -2000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "ng_g3_perfect_raizer_soul_pwr",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "CONT [VC]: During your turn, this unit gets +3000 Power for each card in your soul with \"Raizer\" in its card name.",
        "contModifiers": [
          {
            "stat": "POWER_PER_SOUL_NAME_CONTAINS",
            "value": 3000
          }
        ]
      },
      {
        "id": "ng_g3_perfect_raizer_soul_crit",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "SOUL_CLAN_NAME_CONTAINS_AT_LEAST",
            "clan": "Nova Grappler",
            "substring": "Raizer",
            "count": 4
          }
        ],
        "description": "CONT [VC]: During your turn, if you have 4 or more \"Raizer\" cards in your soul, this unit gets +1 Critical.",
        "contModifiers": [
          {
            "stat": "CRITICAL",
            "value": 1
          }
        ]
      },
      {
        "id": "ng_g3_perfect_raizer_suck_rgs",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "description": "AUTO: When this unit is placed on VC, put all rear-guards you have with \"Raizer\" in its card name into your soul.",
        "effects": [
          {
            "type": "PUT_ALL_NAME_CONTAINS_RGS_TO_SOUL",
            "substring": "Raizer"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_stern_blaukluger",
    "name": "Stern Blaukluger",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_stern_blaukluger_soul",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Blaukluger"
          }
        ],
        "description": "CONT [VC]: If you have \"Blaukluger\" in your soul, this unit gets +1000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "ng_g3_stern_blaukluger_restand",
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
            "count": 2,
            "sameClan": true
          }
        ],
        "description": "AUTO [VC]: [Counter Blast 2 & Discard 2 Nova Grapplers] When this unit's attack hits a vanguard, Stand all of your units in the same column as this unit, and this unit loses Twin Drive!! until end of turn.",
        "effects": [
          {
            "type": "STAND_SAME_COLUMN_ALL"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "DRIVE_COUNT",
            "value": -1,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "ng_g3_top_gun",
    "name": "Top Gun",
    "clan": "Nova Grappler",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_top_gun_ab1",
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
        "description": "[AUTO](VC): When your «Nova Grappler» rear-guard becomes [Rest], this unit gets [Power]+1000 until end of turn.",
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
    "id": "ng_g3_ultimate_lifeform_cosmo_lord",
    "name": "Ultimate Lifeform, Cosmo Lord",
    "clan": "Nova Grappler",
    "race": "Alien",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ng_g3_ultimate_lifeform_cosmo_lord_ab1",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "REST_ALLY_RGS",
            "count": 1,
            "clan": "Nova Grappler"
          }
        ],
        "description": "[ACT](VC):[Choose one of your «Nova Grappler» rear-guards, and [Rest] it] This unit gets [Power]+3000 until end of turn.",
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
  }
];
