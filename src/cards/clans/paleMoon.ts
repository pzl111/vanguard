import { CardDefinition } from '../../engine/types.ts';

export const PALE_MOON_CARDS: CardDefinition[] = [
  {
    "id": "pm_g0_candy_clown",
    "name": "Candy Clown",
    "clan": "Pale Moon",
    "race": "Demon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "pm_g0_dynamite_juggler",
    "name": "Dynamite Juggler",
    "clan": "Pale Moon",
    "race": "Demon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "pm_g0_hades_ringmaster",
    "name": "Hades Ringmaster",
    "clan": "Pale Moon",
    "race": "Demon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g0_hades_ringmaster_ab1",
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
        "description": "[AUTO](VC): When another «Pale Moon» rides this unit, you may Soul Charge (1).",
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
    "id": "pm_g0_hoop_magician",
    "name": "Hoop Magician",
    "clan": "Pale Moon",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "pm_g0_lark_pigeon",
    "name": "Lark Pigeon",
    "clan": "Pale Moon",
    "race": "Warbeast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g0_lark_pigeon_soul_guard",
        "type": "AUTO",
        "trigger": "GUARD_STEP_BEGIN",
        "zones": [
          "SOUL"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          },
          {
            "type": "HAND_EXACT",
            "count": 0
          }
        ],
        "description": "AUTO [Soul]: At the beginning of your guard step, if you have a Pale Moon vanguard and 0 cards in your hand, you may call this card to GC as Rest.",
        "effects": [
          {
            "type": "CALL_SELF_FROM_SOUL_TO_GC_REST"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g0_rainbow_magician",
    "name": "Rainbow Magician",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": [
      {
        "id": "pm_g0_rainbow_magician_ab1",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "description": "[AUTO](RC):When an attack hits during the battle that this unit boosted, you may Soul Charge (1). If you do, return this unit to your deck, and shuffle your deck.",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 1
          },
          {
            "type": "RETURN_SELF_TO_DECK"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g0_skyhigh_walker",
    "name": "Skyhigh Walker",
    "clan": "Pale Moon",
    "race": "Goblin",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "pm_g0_skyhigh_walker_ab1",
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
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] If you have a «Pale Moon» vanguard, choose up to one card from your damage zone, and turn it face up.",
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
    "id": "pm_g0_spiral_master",
    "name": "Spiral Master",
    "clan": "Pale Moon",
    "race": "Gillman",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "pm_g1_dark_metal_bicorn",
    "name": "Dark Metal Bicorn",
    "clan": "Pale Moon",
    "race": "High Beast",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "pm_g1_hades_hypnotist",
    "name": "Hades Hypnotist",
    "clan": "Pale Moon",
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
        "id": "pm_g1_hades_hypnotist_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Pale Moon] When placed on GC, nullify the attack.",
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
    "id": "pm_g1_madcap_marionette",
    "name": "Madcap Marionette",
    "clan": "Pale Moon",
    "race": "Workeroid",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_madcap_marionette_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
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
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Pale Moon» vanguard, choose up to one «Pale Moon» from your hand, and put it into your soul.",
        "effects": [
          {
            "type": "PUT_HAND_TO_SOUL",
            "clan": "Pale Moon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_midnight_bunny",
    "name": "Midnight Bunny",
    "clan": "Pale Moon",
    "race": "Warbeast",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_midnight_bunny_ab1",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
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
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[AUTO](RC):[Counter Blast (1) & Put this unit into your soul] When an attack hits during the battle that this unit boosted, if you have a «Pale Moon» vanguard, you may pay the cost. If you do, choose a «Pale Moon» other than a card named \"Midnight Bunny\" from your soul, and call it to (RC).",
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "clan": "Pale Moon",
            "excludeName": "Midnight Bunny"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_skull_juggler",
    "name": "Skull Juggler",
    "clan": "Pale Moon",
    "race": "Demon",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_skull_juggler_ab1",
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
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Pale Moon» vanguard, you may Soul Charge (1).",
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
    "id": "pm_g1_starting_presenter",
    "name": "Starting Presenter",
    "clan": "Pale Moon",
    "race": "Demon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_starting_presenter_ab1",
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
        "description": "[AUTO]:When another «Pale Moon» rides this unit, you may Soul Charge (2).",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 2
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g1_turquoise_beast_tamer",
    "name": "Turquoise Beast Tamer",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "pm_g1_turquoise_beast_tamer_ab1",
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
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Crimson Beast Tamer"
          }
        ],
        "description": "[CONT](VC/RC):During your turn, if you have a card named \"Crimson Beast Tamer\" in your soul, this unit gets [Power]+3000.",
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
    "id": "pm_g2_barking_cerberus",
    "name": "Barking Cerberus",
    "clan": "Pale Moon",
    "race": "Chimera",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "pm_g2_big_league_bear",
    "name": "Big League Bear",
    "clan": "Pale Moon",
    "race": "High Beast",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_big_league_bear_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_GC",
        "zones": [
          "GC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "description": "[AUTO]:When this unit is put into the drop zone from (GC), if you have a «Pale Moon» vanguard, you may Soul Charge (2).",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 2
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g2_crimson_beast_tamer",
    "name": "Crimson Beast Tamer",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_crimson_beast_tamer_ab1",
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
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Crimson Beast Tamer"
          }
        ],
        "description": "[CONT](VC/RC):During your turn, if you have a card named \"Crimson Beast Tamer\" in your soul, this unit gets [Power]+3000.",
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
    "id": "pm_g2_elephant_juggler",
    "name": "Elephant Juggler",
    "clan": "Pale Moon",
    "race": "Giant",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_elephant_juggler_ab1",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_PLACED_ON_RC",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "PLACED_UNIT_IS_CLAN",
            "clan": "Pale Moon"
          }
        ],
        "description": "[AUTO](VC): When another of your «Pale Moon» is placed on (RC), you may Soul Charge (1).",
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
    "id": "pm_g2_hungry_clown",
    "name": "Hungry Clown",
    "clan": "Pale Moon",
    "race": "Ogre",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_hungry_clown_ab1",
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
        "description": "[AUTO](VC/RC): When this unit's attack hits, if you have a «Pale Moon» vanguard, you may Soul Charge (1).",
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
    "id": "pm_g2_jumping_jill",
    "name": "Jumping Jill",
    "clan": "Pale Moon",
    "race": "Workeroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_jumping_jill_ab1",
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
        "description": "[AUTO]:When this unit is placed on (RC) from your soul, if you have a «Pale Moon» vanguard, this unit gets [Power]+3000 until end of turn.",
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
    "id": "pm_g2_mirror_demon",
    "name": "Mirror Demon",
    "clan": "Pale Moon",
    "race": "Demon",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_mirror_demon_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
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
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[AUTO](RC): [Counter Blast (1) & Put this unit into your soul] When this unit's attack hits, if you have a «Pale Moon» vanguard, you may pay the cost. If you do, choose a «Pale Moon» other than a card named \"Mirror Demon\" from your soul, and call it to (RC).",
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "clan": "Pale Moon",
            "excludeName": "Mirror Demon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g2_nitro_juggler",
    "name": "Nitro Juggler",
    "clan": "Pale Moon",
    "race": "Workeroid",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "pm_g2_nitro_juggler_ab1",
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
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), if you have a «Pale Moon» vanguard, you may Soul Charge (1).",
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
    "id": "pm_g3_barking_manticore",
    "name": "Barking Manticore",
    "clan": "Pale Moon",
    "race": "Chimera",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_barking_manticore_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "SOUL_CONTAINS_NAME",
            "cardName": "Crimson Beast Tamer"
          }
        ],
        "description": "[CONT](VC):During your turn, if you have a card named \"Crimson Beast Tamer\" in your soul, this unit gets [Power]+3000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "pm_g3_barking_manticore_ab2",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "description": "[AUTO]:When this unit is placed on (VC), draw a card, choose a card from your hand, and put it into your soul.",
        "effects": [
          {
            "type": "DRAW_AND_PUT_HAND_TO_SOUL",
            "drawCount": 1,
            "putCount": 1
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_dusk_illusionist_robert",
    "name": "Dusk Illusionist, Robert",
    "clan": "Pale Moon",
    "race": "Elf",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_dusk_illusionist_robert_ab1",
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
        "id": "pm_g3_dusk_illusionist_robert_ab2",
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
        "description": "[ACT](VC/RC):[Soul Blast (8) & Counter Blast (5)] Put all of your opponent's grade 1 or less rear-guards into his or her soul.",
        "effects": [
          {
            "type": "PUT_OPPONENT_RGS_TO_SOUL",
            "maxGrade": 1,
            "all": true
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_golden_beast_tamer",
    "name": "Golden Beast Tamer",
    "clan": "Pale Moon",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_golden_beast_tamer_restraint",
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
        "id": "pm_g3_golden_beast_tamer_unlock",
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
            "type": "SOUL_BLAST",
            "count": 3
          }
        ],
        "description": "ACT [VC/RC]: [Soul Blast 3] This unit loses Restraint until end of turn.",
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
        "id": "pm_g3_golden_beast_tamer_front_aura",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "CONT [VC]: During your turn, all of your Pale Moon rear-guards in your front row get +3000 Power.",
        "contModifiers": [
          {
            "stat": "FRONT_ROW_ALLY_RG_POWER",
            "value": 3000
          }
        ]
      },
      {
        "id": "pm_g3_golden_beast_tamer_soul_call",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "description": "AUTO: When this unit is placed on VC, choose a Pale Moon from your soul, and call it to RC.",
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "clan": "Pale Moon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_mistress_hurricane",
    "name": "Mistress Hurricane",
    "clan": "Pale Moon",
    "race": "Chimera",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_mistress_hurricane_ab1",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Pale Moon",
            "count": 8
          }
        ],
        "description": "[CONT](VC):If the number of «Pale Moon» in your soul is eight or more, this unit gets [Power]+1000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 1000
          }
        ]
      },
      {
        "id": "pm_g3_mistress_hurricane_ab2",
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
        "description": "[AUTO]:[Counter Blast (2)] When this unit is placed on (VC), you may pay the cost. If you do, choose a «Pale Moon» from your soul, and call it to (RC).",
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "clan": "Pale Moon"
          }
        ]
      }
    ]
  },
  {
    "id": "pm_g3_nightmare_doll_alice",
    "name": "Nightmare Doll, Alice",
    "clan": "Pale Moon",
    "race": "Workeroid",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "pm_g3_nightmare_doll_alice_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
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
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[AUTO](RC):[Counter Blast (1) & Put this unit into your soul] When this unit's attack hits, if you have a «Pale Moon» vanguard, you may pay the cost. If you do, choose a «Pale Moon» other than a card named \"Nightmare Doll, Alice\" from your soul, and call it to (RC).",
        "effects": [
          {
            "type": "CALL_FROM_SOUL",
            "clan": "Pale Moon",
            "excludeName": "Nightmare Doll, Alice"
          }
        ]
      }
    ]
  }
];
