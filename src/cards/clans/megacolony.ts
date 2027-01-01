import { CardDefinition } from '../../engine/types.ts';

export const MEGACOLONY_CARDS: CardDefinition[] = [
  {
    "id": "mc_g0_larva_mutant_giraffa",
    "name": "Larva Mutant, Giraffa",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g0_larva_mutant_giraffa_ride_search",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Pupa Mutant, Giraffa"
          }
        ],
        "description": "AUTO: When \"Pupa Mutant, Giraffa\" rides this unit, search your deck for up to one \"Elite Mutant, Giraffa\", add it to your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Elite Mutant, Giraffa"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g0_machining_worker_ant",
    "name": "Machining Worker Ant",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g0_machining_worker_ant_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "description": "[AUTO]:When this unit is placed on (RC), choose one of your «Megacolony» rear-guards with \"Machining\" in its card name, and [Stand] it.",
        "effects": [
          {
            "type": "STAND_ALLY_RG",
            "count": 1,
            "clan": "Megacolony",
            "nameContains": "Machining"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g0_madame_mirage",
    "name": "Madame Mirage",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 6000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "mc_g0_medical_battler_ranpli",
    "name": "Medical Battler, Ranpli",
    "clan": "Megacolony",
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
    "id": "mc_g0_megacolony_battler_a",
    "name": "Megacolony Battler A",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g0_megacolony_battler_a_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_GC",
        "zones": [
          "GC",
          "DROP"
        ],
        "description": "[AUTO]: When this unit is put into the drop zone from (GC), put this card into your soul.",
        "effects": [
          {
            "type": "PUT_SELF_FROM_DROP_TO_SOUL"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g0_raider_mantis",
    "name": "Raider Mantis",
    "clan": "Megacolony",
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
    "id": "mc_g0_sharp_nail_scorpio",
    "name": "Sharp Nail Scorpio",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "mc_g0_shelter_beetle",
    "name": "Shelter Beetle",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "mc_g0_sonic_cicada",
    "name": "Sonic Cicada",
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
    "id": "mc_g1_gloom_flyman",
    "name": "Gloom Flyman",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_gloom_flyman_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Megacolony"
          }
        ],
        "description": "[AUTO]:When this unit is placed on (GC), if you have a «Megacolony» vanguard, choose one of your opponent's grade 0 rear-guards, and [Rest] it.",
        "effects": [
          {
            "type": "REST_OPPONENT_RG",
            "count": 1,
            "maxGrade": 0
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g1_karma_queen",
    "name": "Karma Queen",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_karma_queen_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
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
        "description": "[AUTO]:[Counter Blast (2)] When this unit is placed on (VC) or (RC), you may pay the cost. If you do, choose one of your opponent's rear-guards, and the chosen unit cannot [Stand] during your opponent's next stand phase.",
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
    "id": "mc_g1_machining_hornet",
    "name": "Machining Hornet",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_machining_hornet_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_NAME_CONTAINS_AT_LEAST",
            "clan": "Megacolony",
            "substring": "Machining",
            "count": 1
          }
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Megacolony» with \"Machining\" in its card name in your soul, this unit gets [Power]+3000 until end of turn.",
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
    "id": "mc_g1_megacolony_battler_b",
    "name": "Megacolony Battler B",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_megacolony_battler_b_ab1",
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
          }
        ],
        "description": "[AUTO](RC):[Counter Blast (1)] When an attack hits a vanguard during the battle that this unit boosted a «Megacolony», you may pay the cost. If you do, choose one of your opponent's rear-guards, and that unit cannot [Stand] during your opponent's next stand phase.",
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
    "id": "mc_g1_paralyze_madonna",
    "name": "Paralyze Madonna",
    "clan": "Megacolony",
    "race": "Insect",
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
        "id": "mc_g1_paralyze_madonna_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Megacolony"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Megacolony] When placed on GC, nullify the attack.",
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
    "id": "mc_g1_phantom_black",
    "name": "Phantom Black",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "mc_g1_pupa_mutant_giraffa",
    "name": "Pupa Mutant, Giraffa",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_pupa_mutant_giraffa_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Larva Mutant, Giraffa"
          }
        ],
        "description": "[CONT](VC):If you have a card named \"Larva Mutant, Giraffa\" in your soul, this unit gets [Power]+2000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          }
        ]
      },
      {
        "id": "mc_g1_pupa_mutant_giraffa_ab2",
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
        "description": "[AUTO]:[Choose a grade 3 «Megacolony» from your hand, and discard it] When this unit is placed on (RC), you may pay the cost. If you do, search your deck for up to one card named \"Evil Armor General, Giraffa\", reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Evil Armor General, Giraffa"
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g1_stealth_millipede",
    "name": "Stealth Millipede",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "mc_g1_stealth_millipede_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Megacolony",
            "isVanguard": true
          },
          {
            "type": "ALL_OPPONENT_UNITS_RESTED"
          }
        ],
        "description": "[AUTO](RC):When this unit boosts a «Megacolony» vanguard, if all of your opponent's vanguards and rear-guards are [Rest], the boosted unit gets [Power]+4000 until end of that battle.",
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
    "id": "mc_g2_bloody_hercules",
    "name": "Bloody Hercules",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "mc_g2_elite_mutant_giraffa",
    "name": "Elite Mutant, Giraffa",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_elite_mutant_giraffa_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Pupa Mutant, Giraffa"
          }
        ],
        "description": "[CONT](VC):If you have a card named \"Pupa Mutant, Giraffa\" in your soul, this unit gets [Power]+1000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "mc_g2_elite_mutant_giraffa_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):When this unit's attack hits a vanguard, choose one of your opponent's rear-guards, and that unit cannot [Stand] during your opponent's next stand phase.",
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
    "id": "mc_g2_ironcutter_beetle",
    "name": "Ironcutter Beetle",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_ironcutter_beetle_ab1",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_NOT_IN",
            "cardNames": [
              "Evil Armor General, Giraffa",
              "Elite Mutant, Giraffa"
            ]
          }
        ],
        "description": "[CONT](VC/RC):If you do not have a unit named \"Evil Armor General, Giraffa\" or a unit named \"Elite Mutant, Giraffa\" on your (VC), this unit gets [Power]-5000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -5000
          }
        ]
      },
      {
        "id": "mc_g2_ironcutter_beetle_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO](VC/RC):When this unit attacks, this unit gets [Power]+2000 until end of that battle.",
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
    "id": "mc_g2_lady_bomb",
    "name": "Lady Bomb",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_lady_bomb_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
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
        "description": "[AUTO]:[Counter Blast (2)] When this unit is placed on (VC) or (RC), you may pay the cost. If you do, choose one of your opponent's rear-guards, and that unit cannot [Stand] during your opponent's next stand phase.",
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
    "id": "mc_g2_machining_mantis",
    "name": "Machining Mantis",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_machining_mantis_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_NAME_CONTAINS_AT_LEAST",
            "clan": "Megacolony",
            "substring": "Machining",
            "count": 1
          }
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Megacolony» with \"Machining\" in its card name in your soul, this unit gets [Power]+3000 until end of turn.",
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
    "id": "mc_g2_tail_joe",
    "name": "Tail Joe",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_tail_joe_ab1",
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
            "type": "ALL_OPPONENT_UNITS_RESTED"
          }
        ],
        "description": "[CONT](VC/RC):During your turn, if all of your opponent's vanguards and rear-guards are [Rest], this unit gets [Power]+3000.",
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
    "id": "mc_g2_water_gang",
    "name": "Water Gang",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "mc_g2_water_gang_ab1",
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
        "description": "[AUTO](VC/RC):[Counter Blast (2)] When this unit's attack hits, if you have a «Megacolony»  vanguard, you may pay the cost. If you do, draw a card.",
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
    "id": "mc_g3_death_warden_ant_lion",
    "name": "Death Warden Ant Lion",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_death_warden_ant_lion_ab1",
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
        "id": "mc_g3_death_warden_ant_lion_ab2",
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
        "description": "[ACT](VC/RC):[Soul Blast (8) & Counter Blast (5)] All of your opponent's rear-guards cannot [Stand] during your opponent's next stand phase.",
        "effects": [
          {
            "type": "STUN_OPPONENT_RG",
            "count": 5,
            "all": true
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g3_evil_armor_general_giraffa",
    "name": "Evil Armor General, Giraffa",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_evil_armor_general_giraffa_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Elite Mutant, Giraffa"
          }
        ],
        "description": "[CONT](VC):If you have a card named \"Elite Mutant, Giraffa\" in your soul, this unit gets [Power]+1000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "mc_g3_evil_armor_general_giraffa_ab2",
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
            "type": "RETIRE_ALLY_RGS",
            "count": 2,
            "clan": "Megacolony"
          }
        ],
        "description": "[AUTO](VC):[Counter Blast (2) & Choose two of your «Megacolony» rear-guards, and retire them] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose up to two of your opponent's grade 1 or less rear-guards, and retire them.",
        "effects": [
          {
            "type": "RETIRE_OPPONENT_RG",
            "count": 2,
            "maxGrade": 1
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g3_hell_spider",
    "name": "Hell Spider",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_hell_spider_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "ALL_OPPONENT_UNITS_RESTED"
          }
        ],
        "description": "[CONT](VC):During your turn, if all of your opponent's vanguard and rear-guards are [Rest], this unit gets [Power]+3000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "mc_g3_hell_spider_ab2",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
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
        "description": "[AUTO]:[Counter Blast (2)] When this unit is placed on (VC) or (RC), you may pay the cost. If you do, choose one of your opponent's rear-guards, and the chosen unit cannot [Stand] during your opponent's next stand phase.",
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
    "id": "mc_g3_machining_stag_beetle",
    "name": "Machining Stag Beetle",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_machining_stag_beetle_call_soul",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "description": "AUTO: When this unit is placed on VC, choose up to 2 Megacolony with \"Machining\" in its card name from your soul, call them to separate RC as Rest, and increase this unit's Power by the sum of their original Power until end of turn.",
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "count": 2,
            "clan": "Megacolony",
            "nameContains": "Machining",
            "asRest": true,
            "buffSelfByCalledPower": true
          }
        ]
      }
    ]
  },
  {
    "id": "mc_g3_master_fraude",
    "name": "Master Fraude",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_master_fraude_ab1",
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
            "clan": "Megacolony"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 3
          }
        ],
        "description": "[AUTO](VC/RC):[Soul Blast (3)] When this unit's attack hits, if you have a «Megacolony» vanguard, you may pay the cost. If you do, draw a card.",
        "effects": [
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      },
      {
        "id": "mc_g3_master_fraude_ab2",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Megacolony"
          }
        ],
        "description": "[AUTO](VC):When this unit is boosted by a «Megacolony», this unit gets [Power]+3000 until end of that battle.",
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
    "id": "mc_g3_violent_vesper",
    "name": "Violent Vesper",
    "clan": "Megacolony",
    "race": "Insect",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "mc_g3_violent_vesper_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), reveal the top card of your deck. If the revealed card is a «Megacolony», call it to (RC), and if it is not, shuffle your deck.",
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Megacolony"
          }
        ]
      }
    ]
  }
];
