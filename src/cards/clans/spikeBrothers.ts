import { CardDefinition } from '../../engine/types.ts';

export const SPIKE_BROTHERS_CARDS: CardDefinition[] = [
  {
    "id": "sb_g0_cheer_girl_tiara",
    "name": "Cheer Girl, Tiara",
    "clan": "Spike Brothers",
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
    "id": "sb_g0_cheerful_lynx",
    "name": "Cheerful Lynx",
    "clan": "Spike Brothers",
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
    "id": "sb_g0_mecha_trainer",
    "name": "Mecha Trainer",
    "clan": "Spike Brothers",
    "race": "Workeroid",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g0_mecha_trainer_ab1",
        "type": "AUTO",
        "trigger": "CARD_RODE_OVER_SELF",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "RODE_BY_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "description": "[AUTO]:When another «Spike Brothers» rides this unit, you may call this card to a (RC).",
        "effects": [
          {
            "type": "MOVE_SELF_TO_RC"
          }
        ]
      },
      {
        "id": "sb_g0_mecha_trainer_ab2",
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
            "type": "RETIRE_SELF"
          }
        ],
        "description": "[ACT](RC):[Counter Blast (1) & Retire this unit] Search your deck for up to one grade 1 or less «Spike Brothers», reveal it to your opponent, put it into your hand, and shuffle your deck.",
        "effects": [
          {
            "type": "SEARCH_DECK_TO_HAND",
            "maxGrade": 1,
            "clan": "Spike Brothers"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g0_redshoe_milly",
    "name": "Redshoe, Milly",
    "clan": "Spike Brothers",
    "race": "Succubus",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g0_redshoe_milly_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PUT_TO_DROP_FROM_GC",
        "zones": [
          "GC",
          "DROP"
        ],
        "description": "[AUTO]:When this unit is put into the drop zone from (GC), put this card into your soul.",
        "effects": [
          {
            "type": "PUT_SELF_FROM_DROP_TO_SOUL"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g0_silence_joker",
    "name": "Silence Joker",
    "clan": "Spike Brothers",
    "race": "Ghost",
    "grade": 0,
    "basePower": 4000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": [
      {
        "id": "sb_g0_silence_joker_ab1",
        "type": "ACT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[ACT](RC):[Put this unit into your soul] If you have a «Spike Brothers» vanguard, choose up to one card from your damage zone, and turn it face up.",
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
    "id": "sb_g0_sonic_breaker",
    "name": "Sonic Breaker",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 0,
    "basePower": 5000,
    "baseShield": 10000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "triggerType": "CRITICAL",
    "abilities": []
  },
  {
    "id": "sb_g1_cheer_girl_marilyn",
    "name": "Cheer Girl, Marilyn",
    "clan": "Spike Brothers",
    "race": "Succubus",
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
        "id": "sb_g1_cheer_girl_marilyn_pg",
        "type": "AUTO",
        "trigger": "UNIT_PLACED_ON_GC",
        "zones": [
          "GC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "ATTACKED_UNIT_IS_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "costs": [
          {
            "type": "DISCARD_HAND",
            "count": 1,
            "sameClan": true
          }
        ],
        "description": "Sentinel: [Discard 1 Spike Brothers] When placed on GC, nullify the attack.",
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
    "id": "sb_g1_cyclone_blitz",
    "name": "Cyclone Blitz",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 1,
    "basePower": 6000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_cyclone_blitz_ab1",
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
            "clan": "Spike Brothers"
          }
        ],
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](VC/RC):[Soul Blast (1)] When this unit attacks, and you have a «Spike Brothers» vanguard, you may pay the cost. If you do, this unit gets [Power]+3000 until end of that battle.",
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
    "id": "sb_g1_dudley_dan",
    "name": "Dudley Dan",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 1,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_dudley_dan_ab1",
        "type": "AUTO",
        "trigger": "BOOST_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Spike Brothers",
            "isVanguard": true
          }
        ],
        "costs": [
          {
            "type": "COUNTER_BLAST",
            "count": 2
          },
          {
            "type": "PUT_HAND_TO_SOUL",
            "count": 1,
            "clan": "Spike Brothers"
          }
        ],
        "description": "[AUTO](RC):[Counter Blast (2) & Choose a «Spike Brothers» from your hand, and put it into your soul] When this unit boosts a vanguard, you may pay the cost. If you do, search your deck for up to one «Spike Brothers», call it to an open (RC), and shuffle your deck.",
        "effects": [
          {
            "type": "SUPERIOR_CALL_FROM_DECK",
            "count": 1,
            "clan": "Spike Brothers",
            "allowTrigger": true,
            "openOnly": true
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g1_spike_brothers_assault_squad",
    "name": "Spike Brothers Assault Squad",
    "clan": "Spike Brothers",
    "race": "Goblin",
    "grade": 1,
    "basePower": 4000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": [
      {
        "id": "sb_g1_spike_brothers_assault_squad_ab1",
        "type": "AUTO",
        "trigger": "BOOSTED_ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "conditions": [
          {
            "type": "BOOSTED_UNIT_IS_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "description": "[AUTO](RC):When an attack hits during the battle that this unit boosted a «Spike Brothers», [Stand] this unit.",
        "effects": [
          {
            "type": "STAND_SELF"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g1_wonder_boy",
    "name": "Wonder Boy",
    "clan": "Spike Brothers",
    "race": "Goblin",
    "grade": 1,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "BOOST",
    "abilities": []
  },
  {
    "id": "sb_g2_devil_summoner",
    "name": "Devil Summoner",
    "clan": "Spike Brothers",
    "race": "Demon",
    "grade": 2,
    "basePower": 7000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sb_g2_devil_summoner_ab1",
        "type": "AUTO",
        "trigger": "UNIT_PLACED",
        "zones": [
          "VC",
          "RC"
        ],
        "description": "[AUTO]:When this unit is placed on (VC) or (RC), reveal the top card of your deck. If the revealed card is a grade 1 or 2 «Spike Brothers», call it to (RC), and if it is not, shuffle your deck.",
        "effects": [
          {
            "type": "REVEAL_TOP_CALL_IF_CLAN",
            "clan": "Spike Brothers",
            "minGrade": 1,
            "maxGrade": 2
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g2_highspeed_brakki",
    "name": "Highspeed, Brakki",
    "clan": "Spike Brothers",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 9000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sb_g2_highspeed_brakki_ab1",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+5000 until end of that battle, and at the beginning of the close step of that battle, return this unit to your deck, and shuffle your deck.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "SCHEDULE_RETURN_SELF_TO_DECK_AT_CLOSE"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g2_panzer_gale",
    "name": "Panzer Gale",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sb_g2_panzer_gale_ab1",
        "type": "AUTO",
        "trigger": "UNIT_INTERCEPTED",
        "zones": [
          "GC"
        ],
        "conditions": [
          {
            "type": "VG_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "description": "[AUTO]:When this unit intercepts, and you have a «Spike Brothers» vanguard, this unit gets [Shield]+5000 until end of battle.",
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
    "id": "sb_g2_spike_bouncer",
    "name": "Spike Bouncer",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 2,
    "basePower": 8000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": [
      {
        "id": "sb_g2_spike_bouncer_ab1",
        "type": "AUTO",
        "trigger": "ALLY_RG_ATTACK_HIT_VG",
        "zones": [
          "VC",
          "RC"
        ],
        "conditions": [
          {
            "type": "ATTACKER_IS_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "description": "[AUTO](VC/RC):When an attack by another of your «Spike Brothers» hits a vanguard, this unit gets [Power]+3000 until end of turn.",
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
    "id": "sb_g2_treasured_black_panther",
    "name": "Treasured, Black Panther",
    "clan": "Spike Brothers",
    "race": "Warbeast",
    "grade": 2,
    "basePower": 10000,
    "baseShield": 5000,
    "baseCritical": 1,
    "skillIcon": "INTERCEPT",
    "abilities": []
  },
  {
    "id": "sb_g3_general_seifried",
    "name": "General Seifried",
    "clan": "Spike Brothers",
    "race": "Demon",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "sb_g3_general_seifried_ab1",
        "type": "AUTO",
        "trigger": "DRIVE_CHECK_REVEALED",
        "zones": [
          "VC"
        ],
        "optional": true,
        "conditions": [
          {
            "type": "REVEALED_CARD_CLAN",
            "clan": "Spike Brothers",
            "grade": 3
          }
        ],
        "description": "[AUTO](VC):When this unit's drive check reveals a grade 3 «Spike Brothers», you may call that card to an open (RC).",
        "effects": [
          {
            "type": "CALL_REVEALED_CARD_TO_RC",
            "openOnly": true
          }
        ]
      },
      {
        "id": "sb_g3_general_seifried_ab2",
        "type": "AUTO",
        "trigger": "UNIT_BOOSTED",
        "zones": [
          "VC"
        ],
        "conditions": [
          {
            "type": "BOOSTER_IS_CLAN",
            "clan": "Spike Brothers"
          }
        ],
        "description": "[AUTO](VC):When this unit is boosted by a «Spike Brothers», this unit gets [Power]+3000 until end of that battle.",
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
    "id": "sb_g3_juggernaut_maximum",
    "name": "Juggernaut Maximum",
    "clan": "Spike Brothers",
    "race": "Giant",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "sb_g3_juggernaut_maximum_ab1",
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
        "description": "[CONT](VC/RC):If you do not have another «Spike Brothers» vanguard or rear-guard, this unit gets [Power]-2000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "sb_g3_juggernaut_maximum_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_DECLARED",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "SOUL_BLAST",
            "count": 1
          }
        ],
        "description": "[AUTO](RC):[Soul Blast (1)] When this unit attacks, you may pay the cost. If you do, this unit gets [Power]+5000 until end of that battle, and at the beginning of the close step of that battle, return this unit to your deck, and shuffle your deck.",
        "effects": [
          {
            "type": "ADD_MODIFIER",
            "target": "SELF",
            "stat": "POWER",
            "value": 5000,
            "duration": "UNTIL_END_OF_BATTLE"
          },
          {
            "type": "SCHEDULE_RETURN_SELF_TO_DECK_AT_CLOSE"
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g3_sky_diver",
    "name": "Sky Diver",
    "clan": "Spike Brothers",
    "race": "Workeroid",
    "grade": 3,
    "basePower": 11000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "sb_g3_sky_diver_ab1",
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
        "description": "[CONT](VC/RC):If you do not have another «Spike Brothers» vanguard or rear-guard, this unit gets [Power]-2000.",
        "contModifiers": [
          {
            "stat": "POWER",
            "value": -2000
          }
        ]
      },
      {
        "id": "sb_g3_sky_diver_ab2",
        "type": "AUTO",
        "trigger": "ATTACK_HIT",
        "zones": [
          "RC"
        ],
        "optional": true,
        "costs": [
          {
            "type": "PUT_SELF_TO_SOUL"
          }
        ],
        "description": "[AUTO](RC):[Put this unit into your soul] When this unit's attack hits, you may pay the cost. If you do, choose up to one «Spike Brothers» from your hand, and call it to (RC).",
        "effects": [
          {
            "type": "CALL_FROM_HAND_TO_RC",
            "clan": "Spike Brothers",
            "openOnly": false
          }
        ]
      }
    ]
  },
  {
    "id": "sb_g3_unite_attacker",
    "name": "Unite Attacker",
    "clan": "Spike Brothers",
    "race": "Ogre",
    "grade": 3,
    "basePower": 10000,
    "baseShield": 0,
    "baseCritical": 1,
    "skillIcon": "TWIN_DRIVE",
    "abilities": [
      {
        "id": "sb_g3_unite_attacker_ab1",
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
        "id": "sb_g3_unite_attacker_ab2",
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
        "description": "[AUTO](VC/RC):[Soul Blast (8) & Counter Blast (5)] When this unit's attack hits, you may pay the cost. If you do, look at up to five cards from the top of your deck, choose any number of «Spike Brothers» from among them, call the chosen cards to separate (RC), and shuffle your deck.",
        "effects": [
          {
            "type": "LOOK_TOP_CALL_MULTIPLE",
            "count": 5,
            "maxCall": 5,
            "clan": "Spike Brothers"
          }
        ]
      }
    ]
  }
];
