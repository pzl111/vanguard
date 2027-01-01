import { CardDefinition } from '../../engine/types.ts';

export const ROYAL_PALADIN_EXPANSION_CARDS: CardDefinition[] = [
  {
    "id": "rp_g0_brugal",
    "name": "Brugal",
    "clan": "Royal Paladin",
    "race": "High Beast",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g0_brugal_pack",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "CONT [RC]: During your turn, this unit gets +1000 Power for each other unit named \"Brugal\" on your VC or RC.",
        "contModifiers": [
          {
            "stat": "POWER_PER_OTHER_SAME_NAME",
            "value": 1000
          }
        ]
      },
      {
        "id": "rp_g0_brugal_forerunner",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Royal Paladin"
          }
        ],
        "description": "AUTO: When another Royal Paladin rides this unit, you may call this card to RC.",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g0_drangal",
    "name": "Drangal",
    "clan": "Royal Paladin",
    "race": "High Beast",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g0_drangal_ride_chain",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "AUTO [VC]: At the beginning of your ride phase, look at 5 cards from the top of your deck, search for up to one \"Knight of Quests, Galahad\", ride it, and put the rest on the bottom of your deck. If you rode, you cannot normal ride during that ride phase.",
        "effects": [
          {
            "type": "LOOK_TOP_RIDE_AND_BOTTOM_REST",
            "count": 5,
            "exactName": "Knight of Quests, Galahad"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g0_pixy_fife_and_drum",
    "name": "Pixy Fife and Drum",
    "clan": "Royal Paladin",
    "race": "Sylph",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": []
  },
  {
    "id": "rp_g0_silent_sage_sharon",
    "name": "Silent Sage, Sharon",
    "clan": "Royal Paladin",
    "race": "Giant",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "STAND",
    "abilities": [
      {
        "id": "rp_g0_silent_sage_sharon_soul_buff",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "ACT [RC]: [Put this unit into your soul] Choose up to one of your Royal Paladins, and it gets +3000 Power until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Royal Paladin",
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
    "id": "rp_g0_stardust_trumpeter",
    "name": "Stardust Trumpeter",
    "clan": "Royal Paladin",
    "race": "Angel",
    "grade": 0,
    "basePower": 6000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "rp_g1_borgal",
    "name": "Borgal",
    "clan": "Royal Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_borgal_soul6",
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
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Royal Paladin",
            "count": 6
          }
        ],
        "description": "CONT [VC/RC]: During your turn, if the number of Royal Paladins in your soul is 6 or more, this unit gets +3000 Power.",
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
    "id": "rp_g1_knight_of_quests_galahad",
    "name": "Knight of Quests, Galahad",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_knight_of_quests_galahad_ride_chain",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "AUTO [VC]: At the beginning of your ride phase, look at 5 cards from the top of your deck, search for up to one \"Knight of Tribulations, Galahad\", ride it, and put the rest on the bottom of your deck. If you rode, you cannot normal ride during that ride phase.",
        "effects": [
          {
            "type": "LOOK_TOP_RIDE_AND_BOTTOM_REST",
            "count": 5,
            "exactName": "Knight of Tribulations, Galahad"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g1_knight_of_rose_morgana",
    "name": "Knight of Rose, Morgana",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_knight_of_rose_morgana_atk",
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
            "count": 1
          }
        ],
        "description": "AUTO [VC/RC]: [Discard 1 card] When this unit attacks, this unit gets +4000 Power until end of turn.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 4000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g1_sage_of_guidance_zenon",
    "name": "Sage of Guidance, Zenon",
    "clan": "Royal Paladin",
    "race": "Giant",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_sage_of_guidance_zenon_top_ride",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Royal Paladin"
          }
        ],
        "description": "AUTO: When this unit is placed on RC, if you have a Royal Paladin vanguard, reveal the top card of your deck. If it is a Royal Paladin with the same grade as your vanguard, ride it; otherwise put it into your drop zone.",
        "effects": [
          {
            "type": "REVEAL_TOP_RIDE_SAME_GRADE_OR_DROP",
            "clan": "Royal Paladin"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g1_snogal",
    "name": "Snogal",
    "clan": "Royal Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_snogal_pack",
        "type": "CONT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "CONT [RC]: During your turn, this unit gets +1000 Power for each other unit named \"Snogal\" on your VC or RC.",
        "contModifiers": [
          {
            "stat": "POWER_PER_OTHER_SAME_NAME",
            "value": 1000
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g1_soul_guiding_elf",
    "name": "Soul Guiding Elf",
    "clan": "Royal Paladin",
    "race": "Elf",
    "grade": 1,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_soul_guiding_elf_pump",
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
        "description": "ACT [VC/RC]: [Counter Blast 1] This unit gets +1000 Power until end of turn.",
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
    "id": "rp_g1_starlight_unicorn",
    "name": "Starlight Unicorn",
    "clan": "Royal Paladin",
    "race": "High Beast",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "rp_g1_starlight_unicorn_buff",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "RC"
        ],
        "description": "AUTO: When this unit is placed on RC, choose another of your Royal Paladins, and it gets +2000 Power until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Royal Paladin",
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
    "id": "rp_g2_beast_knight_garmore",
    "name": "Beast Knight, Garmore",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_beast_knight_garmore_call_dog",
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
            "clan": "Royal Paladin"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "AUTO: [Discard 1 Royal Paladin] When placed on VC or RC, if you have a Royal Paladin vanguard, search your deck for up to one \"Snogal\" or \"Brugal\", call it to RC, and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "exactNames": [
              "Snogal",
              "Brugal"
            ],
            "allowTrigger": true
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g2_conjurer_of_mithril",
    "name": "Conjurer of Mithril",
    "clan": "Royal Paladin",
    "race": "Elf",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_conjurer_of_mithril_reveal_call",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "AUTO: When placed on VC or RC, reveal the top card of your deck. If it is a Grade 1 or 2 Royal Paladin, call it to RC; otherwise shuffle your deck.",
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Royal Paladin",
            "minGrade": 1,
            "maxGrade": 2
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g2_covenant_knight_randolf",
    "name": "Covenant Knight, Randolf",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_covenant_knight_randolf_hand_atk",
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
        "description": "AUTO [VC/RC]: When this unit attacks, if you have more cards in hand than your opponent, this unit gets +3000 Power until end of that battle.",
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
    "id": "rp_g2_gigantech_dozer",
    "name": "Gigantech Dozer",
    "clan": "Royal Paladin",
    "race": "Giant",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_gigantech_dozer_soul6",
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
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Royal Paladin",
            "count": 6
          }
        ],
        "description": "CONT [VC/RC]: During your turn, if the number of Royal Paladins in your soul is 6 or more, this unit gets +3000 Power.",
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
    "id": "rp_g2_great_sage_barron",
    "name": "Great Sage, Barron",
    "clan": "Royal Paladin",
    "race": "Giant",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_great_sage_barron_soul_buff",
        "type": "AUTO",
        "trigger": "CARD_PUT_TO_SOUL",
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
          },
          {
            "type": "VG_CLAN",
            "clan": "Royal Paladin"
          }
        ],
        "description": "AUTO [RC]: During your Main Phase, when a card is put into your soul, if you have a Royal Paladin vanguard, this unit gets +3000 Power until end of turn.",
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
    "id": "rp_g2_knight_of_the_harp_tristan",
    "name": "Knight of the Harp, Tristan",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_knight_of_the_harp_tristan_drive_g3",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Royal Paladin",
            "grade": 3
          }
        ],
        "description": "AUTO [VC]: When this unit's drive check reveals a Grade 3 Royal Paladin, this unit gets +5000 Power until end of that battle.",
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
    "id": "rp_g2_knight_of_tribulations_galahad",
    "name": "Knight of Tribulations, Galahad",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_knight_of_tribulations_galahad_sc2",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_NAME",
            "cardName": "Knight of Godly Speed, Galahad"
          }
        ],
        "description": "AUTO: When \"Knight of Godly Speed, Galahad\" rides this unit, you may Soul Charge 2.",
        "effects": [
          {
            "type": "SOUL_CHARGE",
            "count": 2
          }
        ]
      },
      {
        "id": "rp_g2_knight_of_tribulations_galahad_ride_chain",
        "type": "AUTO",
        "trigger": "RIDE_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "AUTO [VC]: At the beginning of your ride phase, look at 5 cards from the top of your deck, search for up to one \"Knight of Godly Speed, Galahad\", ride it, and put the rest on the bottom of your deck. If you rode, you cannot normal ride during that ride phase.",
        "effects": [
          {
            "type": "LOOK_TOP_RIDE_AND_BOTTOM_REST",
            "count": 5,
            "exactName": "Knight of Godly Speed, Galahad"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g2_swordsman_of_the_blaze_palamedes",
    "name": "Swordsman of the Blaze, Palamedes",
    "clan": "Royal Paladin",
    "race": "Salamander",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "rp_g2_swordsman_of_the_blaze_palamedes_g3_atk",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "ALLY_GRADE_CLAN_AT_LEAST",
            "grade": 3,
            "clan": "Royal Paladin",
            "count": 2
          }
        ],
        "description": "AUTO [VC/RC]: When this unit attacks, if you have 2 or more Grade 3 Royal Paladins, this unit gets +3000 Power until end of that battle.",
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
    "id": "rp_g3_crimson_butterfly_brigitte",
    "name": "Crimson Butterfly, Brigitte",
    "clan": "Royal Paladin",
    "race": "Salamander",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_crimson_butterfly_brigitte_drive_g3",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Royal Paladin",
            "grade": 3
          }
        ],
        "description": "AUTO [VC]: When this unit's drive check reveals a Grade 3 Royal Paladin, this unit gets +5000 Power until end of that battle.",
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
    "id": "rp_g3_demon_slaying_knight_lohengrin",
    "name": "Demon Slaying Knight, Lohengrin",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_demon_slaying_knight_lohengrin_sc1",
        "type": "AUTO",
        "trigger": "MAIN_PHASE_START",
        "zones": [
          "VC"
        ],
        "description": "AUTO [VC]: At the beginning of your Main Phase, Soul Charge 1 and this unit gets +2000 Power until end of turn.",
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
        "id": "rp_g3_demon_slaying_knight_lohengrin_megablast",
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
        "description": "AUTO [VC/RC]: [Soul Blast 8 & Counter Blast 5] When this unit's attack hits, retire all of your opponent's rear-guards.",
        "effects": [
          {
            "type": "RETIRE_OPPONENT_RG",
            "count": 5,
            "all": true
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g3_fang_of_light_garmore",
    "name": "Fang of Light, Garmore",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_fang_of_light_garmore_dog_power",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "IS_YOUR_TURN"
          }
        ],
        "description": "CONT [VC]: During your turn, this unit gets +1000 Power for each \"Snogal\" or \"Brugal\" on your RC.",
        "contModifiers": [
          {
            "stat": "POWER_PER_ALLY_SNOGAL_BRUGAL",
            "value": 1000
          }
        ]
      },
      {
        "id": "rp_g3_fang_of_light_garmore_call_dog",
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
            "clan": "Royal Paladin"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "AUTO: [Discard 1 Royal Paladin] When placed on VC or RC, if you have a Royal Paladin vanguard, search your deck for up to one \"Snogal\" or \"Brugal\", call it to RC, and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "exactNames": [
              "Snogal",
              "Brugal"
            ],
            "allowTrigger": true
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g3_gigantech_charger",
    "name": "Gigantech Charger",
    "clan": "Royal Paladin",
    "race": "Giant",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_gigantech_charger_reveal_call",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "AUTO: When placed on VC or RC, reveal the top card of your deck. If it is a Royal Paladin, call it to RC; otherwise shuffle your deck.",
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Royal Paladin"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g3_knight_of_godly_speed_galahad",
    "name": "Knight of Godly Speed, Galahad",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_knight_of_godly_speed_galahad_chain_power",
        "type": "CONT",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_ALL_NAMES",
            "cardNames": [
              "Drangal",
              "Knight of Quests, Galahad",
              "Knight of Tribulations, Galahad"
            ]
          }
        ],
        "description": "CONT [VC/RC]: 11000 Power if \"Drangal\", \"Knight of Quests, Galahad\", and \"Knight of Tribulations, Galahad\" are in your soul (otherwise 9000 Power).",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          }
        ]
      },
      {
        "id": "rp_g3_knight_of_godly_speed_galahad_cb2_crit",
        "type": "ACT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CLAN_AT_LEAST",
            "clan": "Royal Paladin",
            "count": 6
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          }
        ],
        "description": "ACT [VC]: [Counter Blast 2] If you have 6 or more Royal Paladins in your soul, this unit gets +3000 Power and +1 Critical until end of turn.",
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
      }
    ]
  },
  {
    "id": "rp_g3_majesty_lord_blaster",
    "name": "Majesty Lord Blaster",
    "clan": "Royal Paladin",
    "race": "Human",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_majesty_lord_blaster_blasters_soul",
        "type": "CONT",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "SOUL_CONTAINS_ALL_NAMES",
            "cardNames": [
              "Blaster Blade",
              "Blaster Dark"
            ]
          }
        ],
        "description": "CONT [VC]: If you have \"Blaster Blade\" and \"Blaster Dark\" in your soul, this unit gets +2000 Power and +1 Critical.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": 2000
          },
          {
            "stat": "CRITICAL",
            "value": 1
          }
        ]
      },
      {
        "id": "rp_g3_majesty_lord_blaster_suck_blasters",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "PUT_RC_NAMES_TO_SOUL",
            "cardNames": [
              "Blaster Blade",
              "Blaster Dark"
            ]
          }
        ],
        "description": "AUTO [VC]: [Put a \"Blaster Blade\" and a \"Blaster Dark\" from your RC into your soul] When this unit attacks, this unit gets +10000 Power until end of that battle.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 10000,
            "duration": "UNTIL_END_OF_BATTLE"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_g3_powerful_sage_bairon",
    "name": "Powerful Sage, Bairon",
    "clan": "Royal Paladin",
    "race": "Giant",
    "grade": 3,
    "basePower": 9000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "rp_g3_powerful_sage_bairon_hit_buff",
        "type": "AUTO",
        "trigger": "ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "AUTO [VC/RC]: When this unit's attack hits a vanguard, choose one of your Royal Paladins, and it gets +3000 Power until end of turn.",
        "effects": [
          {
            "type": "BUFF_ALLY_RGS",
            "maxCount": 1,
            "clan": "Royal Paladin",
            "includeVanguard": true,
            "stat": "POWER",
            "value": 3000,
            "duration": "UNTIL_END_OF_TURN"
          }
        ]
      }
    ]
  }
];
