import { CardDefinition } from '../../engine/types.ts';

export const BERMUDA_TRIANGLE_CARDS: CardDefinition[] = [
  {
    "id": "bt_g0_bermuda_triangle_cadet_caravel",
    "name": "Bermuda Triangle Cadet, Caravel",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 3000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g0_bermuda_triangle_cadet_caravel_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO]:[Soul Blast (2)] When this unit is placed on (RC), if you have a «Bermuda Triangle» vanguard, you may pay the cost. If you do, draw a card.",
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
    "id": "bt_g0_bermuda_triangle_cadet_riviere",
    "name": "Bermuda Triangle Cadet, Riviere",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g0_bermuda_triangle_cadet_riviere_ride_riviere",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Mermaid Idol, Riviere"
          }
        ],
        "description": "AUTO: When \"Mermaid Idol, Riviere\" rides this unit, look at up to 7 cards from the top of your deck, search for up to one \"Super Idol, Riviere\" or \"Top Idol, Riviere\", add it to your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 7,
            "exactNames": [
              "Super Idol, Riviere",
              "Top Idol, Riviere"
            ]
          }
        ]
      },
      {
        "id": "bt_g0_bermuda_triangle_cadet_riviere_forerunner",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN_NOT_NAME",
            "clan": "Bermuda Triangle",
            "excludeName": "Mermaid Idol, Riviere"
          }
        ],
        "description": "AUTO: When a Bermuda Triangle not named \"Mermaid Idol, Riviere\" rides this unit, you may call this card to RC.",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g0_bermuda_triangle_cadet_shizuku",
    "name": "Bermuda Triangle Cadet, Shizuku",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g0_bermuda_triangle_cadet_shizuku_forerunner",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "Forerunner: When another Bermuda Triangle rides this unit, you may call this card to RC.",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "bt_g0_bermuda_triangle_cadet_shizuku_search_g3",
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
        "description": "ACT [RC]: [Counter Blast 1 & Put this unit into your soul] Look at up to 5 cards from the top of your deck, search for up to one Grade 3 Bermuda Triangle, add it to your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "LOOK_TOP_SEARCH_TO_HAND",
            "count": 5,
            "grade": 3,
            "clan": "Bermuda Triangle"
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g0_bermuda_triangle_cadet_weddell",
    "name": "Bermuda Triangle Cadet, Weddell",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g0_bermuda_triangle_cadet_weddell_ab1",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "[AUTO]:When another «Bermuda Triangle» rides this unit, you may call this card to (RC).",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "bt_g0_bermuda_triangle_cadet_weddell_ab2",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] If you have a «Bermuda Triangle» vanguard, choose one of your «Bermuda Triangle» rear-guards, and return it to your hand.",
        "effects": [
          {
            "type": "RETURN_ALLY_RG_TO_HAND",
            "count": 1,
            "clan": "Bermuda Triangle"
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g0_comical_rainie",
    "name": "Comical Rainie",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "bt_g0_cooking_caspi",
    "name": "Cooking Caspi",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "bt_g0_drive_quartet_bubblin",
    "name": "Drive Quartet, Bubblin",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [
      {
        "id": "bt_g0_drive_quartet_bubblin_ab1",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "ALLY_RC_HAS_NAME",
            "cardName": "Drive Quartet, Ressac"
          }
        ],
        "description": "[CONT](RC):If you have a unit named \"Drive Quartet, Ressac\" on your (RC), this unit gets [Power]+3000.",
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
    "id": "bt_g0_drive_quartet_flows",
    "name": "Drive Quartet, Flows",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": [
      {
        "id": "bt_g0_drive_quartet_flows_ab1",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "ALLY_RC_HAS_NAME",
            "cardName": "Drive Quartet, Shuplu"
          }
        ],
        "description": "[CONT](RC):If you have a unit named \"Drive Quartet, Shuplu\" on your (RC), this unit gets [Power]+3000.",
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
    "id": "bt_g0_drive_quartet_ressac",
    "name": "Drive Quartet, Ressac",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "bt_g0_drive_quartet_ressac_ab1",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "ALLY_RC_HAS_NAME",
            "cardName": "Drive Quartet, Flows"
          }
        ],
        "description": "[CONT](RC): If you have a unit named \"Drive Quartet, Flows\" on your (RC), this unit gets [Power]+3000.",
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
    "id": "bt_g0_drive_quartet_shuplu",
    "name": "Drive Quartet, Shuplu",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "bt_g0_drive_quartet_shuplu_ab1",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "ALLY_RC_HAS_NAME",
            "cardName": "Drive Quartet, Bubblin"
          }
        ],
        "description": "[CONT](RC):If you have a unit named \"Drive Quartet, Bubblin\" on your (RC), this unit gets [Power]+3000.",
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
    "id": "bt_g0_sleeping_beauty_mousse",
    "name": "Sleeping Beauty, Mousse",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "bt_g1_blazer_idols",
    "name": "Blazer Idols",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g1_blazer_idols_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "description": "[AUTO]:When this unit is placed on (RC), choose another of your «Bermuda Triangle», and that unit gets [Power]+2000 until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Bermuda Triangle",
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
    "id": "bt_g1_mermaid_idol_elly",
    "name": "Mermaid Idol, Elly",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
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
        "id": "bt_g1_mermaid_idol_elly_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Bermuda Triangle] When placed on GC, nullify the attack.",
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
    "id": "bt_g1_mermaid_idol_felucca",
    "name": "Mermaid Idol, Felucca",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g1_mermaid_idol_felucca_ab1",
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
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Bermuda Triangle» vanguard, you may Soul Charge (1).",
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
    "id": "bt_g1_mermaid_idol_riviere",
    "name": "Mermaid Idol, Riviere",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g1_mermaid_idol_riviere_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Bermuda Triangle Cadet, Riviere"
          }
        ],
        "description": "[CONT](VC):If you have a \"Bermuda Triangle Cadet, Riviere\" in your soul, this unit gets [Power]+1000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "bt_g1_mermaid_idol_riviere_ab2",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Super Idol, Riviere"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Bermuda Triangle Cadet, Riviere"
          }
        ],
        "description": "[AUTO]:When a \"Super Idol, Riviere\" rides this unit, if you have a \"Bermuda Triangle Cadet, Riviere\" in your soul, draw a card.",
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
    "id": "bt_g1_mermaid_idol_sedna",
    "name": "Mermaid Idol, Sedna",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "bt_g1_navy_dolphin_amur",
    "name": "Navy Dolphin, Amur",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g1_navy_dolphin_amur_ab1",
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
        "description": "[AUTO](RC):[Choose a card from your hand, and discard it] When an attack hits during the battle that this unit boosted, you may pay the cost. If you do, draw a card.",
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
    "id": "bt_g1_pearl_sisters_perle",
    "name": "Pearl Sisters, Perle",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g1_pearl_sisters_perle_grant_perla",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "AUTO: When this unit is placed on RC, if you have a Bermuda Triangle vanguard, choose one of your \"Pearl Sisters, Perla\", and it gets \"AUTO [VC/RC]: When this unit's attack hits a vanguard, Soul Charge 1 and draw 1\" until end of turn.",
        "effects": [
          {
            "type": "GRANT_TEMP_ABILITY",
            "targetAllyName": "Pearl Sisters, Perla",
            "duration": "UNTIL_END_OF_TURN",
            "ability": {
              "id": "perle_granted_hit",
              "type": "AUTO",
              "trigger": "ATTACK_HIT_VG",
              "zones": [
                "VC",
                "RC"
              ],
              "description": "AUTO [VC/RC]: When this unit's attack hits a vanguard, Soul Charge 1 and draw 1.",
              "effects": [
                {
                  "type": "SOUL_CHARGE",
                  "count": 1
                },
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
    "id": "bt_g1_prism_on_the_water_myrtoa",
    "name": "Prism on the Water, Myrtoa",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g1_prism_on_the_water_myrtoa_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "[AUTO]: When this unit is placed on (VC) or (RC), if you have a «Bermuda Triangle» vanguard, each player may draw a card.",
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
    "id": "bt_g1_turquoise_blue_tyrrhenia",
    "name": "Turquoise Blue, Tyrrhenia",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "bt_g1_turquoise_blue_tyrrhenia_ab1",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 2
          }
        ],
        "description": "[AUTO](RC):[Soul Blast (2)] When an attack hits a vanguard during the battle that this unit boosted a «Bermuda Triangle», you may pay the cost. If you do, choose another of your «Bermuda Triangle» rear-guards, and return it to your hand.",
        "effects": [
          {
            "type": "RETURN_ALLY_RG_TO_HAND",
            "count": 1,
            "clan": "Bermuda Triangle",
            "excludeSelf": true
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g2_diva_of_clear_waters_izumi",
    "name": "Diva of Clear Waters, Izumi",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "bt_g2_diva_of_clear_waters_izumi_ab1",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "[AUTO]:When this unit intercepts, if you have a «Bermuda Triangle» vanguard, this unit gets [Shield]+5000 until end of that battle.",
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
    "id": "bt_g2_girls_rock_rio",
    "name": "Girls' Rock, Rio",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "bt_g2_girls_rock_rio_ab1",
        "type": "AUTO",
        "trigger": "RETURNED_TO_HAND_FROM_RC",
        "zones": [
          "RC",
          "HAND"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO]:[Counter Blast (1)] When this unit is returned to your hand from (RC), if you have a «Bermuda Triangle» vanguard, you may pay the cost. If you do, Soul Charge (1), and draw a card.",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g2_intelli_idol_melville",
    "name": "Intelli-idol, Melville",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "bt_g2_intelli_idol_melville_ab1",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Bermuda Triangle",
            "grade": 3
          }
        ],
        "costs": [
          {
            "type": "RETURN_ALLY_RG_TO_HAND",
            "count": 1,
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "[AUTO](VC): [Choose one of your «Bermuda Triangle» rear-guards, and return it to your hand] When this unit's drive check reveals a grade 3 «Bermuda Triangle», you may pay the cost. If you do, choose up to one «Bermuda Triangle» from your hand, and call it to an open (RC).",
        "effects": [
          {
            "type": "CALL_FROM_HAND_TO_RC",
            "clan": "Bermuda Triangle",
            "openOnly": true
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g2_mermaid_idol_flute",
    "name": "Mermaid Idol, Flute",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "bt_g2_mermaid_idol_flute_ab1",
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
            "type": "ALLY_RG_CLAN_AT_LEAST",
            "clan": "Bermuda Triangle",
            "count": 4
          }
        ],
        "description": "[CONT](VC/RC):During your turn, if the number of «Bermuda Triangle» rear-guards you have is four or more, this unit gets [Power]+3000.",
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
    "id": "bt_g2_pearl_sisters_perla",
    "name": "Pearl Sisters, Perla",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "bt_g2_pearl_sisters_perla_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](VC/RC):[Soul Blast (1)] When this unit's attack hits a vanguard, you may pay the cost. If you do, choose another of your «Bermuda Triangle» rear-guards, and return it to your hand.",
        "effects": [
          {
            "type": "RETURN_ALLY_RG_TO_HAND",
            "count": 1,
            "clan": "Bermuda Triangle",
            "excludeSelf": true
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g2_snow_white_of_the_corals_claire",
    "name": "Snow White of the Corals, Claire",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "bt_g2_snow_white_of_the_corals_claire_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "description": "[AUTO]: When this unit is placed on (RC), choose another of your «Bermuda Triangle», and that unit gets [Power]+2000 until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Bermuda Triangle",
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
    "id": "bt_g2_super_idol_riviere",
    "name": "Super Idol, Riviere",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "bt_g2_super_idol_riviere_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Mermaid Idol, Riviere"
          }
        ],
        "description": "[CONT](VC):If you have a \"Mermaid Idol, Riviere\" in your soul, this unit gets [Power]+1000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "bt_g2_super_idol_riviere_ab2",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Top Idol, Riviere"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Mermaid Idol, Riviere"
          }
        ],
        "description": "[AUTO]:When a \"Top Idol, Riviere\" rides this unit, if you have a \"Mermaid Idol, Riviere\" in your soul, draw a card.",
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
    "id": "bt_g2_top_idol_aqua",
    "name": "Top Idol, Aqua",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "bt_g3_bermuda_princess_lena",
    "name": "Bermuda Princess, Lena",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "bt_g3_bermuda_princess_lena_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "ALLY_RG_CLAN_AT_LEAST",
            "clan": "Bermuda Triangle",
            "count": 4
          }
        ],
        "description": "[CONT](VC):During your turn, if the number of «Bermuda Triangle» rear-guards you have is four or more, this unit gets [Power]+3000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "bt_g3_bermuda_princess_lena_ab2",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "description": "[AUTO]:When this unit is placed on (VC), return all of your «Bermuda Triangle» rear-guards to your hand.",
        "effects": [
          {
            "type": "RETURN_ALL_CLAN_RGS_TO_HAND",
            "clan": "Bermuda Triangle"
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g3_rainbow_light_carine",
    "name": "Rainbow Light, Carine",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "bt_g3_rainbow_light_carine_ab1",
        "type": "AUTO",
        "trigger": "RETURNED_TO_HAND_FROM_RC",
        "zones": [
          "RC",
          "HAND"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Bermuda Triangle"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO]:[Counter Blast (1)] When this unit is returned to your hand from (RC), if you have a «Bermuda Triangle» vanguard, you may pay the cost. If you do, Soul Charge (1), and draw a card.",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "DRAW",
            "count": 1
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g3_super_idol_ceram",
    "name": "Super Idol, Ceram",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "bt_g3_super_idol_ceram_ab1",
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
        "description": "[AUTO] (VC/RC):[Counter Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "bt_g3_top_idol_flores",
    "name": "Top Idol, Flores",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "bt_g3_top_idol_flores_ab1",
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
            "count": 2
          }
        ],
        "description": "[AUTO](VC/RC):[Soul Blast (2)] When this unit's attack hits, you may pay the cost. If you do, choose one of your «Bermuda Triangle» rear-guards, and return it to your hand.",
        "effects": [
          {
            "type": "RETURN_ALLY_RG_TO_HAND",
            "count": 1,
            "clan": "Bermuda Triangle",
            "excludeSelf": false
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g3_top_idol_pacifica",
    "name": "Top Idol, Pacifica",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "bt_g3_top_idol_pacifica_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "ALLY_RG_CLAN_AT_LEAST",
            "clan": "Bermuda Triangle",
            "count": 4
          }
        ],
        "description": "[CONT](VC):During your turn, if the number of «Bermuda Triangle» rear-guards you have is four or more, this unit gets [Power]+3000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "bt_g3_top_idol_pacifica_ab2",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):At the beginning of your main phase, Soul Charge (1), draw a card, choose a card from your hand, and put it on the bottom of your deck.",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "DRAW_AND_PUT_HAND_TO_BOTTOM",
            "drawCount": 1,
            "putCount": 1
          }
        ]
      },
      {
        "id": "bt_g3_top_idol_pacifica_ab3",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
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
        "description": "[AUTO](VC/RC):[Soul Blast (8) & Counter Blast (5)] When this unit's attack hits a vanguard, you may pay the cost. If you do, search your deck up to three «Bermuda Triangle», call them to separate (RC), and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 3,
            "clan": "Bermuda Triangle",
            "allowTrigger": true,
            "openOnly": false
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g3_top_idol_riviere",
    "name": "Top Idol, Riviere",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "bt_g3_top_idol_riviere_soul",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Super Idol, Riviere"
          }
        ],
        "description": "CONT [VC]: If you have \"Super Idol, Riviere\" in your soul, this unit gets +1000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "bt_g3_top_idol_riviere_persona",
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
            "exactName": "Top Idol, Riviere"
          }
        ],
        "description": "AUTO [VC]: [Counter Blast 2 & Discard a \"Top Idol, Riviere\"] When this unit's attack hits a vanguard, choose up to 3 of your Bermuda Triangle rear-guards, and they get +5000 Power until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 3,
            "clan": "Bermuda Triangle",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "bt_g3_velvet_voice_raindear",
    "name": "Velvet Voice, Raindear",
    "clan": "Bermuda Triangle",
    "race": "Mermaid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "bt_g3_velvet_voice_raindear_ab1",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Bermuda Triangle",
            "grade": 3
          }
        ],
        "costs": [
          {
            "type": "RETURN_ALLY_RG_TO_HAND",
            "count": 1,
            "clan": "Bermuda Triangle"
          }
        ],
        "description": "[AUTO](VC):[Choose one of your «Bermuda Triangle» rear-guards, and return it to your hand] When this unit's drive check reveals a grade 3 «Bermuda Triangle», you may pay the cost. If you do, choose up to one «Bermuda Triangle» from your hand, and call it to an open (RC).",
        "effects": [
          {
            "type": "CALL_FROM_HAND_TO_RC",
            "clan": "Bermuda Triangle",
            "openOnly": true
          }
        ]
      }
    ]
  }
];
