import { CardDefinition } from '../../engine/types.ts';

export const NUBATAMA_AND_GREAT_NATURE_CARDS: CardDefinition[] = [
  {
    "id": "gn_g0_intelli_mouse",
    "name": "Intelli-mouse",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "gn_g0_intelli_mouse_ab1",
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
        "description": "[ACT](RC):[[Rest] this unit] Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000 until end of turn, and at the beginning of the end phase of that turn, retire it.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Great Nature",
            "includeVanguard": false,
            "excludeSelf": false,
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_TURN",
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "gn_g1_silver_wolf",
    "name": "Silver Wolf",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "gn_g2_geograph_giant",
    "name": "Geograph Giant",
    "clan": "Great Nature",
    "race": "High Beast",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "gn_g3_scientist_monkey_rue",
    "name": "Scientist Monkey Rue",
    "clan": "Great Nature",
    "race": "Warbeast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "gn_g3_scientist_monkey_rue_ab1",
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
        "description": "[ACT](VC/RC):[Counter Blast (2)] Choose one of your «Great Nature» rear-guards, and that unit gets [Power]+4000 until end of turn, and at the beginning of the end phase of that turn, retire that unit.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Great Nature",
            "includeVanguard": false,
            "excludeSelf": false,
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_TURN",
            "retireAtEnd": true
          }
        ]
      }
    ]
  },
  {
    "id": "nb_g0_stealth_beast_hagakure",
    "name": "Stealth Beast, Hagakure",
    "clan": "Nubatama",
    "race": "Warbeast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nb_g0_stealth_beast_hagakure_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Nubatama"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO]:[Counter Blast (1)] When this unit is placed on (GC), if you have a «Nubatama» vanguard, and the number of cards in your hand is less than your opponent's, you may pay the cost. If you do, your opponent chooses a card from his or her hand, and discards it.",
        "effects": [
          {
            "type": "OPPONENT_DISCARD_HAND",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "nb_g1_stealth_dragon_dreadmaster",
    "name": "Stealth Dragon, Dreadmaster",
    "clan": "Nubatama",
    "race": "Shadow Dragon",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "nb_g1_stealth_dragon_dreadmaster_ab1",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Nubatama"
          },
          {
            "type": "HAND_LESS_THAN_OPPONENT"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](RC):[Counter Blast (1)] When an attack hits during the battle that this unit boosted a «Nubatama», if the number of cards in your hand is less than your opponent's, you may pay the cost. If you do, your opponent chooses a card from his or her hand, and discards it.",
        "effects": [
          {
            "type": "OPPONENT_DISCARD_HAND",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "nb_g2_stealth_beast_chigasumi",
    "name": "Stealth Beast, Chigasumi",
    "clan": "Nubatama",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "nb_g2_stealth_beast_chigasumi_ab1",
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
        "description": "[AUTO](VC/RC):When this unit attacks, if the number of cards in your hand is greater than your opponent's, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "nb_g3_stealth_dragon_voidmaster",
    "name": "Stealth Dragon, Voidmaster",
    "clan": "Nubatama",
    "race": "Shadow Dragon",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "nb_g3_stealth_dragon_voidmaster_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "HAND_GREATER_THAN_OPPONENT"
          }
        ],
        "description": "[AUTO](VC):When this unit attacks, if the number of cards in your hand is greater than your opponent's, this unit gets [Power]+3000 until end of that battle.",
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
        "id": "nb_g3_stealth_dragon_voidmaster_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "HAND_LESS_THAN_OPPONENT"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](VC/RC):[Counter Blast (1)] When this unit's attack hits, if the number of cards in your hand is less than your opponent's, you may pay the cost. If you do, your opponent chooses a card from his or her hand, and discards it.",
        "effects": [
          {
            "type": "OPPONENT_DISCARD_HAND",
            "count": 1
          }
        ]
      }
    ]
  }
];
