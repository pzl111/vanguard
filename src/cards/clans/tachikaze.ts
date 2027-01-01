import { CardDefinition } from '../../engine/types.ts';

export const TACHIKAZE_CARDS: CardDefinition[] = [
  {
    "id": "tk_g0_black_cannon_tiger",
    "name": "Black Cannon Tiger",
    "clan": "Tachikaze",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "tk_g0_black_cannon_tiger_ab1",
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
    "id": "tk_g0_dragon_egg",
    "name": "Dragon Egg",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g0_dragon_egg_ab1",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "description": "[AUTO](VC):When another «Tachikaze» rides this unit, you may call this card to (RC).",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "tk_g0_dragon_egg_ab2",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO]:[Counter Blast (1)] When this unit is put into the drop zone from (RC), if you have a «Tachikaze» vanguard, you may pay the cost. If you do, return this card to your hand.",
        "effects": [
          {
            "type": "RETURN_SELF_FROM_DROP_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g0_herbivorous_dragon_brutosaurus",
    "name": "Herbivorous Dragon, Brutosaurus",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "DRAW",
    "abilities": []
  },
  {
    "id": "tk_g0_ironclad_dragon_shieldon",
    "name": "Ironclad Dragon, Shieldon",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 6000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "tk_g0_pack_dragon_tinyrex",
    "name": "Pack Dragon, Tinyrex",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "tk_g0_savage_shaman",
    "name": "Savage Shaman",
    "clan": "Tachikaze",
    "race": "Human",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "HEAL",
    "abilities": []
  },
  {
    "id": "tk_g1_archbird",
    "name": "Archbird",
    "clan": "Tachikaze",
    "race": "High Beast",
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
        "id": "tk_g1_archbird_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Tachikaze] When placed on GC, nullify the attack.",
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
    "id": "tk_g1_raging_dragon_sparksaurus",
    "name": "Raging Dragon, Sparksaurus",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_raging_dragon_sparksaurus_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "description": "[AUTO]: [Choose a card from your hand, and discard it] When this unit is put into the drop zone from (RC), you may pay the cost. If you do, search your deck for up to one card named \"Raging Dragon, Sparksaurus\", call it to (RC), and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Raging Dragon, Sparksaurus",
            "allowTrigger": true
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g1_savage_warrior",
    "name": "Savage Warrior",
    "clan": "Tachikaze",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_savage_warrior_ab1",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_RG_PUT_TO_DROP",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "RETIRED_UNIT_IS_CLAN",
            "clan": "Tachikaze"
          },
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "[AUTO](VC/RC): During your turn, when another of your «Tachikaze» rear-guards is put into the drop zone, this unit gets [Power]+1000 until end of turn.",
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
    "id": "tk_g1_sonic_noa",
    "name": "Sonic Noa",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "tk_g1_winged_dragon_skyptero",
    "name": "Winged Dragon, Skyptero",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "tk_g1_winged_dragon_skyptero_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](RC):[Counter Blast (1)] When this unit is put into the drop zone from (RC), if you have a «Tachikaze» vanguard, you may pay the cost. If you do, return this card to your hand.",
        "effects": [
          {
            "type": "RETURN_SELF_FROM_DROP_TO_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g2_assault_dragon_blightops",
    "name": "Assault Dragon, Blightops",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_assault_dragon_blightops_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO]:[Counter Blast (1)] When this unit is put into the drop zone from (RC), you may pay the cost. If you do, search your deck for up to one card named \"Ironclad Dragon, Shieldon\", reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Ironclad Dragon, Shieldon"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g2_cannon_fire_dragon_cannon_gear",
    "name": "Cannon Fire Dragon, Cannon Gear",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 2,
    "basePower": 11000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_cannon_fire_dragon_cannon_gear_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), choose one of your rear-guards, and retire it.",
        "effects": [
          {
            "type": "RETIRE_ALLY_RG",
            "count": 1
          }
        ]
      },
      {
        "id": "tk_g2_cannon_fire_dragon_cannon_gear_ab2",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "description": "[AUTO](VC):When this unit is boosted by a «Tachikaze», this unit gets [Power]+2000 until end of turn.",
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
    ]
  },
  {
    "id": "tk_g2_ravenous_dragon_megarex",
    "name": "Ravenous Dragon, Megarex",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "tk_g2_savage_destroyer",
    "name": "Savage Destroyer",
    "clan": "Tachikaze",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_savage_destroyer_ab1",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_RG_PUT_TO_DROP",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "RETIRED_UNIT_IS_CLAN",
            "clan": "Tachikaze"
          },
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "[AUTO](VC/RC): During your turn, when another of your «Tachikaze» rear-guards is put into the drop zone, this unit gets [Power]+1000 until end of turn.",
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
    "id": "tk_g2_vacuum_mammoth",
    "name": "Vacuum Mammoth",
    "clan": "Tachikaze",
    "race": "High Beast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "tk_g2_vacuum_mammoth_ab1",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_PLACED_ON_RC",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "PLACED_UNIT_IS_CLAN",
            "clan": "Tachikaze"
          }
        ],
        "description": "[AUTO](VC): When another of your «Tachikaze» is placed on (RC), you may Soul Charge (1).",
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
    "id": "tk_g3_chaos_dragon_dinochaos",
    "name": "Chaos Dragon, Dinochaos",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_chaos_dragon_dinochaos_hand_ride",
        "type": "ACT",
        "zones": [
          "HAND"
        ],
        "conditions": [
          {
            "type": "VG_GRADE_EXACT",
            "grade": 2
          }
        ],
        "costs": [
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 2,
            "clan": "Tachikaze"
          }
        ],
        "description": "ACT [Hand]: [Retire 2 of your Tachikaze rear-guards] If you have a Grade 2 vanguard, ride this card.",
        "effects": [
          {
            "type": "SUPERIOR_RIDE_SELF_FROM_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g3_raging_dragon_blastsaurus",
    "name": "Raging Dragon, Blastsaurus",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_raging_dragon_blastsaurus_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_RC",
        "zones": [
          "RC",
          "DROP"
        ],
        "optional": true,
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1
          }
        ],
        "description": "[AUTO]:[Choose a card from your hand, and discard it] When this unit is put into the drop zone from (RC), you may pay the cost. If you do, search your deck for up to one card named \"Raging Dragon, Blastsaurus\", call it to (RC), and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "exactName": "Raging Dragon, Blastsaurus",
            "allowTrigger": true
          }
        ]
      }
    ]
  },
  {
    "id": "tk_g3_ravenous_dragon_gigarex",
    "name": "Ravenous Dragon, Gigarex",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_ravenous_dragon_gigarex_ab1",
        "type": "AUTO",
        "trigger": "OTHER_ALLY_RG_PUT_TO_DROP",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "RETIRED_UNIT_IS_CLAN",
            "clan": "Tachikaze"
          },
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "[AUTO](VC/RC):During your turn, when another of your «Tachikaze» rear-guards is put into the drop zone, this unit gets [Power]+1000 until end of turn.",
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
    "id": "tk_g3_savage_king",
    "name": "Savage King",
    "clan": "Tachikaze",
    "race": "Human",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_savage_king_ab1",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          },
          {
            "type": "RETIRE_ALLY_RGS",
            "count": 1,
            "excludeSelf": true,
            "clan": "Tachikaze"
          }
        ],
        "description": "[ACT](VC/RC):[Soul Blast (1) & Choose another of your «Tachikaze» rear-guard, and retire it] This unit gets [Power]+3000 until end of turn.",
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
    "id": "tk_g3_tyrant_deathrex",
    "name": "Tyrant, Deathrex",
    "clan": "Tachikaze",
    "race": "Dinodragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "tk_g3_tyrant_deathrex_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):When this unit attacks, this unit gets [Power]+5000 until end of that battle.",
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
        "id": "tk_g3_tyrant_deathrex_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "VC"
        ],
        "description": "[AUTO](VC):When this unit's attack hits, choose one of your rear-guards, and retire it.",
        "effects": [
          {
            "type": "RETIRE_ALLY_RG",
            "count": 1
          }
        ]
      }
    ]
  }
];
