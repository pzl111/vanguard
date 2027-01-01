import { CardDefinition } from '../../engine/types.ts';

export const ORACLE_THINK_TANK_CARDS: CardDefinition[] = [
  {
    "id": "ott_g0_battle_sister_ginger",
    "name": "Battle Sister, Ginger",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "ott_g0_dream_eater",
    "name": "Dream Eater",
    "clan": "Oracle Think Tank",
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
    "id": "ott_g0_emergency_alarmer",
    "name": "Emergency Alarmer",
    "clan": "Oracle Think Tank",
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
    "id": "ott_g0_godhawk_ichibyoshi",
    "name": "Godhawk, Ichibyoshi",
    "clan": "Oracle Think Tank",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g0_godhawk_ichibyoshi_ab1",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your ride phase, look at five cards from the top of your deck, search for up to one card named \"Goddess of the Crescent Moon, Tsukuyomi\" from among them, ride it, and put the rest on the bottom of your deck in any order. If you rode, you cannot normal ride during that ride phase.",
        "effects": [
          {
            "type": "LOOK_TOP_RIDE_AND_BOTTOM_REST",
            "count": 5,
            "exactName": "Goddess of the Crescent Moon, Tsukuyomi"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g0_lozenge_magus",
    "name": "Lozenge Magus",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 0,
    "basePower": 3000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": [
      {
        "id": "ott_g0_lozenge_magus_ab1",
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
        "description": "[AUTO]:When another «Oracle Think Tank» rides this unit, you may call this card to (RC).",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "ott_g0_lozenge_magus_ab2",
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
    "id": "ott_g0_miracle_kid",
    "name": "Miracle Kid",
    "clan": "Oracle Think Tank",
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
    "id": "ott_g0_oracle_guardian_nike",
    "name": "Oracle Guardian, Nike",
    "clan": "Oracle Think Tank",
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
    "id": "ott_g0_psychic_bird",
    "name": "Psychic Bird",
    "clan": "Oracle Think Tank",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "ott_g0_psychic_bird_ab1",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] If you have an «Oracle Think Tank» vanguard, draw up to one card.",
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
    "id": "ott_g0_victory_maker",
    "name": "Victory Maker",
    "clan": "Oracle Think Tank",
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
    "id": "ott_g1_battle_sister_chocolat",
    "name": "Battle Sister, Chocolat",
    "clan": "Oracle Think Tank",
    "race": "Elf",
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
        "id": "ott_g1_battle_sister_chocolat_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Oracle Think Tank] When placed on GC, nullify the attack.",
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
    "id": "ott_g1_battle_sister_cocoa",
    "name": "Battle Sister, Cocoa",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_battle_sister_cocoa_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have an «Oracle Think Tank» vanguard, look at the top card of your deck, and put that card on the top or the bottom of your deck.",
        "effects": [
          {
            "type": "LOOK_TOP_AND_TOP_OR_BOTTOM",
            "canBottom": true
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_battle_sister_maple",
    "name": "Battle Sister, Maple",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_battle_sister_maple_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAND_AT_LEAST",
            "count": 4
          }
        ],
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of cards in your hand is four or more, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "ott_g1_battle_sister_vanilla",
    "name": "Battle Sister, Vanilla",
    "clan": "Oracle Think Tank",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_battle_sister_vanilla_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 6
          }
        ],
        "description": "[AUTO]: When this unit is placed on (GC), if the number of «Oracle Think Tank» in your soul is six or more, this unit gets [Shield]+5000 until end of that battle.",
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
    "id": "ott_g1_circle_magus",
    "name": "Circle Magus",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_circle_magus_peek",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "description": "AUTO: When this unit is placed on VC or RC, if you have an Oracle Think Tank vanguard, look at the top card of your deck and put it back on top.",
        "effects": [
          {
            "type": "LOOK_TOP_AND_TOP_OR_BOTTOM",
            "canBottom": false
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_dark_cat",
    "name": "Dark Cat",
    "clan": "Oracle Think Tank",
    "race": "High Beast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_dark_cat_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have an «Oracle Think Tank» vanguard, each player may draw a card.",
        "effects": [
          {
            "type": "EACH_PLAYER_DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_goddess_of_the_crescent_moon_tsukuyomi",
    "name": "Goddess of the Crescent Moon, Tsukuyomi",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_goddess_of_the_crescent_moon_tsukuyomi_ab1",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your ride phase, look at five cards from the top of your deck, search for up to one card named \"Goddess of the Half Moon, Tsukuyomi\" from among them, ride it, and put the rest on the bottom of your deck in any order. If you rode, you cannot normal ride during that ride phase.",
        "effects": [
          {
            "type": "LOOK_TOP_RIDE_AND_BOTTOM_REST",
            "count": 5,
            "exactName": "Goddess of the Half Moon, Tsukuyomi"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g1_luck_bird",
    "name": "Luck Bird",
    "clan": "Oracle Think Tank",
    "race": "High Beast",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_luck_bird_ab1",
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
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO]:[Soul Blast (2)] When this unit is placed on (RC), if you have an «Oracle Think Tank» vanguard, you may pay the cost. If you do, draw a card.",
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
    "id": "ott_g1_one_who_gazes_at_the_truth",
    "name": "One Who Gazes at the Truth",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_one_who_gazes_at_the_truth_ab1",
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
            "clan": "Oracle Think Tank"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](VC/RC):[Soul Blast (1)] When this unit attacks, if you have an «Oracle Think Tank» vanguard, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "ott_g1_oracle_guardian_blue_eye",
    "name": "Oracle Guardian, Blue Eye",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_oracle_guardian_blue_eye_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 6
          }
        ],
        "description": "[AUTO](RC): When this unit boosts, if the number of «Oracle Think Tank» in your soul is six or more, draw a card, choose a card from your hand, and put it on the bottom of your deck.",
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
    "id": "ott_g1_oracle_guardian_gemini",
    "name": "Oracle Guardian, Gemini",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "ott_g1_weather_forecaster_miss_mist",
    "name": "Weather Forecaster, Miss Mist",
    "clan": "Oracle Think Tank",
    "race": "Ghost",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_weather_forecaster_miss_mist_g2_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "ATTACKER_IS_VG_MAX_GRADE",
            "maxGrade": 2
          },
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "description": "AUTO: When this unit is placed on GC during the battle your opponent's Grade 2 or less vanguard attacked, your attacked Oracle Think Tank cannot be hit until end of that battle.",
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
    "id": "ott_g1_weather_girl_milk",
    "name": "Weather Girl, Milk",
    "clan": "Oracle Think Tank",
    "race": "Sylph",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_weather_girl_milk_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Oracle Think Tank",
            "isVanguard": true
          },
          {
            "type": "HAND_AT_LEAST",
            "count": 4
          }
        ],
        "description": "[AUTO](RC):When this unit boosts an «Oracle Think Tank» vanguard, if the number of cards in your hand is four or more, the boosted unit gets [Power]+4000 until end of that battle.",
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
    "id": "ott_g1_white_hare_of_inaba",
    "name": "White Hare of Inaba",
    "clan": "Oracle Think Tank",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "ott_g1_white_hare_of_inaba_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "description": "[AUTO]: When this unit is placed on (VC) or (RC), if you have an «Oracle Think Tank» vanguard, choose up to one «Oracle Think Tank» from your hand, and put it into your soul.",
        "effects": [
          {
            "type": "PUT_HAND_TO_SOUL",
            "clan": "Oracle Think Tank"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_battle_maiden_tagitsuhime",
    "name": "Battle Maiden, Tagitsuhime",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_battle_maiden_tagitsuhime_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 6
          }
        ],
        "description": "[AUTO](RC): When this unit attacks, If the number of «Oracle Think Tank» in your soul is six or more, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "ott_g2_battle_sister_mocha",
    "name": "Battle Sister, Mocha",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_battle_sister_mocha_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "HAND_AT_LEAST",
            "count": 4
          }
        ],
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of cards in your hand is four or greater, this unit gets [Power] +3000 until end of that battle.",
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
    "id": "ott_g2_faithful_angel",
    "name": "Faithful Angel",
    "clan": "Oracle Think Tank",
    "race": "Angel",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_faithful_angel_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 6
          }
        ],
        "description": "[AUTO](VC/RC): When this unit attacks, if the number of «Oracle Think Tank» in your soul is six or more, draw a card, choose a card from your hand, and put it on the bottom of your deck.",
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
    "id": "ott_g2_goddess_of_the_half_moon_tsukuyomi",
    "name": "Goddess of the Half Moon, Tsukuyomi",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_goddess_of_the_half_moon_tsukuyomi_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "SOUL_CONTAINS_ALL_NAMES",
            "cardNames": [
              "Goddess of the Crescent Moon, Tsukuyomi",
              "Godhawk, Ichibyoshi"
            ]
          }
        ],
        "description": "[AUTO]:When this unit is placed on (VC), if you have a card named \"Goddess of the Crescent Moon, Tsukuyomi\" and a card named \"Godhawk, Ichibyoshi\" in your soul, you may Soul Charge (2).",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 2
          }
        ]
      },
      {
        "id": "ott_g2_goddess_of_the_half_moon_tsukuyomi_ab2",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your ride phase, look at five cards from the top of your deck, search for up to one card named \"Goddess of the Full Moon, Tsukuyomi\" from among them, ride it, and put the rest on the bottom of your deck in any order. If you rode, you cannot normal ride during that ride phase.",
        "effects": [
          {
            "type": "LOOK_TOP_RIDE_AND_BOTTOM_REST",
            "count": 5,
            "exactName": "Goddess of the Full Moon, Tsukuyomi"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_maiden_of_libra",
    "name": "Maiden of Libra",
    "clan": "Oracle Think Tank",
    "race": "Angel",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_maiden_of_libra_ab1",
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
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have an «Oracle Think Tank» vanguard, you may pay the cost. If you do, draw a card.",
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
    "id": "ott_g2_oracle_guardian_red_eye",
    "name": "Oracle Guardian, Red Eye",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_oracle_guardian_red_eye_ab1",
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
        "description": "[AUTO](VC/RC):When this unit's attack hits, if you have an «Oracle Think Tank» vanguard, you may Soul Charge (1).",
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
    "id": "ott_g2_oracle_guardian_wiseman",
    "name": "Oracle Guardian, Wiseman",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "ott_g2_promise_daughter",
    "name": "Promise Daughter",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_promise_daughter_ab1",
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
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "[AUTO](VC/RC):[Choose an «Oracle Think Tank» from your hand, and discard it] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+5000 until end of that battle.",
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
    "id": "ott_g2_security_guardian",
    "name": "Security Guardian",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_security_guardian_ab1",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "description": "[AUTO]:When this unit intercepts, if you have an «Oracle Think Tank» vanguard, this unit gets [Shield]+5000 until end of that battle.",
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
    "id": "ott_g2_silent_tom",
    "name": "Silent Tom",
    "clan": "Oracle Think Tank",
    "race": "Ghost",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_silent_tom_no_g0_guard",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Oracle Think Tank"
          }
        ],
        "description": "CONT [VC/RC]: During a battle that this unit attacks, if you have an Oracle Think Tank vanguard, your opponent cannot normal call Grade 0 units to GC.",
        "contModifiers": [
          {
            "stat": "CANNOT_GUARD_GRADE_0",
            "value": true
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g2_sword_dancer_angel",
    "name": "Sword Dancer Angel",
    "clan": "Oracle Think Tank",
    "race": "Angel",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "ott_g2_sword_dancer_angel_ab1",
        "type": "AUTO",
        "trigger": "CARD_DRAWN",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO](VC/RC):When you draw a card, this unit gets [Power]+1000 until end of turn.",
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
    "id": "ott_g3_ceo_amaterasu",
    "name": "CEO Amaterasu",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_ceo_amaterasu_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "HAND_AT_LEAST",
            "count": 4
          }
        ],
        "description": "[CONT](VC):During your turn, if the number of cards in your hand is four or greater, this unit gets [Power]+4000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 4000
          }
        ]
      },
      {
        "id": "ott_g3_ceo_amaterasu_ab2",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your main phase, Soul Charge (1), look at the top card of your deck, and put that card on the top or the bottom of your deck.",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "LOOK_TOP_AND_TOP_OR_BOTTOM",
            "canBottom": true
          }
        ]
      },
      {
        "id": "ott_g3_ceo_amaterasu_ab3",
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
        "description": "[AUTO](VC/RC):[Soul Blast (8) & Counter Blast (5)] When this unit's attack hits, you may pay the cost. If you do, draw up to five cards.",
        "effects": [
          {
            "type": "DRAW",
            "count": 5
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_evil_eye_princess_euryale",
    "name": "Evil-eye Princess, Euryale",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_evil_eye_princess_euryale_bind_hand",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 6
          }
        ],
        "description": "AUTO: When this unit is placed on VC or RC, if you have 6 or more Oracle Think Tank in your soul, bind a random card from your opponent's hand face down until the end phase.",
        "effects": [
          {
            "type": "BIND_OPPONENT_HAND_RANDOM_UNTIL_END",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_goddess_of_flower_divination_sakuya",
    "name": "Goddess of Flower Divination, Sakuya",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_goddess_of_flower_divination_sakuya_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "HAND_AT_LEAST",
            "count": 4
          }
        ],
        "description": "[CONT](VC):During your turn, if the number of cards in your hand is four or more, this unit gets [Power]+4000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 4000
          }
        ]
      },
      {
        "id": "ott_g3_goddess_of_flower_divination_sakuya_ab2",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "description": "[AUTO]:When this unit is placed on (VC), return all of your «Oracle Think Tank» rear-guards to your hand.",
        "effects": [
          {
            "type": "RETURN_ALL_CLAN_RGS_TO_HAND",
            "clan": "Oracle Think Tank"
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_goddess_of_the_full_moon_tsukuyomi",
    "name": "Goddess of the Full Moon, Tsukuyomi",
    "clan": "Oracle Think Tank",
    "race": "Noble",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_goddess_of_the_full_moon_tsukuyomi_tsukuyomi_chain",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_ALL_NAMES",
            "cardNames": [
              "Godhawk, Ichibyoshi",
              "Goddess of the Crescent Moon, Tsukuyomi",
              "Goddess of the Half Moon, Tsukuyomi"
            ]
          }
        ],
        "description": "CONT [VC/RC]: 11000 Power if \"Godhawk, Ichibyoshi\", \"Goddess of the Crescent Moon, Tsukuyomi\", and \"Goddess of the Half Moon, Tsukuyomi\" are in your soul (otherwise 9000 Power).",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          }
        ]
      },
      {
        "id": "ott_g3_goddess_of_the_full_moon_tsukuyomi_ab2",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 6
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "description": "[ACT](VC):[Counter Blast (2)] If the number of «Oracle Think Tank» in your soul is six or more, draw two cards, choose a card from your hand, and put it into your soul.",
        "effects": [
          {
            "type": "DRAW_AND_PUT_HAND_TO_SOUL",
            "drawCount": 2,
            "putCount": 1
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_imperial_daughter",
    "name": "Imperial Daughter",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_imperial_daughter_restraint",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "CONT [VC/RC]: Restraint (This unit cannot attack.)",
        "contModifiers": [
          {
            "stat": "RESTRAINT",
            "value": true
          }
        ]
      },
      {
        "id": "ott_g3_imperial_daughter_unlock",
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
          },
          {
            "type": "PUT_ALLY_RG_TO_SOUL",
            "count": 1,
            "clan": "Oracle Think Tank",
            "excludeSelf": true
          }
        ],
        "description": "ACT [VC/RC]: [Counter Blast 1 & Put another Oracle Think Tank RG into your soul] This unit loses Restraint until end of turn.",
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
        "id": "ott_g3_imperial_daughter_solo_buff",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "ALLY_RG_COUNT_EXACT",
            "count": 0
          }
        ],
        "description": "CONT [VC]: During your turn, if you do not have any rear-guards, this unit gets +10000 Power / +1 Critical and loses Restraint.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 10000
          },
          {
            "stat": "CRITICAL",
            "value": 1
          },
          {
            "stat": "REMOVE_RESTRAINT",
            "value": true
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_meteor_break_wizard",
    "name": "Meteor Break Wizard",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_meteor_break_wizard_ab1",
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
    "id": "ott_g3_oracle_guardian_apollon",
    "name": "Oracle Guardian, Apollon",
    "clan": "Oracle Think Tank",
    "race": "Battleroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_oracle_guardian_apollon_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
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
        "description": "[AUTO](VC):[Counter Blast (2)] When this unit's attack hits, you may pay the cost. If you do, draw two cards, choose a card from your hand, return it to your deck, and shuffle your deck.",
        "effects": [
          {
            "type": "DRAW_AND_RETURN_HAND_TO_DECK",
            "drawCount": 2,
            "returnCount": 1
          }
        ]
      },
      {
        "id": "ott_g3_oracle_guardian_apollon_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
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
        "description": "[AUTO](RC):[Counter Blast (2)] When this unit's attack hits, you may pay the cost. If you do, draw a card.",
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
    "id": "ott_g3_scarlet_witch_coco",
    "name": "Scarlet Witch, CoCo",
    "clan": "Oracle Think Tank",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_scarlet_witch_coco_ab1",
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
        "description": "[CONT](VC):During your turn, if you do not have any cards in your soul, this unit gets [Power]+3000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "ott_g3_scarlet_witch_coco_ab2",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "SOUL_AT_MOST",
            "count": 1
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO]:[Counter Blast (2)] When this unit is placed on (VC), if the number of cards in your soul is one or less, you may pay the cost. If you do, draw up to two cards.",
        "effects": [
          {
            "type": "DRAW",
            "count": 2
          }
        ]
      }
    ]
  },
  {
    "id": "ott_g3_secretary_angel",
    "name": "Secretary Angel",
    "clan": "Oracle Think Tank",
    "race": "Angel",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "ott_g3_secretary_angel_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Oracle Think Tank",
            "count": 6
          }
        ],
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of «Oracle Think Tank» in your soul is six or more, draw a card, choose a card from your hand, and put it on the bottom of your deck.",
        "effects": [
          {
            "type": "DRAW_AND_PUT_HAND_TO_BOTTOM",
            "drawCount": 1,
            "putCount": 1
          }
        ]
      }
    ]
  }
];
