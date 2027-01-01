import { CardDefinition } from '../../engine/types.ts';

export const KAGERO_EXPANSION_CARDS: CardDefinition[] = [
  {
    "id": "kg_g0_blue_ray_dracokid",
    "name": "Blue Ray Dracokid",
    "clan": "Kagero",
    "race": "Flame Dragon",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "kg_g0_doom_bringer_griffin",
    "name": "Doom Bringer Griffin",
    "clan": "Kagero",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g0_doom_bringer_griffin_search_dote",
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
            "type": "RETIRE_ALLY_RGS",
            "count": 2,
            "clan": "Kagero"
          }
        ],
        "description": "ACT [RC]: [Counter Blast 1 & Retire 2 Kagero RGs] Search your deck for up to one \"Dragonic Overlord the End\", add it to your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "exactName": "Dragonic Overlord the End"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g0_flame_seed_salamander",
    "name": "Flame Seed Salamander",
    "clan": "Kagero",
    "race": "Salamander",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "kg_g0_flame_seed_salamander_boost_retire_g0",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT_VG",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Kagero"
          }
        ],
        "description": "AUTO [RC]: When an attack hits a vanguard during the battle this unit boosted a Kagero, you may retire 1 opponent Grade 0 RG; if you do, return this unit to your deck at end of turn.",
        "effects": [
          {
            "type": "RETIRE_OPPONENT_RG",
            "count": 1,
            "maxGrade": 0
          },
          {
            "type": "SCHEDULE_RETURN_SELF_TO_DECK_AT_END"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g0_lizard_runner_nafd",
    "name": "Lizard Runner, Nafd",
    "clan": "Kagero",
    "race": "Dragonman",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "kg_g0_lizard_runner_undeux",
    "name": "Lizard Runner, Undeux",
    "clan": "Kagero",
    "race": "Dragonman",
    "grade": 0,
    "basePower": 6000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "kg_g0_red_gem_carbuncle",
    "name": "Red Gem Carbuncle",
    "clan": "Kagero",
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
    "id": "kg_g1_demonic_dragon_madonna_joka",
    "name": "Demonic Dragon Madonna, Joka",
    "clan": "Kagero",
    "race": "Dragonman",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_demonic_dragon_madonna_joka_retire_pump",
        "type": "AUTO",
        "trigger": "OPPONENT_RG_RETIRED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "IN_PHASE",
            "phase": "MAIN"
          }
        ],
        "description": "AUTO [RC]: During your Main Phase, when an opponent's rear-guard is put into the drop zone, this unit gets +3000 Power until end of turn.",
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
    "id": "kg_g1_demonic_dragon_mage_mahoraga",
    "name": "Demonic Dragon Mage, Mahoraga",
    "clan": "Kagero",
    "race": "Dragonman",
    "grade": 1,
    "basePower": 5000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_demonic_dragon_mage_mahoraga_retire_pump",
        "type": "AUTO",
        "trigger": "OPPONENT_RG_RETIRED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "IN_PHASE",
            "phase": "MAIN"
          }
        ],
        "description": "AUTO [RC]: During your Main Phase, when an opponent's rear-guard is put into the drop zone, this unit gets +5000 Power until end of turn.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g1_dragon_dancer_lourdes",
    "name": "Dragon Dancer, Lourdes",
    "clan": "Kagero",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_dragon_dancer_lourdes_atk",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "OPPONENT_RG_AT_MOST",
            "count": 2
          }
        ],
        "description": "AUTO [VC/RC]: When this unit attacks, if your opponent has 2 or fewer rear-guards, this unit gets +3000 Power until end of that battle.",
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
    "id": "kg_g1_flame_of_promise_aermo",
    "name": "Flame of Promise, Aermo",
    "clan": "Kagero",
    "race": "Salamander",
    "grade": 1,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_flame_of_promise_aermo_boost_overlord",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_NAME_CONTAINS",
            "substring": "Overlord"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "description": "AUTO [RC]: [Soul Blast 1] When this unit boosts an \"Overlord\", the boosted unit gets +6000 Power until end of that battle.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "BOOSTED_UNIT",
            "stat": "POWER",
            "value": 6000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g1_follower_reas",
    "name": "Follower, Reas",
    "clan": "Kagero",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_follower_reas_boost_sutherland",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Chain-attack Sutherland"
          }
        ],
        "description": "AUTO [RC]: When this unit boosts \"Chain-attack Sutherland\", the boosted unit gets +4000 Power until end of that battle.",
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
    "id": "kg_g1_guard_griffin",
    "name": "Guard Griffin",
    "clan": "Kagero",
    "race": "Chimera",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_guard_griffin_shield",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Kagero"
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          }
        ],
        "description": "AUTO: [Counter Blast 1] When placed on GC, if you have a Kagero vanguard, this unit gets +5000 Shield until end of that battle.",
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
    "id": "kg_g1_wyvern_strike_jarran",
    "name": "Wyvern Strike, Jarran",
    "clan": "Kagero",
    "race": "Winged Dragon",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "kg_g1_wyvern_strike_jarran_boost_tejas",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_EXACT_NAME",
            "cardName": "Wyvern Strike, Tejas"
          }
        ],
        "description": "AUTO [RC]: When this unit boosts \"Wyvern Strike, Tejas\", the boosted unit gets +4000 Power until end of that battle.",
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
    "id": "kg_g2_chain_attack_sutherland",
    "name": "Chain-attack Sutherland",
    "clan": "Kagero",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "kg_g2_chain_attack_sutherland_retire_pump",
        "type": "AUTO",
        "trigger": "OPPONENT_RG_RETIRED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "IN_PHASE",
            "phase": "MAIN"
          }
        ],
        "description": "AUTO [VC/RC]: During your Main Phase, when an opponent's rear-guard is put into the drop zone, this unit gets +3000 Power until end of turn.",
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
    "id": "kg_g2_dragon_knight_aleph",
    "name": "Dragon Knight, Aleph",
    "clan": "Kagero",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "kg_g2_dragon_knight_aleph_superior_ride",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 1
          },
          {
            "type": "PUT_RC_NAMES_TO_SOUL",
            "cardNames": [
              "Embodiment of Armor, Bahr",
              "Embodiment of Spear, Tahr"
            ]
          }
        ],
        "description": "ACT [VC]: [Counter Blast 1 & Put an \"Embodiment of Armor, Bahr\" and \"Embodiment of Spear, Tahr\" from RC into soul] Search your deck for \"Embodiment of Victory, Aleph\", ride it, and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_RIDE_FROM_DECK",
            "exactName": "Embodiment of Victory, Aleph"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g2_flame_edge_dragon",
    "name": "Flame Edge Dragon",
    "clan": "Kagero",
    "race": "Flame Dragon",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "kg_g2_flame_edge_dragon_hit_sc",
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
            "clan": "Kagero"
          }
        ],
        "description": "AUTO [VC/RC]: When this unit's attack hits, if you have a Kagero vanguard, you may Soul Charge 1.",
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
    "id": "kg_g2_lava_arm_dragon",
    "name": "Lava Arm Dragon",
    "clan": "Kagero",
    "race": "Flame Dragon",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "kg_g2_lava_arm_dragon_penalty",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_NAME_NOT_IN",
            "cardNames": [
              "Amber Dragon, Eclipse",
              "Amber Dragon, Dusk"
            ]
          }
        ],
        "description": "CONT [VC/RC]: If you do not have \"Amber Dragon, Eclipse\" or \"Amber Dragon, Dusk\" on your VC, this unit gets -5000 Power.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -5000
          }
        ]
      },
      {
        "id": "kg_g2_lava_arm_dragon_atk",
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
    "id": "kg_g2_prowling_dragon_striken",
    "name": "Prowling Dragon, Striken",
    "clan": "Kagero",
    "race": "Winged Dragon",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "kg_g2_prowling_dragon_striken_restraint",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "description": "CONT [VC]: Restraint (This unit cannot attack.)",
        "contModifiers": [
          {
            "stat": "RESTRAINT",
            "value": true
          }
        ]
      },
      {
        "id": "kg_g2_prowling_dragon_striken_defend",
        "type": "AUTO",
        "trigger": "GUARD_STEP_BEGIN",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_SELF"
          },
          {
            "type": "NO_BOOSTER_IN_BATTLE"
          }
        ],
        "description": "AUTO [VC]: When this unit is attacked without a boost, this unit gets +5000 Power until end of that battle.",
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
        "id": "kg_g2_prowling_dragon_striken_rode_over",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Kagero"
          }
        ],
        "description": "AUTO: When another Kagero rides this unit, your Vanguard gets +5000 Power and +1 Critical until end of turn.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "NEW_VANGUARD",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_TURN"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "NEW_VANGUARD",
            "stat": "CRITICAL",
            "value": 1,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g2_wyvern_strike_tejas",
    "name": "Wyvern Strike, Tejas",
    "clan": "Kagero",
    "race": "Winged Dragon",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "kg_g2_wyvern_strike_tejas_snipe",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "CONT [VC/RC]: If this unit would attack, it may instead attack an opponent's unit in the back row.",
        "contModifiers": [
          {
            "stat": "CAN_ATTACK_BACK_ROW",
            "value": true
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g3_demonic_dragon_berserker_yaksha",
    "name": "Demonic Dragon Berserker, Yaksha",
    "clan": "Kagero",
    "race": "Dragonman",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "kg_g3_demonic_dragon_berserker_yaksha_hand_ride",
        "type": "AUTO",
        "trigger": "OPPONENT_RG_RETIRED",
        "zones": [
          "HAND"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          },
          {
            "type": "IN_PHASE",
            "phase": "MAIN"
          },
          {
            "type": "VG_GRADE_EXACT",
            "grade": 2
          }
        ],
        "description": "AUTO [Hand]: During your Main Phase, when an opponent's rear-guard is put into the drop zone, if you have a Grade 2 vanguard, you may ride this card.",
        "effects": [
          {
            "type": "SUPERIOR_RIDE_SELF_FROM_HAND"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g3_dragon_monk_goku",
    "name": "Dragon Monk, Goku",
    "clan": "Kagero",
    "race": "Warbeast",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "kg_g3_dragon_monk_goku_drive_retire",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Kagero",
            "grade": 3
          }
        ],
        "description": "AUTO [VC]: When this unit's drive check reveals a Grade 3 Kagero, retire 1 of your opponent's Grade 1 or less rear-guards.",
        "effects": [
          {
            "type": "RETIRE_OPPONENT_RG",
            "count": 1,
            "maxGrade": 1
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g3_embodiment_of_victory_aleph",
    "name": "Embodiment of Victory, Aleph",
    "clan": "Kagero",
    "race": "Demon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "kg_g3_embodiment_of_victory_aleph_cb4",
        "type": "ACT",
        "zones": [
          "VC",
          "RC"
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 4
          }
        ],
        "description": "ACT [VC/RC]: [Counter Blast 4] This unit gets +3000 Power and +1 Critical until end of turn.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          },
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "CRITICAL",
            "value": 1,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      },
      {
        "id": "kg_g3_embodiment_of_victory_aleph_unflip_all",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "costs": [
          {
            "type": "SOUL_BLAST_NAMES",
            "cardNames": [
              "Dragon Knight, Aleph",
              "Embodiment of Armor, Bahr",
              "Embodiment of Spear, Tahr"
            ]
          }
        ],
        "description": "ACT [VC]: [Put a \"Dragon Knight, Aleph\", \"Embodiment of Armor, Bahr\", and \"Embodiment of Spear, Tahr\" from your soul into your drop zone] Turn all cards in your damage zone face up.",
        "effects": [
          {
            "type": "COUNTER_CHARGE_ALL"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g3_garnet_dragon_flash",
    "name": "Garnet Dragon, Flash",
    "clan": "Kagero",
    "race": "Flame Dragon",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "kg_g3_garnet_dragon_flash_hit_buff",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "AUTO [VC/RC]: When this unit's attack hits a vanguard, choose one of your Kagero, and it gets +3000 Power until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Kagero",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "kg_g3_seal_dragon_blockade",
    "name": "Seal Dragon, Blockade",
    "clan": "Kagero",
    "race": "Flame Dragon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "kg_g3_seal_dragon_blockade_no_intercept",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "CONT [VC]: During your turn, all of your opponent's units cannot intercept.",
        "contModifiers": [
          {
            "stat": "CANNOT_INTERCEPT_OPPONENT",
            "value": true
          }
        ]
      }
    ]
  }
];
