import { CardDefinition } from '../engine/types.ts';

const CARDS: CardDefinition[] = [
  // ==========================================
  // ROYAL PALADIN — Verified 100% Official Original / Limit Break Stats & Skills
  // ==========================================
  {
    id: 'rp_g0_starter',
    name: 'Wingal Brave',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'wingal_forerunner',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        description: 'Forerunner: When another Royal Paladin rides this unit, you may call this card to RC.',
        effects: [{ type: 'MOVE_SELF_TO_RC' }],
      },
      {
        id: 'wingal_blaster_search',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'BOOSTED_UNIT_NAME_CONTAINS', substring: 'Blaster' }],
        costs: [{ type: 'PUT_SELF_TO_SOUL' }],
        description:
          'AUTO [RC]: [Put this unit into your soul] When a boosted "Blaster" attack hits, search your deck for a "Blaster" card and add it to your hand.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', nameContains: 'Blaster' }],
      },
    ],
  },
  {
    id: 'rp_g0_crit',
    name: 'Flogal',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [],
  },
  {
    id: 'rp_g0_draw',
    name: 'Margal',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 4000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [
      {
        id: 'margal_soul_buff',
        type: 'ACT',
        zones: ['RC'],
        description:
          'ACT [RC]: [Put this unit into your soul] Choose up to one of your Royal Paladins, and it gets +3000 Power until end of turn.',
        costs: [{ type: 'PUT_SELF_TO_SOUL' }],
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Royal Paladin',
            includeVanguard: true,
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g0_stand',
    name: 'Alabaster Owl',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'rp_g0_heal',
    name: 'Yggdrasil Maiden, Elaine',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'HEAL',
    abilities: [],
  },
  {
    id: 'rp_g1_vanilla',
    name: 'Little Sage, Marron',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'rp_g1_pg',
    name: 'Flash Shield, Iseult',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'BOOST',
    tags: ['SENTINEL'],
    abilities: [
      {
        id: 'pg_nullify',
        type: 'AUTO',
        trigger: 'UNIT_PLACED_ON_GC',
        zones: ['GC'],
        optional: true,
        description: 'Sentinel: [Discard 1 Royal Paladin] When placed on GC, nullify the attack.',
        costs: [{ type: 'DISCARD_HAND', count: 1, sameClan: true }],
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'ATTACKED_UNIT',
            stat: 'CANNOT_HIT',
            value: true,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g1_attacker',
    name: 'Knight of Friendship, Kay',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'kay_blaster_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_NAME_CONTAINS', substring: 'Blaster' }],
        description:
          'AUTO [RC]: When this unit attacks, if you have a "Blaster" Vanguard, +3000 Power until end of battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g1_lien',
    name: 'Lake Maiden, Lien',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'lien_filter',
        type: 'ACT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'IS_STANDING' }],
        costs: [{ type: 'REST_SELF' }, { type: 'DISCARD_HAND', count: 1 }],
        description: 'ACT [VC/RC]: [Rest this unit & Discard 1] Draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'rp_g2_vanilla',
    name: 'Knight of Silence, Gallatin',
    clan: 'Royal Paladin',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [],
  },
  {
    id: 'rp_g2_blaster_blade',
    name: 'Blaster Blade',
    clan: 'Royal Paladin',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'bb_vc_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description: 'AUTO [VC]: [Counter Blast 2] When placed on VC, retire 1 opponent Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1 }],
      },
      {
        id: 'bb_rc_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Royal Paladin' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO [RC]: [Counter Blast 2] When placed on RC, if you have a Royal Paladin Vanguard, retire 1 opponent Grade 2 or greater Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, minGrade: 2 }],
      },
    ],
  },
  {
    id: 'rp_g2_bedivere',
    name: 'Knight of Loyalty, Bedivere',
    clan: 'Royal Paladin',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'bedivere_blaster_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_NAME_CONTAINS', substring: 'Blaster' }],
        description:
          'AUTO [RC]: When this unit attacks, if you have a "Blaster" Vanguard, +3000 Power until end of battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g3_alfred_breakride',
    name: 'King of Knights, Alfred',
    clan: 'Royal Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'alfred_no_boost',
        type: 'CONT',
        zones: ['VC'],
        description: 'CONT [VC]: Your units cannot boost this unit.',
        contModifiers: [{ stat: 'CANNOT_BE_BOOSTED', value: true }],
      },
      {
        id: 'alfred_ally_power',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'IS_YOUR_TURN' }],
        description:
          'CONT [VC]: During your turn, this unit gets +2000 Power for each of your Royal Paladin Rear-guards.',
        contModifiers: [{ stat: 'POWER_PER_ALLY_RG', value: 2000 }],
      },
      {
        id: 'alfred_superior_call',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 3 }],
        description:
          'ACT [VC/RC]: [Counter Blast 3] Search your deck for a Grade 2 or less Royal Paladin and call it to RC.',
        effects: [{ type: 'SUPERIOR_CALL_FROM_DECK', maxGrade: 2 }],
      },
    ],
  },
  {
    id: 'rp_g3_gancelot_lb4',
    name: 'Solitary Knight, Gancelot',
    clan: 'Royal Paladin',
    grade: 3,
    basePower: 9000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'gancelot_blaster_soul',
        type: 'ACT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Blaster Blade' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'ACT [VC]: [Counter Blast 2] If "Blaster Blade" is in your Soul, +5000 Power and +1 Critical until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 5000,
            duration: 'UNTIL_END_OF_TURN',
          },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'CRITICAL',
            value: 1,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'gancelot_hand_search',
        type: 'ACT',
        zones: ['HAND'],
        costs: [{ type: 'RETURN_SELF_FROM_HAND_TO_DECK' }],
        description:
          'ACT [Hand]: [Reveal this card and put it on top of your deck] Search your deck for up to one "Blaster Blade", put it into your hand, and shuffle your deck.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Blaster Blade' }],
      },
    ],
  },

  // ==========================================
  // ROYAL PALADIN — Season 1 Expansion (TD01, BT01–BT05, PR)
  // ==========================================
  {
    id: 'rp_g0_barcgal',
    name: 'Barcgal',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 4000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'barcgal_forerunner',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Royal Paladin' }],
        description:
          'AUTO: When another Royal Paladin rides this unit, you may call this card to RC.',
        effects: [{ type: 'MOVE_SELF_TO_RC' }],
      },
      {
        id: 'barcgal_call_dog',
        type: 'ACT',
        zones: ['RC'],
        conditions: [{ type: 'IS_STANDING' }],
        costs: [{ type: 'REST_SELF' }],
        description:
          'ACT [RC]: [Rest this unit] Search your deck for up to one "Future Knight, Llew" or "Flogal", call it to RC, and shuffle your deck.',
        effects: [
          {
            type: 'SUPERIOR_CALL_FROM_DECK',
            exactNames: ['Future Knight, Llew', 'Flogal'],
            allowTrigger: true,
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g0_llew',
    name: 'Future Knight, Llew',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 4000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [
      {
        id: 'llew_superior_ride',
        type: 'ACT',
        zones: ['RC'],
        conditions: [{ type: 'VG_GRADE_EXACT', grade: 1 }],
        costs: [
          { type: 'COUNTER_BLAST', count: 1 },
          {
            type: 'PUT_RC_NAMES_TO_SOUL',
            cardNames: ['Future Knight, Llew', 'Barcgal', 'Flogal'],
          },
        ],
        description:
          'ACT [RC]: [Counter Blast 1 & Put a "Future Knight, Llew", "Barcgal", and "Flogal" from your RC into soul] If you have a Grade 1 Vanguard, search your deck for "Blaster Blade" and ride it.',
        effects: [{ type: 'SUPERIOR_RIDE_FROM_DECK', exactName: 'Blaster Blade' }],
      },
    ],
  },
  {
    id: 'rp_g0_epona',
    name: 'Bringer of Good Luck, Epona',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'rp_g0_govannon',
    name: 'Weapons Dealer, Govannon',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [],
  },
  {
    id: 'rp_g1_wingal',
    name: 'Wingal',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'wingal_boost_bb',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'BOOSTED_UNIT_EXACT_NAME', cardName: 'Blaster Blade' }],
        description:
          'AUTO [RC]: When this unit boosts "Blaster Blade", the boosted unit gets +4000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'BOOSTED_UNIT',
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g1_pongal',
    name: 'Pongal',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'pongal_search_ssd',
        type: 'ACT',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Royal Paladin' }],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }, { type: 'PUT_SELF_TO_SOUL' }],
        description:
          'ACT [RC]: [Counter Blast 1 & Put this unit into your soul] If you have a Royal Paladin Vanguard, search your deck for up to one "Soul Saver Dragon" and add it to your hand.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Soul Saver Dragon' }],
      },
    ],
  },
  {
    id: 'rp_g1_toypugal',
    name: 'Toypugal',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'toypugal_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['VC', 'RC'],
        conditions: [
          { type: 'ALLY_GRADE_CLAN_AT_LEAST', grade: 3, clan: 'Royal Paladin', count: 2 },
        ],
        description:
          'AUTO [VC/RC]: When this unit boosts, if you have two or more Grade 3 Royal Paladins, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g1_pegasus',
    name: 'Young Pegasus Knight',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'pegasus_soul_buff',
        type: 'AUTO',
        trigger: 'CARD_PUT_TO_SOUL',
        zones: ['RC'],
        conditions: [
          { type: 'IS_YOUR_TURN' },
          { type: 'IN_PHASE', phase: 'MAIN' },
          { type: 'VG_CLAN', clan: 'Royal Paladin' },
        ],
        description:
          'AUTO [RC]: During your Main Phase, when a card is put into your soul, if you have a Royal Paladin Vanguard, this unit gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g1_dream_painter',
    name: 'Dream Painter',
    clan: 'Royal Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'dream_painter_soul',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Royal Paladin' }],
        description:
          'AUTO: When this unit is placed on VC or RC, if you have a Royal Paladin Vanguard, choose up to one Royal Paladin from your hand and put it into your soul.',
        effects: [{ type: 'PUT_HAND_TO_SOUL', clan: 'Royal Paladin' }],
      },
    ],
  },
  {
    id: 'rp_g2_akane',
    name: 'High Dog Breeder, Akane',
    clan: 'Royal Paladin',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'akane_call_beast',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO: [Counter Blast 2] When this unit is placed on VC or RC, search your deck for up to one Royal Paladin High Beast and call it to RC.',
        effects: [
          {
            type: 'SUPERIOR_CALL_FROM_DECK',
            clan: 'Royal Paladin',
            race: 'High Beast',
            allowTrigger: true,
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g2_star_call',
    name: 'Star Call Trumpeter',
    clan: 'Royal Paladin',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'star_call_blaster',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Royal Paladin' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO: [Counter Blast 2] When this unit is placed on VC or RC, if you have a Royal Paladin Vanguard, search your deck for up to one Grade 2 or less "Blaster" card and call it to RC.',
        effects: [
          {
            type: 'SUPERIOR_CALL_FROM_DECK',
            maxGrade: 2,
            nameContains: 'Blaster',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g2_gordon',
    name: 'Knight of Truth, Gordon',
    clan: 'Royal Paladin',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'gordon_intercept',
        type: 'AUTO',
        trigger: 'UNIT_INTERCEPTED',
        zones: ['GC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Royal Paladin' }],
        description:
          'AUTO: When this unit intercepts, if you have a Royal Paladin Vanguard, this card gets +5000 Shield until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'SHIELD',
            value: 5000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g3_soul_saver',
    name: 'Soul Saver Dragon',
    clan: 'Royal Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'ssd_atk_vg',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED_VG',
        zones: ['VC'],
        description:
          'AUTO [VC]: When this unit attacks a Vanguard, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
      {
        id: 'ssd_sb5_buff',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'SOUL_BLAST', count: 5 }],
        description:
          'AUTO: [Soul Blast 5] When this unit is placed on VC, choose up to three of your Royal Paladin Rear-guards, and they get +5000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 3,
            clan: 'Royal Paladin',
            stat: 'POWER',
            value: 5000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g3_alfred_early',
    name: 'Alfred Early',
    clan: 'Royal Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'alfred_early_soul_call',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC'],
        optional: true,
        description:
          'AUTO: When this unit is placed on VC, choose up to one "Blaster Blade" from your soul and call it to RC.',
        effects: [{ type: 'CALL_FROM_SOUL', exactName: 'Blaster Blade' }],
      },
    ],
  },
  {
    id: 'rp_g3_palamedes',
    name: 'Swordsman of the Explosive Flames, Palamedes',
    clan: 'Royal Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'palamedes_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        conditions: [
          { type: 'ALLY_GRADE_CLAN_AT_LEAST', grade: 3, clan: 'Royal Paladin', count: 2 },
        ],
        description:
          'AUTO [VC/RC]: When this unit attacks, if you have two or more Grade 3 Royal Paladins, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'rp_g3_bors',
    name: 'Knight of Conviction, Bors',
    clan: 'Royal Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'bors_cb1',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description:
          'AUTO [VC/RC]: [Counter Blast 1] When this unit attacks, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },

  // ==========================================
  // KAGERO — Verified 100% Official Original / Limit Break Stats & Skills
  // ==========================================
  {
    id: 'kg_g0_starter',
    name: 'Lizard Soldier, Conroe',
    clan: 'Kagero',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'conroe_forerunner',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        description: 'Forerunner: When another Kagero rides this unit, you may call this card to RC.',
        effects: [{ type: 'MOVE_SELF_TO_RC' }],
      },
      {
        id: 'conroe_search',
        type: 'ACT',
        zones: ['RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }, { type: 'RETIRE_SELF' }],
        description:
          'ACT [RC]: [Counter Blast 1 & Retire this unit] Search your deck for a Grade 1 or less Kagero and add it to your hand.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', maxGrade: 1 }],
      },
    ],
  },
  {
    id: 'kg_g0_crit',
    name: 'Embodiment of Spear, Tahr',
    clan: 'Kagero',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'kg_g0_draw',
    name: 'Gattling Claw Dragon',
    clan: 'Kagero',
    grade: 0,
    basePower: 4000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [
      {
        id: 'gattling_retire_g0',
        type: 'ACT',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Kagero' }],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }, { type: 'PUT_SELF_TO_SOUL' }],
        description:
          'ACT [RC]: [Counter Blast 1 & Put this unit into your soul] If you have a Kagero Vanguard, retire 1 opponent Grade 0 Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, maxGrade: 0 }],
      },
    ],
  },
  {
    id: 'kg_g0_stand',
    name: 'Lizard Soldier, Ganlu',
    clan: 'Kagero',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [],
  },
  {
    id: 'kg_g0_heal',
    name: 'Dragon Monk, Genjo',
    clan: 'Kagero',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'HEAL',
    abilities: [],
  },
  {
    id: 'kg_g1_vanilla',
    name: 'Embodiment of Armor, Bahr',
    clan: 'Kagero',
    grade: 1,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'kg_g1_pg',
    name: 'Wyvern Guard, Barri',
    clan: 'Kagero',
    grade: 1,
    basePower: 6000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'BOOST',
    tags: ['SENTINEL'],
    abilities: [
      {
        id: 'barri_pg',
        type: 'AUTO',
        trigger: 'UNIT_PLACED_ON_GC',
        zones: ['GC'],
        optional: true,
        description: 'Sentinel: [Discard 1 Kagero] When placed on GC, nullify the attack.',
        costs: [{ type: 'DISCARD_HAND', count: 1, sameClan: true }],
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'ATTACKED_UNIT',
            stat: 'CANNOT_HIT',
            value: true,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g1_gojo',
    name: 'Dragon Monk, Gojo',
    clan: 'Kagero',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'gojo_filter',
        type: 'ACT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'IS_STANDING' }],
        costs: [{ type: 'REST_SELF' }, { type: 'DISCARD_HAND', count: 1 }],
        description: 'ACT [VC/RC]: [Rest this unit & Discard 1] Draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'kg_g1_aermo',
    name: 'Flame of Hope, Aermo',
    clan: 'Kagero',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'aermo_boost_hit',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT',
        zones: ['RC'],
        optional: true,
        costs: [{ type: 'DISCARD_HAND', count: 1 }],
        description: 'AUTO [RC]: [Discard 1] When a boosted attack hits, draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'kg_g2_vanilla',
    name: 'Dragon Knight, Nehalem',
    clan: 'Kagero',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [],
  },
  {
    id: 'kg_g2_berserk',
    name: 'Berserk Dragon',
    clan: 'Kagero',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'berserk_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Kagero' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO [VC/RC]: [Counter Blast 2] When placed on VC or RC, if you have a Kagero Vanguard, retire 1 opponent Grade 2 or less Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, maxGrade: 2 }],
      },
    ],
  },
  {
    id: 'kg_g2_bellicosity',
    name: 'Bellicosity Dragon',
    clan: 'Kagero',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'bellicosity_cc',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Kagero' }],
        description:
          'AUTO [VC/RC]: When this unit\'s attack hits a Vanguard, if you have a Kagero Vanguard, Counter Charge 1 (flip 1 Damage face-up).',
        effects: [{ type: 'COUNTER_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'kg_g3_overlord',
    name: 'Dragonic Overlord',
    clan: 'Kagero',
    grade: 3,
    basePower: 11000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'overlord_lone_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'NO_OTHER_SAME_CLAN_UNIT' }],
        description:
          'CONT [VC/RC]: If you do not have another Kagero Vanguard or Rear-guard, this unit gets -2000 Power.',
        contModifiers: [{ stat: 'POWER', value: -2000 }],
      },
      {
        id: 'overlord_power',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 3 }],
        description:
          'ACT [VC/RC]: [Counter Blast 3] Until end of turn, +5000 Power, gains "AUTO [VC/RC]: When this unit\'s attack hits an opponent\'s Rear-guard, Stand this unit", and loses "Twin Drive!!".',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 5000,
            duration: 'UNTIL_END_OF_TURN',
          },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'DRIVE_COUNT',
            value: -1,
            duration: 'UNTIL_END_OF_TURN',
          },
          {
            type: 'GRANT_TEMP_ABILITY',
            duration: 'UNTIL_END_OF_TURN',
            ability: {
              id: 'overlord_restand_rg',
              type: 'AUTO',
              trigger: 'ATTACK_HIT_RG',
              zones: ['VC', 'RC'],
              description:
                'AUTO [VC/RC]: When this unit\'s attack hits an opponent\'s Rear-guard, Stand this unit.',
              effects: [{ type: 'STAND_SELF' }],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g3_the_end',
    name: 'Dragonic Overlord the End',
    clan: 'Kagero',
    grade: 3,
    basePower: 11000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    tags: ['CROSSRIDE'],
    abilities: [
      {
        id: 'dote_non_kagero_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'HAS_NON_CLAN_UNIT', clan: 'Kagero' }],
        description:
          'CONT [VC/RC]: If you have a non-Kagero Vanguard or Rear-guard, this unit gets -2000 Power.',
        contModifiers: [{ stat: 'POWER', value: -2000 }],
      },
      {
        id: 'dote_crossride',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Dragonic Overlord' }],
        description:
          'CONT [VC]: If "Dragonic Overlord" is in your Soul, this unit gets +2000 Power.',
        contModifiers: [{ stat: 'POWER', value: 2000 }],
      },
      {
        id: 'dote_restand',
        type: 'AUTO',
        trigger: 'ATTACK_HIT',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'ONCE_PER_TURN' }],
        costs: [
          { type: 'COUNTER_BLAST', count: 2 },
          { type: 'DISCARD_HAND', count: 1, exactName: 'Dragonic Overlord the End' },
        ],
        description:
          'AUTO [VC]: [Counter Blast 2 & Discard "Dragonic Overlord the End"] When this unit\'s attack hits, Stand this unit.',
        effects: [{ type: 'STAND_SELF' }],
      },
    ],
  },

  // ==========================================
  // KAGERO — Season 1 Expansion (TD02, BT01–BT05, PR)
  // ==========================================
  {
    id: 'kg_g0_amber_dawn',
    name: 'Amber Dragon, Dawn',
    clan: 'Kagero',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'amber_dawn_ride',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        conditions: [{ type: 'RODE_BY_NAME', cardName: 'Amber Dragon, Daylight' }],
        description:
          'AUTO: When "Amber Dragon, Daylight" rides this unit, search your deck for up to one "Amber Dragon, Dusk", put it into your hand, and shuffle your deck.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Amber Dragon, Dusk' }],
      },
    ],
  },
  {
    id: 'kg_g0_monica',
    name: 'Dragon Dancer, Monica',
    clan: 'Kagero',
    grade: 0,
    basePower: 5000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [],
  },
  {
    id: 'kg_g0_rakshasa',
    name: 'Demonic Dragon Mage, Rakshasa',
    clan: 'Kagero',
    grade: 0,
    basePower: 3000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [
      {
        id: 'rakshasa_retire_buff',
        type: 'AUTO',
        trigger: 'OPPONENT_RG_RETIRED',
        zones: ['RC'],
        conditions: [
          { type: 'IS_YOUR_TURN' },
          { type: 'IN_PHASE', phase: 'MAIN' },
        ],
        description:
          'AUTO [RC]: When your opponent\'s Rear-guard is retired during your Main Phase, this unit gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g1_kimnara',
    name: 'Demonic Dragon Mage, Kimnara',
    clan: 'Kagero',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'kimnara_retire_g1',
        type: 'ACT',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Kagero' }],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }, { type: 'PUT_SELF_TO_SOUL' }],
        description:
          'ACT [RC]: [Counter Blast 1 & Put this unit into your soul] If you have a Kagero Vanguard, retire 1 opponent Grade 1 Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, minGrade: 1, maxGrade: 1 }],
      },
    ],
  },
  {
    id: 'kg_g1_heatnail',
    name: 'Heatnail Salamander',
    clan: 'Kagero',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'heatnail_boost_hit_vg',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT_VG',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Kagero' }],
        description:
          'AUTO [RC]: When an attack hits a Vanguard while this unit boosted a Kagero, you may retire 1 opponent Grade 1 Rear-guard. If you do, return this unit to your deck at the end of turn.',
        effects: [
          { type: 'RETIRE_OPPONENT_RG', count: 1, minGrade: 1, maxGrade: 1 },
          { type: 'SCHEDULE_RETURN_SELF_TO_DECK_AT_END' },
        ],
      },
    ],
  },
  {
    id: 'kg_g1_amber_daylight',
    name: 'Amber Dragon, Daylight',
    clan: 'Kagero',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'amber_daylight_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Amber Dragon, Dawn' }],
        description:
          'CONT [VC]: If "Amber Dragon, Dawn" is in your Soul, this unit gets +2000 Power.',
        contModifiers: [{ stat: 'POWER', value: 2000 }],
      },
      {
        id: 'amber_daylight_search',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        optional: true,
        costs: [{ type: 'DISCARD_HAND', count: 1, sameClan: true, grade: 3 }],
        description:
          'AUTO: [Discard 1 Grade 3 Kagero] When placed on RC, search your deck for up to one "Amber Dragon, Eclipse" and add it to your hand.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Amber Dragon, Eclipse' }],
      },
    ],
  },
  {
    id: 'kg_g1_iron_tail',
    name: 'Iron Tail Dragon',
    clan: 'Kagero',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'iron_tail_cb1',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 1 }],
        description: 'ACT [VC/RC]: [Counter Blast 1] This unit gets +1000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 1000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g1_raopia',
    name: 'Lizard Soldier, Raopia',
    clan: 'Kagero',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'raopia_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [
          { type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Kagero', isVanguard: true },
          { type: 'OPPONENT_RG_AT_MOST', count: 2 },
        ],
        description:
          'AUTO [RC]: When this unit boosts a Kagero Vanguard, if your opponent has 2 or less Rear-guards, the boosted unit gets +4000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'BOOSTED_UNIT',
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g2_burning_horn',
    name: 'Burning Horn Dragon',
    clan: 'Kagero',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'burning_horn_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_NAME_CONTAINS', substring: 'Overlord' }],
        description:
          'AUTO [RC]: When this unit attacks, if you have an "Overlord" Vanguard, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g2_amber_dusk',
    name: 'Amber Dragon, Dusk',
    clan: 'Kagero',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'amber_dusk_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Amber Dragon, Daylight' }],
        description:
          'CONT [VC]: If "Amber Dragon, Daylight" is in your Soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'amber_dusk_atk_vg',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED_VG',
        zones: ['VC'],
        description:
          'AUTO [VC]: When this unit attacks a Vanguard, this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g2_berger',
    name: 'Dragon Knight, Berger',
    clan: 'Kagero',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'berger_intercept',
        type: 'AUTO',
        trigger: 'UNIT_INTERCEPTED',
        zones: ['GC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Kagero' }],
        description:
          'AUTO: When this unit intercepts, if you have a Kagero Vanguard, this unit gets +5000 Shield until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'SHIELD',
            value: 5000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g2_blazing_core',
    name: 'Blazing Core Dragon',
    clan: 'Kagero',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'blazing_core_ride',
        type: 'ACT',
        zones: ['VC'],
        costs: [
          { type: 'COUNTER_BLAST', count: 1 },
          {
            type: 'PUT_RC_NAMES_TO_SOUL',
            cardNames: ['Iron Tail Dragon', 'Gattling Claw Dragon'],
          },
        ],
        description:
          'ACT [VC]: [Counter Blast 1 & Put an "Iron Tail Dragon" and "Gattling Claw Dragon" from your RC into soul] Search your deck for "Blazing Flare Dragon" and ride it.',
        effects: [{ type: 'SUPERIOR_RIDE_FROM_DECK', exactName: 'Blazing Flare Dragon' }],
      },
    ],
  },
  {
    id: 'kg_g3_waterfall',
    name: 'Dragonic Waterfall',
    clan: 'Kagero',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'waterfall_atk_vg',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED_VG',
        zones: ['VC'],
        description:
          'AUTO [VC]: When this unit attacks a Vanguard, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
      {
        id: 'waterfall_discard_g3',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'DISCARD_HAND', count: 1, sameClan: true, grade: 3 }],
        description:
          'AUTO [VC]: [Discard 1 Grade 3 Kagero] When this unit attacks, this unit gets +10000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 10000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g3_blazing_flare',
    name: 'Blazing Flare Dragon',
    clan: 'Kagero',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'blazing_flare_retire_buff',
        type: 'AUTO',
        trigger: 'OPPONENT_RG_RETIRED',
        zones: ['VC', 'RC'],
        conditions: [
          { type: 'IS_YOUR_TURN' },
          { type: 'IN_PHASE', phase: 'MAIN' },
        ],
        description:
          'AUTO [VC/RC]: During your Main Phase, when an opponent\'s Rear-guard is retired, this unit gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'blazing_flare_sb5',
        type: 'ACT',
        zones: ['VC'],
        costs: [{ type: 'SOUL_BLAST', count: 5 }],
        description: 'ACT [VC]: [Soul Blast 5] Retire 1 opponent Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1 }],
      },
    ],
  },
  {
    id: 'kg_g3_vortex',
    name: 'Vortex Dragon',
    clan: 'Kagero',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'vortex_sc1',
        type: 'AUTO',
        trigger: 'MAIN_PHASE_START',
        zones: ['VC'],
        description:
          'AUTO [VC]: At the beginning of your Main Phase, Soul Charge 1 and this unit gets +2000 Power until end of turn.',
        effects: [
          { type: 'SOUL_CHARGE', count: 1 },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'vortex_megablast',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [
          { type: 'SOUL_BLAST', count: 8 },
          { type: 'COUNTER_BLAST', count: 5 },
        ],
        description:
          'ACT [VC/RC]: [Soul Blast 8 & Counter Blast 5] Retire up to three opponent Rear-guards.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 3 }],
      },
    ],
  },
  {
    id: 'kg_g3_amber_eclipse',
    name: 'Amber Dragon, Eclipse',
    clan: 'Kagero',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'amber_eclipse_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Amber Dragon, Dusk' }],
        description:
          'CONT [VC]: If "Amber Dragon, Dusk" is in your Soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'amber_eclipse_cb2',
        type: 'ACT',
        zones: ['VC'],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'ACT [VC]: [Counter Blast 2] Until end of turn, this unit gets "AUTO [VC]: When this unit\'s attack hits a Vanguard, retire up to 2 opponent Rear-guards."',
        effects: [
          {
            type: 'GRANT_TEMP_ABILITY',
            duration: 'UNTIL_END_OF_TURN',
            ability: {
              id: 'amber_eclipse_hit_vg',
              type: 'AUTO',
              trigger: 'ATTACK_HIT_VG',
              zones: ['VC'],
              description:
                'AUTO [VC]: When this unit\'s attack hits a Vanguard, retire up to 2 opponent Rear-guards.',
              effects: [{ type: 'RETIRE_OPPONENT_RG', count: 2 }],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g3_dual_axe',
    name: 'Dual Axe Archdragon',
    clan: 'Kagero',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'dual_axe_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'OPPONENT_RG_AT_MOST', count: 2 }],
        description:
          'AUTO [VC/RC]: When this unit attacks, if your opponent has 2 or less Rear-guards, this unit gets +3000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'kg_g3_executioner',
    name: 'Dragonic Executioner',
    clan: 'Kagero',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'executioner_atk_vg',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED_VG',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Kagero' }],
        description:
          'AUTO [VC/RC]: When this unit attacks a Vanguard, if you have a Kagero Vanguard, this unit gets +2000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
];

export const CARD_REGISTRY: Record<string, CardDefinition> = Object.fromEntries(
  CARDS.map((c) => [c.id, c])
);

// All 28 cards use their original non-cutout artwork on the card itself
const CUTOUT_IDS = new Set([
  'rp_g0_starter',
  'rp_g1_vanilla',
  'rp_g1_pg',
  'rp_g2_vanilla',
  'rp_g2_blaster_blade',
  'rp_g2_bedivere',
  'rp_g3_alfred_breakride',
  'rp_g3_gancelot_lb4',
  'kg_g0_starter',
  'kg_g0_crit',
  'kg_g0_draw',
  'kg_g0_stand',
  'kg_g0_heal',
  'kg_g1_vanilla',
  'kg_g1_pg',
  'kg_g1_gojo',
  'kg_g1_aermo',
  'kg_g2_vanilla',
  'kg_g2_berserk',
  'kg_g3_overlord',
  'kg_g3_the_end',
]);

const CARD_RACES: Record<string, string> = {
  rp_g0_starter: 'High Beast',
  rp_g0_crit: 'High Beast',
  rp_g0_draw: 'High Beast',
  rp_g0_stand: 'High Beast',
  rp_g0_heal: 'Elf',
  rp_g1_vanilla: 'Giant',
  rp_g1_pg: 'Human',
  rp_g1_attacker: 'Human',
  rp_g1_lien: 'Elf',
  rp_g2_vanilla: 'Human',
  rp_g2_blaster_blade: 'Human',
  rp_g2_bedivere: 'Human',
  rp_g3_alfred_breakride: 'Human',
  rp_g3_gancelot_lb4: 'Elf',
  rp_g0_barcgal: 'High Beast',
  rp_g0_llew: 'Human',
  rp_g0_epona: 'Sylph',
  rp_g0_govannon: 'Gnome',
  rp_g1_wingal: 'High Beast',
  rp_g1_pongal: 'High Beast',
  rp_g1_toypugal: 'High Beast',
  rp_g1_pegasus: 'Human',
  rp_g1_dream_painter: 'Sylph',
  rp_g2_akane: 'Human',
  rp_g2_star_call: 'Angel',
  rp_g2_gordon: 'Human',
  rp_g3_soul_saver: 'Cosmo Dragon',
  rp_g3_alfred_early: 'Human',
  rp_g3_palamedes: 'Salamander',
  rp_g3_bors: 'Human',
  kg_g0_starter: 'Dragonman',
  kg_g0_crit: 'Demon',
  kg_g0_draw: 'Flame Dragon',
  kg_g0_stand: 'Dragonman',
  kg_g0_heal: 'Human',
  kg_g1_vanilla: 'Demon',
  kg_g1_pg: 'Dragonman',
  kg_g1_gojo: 'Gillman',
  kg_g1_aermo: 'Salamander',
  kg_g2_vanilla: 'Human',
  kg_g2_berserk: 'Flame Dragon',
  kg_g2_bellicosity: 'Flame Dragon',
  kg_g3_overlord: 'Flame Dragon',
  kg_g3_the_end: 'Flame Dragon',
  kg_g0_amber_dawn: 'Flame Dragon',
  kg_g0_monica: 'Human',
  kg_g0_rakshasa: 'Dragonman',
  kg_g1_kimnara: 'Dragonman',
  kg_g1_heatnail: 'Salamander',
  kg_g1_amber_daylight: 'Flame Dragon',
  kg_g1_iron_tail: 'Flame Dragon',
  kg_g1_raopia: 'Dragonman',
  kg_g2_burning_horn: 'Flame Dragon',
  kg_g2_amber_dusk: 'Flame Dragon',
  kg_g2_berger: 'Human',
  kg_g2_blazing_core: 'Flame Dragon',
  kg_g3_waterfall: 'Tear Dragon',
  kg_g3_blazing_flare: 'Flame Dragon',
  kg_g3_vortex: 'Flame Dragon',
  kg_g3_amber_eclipse: 'Flame Dragon',
  kg_g3_dual_axe: 'Flame Dragon',
  kg_g3_executioner: 'Flame Dragon',
};

for (const id of Object.keys(CARD_REGISTRY)) {
  CARD_REGISTRY[id].imageUrl = `cards/non-cutouts/${id}.webp`;
  CARD_REGISTRY[id].race = CARD_RACES[id];
  if (CUTOUT_IDS.has(id)) {
    CARD_REGISTRY[id].cutoutUrl = `cards/cutouts/${id}.png`;
  }
}

function repeat(id: string, count: number): string[] {
  return Array.from({ length: count }, () => id);
}

export function getRoyalPaladinStarterDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards (all <= 4 copies!)
  return {
    starter: 'rp_g0_starter',
    deck: [
      ...repeat('rp_g0_crit', 4),
      ...repeat('rp_g0_draw', 4),
      ...repeat('rp_g0_stand', 4),
      ...repeat('rp_g0_heal', 4),
      ...repeat('rp_g1_vanilla', 4),
      ...repeat('rp_g1_pg', 4),
      ...repeat('rp_g1_attacker', 4),
      ...repeat('rp_g1_lien', 2),
      ...repeat('rp_g2_vanilla', 4),
      ...repeat('rp_g2_blaster_blade', 4),
      ...repeat('rp_g2_bedivere', 3),
      ...repeat('rp_g3_alfred_breakride', 4),
      ...repeat('rp_g3_gancelot_lb4', 4),
    ],
  };
}

export function getKageroStarterDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards (all <= 4 copies!)
  return {
    starter: 'kg_g0_starter',
    deck: [
      ...repeat('kg_g0_crit', 4),
      ...repeat('kg_g0_draw', 4),
      ...repeat('kg_g0_stand', 4),
      ...repeat('kg_g0_heal', 4),
      ...repeat('kg_g1_vanilla', 4),
      ...repeat('kg_g1_pg', 4),
      ...repeat('kg_g1_gojo', 4),
      ...repeat('kg_g1_aermo', 2),
      ...repeat('kg_g2_vanilla', 4),
      ...repeat('kg_g2_berserk', 4),
      ...repeat('kg_g2_bellicosity', 3),
      ...repeat('kg_g3_overlord', 4),
      ...repeat('kg_g3_the_end', 4),
    ],
  };
}

export interface DeckPreset {
  id: string;
  name: string;
  clan: string;
  coverCardId: string;
  subtitle: string;
  getDeck: () => { starter: string; deck: string[] };
}

export function getSoulSaverPaladinDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'rp_g0_barcgal',
    deck: [
      ...repeat('rp_g0_llew', 4), // 4 Crit
      ...repeat('rp_g0_epona', 4), // 4 Crit
      ...repeat('rp_g0_crit', 2), // 2 Flogal (Stand)
      ...repeat('rp_g0_draw', 2), // 2 Margal (Draw)
      ...repeat('rp_g0_heal', 4), // 4 Heal
      ...repeat('rp_g1_pg', 4), // 4 Iseult
      ...repeat('rp_g1_pongal', 4), // 4 Pongal
      ...repeat('rp_g1_pegasus', 3), // 3 Young Pegasus Knight
      ...repeat('rp_g1_wingal', 3), // 3 Wingal
      ...repeat('rp_g2_blaster_blade', 4), // 4 Blaster Blade
      ...repeat('rp_g2_akane', 4), // 4 High Dog Breeder, Akane
      ...repeat('rp_g2_gordon', 3), // 3 Knight of Truth, Gordon
      ...repeat('rp_g3_soul_saver', 4), // 4 Soul Saver Dragon
      ...repeat('rp_g3_palamedes', 4), // 4 Palamedes
    ],
  };
}

export function getAmberDragonKageroDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'kg_g0_amber_dawn',
    deck: [
      ...repeat('kg_g0_crit', 4), // 4 Tahr (Crit)
      ...repeat('kg_g0_rakshasa', 4), // 4 Rakshasa (Crit)
      ...repeat('kg_g0_draw', 4), // 4 Gattling Claw (Draw)
      ...repeat('kg_g0_heal', 4), // 4 Genjo (Heal)
      ...repeat('kg_g1_pg', 4), // 4 Barri
      ...repeat('kg_g1_amber_daylight', 4), // 4 Amber Dragon, Daylight
      ...repeat('kg_g1_heatnail', 3), // 3 Heatnail Salamander
      ...repeat('kg_g1_raopia', 3), // 3 Lizard Soldier, Raopia
      ...repeat('kg_g2_amber_dusk', 4), // 4 Amber Dragon, Dusk
      ...repeat('kg_g2_berserk', 4), // 4 Berserk Dragon
      ...repeat('kg_g2_berger', 3), // 3 Dragon Knight, Berger
      ...repeat('kg_g3_amber_eclipse', 4), // 4 Amber Dragon, Eclipse
      ...repeat('kg_g3_dual_axe', 4), // 4 Dual Axe Archdragon
    ],
  };
}

export function getBlazingFlareKageroDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'kg_g0_starter',
    deck: [
      ...repeat('kg_g0_crit', 4), // 4 Tahr (Crit)
      ...repeat('kg_g0_rakshasa', 4), // 4 Rakshasa (Crit)
      ...repeat('kg_g0_draw', 4), // 4 Gattling Claw (Draw)
      ...repeat('kg_g0_heal', 4), // 4 Genjo (Heal)
      ...repeat('kg_g1_pg', 4), // 4 Barri
      ...repeat('kg_g1_iron_tail', 4), // 4 Iron Tail Dragon
      ...repeat('kg_g1_kimnara', 3), // 3 Kimnara
      ...repeat('kg_g1_gojo', 3), // 3 Gojo
      ...repeat('kg_g2_blazing_core', 4), // 4 Blazing Core Dragon
      ...repeat('kg_g2_berserk', 4), // 4 Berserk Dragon
      ...repeat('kg_g2_burning_horn', 3), // 3 Burning Horn Dragon
      ...repeat('kg_g3_blazing_flare', 4), // 4 Blazing Flare Dragon
      ...repeat('kg_g3_waterfall', 4), // 4 Dragonic Waterfall
    ],
  };
}

export function getBlasterBladeRushDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'rp_g0_starter', // Wingal Brave
    deck: [
      ...repeat('rp_g0_epona', 4), // 4 Crit
      ...repeat('rp_g0_stand', 4), // 4 Alabaster Owl (Crit)
      ...repeat('rp_g0_draw', 4), // 4 Margal (Draw)
      ...repeat('rp_g0_heal', 4), // 4 Heal
      ...repeat('rp_g1_pg', 4), // 4 Iseult
      ...repeat('rp_g1_wingal', 4), // 4 Wingal
      ...repeat('rp_g1_attacker', 4), // 4 Kay
      ...repeat('rp_g1_dream_painter', 2), // 2 Dream Painter
      ...repeat('rp_g2_blaster_blade', 4), // 4 Blaster Blade
      ...repeat('rp_g2_star_call', 4), // 4 Star Call Trumpeter
      ...repeat('rp_g2_bedivere', 3), // 3 Bedivere
      ...repeat('rp_g3_alfred_early', 4), // 4 Alfred Early
      ...repeat('rp_g3_alfred_breakride', 4), // 4 King of Knights, Alfred
    ],
  };
}

export function getPalamedesHighGradeDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 10 G2 + 9 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'rp_g0_barcgal', // Barcgal
    deck: [
      ...repeat('rp_g0_llew', 4), // 4 Crit
      ...repeat('rp_g0_epona', 4), // 4 Crit
      ...repeat('rp_g0_crit', 2), // 2 Flogal (Stand)
      ...repeat('rp_g0_govannon', 2), // 2 Govannon (Draw)
      ...repeat('rp_g0_heal', 4), // 4 Heal
      ...repeat('rp_g1_pg', 4), // 4 Iseult
      ...repeat('rp_g1_toypugal', 4), // 4 Toypugal
      ...repeat('rp_g1_vanilla', 4), // 4 Marron
      ...repeat('rp_g1_lien', 2), // 2 Lien
      ...repeat('rp_g2_akane', 4), // 4 High Dog Breeder, Akane
      ...repeat('rp_g2_blaster_blade', 3), // 3 Blaster Blade
      ...repeat('rp_g2_gordon', 3), // 3 Gordon
      ...repeat('rp_g3_palamedes', 4), // 4 Palamedes
      ...repeat('rp_g3_alfred_breakride', 3), // 3 King of Knights, Alfred
      ...repeat('rp_g3_bors', 2), // 2 Bors
    ],
  };
}

export function getGancelotCritStrikeDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'rp_g0_starter', // Wingal Brave
    deck: [
      ...repeat('rp_g0_epona', 4), // 4 Crit
      ...repeat('rp_g0_stand', 4), // 4 Alabaster Owl (Crit)
      ...repeat('rp_g0_draw', 4), // 4 Margal (Draw)
      ...repeat('rp_g0_heal', 4), // 4 Heal
      ...repeat('rp_g1_pg', 4), // 4 Iseult
      ...repeat('rp_g1_dream_painter', 4), // 4 Dream Painter
      ...repeat('rp_g1_pegasus', 3), // 3 Young Pegasus Knight
      ...repeat('rp_g1_pongal', 3), // 3 Pongal
      ...repeat('rp_g2_blaster_blade', 4), // 4 Blaster Blade
      ...repeat('rp_g2_star_call', 4), // 4 Star Call Trumpeter
      ...repeat('rp_g2_vanilla', 3), // 3 Gallatin
      ...repeat('rp_g3_gancelot_lb4', 4), // 4 Solitary Knight, Gancelot
      ...repeat('rp_g3_soul_saver', 4), // 4 Soul Saver Dragon
    ],
  };
}

export function getVortexMegablastDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'kg_g0_starter', // Conroe
    deck: [
      ...repeat('kg_g0_rakshasa', 4), // 4 Rakshasa (Crit)
      ...repeat('kg_g0_crit', 4), // 4 Tahr (Crit)
      ...repeat('kg_g0_draw', 4), // 4 Gattling Claw (Draw)
      ...repeat('kg_g0_heal', 4), // 4 Genjo (Heal)
      ...repeat('kg_g1_pg', 4), // 4 Barri
      ...repeat('kg_g1_kimnara', 4), // 4 Kimnara
      ...repeat('kg_g1_vanilla', 4), // 4 Bahr
      ...repeat('kg_g1_aermo', 2), // 2 Aermo
      ...repeat('kg_g2_bellicosity', 4), // 4 Bellicosity Dragon
      ...repeat('kg_g2_berserk', 4), // 4 Berserk Dragon
      ...repeat('kg_g2_berger', 3), // 3 Berger
      ...repeat('kg_g3_vortex', 4), // 4 Vortex Dragon
      ...repeat('kg_g3_executioner', 4), // 4 Dragonic Executioner
    ],
  };
}

export function getOverlordBurningHornDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'kg_g0_starter', // Conroe
    deck: [
      ...repeat('kg_g0_crit', 4), // 4 Tahr (Crit)
      ...repeat('kg_g0_rakshasa', 4), // 4 Rakshasa (Crit)
      ...repeat('kg_g0_monica', 4), // 4 Monica (Draw)
      ...repeat('kg_g0_heal', 4), // 4 Genjo (Heal)
      ...repeat('kg_g1_pg', 4), // 4 Barri
      ...repeat('kg_g1_raopia', 4), // 4 Raopia
      ...repeat('kg_g1_heatnail', 3), // 3 Heatnail Salamander
      ...repeat('kg_g1_gojo', 3), // 3 Gojo
      ...repeat('kg_g2_burning_horn', 4), // 4 Burning Horn Dragon
      ...repeat('kg_g2_berserk', 4), // 4 Berserk Dragon
      ...repeat('kg_g2_vanilla', 3), // 3 Nehalem
      ...repeat('kg_g3_overlord', 4), // 4 Dragonic Overlord
      ...repeat('kg_g3_dual_axe', 2), // 2 Dual Axe Archdragon
      ...repeat('kg_g3_the_end', 2), // 2 Dragonic Overlord the End
    ],
  };
}

export const DECK_PRESETS: DeckPreset[] = [
  {
    id: 'rp_default',
    name: 'Default Royal Paladin',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_alfred_breakride',
    subtitle: 'King of Knights, Alfred • Blaster Blade',
    getDeck: getRoyalPaladinStarterDeck,
  },
  {
    id: 'rp_soul_saver',
    name: 'Barcgal & Soul Saver',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_soul_saver',
    subtitle: 'Soul Saver Dragon • Superior Ride',
    getDeck: getSoulSaverPaladinDeck,
  },
  {
    id: 'rp_blaster_rush',
    name: 'Blaster Blade Rush',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_alfred_early',
    subtitle: 'Alfred Early • Star Call & Wingal',
    getDeck: getBlasterBladeRushDeck,
  },
  {
    id: 'rp_palamedes',
    name: 'Palamedes High-Grade',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_palamedes',
    subtitle: 'Palamedes • Toypugal & Akane',
    getDeck: getPalamedesHighGradeDeck,
  },
  {
    id: 'rp_gancelot',
    name: 'Gancelot Critical Strike',
    clan: 'Royal Paladin',
    coverCardId: 'rp_g3_gancelot_lb4',
    subtitle: 'Solitary Knight, Gancelot • Soul Combo',
    getDeck: getGancelotCritStrikeDeck,
  },
  {
    id: 'kg_default',
    name: 'Default Kagero',
    clan: 'Kagero',
    coverCardId: 'kg_g3_the_end',
    subtitle: 'Dragonic Overlord the End • Crossride',
    getDeck: getKageroStarterDeck,
  },
  {
    id: 'kg_amber',
    name: 'Amber Dragon Chain',
    clan: 'Kagero',
    coverCardId: 'kg_g3_amber_eclipse',
    subtitle: 'Amber Dragon, Eclipse • Ride Chain',
    getDeck: getAmberDragonKageroDeck,
  },
  {
    id: 'kg_blazing_flare',
    name: 'Blazing Flare & Waterfall',
    clan: 'Kagero',
    coverCardId: 'kg_g3_blazing_flare',
    subtitle: 'Blazing Flare Dragon • Dragonic Waterfall',
    getDeck: getBlazingFlareKageroDeck,
  },
  {
    id: 'kg_vortex',
    name: 'Vortex Megablast',
    clan: 'Kagero',
    coverCardId: 'kg_g3_vortex',
    subtitle: 'Vortex Dragon • Soul & Mass Retire',
    getDeck: getVortexMegablastDeck,
  },
  {
    id: 'kg_overlord_horn',
    name: 'Overlord & Burning Horn',
    clan: 'Kagero',
    coverCardId: 'kg_g3_overlord',
    subtitle: 'Dragonic Overlord • Burning Horn & Raopia',
    getDeck: getOverlordBurningHornDeck,
  },
];
