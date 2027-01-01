import { CardDefinition } from '../../engine/types.ts';

export const MURAKUMO_CARDS: CardDefinition[] = [
  {
    "id": "mk_g0_stealth_beast_cat_rouge",
    "name": "Stealth Beast, Cat Rouge",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "mk_g0_stealth_beast_evil_ferret",
    "name": "Stealth Beast, Evil Ferret",
    "clan": "Murakumo",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g0_stealth_beast_evil_ferret_forerunner",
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
        "description": "Forerunner: When another Murakumo rides this unit, you may call this card to RC.",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "mk_g0_stealth_beast_evil_ferret_temp_call",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_BOTTOM_OF_DECK"
          }
        ],
        "description": "ACT [RC]: [Put this unit on the bottom of your deck] Choose up to one Murakumo from your hand, call it to RC, and return it to your hand at the beginning of the end phase.",
        "effects": [
          {
            "type": "CALL_FROM_HAND_TO_RC",
            "clan": "Murakumo",
            "returnToHandAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g0_stealth_beast_moon_edge",
    "name": "Stealth Beast, Moon Edge",
    "clan": "Murakumo",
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
    "id": "mk_g0_stealth_fiend_dart_spider",
    "name": "Stealth Fiend, Dart Spider",
    "clan": "Murakumo",
    "race": "Insect",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "mk_g0_stealth_fiend_dart_spider_ab1",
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
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] If you have a «Murakumo» vanguard, choose up to one card from your damage zone, and turn it face up.",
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
    "id": "mk_g0_stealth_fiend_yukihime",
    "name": "Stealth Fiend, Yukihime",
    "clan": "Murakumo",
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
    "id": "mk_g1_stealth_beast_leaf_raccoon",
    "name": "Stealth Beast, Leaf Raccoon",
    "clan": "Murakumo",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_beast_leaf_raccoon_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Murakumo",
            "isVanguard": true
          },
          {
            "type": "HAND_GREATER_THAN_OPPONENT"
          }
        ],
        "description": "[AUTO](RC): When this unit boosts a «Murakumo» vanguard, if the number of cards in your hand is more than your opponent's, the boosted unit gets [Power]+4000 until end of that battle.",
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
    "id": "mk_g1_stealth_beast_leaves_mirage",
    "name": "Stealth Beast, Leaves Mirage",
    "clan": "Murakumo",
    "race": "Warbeast",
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
        "id": "mk_g1_stealth_beast_leaves_mirage_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Murakumo"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Murakumo] When placed on GC, nullify the attack.",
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
    "id": "mk_g1_stealth_beast_million_rat",
    "name": "Stealth Beast, Million Rat",
    "clan": "Murakumo",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_beast_million_rat_ab1",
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
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Murakumo» vanguard, you may pay the cost. If you do, search your deck up to one card named \"Stealth Beast, Million Rat\", call it to (RC), and shuffle your deck, and at the beginning of the end phase of that turn, put that unit on the bottom of your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Stealth Beast, Million Rat",
            "allowTrigger": true,
            "bottomAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g1_stealth_dragon_turbulent_edge",
    "name": "Stealth Dragon, Turbulent Edge",
    "clan": "Murakumo",
    "race": "Winged Dragon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mk_g1_stealth_dragon_turbulent_edge_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          }
        ],
        "description": "[AUTO](VC/RC): When this unit's attack hits a vanguard, if you have a «Murakumo» vanguard, look at up to five cards from the top of your deck, search for up to one card named \"Covert Demonic Dragon, Mandala Lord\" from among them, reveal it to your opponent, put it into your hand, and put the rest on the bottom of your deck in any order.",
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "exactName": "Covert Demonic Dragon, Mandala Lord",
            "restToBottom": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g1_stealth_rogue_of_silence_shijimamaru",
    "name": "Stealth Rogue of Silence, Shijimamaru",
    "clan": "Murakumo",
    "race": "Human",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "mk_g2_caped_stealth_rogue_shanaou",
    "name": "Caped Stealth Rogue, Shanaou",
    "clan": "Murakumo",
    "race": "Demon",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_caped_stealth_rogue_shanaou_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          }
        ],
        "description": "[AUTO](RC):When this unit's attack hits a vanguard, if you have a «Murakumo» vanguard, you may return this unit to your hand.",
        "effects": [
          {
            "type": "RETURN_SELF_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_left_arrester",
    "name": "Left Arrester",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_left_arrester_pair",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          },
          {
            "type": "CIRCLE_AND_OTHER_CIRCLE_NAME",
            "selfCircle": "FL",
            "otherCircle": "FR",
            "otherName": "Right Arrester"
          }
        ],
        "description": "CONT [FL RC]: If you have a Murakumo vanguard and \"Right Arrester\" on FR, this unit gets +3000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_right_arrester",
    "name": "Right Arrester",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_right_arrester_pair",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          },
          {
            "type": "CIRCLE_AND_OTHER_CIRCLE_NAME",
            "selfCircle": "FR",
            "otherCircle": "FL",
            "otherName": "Left Arrester"
          }
        ],
        "description": "CONT [FR RC]: If you have a Murakumo vanguard and \"Left Arrester\" on FL, this unit gets +3000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_stealth_beast_bloody_mist",
    "name": "Stealth Beast, Bloody Mist",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "mk_g2_stealth_beast_white_mane",
    "name": "Stealth Beast, White Mane",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_stealth_beast_white_mane_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          }
        ],
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have a «Murakumo» vanguard, choose a card from your damage zone, and turn it face up.",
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
    "id": "mk_g2_stealth_dragon_cursed_breath",
    "name": "Stealth Dragon, Cursed Breath",
    "clan": "Murakumo",
    "race": "Winged Dragon",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_stealth_dragon_cursed_breath_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Murakumo"
          }
        ],
        "description": "[AUTO](VC/RC):When this unit's attack hits a vanguard, if you have a «Murakumo» vanguard, look at up to five cards from the top of your deck, search for up to one card named \"Covert Demonic Dragon, Mandala Lord\" from among them, reveal it to your opponent, put it into your hand, and put the rest on the bottom of your deck in any order.",
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "exactName": "Covert Demonic Dragon, Mandala Lord",
            "restToBottom": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_stealth_fiend_midnight_crow",
    "name": "Stealth Fiend, Midnight Crow",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_stealth_fiend_midnight_crow_ab1",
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
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Murakumo» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Stealth Fiend, Midnight Crow\", call it to (RC), and shuffle your deck, and at the beginning of the end phase of that turn, put that unit on the bottom of your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Stealth Fiend, Midnight Crow",
            "allowTrigger": true,
            "bottomAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g2_swift_archer_fushimi",
    "name": "Swift Archer, FUSHIMI",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mk_g2_swift_archer_fushimi_backrow_atk",
        "type": "AUTO",
        "trigger": "RODE_CLAN_UNIT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_OVER_CLAN",
            "clan": "Murakumo"
          }
        ],
        "description": "AUTO: When this unit rides a Murakumo, until end of turn it may attack an opponent's unit in the back row.",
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
    "id": "mk_g3_covert_demonic_dragon_mandala_lord",
    "name": "Covert Demonic Dragon, Mandala Lord",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_covert_demonic_dragon_mandala_lord_non_clan",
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
        "description": "CONT [VC/RC]: If you have a non-Murakumo vanguard or rear-guard, this unit gets -2000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "mk_g3_covert_demonic_dragon_mandala_lord_persona",
        "type": "AUTO",
        "trigger": "GUARD_STEP_BEGIN",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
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
            "exactName": "Covert Demonic Dragon, Mandala Lord"
          }
        ],
        "description": "AUTO [VC]: [Counter Blast 1 & Discard a \"Covert Demonic Dragon, Mandala Lord\"] At the beginning of the guard step of the battle that this unit is attacked, your opponent's attacking unit gets -10000 Power until end of that battle.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "ATTACKER",
            "stat": "POWER",
            "value": -10000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_dueling_dragon_zanbaku",
    "name": "Dueling Dragon, ZANBAKU",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_dueling_dragon_zanbaku_non_clan",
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
        "description": "CONT [VC/RC]: If you have a non-Murakumo vanguard or rear-guard, this unit gets -2000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "mk_g3_dueling_dragon_zanbaku_ride_restrict",
        "type": "AUTO",
        "trigger": "OPPONENT_RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "OPPONENT_VG_GRADE_AT_LEAST",
            "grade": 3
          }
        ],
        "description": "AUTO [VC]: At the beginning of your opponent's ride phase, if your opponent has a Grade 3 or greater vanguard, your opponent may discard 1 card; if they do not, they cannot normal ride during that ride phase.",
        "effects": [
          {
            "type": "ZANBAKU_RIDE_RESTRICT"
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_stealth_dragon_voidgelga",
    "name": "Stealth Dragon, Voidgelga",
    "clan": "Murakumo",
    "race": "Abyss Dragon",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_stealth_dragon_voidgelga_ab1",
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
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (VC) or (RC), if you have a «Murakumo» vanguard, you may pay the cost. If you do, search your deck for up to one card named \"Stealth Dragon, Voidgelga\", call it to (RC), shuffle your deck, and at the beginning of the end phase of that turn, put that unit on the bottom of your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Stealth Dragon, Voidgelga",
            "allowTrigger": true,
            "bottomAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "mk_g3_stealth_fiend_kurama_lord",
    "name": "Stealth Fiend, Kurama Lord",
    "clan": "Murakumo",
    "race": "Noble",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_stealth_fiend_kurama_lord_ab1",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your main phase, Soul Charge (1), and choose a card from your damage zone, and turn it face up.",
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
        "id": "mk_g3_stealth_fiend_kurama_lord_ab2",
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
    "id": "mk_g3_twin_swordsman_musashi",
    "name": "Twin Swordsman, MUSASHI",
    "clan": "Murakumo",
    "race": "Warbeast",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mk_g3_twin_swordsman_musashi_ab1",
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
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of rear-guards you have is more than your opponent's, this unit gets [Power]+3000 until end of that battle.",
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
  }
];
