import { CardDefinition } from '../engine/types.ts';
import { BERMUDA_TRIANGLE_CARDS } from './clans/bermudaTriangle.ts';
import { GRANBLUE_CARDS } from './clans/granblue.ts';
import { KAGERO_EXPANSION_CARDS } from './clans/kageroExpansion.ts';
import { MEGACOLONY_CARDS } from './clans/megacolony.ts';
import { MURAKUMO_CARDS } from './clans/murakumo.ts';
import { NEO_NECTAR_CARDS } from './clans/neoNectar.ts';
import { NOVA_GRAPPLER_CARDS } from './clans/novaGrappler.ts';
import { NUBATAMA_AND_GREAT_NATURE_CARDS } from './clans/nubatamaAndGreatNature.ts';
import { ORACLE_THINK_TANK_CARDS } from './clans/oracleThinkTank.ts';
import { PALE_MOON_CARDS } from './clans/paleMoon.ts';
import { ROYAL_PALADIN_EXPANSION_CARDS } from './clans/royalPaladinExpansion.ts';
import { SEASON1_COMBO_PRESETS } from './clans/season1ComboPresets.ts';
import { SEASON1_EXPANSION_PRESETS } from './clans/season1Presets.ts';
import { SPIKE_BROTHERS_CARDS } from './clans/spikeBrothers.ts';
import { TACHIKAZE_CARDS } from './clans/tachikaze.ts';

const CARDS: CardDefinition[] = [
  // ==========================================
  // ROYAL PALADIN — Verified 100% Official Original / Limit Break Stats & Skills
  // ==========================================
  // ==========================================
  // TEST SAMPLE CARD — Multi-ACT / Drop / Damage Zone Test Starter
  // ==========================================
  {
    id: 'test_g0_multi_act',
    name: 'Test Starter, Multi-ACT',
    clan: 'Royal Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    imageUrl: 'cards/non-cutouts/rp_g0_starter.webp',
    abilities: [
      {
        id: 'test_multi_act_power',
        type: 'ACT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'ONCE_PER_TURN' }],
        description: 'ACT [VC/RC] 1/Turn: This unit gets +3000 Power until end of turn.',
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
        id: 'test_multi_act_draw',
        type: 'ACT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'ONCE_PER_TURN' }],
        description: 'ACT [VC/RC] 1/Turn: Draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
      {
        id: 'test_multi_act_drop',
        type: 'ACT',
        zones: ['DROP'],
        description: 'ACT [Drop Zone]: Call this card to RC.',
        effects: [{ type: 'CALL_SELF_FROM_DROP_TO_RC' }],
      },
      {
        id: 'test_multi_act_damage',
        type: 'ACT',
        zones: ['DAMAGE'],
        conditions: [{ type: 'ONCE_PER_TURN' }],
        description: 'ACT [Damage Zone] 1/Turn: Draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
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
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Royal Paladin' }],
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
        conditions: [{ type: 'ATTACKED_UNIT_IS_CLAN', clan: 'Royal Paladin' }],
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
        effects: [
          {
            type: 'SUPERIOR_CALL_FROM_DECK',
            maxGrade: 2,
            clan: 'Royal Paladin',
            allowTrigger: true,
          },
        ],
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
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Kagero' }],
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
        effects: [{ type: 'SEARCH_DECK_TO_HAND', maxGrade: 1, clan: 'Kagero' }],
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
        conditions: [{ type: 'ATTACKED_UNIT_IS_CLAN', clan: 'Kagero' }],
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

  // ==========================================
  // SHADOW PALADIN — Complete Season 1 Set (BT04 & BT05, 31 Cards)
  // ==========================================
  {
    id: 'sp_g0_fullbau',
    name: 'Fullbau',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'fullbau_ride',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        conditions: [{ type: 'RODE_BY_NAME', cardName: 'Blaster Javelin' }],
        description:
          'AUTO: When "Blaster Javelin" rides this unit, search your deck for up to one "Blaster Dark", put it into your hand, and shuffle your deck.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Blaster Dark' }],
      },
    ],
  },
  {
    id: 'sp_g0_zappbau',
    name: 'Zappbau',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 6000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'sp_g0_phantom_bringer',
    name: 'Phantom Bringer Demon',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'phantom_bringer_search',
        type: 'ACT',
        zones: ['RC'],
        costs: [
          { type: 'COUNTER_BLAST', count: 1 },
          { type: 'RETIRE_ALLY_RGS', count: 2, clan: 'Shadow Paladin' },
        ],
        description:
          'ACT [RC]: [Counter Blast 1 & Retire 2 Shadow Paladin Rear-guards] Search your deck for up to one "Phantom Blaster Overlord" and add it to your hand.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Phantom Blaster Overlord' }],
      },
    ],
  },
  {
    id: 'sp_g0_grim_reaper',
    name: 'Grim Reaper',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'sp_g0_death_feather',
    name: 'Death Feather Eagle',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'sp_g0_abyss_freezer',
    name: 'Abyss Freezer',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [],
  },
  {
    id: 'sp_g0_darkside_trumpeter',
    name: 'Darkside Trumpeter',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [],
  },
  {
    id: 'sp_g0_abyss_healer',
    name: 'Abyss Healer',
    clan: 'Shadow Paladin',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'HEAL',
    abilities: [],
  },
  {
    id: 'sp_g1_charon',
    name: 'Black Sage, Charon',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'sp_g1_mac_lir',
    name: 'Dark Shield, Mac Lir',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'BOOST',
    tags: ['SENTINEL'],
    abilities: [
      {
        id: 'mac_lir_pg',
        type: 'AUTO',
        trigger: 'UNIT_PLACED_ON_GC',
        zones: ['GC'],
        optional: true,
        conditions: [{ type: 'ATTACKED_UNIT_IS_CLAN', clan: 'Shadow Paladin' }],
        description: 'Sentinel: [Discard 1 Shadow Paladin] When placed on GC, nullify the attack.',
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
    id: 'sp_g1_blaster_javelin',
    name: 'Blaster Javelin',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'javelin_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Fullbau' }],
        description: 'CONT [VC]: If "Fullbau" is in your Soul, this unit gets +2000 Power.',
        contModifiers: [{ stat: 'POWER', value: 2000 }],
      },
      {
        id: 'javelin_search_pbd',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        optional: true,
        costs: [{ type: 'DISCARD_HAND', count: 1, sameClan: true, grade: 3 }],
        description:
          'AUTO: [Discard 1 Grade 3 Shadow Paladin] When placed on RC, search your deck for up to one "Phantom Blaster Dragon" and add it to your hand.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Phantom Blaster Dragon' }],
      },
    ],
  },
  {
    id: 'sp_g1_gururubau',
    name: 'Gururubau',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'gururubau_atk_vg',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED_VG',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Shadow Paladin' }],
        description:
          'AUTO [RC]: When this unit attacks a Vanguard, if you have a Shadow Paladin Vanguard, this unit gets +2000 Power until end of that battle.',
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
    id: 'sp_g1_doranbau',
    name: 'Doranbau',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'doranbau_boost_bd',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'BOOSTED_UNIT_EXACT_NAME', cardName: 'Blaster Dark' }],
        description:
          'AUTO [RC]: When this unit boosts "Blaster Dark", the boosted unit gets +4000 Power until end of that battle.',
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
    id: 'sp_g1_arianrhod',
    name: 'Witch of Nostrum, Arianrhod',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'arianrhod_filter',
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
    id: 'sp_g1_apocalypse_bat',
    name: 'Apocalypse Bat',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 4000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'apocalypse_bat_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'BOOSTED_UNIT_NAME_CONTAINS', substring: 'Blaster' }],
        costs: [{ type: 'SOUL_BLAST', count: 1 }],
        description:
          'AUTO [RC]: [Soul Blast 1] When this unit boosts a "Blaster" unit, the boosted unit gets +6000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'BOOSTED_UNIT',
            stat: 'POWER',
            value: 6000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'sp_g1_nightmare_painter',
    name: 'Nightmare Painter',
    clan: 'Shadow Paladin',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nightmare_painter_soul',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Shadow Paladin' }],
        description:
          'AUTO: When placed on VC or RC, if you have a Shadow Paladin Vanguard, put up to one Shadow Paladin from your hand into your soul.',
        effects: [{ type: 'PUT_HAND_TO_SOUL', clan: 'Shadow Paladin' }],
      },
    ],
  },
  {
    id: 'sp_g2_blaster_dark',
    name: 'Blaster Dark',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'bd_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Blaster Javelin' }],
        description:
          'CONT [VC]: If "Blaster Javelin" is in your Soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'bd_vc_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO [VC]: [Counter Blast 2] When placed on VC, retire 1 opponent Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1 }],
      },
    ],
  },
  {
    id: 'sp_g2_rugos',
    name: 'Knight of Darkness, Rugos',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [],
  },
  {
    id: 'sp_g2_macha',
    name: 'Darkness Maiden, Macha',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'macha_call',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Shadow Paladin' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO: [Counter Blast 2] When placed on VC or RC, if you have a Shadow Paladin Vanguard, search your deck for a Grade 1 or less Shadow Paladin and call it to RC in the same column.',
        effects: [
          {
            type: 'SUPERIOR_CALL_FROM_DECK',
            maxGrade: 1,
            clan: 'Shadow Paladin',
            allowTrigger: true,
            sameColumn: true,
          },
        ],
      },
    ],
  },
  {
    id: 'sp_g2_nemain',
    name: 'Skull Witch, Nemain',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 3000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'nemain_draw2',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Shadow Paladin' }],
        costs: [
          { type: 'COUNTER_BLAST', count: 1 },
          { type: 'DISCARD_HAND', count: 1, sameClan: true },
        ],
        description:
          'AUTO: [Counter Blast 1 & Discard 1 Shadow Paladin] When placed on RC, if you have a Shadow Paladin Vanguard, draw 2 cards.',
        effects: [{ type: 'DRAW', count: 2 }],
      },
    ],
  },
  {
    id: 'sp_g2_cursed_lancer',
    name: 'Cursed Lancer',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'cursed_lancer_cc',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Shadow Paladin' }],
        description:
          'AUTO [VC/RC]: When this unit\'s attack hits a Vanguard, if you have a Shadow Paladin Vanguard, Counter Charge 1.',
        effects: [{ type: 'COUNTER_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'sp_g2_fatalita',
    name: 'Demon World Castle, Fatalita',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'fatalita_intercept',
        type: 'AUTO',
        trigger: 'UNIT_INTERCEPTED',
        zones: ['GC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Shadow Paladin' }],
        description:
          'AUTO: When this unit intercepts, if you have a Shadow Paladin Vanguard, this unit gets +5000 Shield until end of that battle.',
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
    id: 'sp_g2_donnerschlag',
    name: 'Demon World Castle, DonnerSchlag',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'donnerschlag_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [
          {
            type: 'VG_NAME_NOT_IN',
            cardNames: ['Phantom Blaster Dragon', 'Blaster Dark'],
          },
        ],
        description:
          'CONT [VC/RC]: If you do not have "Phantom Blaster Dragon" or "Blaster Dark" on VC, this unit gets -5000 Power.',
        contModifiers: [{ stat: 'POWER', value: -5000 }],
      },
      {
        id: 'donnerschlag_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        description:
          'AUTO [VC/RC]: When this unit attacks, this unit gets +2000 Power until end of that battle.',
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
    id: 'sp_g2_vaha',
    name: 'Moonlight Witch, Vaha',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'vaha_hit_draw',
        type: 'AUTO',
        trigger: 'ATTACK_HIT',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Shadow Paladin' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO [VC/RC]: [Counter Blast 2] When this unit\'s attack hits, if you have a Shadow Paladin Vanguard, draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'sp_g2_masquerade',
    name: 'Knight of Nullity, Masquerade',
    clan: 'Shadow Paladin',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'masquerade_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_NAME_CONTAINS', substring: 'Blaster' }],
        description:
          'AUTO [RC]: When this unit attacks, if you have a "Blaster" Vanguard, this unit gets +3000 Power until end of that battle.',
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
    id: 'sp_g3_pbd',
    name: 'Phantom Blaster Dragon',
    clan: 'Shadow Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'pbd_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Blaster Dark' }],
        description: 'CONT [VC]: If "Blaster Dark" is in your Soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'pbd_damned_charging',
        type: 'ACT',
        zones: ['VC'],
        costs: [
          { type: 'COUNTER_BLAST', count: 2 },
          { type: 'RETIRE_ALLY_RGS', count: 3, clan: 'Shadow Paladin' },
        ],
        description:
          'ACT [VC]: [Counter Blast 2 & Retire 3 Shadow Paladin Rear-guards] This unit gets +10000 Power and +1 Critical until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 10000,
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
    ],
  },
  {
    id: 'sp_g3_pbo',
    name: 'Phantom Blaster Overlord',
    clan: 'Shadow Paladin',
    grade: 3,
    basePower: 11000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    tags: ['CROSSRIDE'],
    abilities: [
      {
        id: 'pbo_non_sp_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'HAS_NON_CLAN_UNIT', clan: 'Shadow Paladin' }],
        description:
          'CONT [VC/RC]: If you have a non-Shadow Paladin Vanguard or Rear-guard, this unit gets -2000 Power.',
        contModifiers: [{ stat: 'POWER', value: -2000 }],
      },
      {
        id: 'pbo_crossride',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Phantom Blaster Dragon' }],
        description:
          'CONT [VC]: If "Phantom Blaster Dragon" is in your Soul, this unit gets +2000 Power.',
        contModifiers: [{ stat: 'POWER', value: 2000 }],
      },
      {
        id: 'pbo_persona_blast',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        optional: true,
        costs: [
          { type: 'COUNTER_BLAST', count: 3 },
          { type: 'DISCARD_HAND', count: 1, exactName: 'Phantom Blaster Overlord' },
        ],
        description:
          'AUTO [VC]: [Counter Blast 3 & Discard "Phantom Blaster Overlord"] When this unit attacks, this unit gets +10000 Power and +1 Critical until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 10000,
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
    ],
  },
  {
    id: 'sp_g3_dark_metal',
    name: 'Dark Metal Dragon',
    clan: 'Shadow Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'dark_metal_drive',
        type: 'AUTO',
        trigger: 'DRIVE_CHECK_REVEALED',
        zones: ['VC'],
        conditions: [{ type: 'REVEALED_CARD_CLAN', clan: 'Shadow Paladin' }],
        description:
          'AUTO [VC]: When this unit\'s drive check reveals a Shadow Paladin, this unit gets +2000 Power until end of that battle.',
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
    id: 'sp_g3_badhabh_caar',
    name: 'Dark Mage, Badhabh Caar',
    clan: 'Shadow Paladin',
    grade: 3,
    basePower: 9000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'badhabh_caar_top_call',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        description:
          'AUTO: When placed on VC or RC, reveal the top card of your deck. If it is a Shadow Paladin, call it to RC; otherwise shuffle your deck.',
        effects: [{ type: 'REVEAL_TOP_CALL_IF_CLAN', clan: 'Shadow Paladin' }],
      },
    ],
  },
  {
    id: 'sp_g3_gusion',
    name: 'Silver Spear Demon, Gusion',
    clan: 'Shadow Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'gusion_cb2',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description: 'ACT [VC/RC]: [Counter Blast 2] This unit gets +4000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'sp_g3_skull_face',
    name: 'Knight of Purgatory, Skull Face',
    clan: 'Shadow Paladin',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'skull_face_sc1',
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
        id: 'skull_face_megablast',
        type: 'AUTO',
        trigger: 'ATTACK_HIT',
        zones: ['VC', 'RC'],
        optional: true,
        costs: [
          { type: 'SOUL_BLAST', count: 8 },
          { type: 'COUNTER_BLAST', count: 5 },
        ],
        description:
          'AUTO [VC/RC]: [Soul Blast 8 & Counter Blast 5] When this unit\'s attack hits, retire all of your opponent\'s Rear-guards.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 5, all: true }],
      },
    ],
  },

  // ==========================================
  // DARK IRREGULARS — Complete Season 1 Set (BT01, BT03, BT05, S1 PR — 29 Cards)
  // ==========================================
  {
    id: 'di_g0_vermillion',
    name: 'Vermillion Gatekeeper',
    clan: 'Dark Irregulars',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'vermillion_ride_sc1',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'RODE_BY_CLAN', clan: 'Dark Irregulars' }],
        description:
          'AUTO [VC]: When another Dark Irregulars rides this unit, you may Soul Charge 1.',
        effects: [{ type: 'SOUL_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'di_g0_rock_the_wall',
    name: 'Rock the Wall',
    clan: 'Dark Irregulars',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'rock_the_wall_soul',
        type: 'AUTO',
        trigger: 'UNIT_PUT_TO_DROP_FROM_GC',
        zones: ['GC', 'DROP'],
        description:
          'AUTO: When this unit is put into the Drop Zone from GC, put this card into your Soul.',
        effects: [{ type: 'PUT_SELF_FROM_DROP_TO_SOUL' }],
      },
    ],
  },
  {
    id: 'di_g0_blitzritter',
    name: 'Blitzritter',
    clan: 'Dark Irregulars',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'di_g0_dark_queen',
    name: 'Dark Queen of Nightmareland',
    clan: 'Dark Irregulars',
    grade: 0,
    basePower: 4000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [
      {
        id: 'dark_queen_boost_hit',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT',
        zones: ['RC'],
        optional: true,
        description:
          'AUTO [RC]: When an attack hits during the battle that this unit boosted, you may Soul Charge 1. If you do, return this unit to your deck, and shuffle your deck.',
        effects: [{ type: 'SOUL_CHARGE', count: 1 }, { type: 'RETURN_SELF_TO_DECK' }],
      },
    ],
  },
  {
    id: 'di_g0_hades_puppet',
    name: 'Hades Puppet Master',
    clan: 'Dark Irregulars',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [],
  },
  {
    id: 'di_g0_cursed_doctor',
    name: 'Cursed Doctor',
    clan: 'Dark Irregulars',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'HEAL',
    abilities: [],
  },
  {
    id: 'di_g0_hysteric_shirley',
    name: 'Hysteric Shirley',
    clan: 'Dark Irregulars',
    grade: 0,
    basePower: 4000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [
      {
        id: 'shirley_soul_sc1',
        type: 'ACT',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Dark Irregulars' }],
        costs: [{ type: 'PUT_SELF_TO_SOUL' }],
        description:
          'ACT [RC]: [Put this unit into your soul] If you have a Dark Irregulars Vanguard, you may Soul Charge 1.',
        effects: [{ type: 'SOUL_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'di_g1_prisoner_beast',
    name: 'Prisoner Beast',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'di_g1_march_rabbit',
    name: 'March Rabbit of Nightmareland',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 6000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'BOOST',
    tags: ['SENTINEL'],
    abilities: [
      {
        id: 'march_rabbit_pg',
        type: 'AUTO',
        trigger: 'UNIT_PLACED_ON_GC',
        zones: ['GC'],
        optional: true,
        conditions: [{ type: 'ATTACKED_UNIT_IS_CLAN', clan: 'Dark Irregulars' }],
        description: 'Sentinel: [Discard 1 Dark Irregulars] When placed on GC, nullify the attack.',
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
    id: 'di_g1_doreen',
    name: 'Doreen the Thruster',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'doreen_soul_buff',
        type: 'AUTO',
        trigger: 'CARD_PUT_TO_SOUL',
        zones: ['RC'],
        conditions: [
          { type: 'IS_YOUR_TURN' },
          { type: 'IN_PHASE', phase: 'MAIN' },
          { type: 'VG_CLAN', clan: 'Dark Irregulars' },
        ],
        description:
          'AUTO [RC]: During your Main Phase, when a card is put into your Soul, if you have a Dark Irregulars Vanguard, this unit gets +3000 Power until end of turn.',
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
    id: 'di_g1_alluring_succubus',
    name: 'Alluring Succubus',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'alluring_succubus_sc1',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Dark Irregulars' }],
        description:
          'AUTO: When this unit is placed on VC or RC, if you have a Dark Irregulars Vanguard, you may Soul Charge 1.',
        effects: [{ type: 'SOUL_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'di_g1_bloody_calf',
    name: 'Bloody Calf',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'bloody_calf_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Dark Irregulars' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO: [Counter Blast 2] When placed on VC or RC, if you have a Dark Irregulars Vanguard, retire 1 opponent Grade 1 or less Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, maxGrade: 1 }],
      },
    ],
  },
  {
    id: 'di_g1_poet_amon',
    name: 'Poet of Darkness, Amon',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'poet_amon_soul6',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [
          { type: 'IS_YOUR_TURN' },
          { type: 'SOUL_CLAN_AT_LEAST', clan: 'Dark Irregulars', count: 6 },
        ],
        description:
          'CONT [VC/RC]: During your turn, if you have 6 or more Dark Irregulars in your Soul, this unit gets +3000 Power.',
        contModifiers: [{ stat: 'POWER', value: 3000 }],
      },
    ],
  },
  {
    id: 'di_g1_nightmare_baby',
    name: 'Nightmare Baby',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'nightmare_baby_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'BOOSTED_UNIT_EXACT_NAME', cardName: 'Blue Dust' }],
        description:
          'AUTO [RC]: When this unit boosts "Blue Dust", the boosted unit gets +4000 Power until end of that battle.',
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
    id: 'di_g1_devil_child',
    name: 'Devil Child',
    clan: 'Dark Irregulars',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'devil_child_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [
          { type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Dark Irregulars', isVanguard: true },
          { type: 'SOUL_CLAN_AT_LEAST', clan: 'Dark Irregulars', count: 6 },
        ],
        description:
          'AUTO [RC]: When this unit boosts a Dark Irregulars Vanguard, if you have 6 or more Dark Irregulars in your Soul, the boosted unit gets +4000 Power until end of that battle.',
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
    id: 'di_g2_werwolf_sieger',
    name: 'Werwolf Sieger',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [],
  },
  {
    id: 'di_g2_gwynn',
    name: 'Gwynn the Ripper',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'gwynn_retire',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Dark Irregulars' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO: [Counter Blast 2] When placed on VC or RC, if you have a Dark Irregulars Vanguard, retire 1 opponent Grade 2 or less Rear-guard.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 1, maxGrade: 2 }],
      },
    ],
  },
  {
    id: 'di_g2_saraqael',
    name: 'Imprisoned Fallen Angel, Saraqael',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 11000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'saraqael_restraint',
        type: 'CONT',
        zones: ['VC', 'RC'],
        description: 'CONT [VC/RC]: Restraint (This unit cannot attack.)',
        contModifiers: [{ stat: 'RESTRAINT', value: true }],
      },
      {
        id: 'saraqael_unrestrain',
        type: 'ACT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'HAS_RESTRAINT' }],
        costs: [{ type: 'SOUL_BLAST', count: 3 }],
        description:
          'ACT [VC/RC]: [Soul Blast 3] This unit loses "Restraint" until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'REMOVE_RESTRAINT',
            value: true,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
      {
        id: 'saraqael_boosted',
        type: 'AUTO',
        trigger: 'UNIT_BOOSTED',
        zones: ['VC'],
        conditions: [{ type: 'BOOSTER_IS_CLAN', clan: 'Dark Irregulars' }],
        description:
          'AUTO [VC]: When this unit is boosted by a Dark Irregulars, this unit gets +5000 Power until end of that battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 5000,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'di_g2_aspiration_amon',
    name: 'Demon of Aspiration, Amon',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'aspiration_amon_soul6',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [
          { type: 'IS_YOUR_TURN' },
          { type: 'SOUL_CLAN_AT_LEAST', clan: 'Dark Irregulars', count: 6 },
        ],
        description:
          'CONT [VC/RC]: During your turn, if you have 6 or more Dark Irregulars in your Soul, this unit gets +3000 Power.',
        contModifiers: [{ stat: 'POWER', value: 3000 }],
      },
    ],
  },
  {
    id: 'di_g2_decadent_succubus',
    name: 'Decadent Succubus',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'decadent_succubus_sc1',
        type: 'AUTO',
        trigger: 'OTHER_ALLY_PLACED_ON_RC',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'PLACED_UNIT_IS_CLAN', clan: 'Dark Irregulars' }],
        description:
          'AUTO [VC]: When another of your Dark Irregulars is placed on RC, you may Soul Charge 1.',
        effects: [{ type: 'SOUL_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'di_g2_blue_dust',
    name: 'Blue Dust',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'blue_dust_hit_sc1',
        type: 'AUTO',
        trigger: 'ATTACK_HIT',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Dark Irregulars' }],
        description:
          'AUTO [VC/RC]: When this unit\'s attack hits, if you have a Dark Irregulars Vanguard, you may Soul Charge 1.',
        effects: [{ type: 'SOUL_CHARGE', count: 1 }],
      },
    ],
  },
  {
    id: 'di_g2_dark_soul_conductor',
    name: 'Dark Soul Conductor',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'dark_soul_conductor_sc2',
        type: 'AUTO',
        trigger: 'UNIT_PUT_TO_DROP_FROM_GC',
        zones: ['GC', 'DROP'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Dark Irregulars' }],
        description:
          'AUTO: When this unit is put into the Drop Zone from GC, if you have a Dark Irregulars Vanguard, you may Soul Charge 2.',
        effects: [{ type: 'SOUL_CHARGE', count: 2 }],
      },
    ],
  },
  {
    id: 'di_g2_knowledge_drunkard',
    name: 'Knowledge Drunkard',
    clan: 'Dark Irregulars',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'knowledge_drunkard_draw',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['VC', 'RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Dark Irregulars' }],
        costs: [{ type: 'PUT_HAND_TO_SOUL', count: 1 }],
        description:
          'AUTO [VC/RC]: [Put 1 card from your hand into your soul] When this unit\'s attack hits a Vanguard, if you have a Dark Irregulars Vanguard, draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'di_g3_stil_vampir',
    name: 'Stil Vampir',
    clan: 'Dark Irregulars',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'stil_vampir_sc1',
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
        id: 'stil_vampir_megablast',
        type: 'ACT',
        zones: ['VC', 'RC'],
        costs: [
          { type: 'SOUL_BLAST', count: 8 },
          { type: 'COUNTER_BLAST', count: 5 },
        ],
        description:
          'ACT [VC/RC]: [Soul Blast 8 & Counter Blast 5] Choose one of your opponent\'s Rear-guards, put it on your opponent\'s VC, and at the beginning of the End Phase your opponent chooses a card from their Soul and rides it.',
        effects: [{ type: 'STIL_VAMPIR_SWAP' }],
      },
    ],
  },
  {
    id: 'di_g3_amon',
    name: 'Demon World Marquis, Amon',
    clan: 'Dark Irregulars',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'amon_soul_power',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'IS_YOUR_TURN' }],
        description:
          'CONT [VC]: During your turn, this unit gets +1000 Power for each Dark Irregulars in your Soul.',
        contModifiers: [{ stat: 'POWER_PER_SOUL_CLAN', value: 1000 }],
      },
      {
        id: 'amon_retire',
        type: 'ACT',
        zones: ['VC'],
        costs: [
          { type: 'COUNTER_BLAST', count: 1 },
          { type: 'PUT_ALLY_RG_TO_SOUL', count: 1, clan: 'Dark Irregulars' },
        ],
        description:
          'ACT [VC]: [Counter Blast 1 & Put 1 of your Dark Irregulars Rear-guards into your soul] Your opponent chooses one of their Rear-guards and retires it.',
        effects: [{ type: 'OPPONENT_RETIRE_OWN_RG', count: 1 }],
      },
    ],
  },
  {
    id: 'di_g3_edel_rose',
    name: 'Edel Rose',
    clan: 'Dark Irregulars',
    grade: 3,
    basePower: 9000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'edel_rose_sieger_soul',
        type: 'ACT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Werwolf Sieger' }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'ACT [VC]: [Counter Blast 2] If "Werwolf Sieger" is in your Soul, +5000 Power and +1 Critical until end of turn.',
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
        id: 'edel_rose_hand_search',
        type: 'ACT',
        zones: ['HAND'],
        costs: [{ type: 'RETURN_SELF_FROM_HAND_TO_DECK' }],
        description:
          'ACT [Hand]: [Reveal this card and put it on top of your deck] Search your deck for up to one "Werwolf Sieger", put it into your hand, and shuffle your deck.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Werwolf Sieger' }],
      },
    ],
  },
  {
    id: 'di_g3_demon_eater',
    name: 'Demon Eater',
    clan: 'Dark Irregulars',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'demon_eater_sc1',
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
        id: 'demon_eater_megablast',
        type: 'AUTO',
        trigger: 'ATTACK_HIT',
        zones: ['VC', 'RC'],
        optional: true,
        costs: [
          { type: 'SOUL_BLAST', count: 8 },
          { type: 'COUNTER_BLAST', count: 5 },
        ],
        description:
          'AUTO [VC/RC]: [Soul Blast 8 & Counter Blast 5] When this unit\'s attack hits, retire all of your opponent\'s Rear-guards.',
        effects: [{ type: 'RETIRE_OPPONENT_RG', count: 5, all: true }],
      },
    ],
  },
  {
    id: 'di_g3_beelzebub',
    name: 'King of Diptera, Beelzebub',
    clan: 'Dark Irregulars',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'beelzebub_soul8',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CLAN_AT_LEAST', clan: 'Dark Irregulars', count: 8 }],
        description:
          'CONT [VC]: If you have 8 or more Dark Irregulars in your Soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'beelzebub_buff',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'SOUL_CLAN_AT_LEAST', clan: 'Dark Irregulars', count: 6 }],
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO [VC]: [Counter Blast 2] When this unit attacks, if you have 6 or more Dark Irregulars in your Soul, choose up to two of your Dark Irregulars Rear-guards, and they get +3000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 2,
            clan: 'Dark Irregulars',
            stat: 'POWER',
            value: 3000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'di_g3_death_anchor',
    name: 'No Life King, Death Anchor',
    clan: 'Dark Irregulars',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'death_anchor_soul8',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CLAN_AT_LEAST', clan: 'Dark Irregulars', count: 8 }],
        description:
          'CONT [VC]: If you have 8 or more Dark Irregulars in your Soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'death_anchor_sc1',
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
        id: 'death_anchor_damage_soul',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC'],
        optional: true,
        costs: [{ type: 'PUT_FACEUP_DAMAGE_TO_SOUL', count: 5, clan: 'Dark Irregulars' }],
        description:
          'AUTO [VC]: [Put 5 face-up Dark Irregulars from your Damage Zone into your soul] When this unit attacks, +10000 Power and +1 Critical until end of turn, and at the beginning of the End Phase put 5 cards from the top of your deck into your Damage Zone.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'POWER',
            value: 10000,
            duration: 'UNTIL_END_OF_TURN',
          },
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'CRITICAL',
            value: 1,
            duration: 'UNTIL_END_OF_TURN',
          },
          { type: 'SCHEDULE_END_OF_TURN_DAMAGE', count: 5 },
        ],
      },
    ],
  },

  // ==========================================
  // DIMENSION POLICE — Complete Season 1 Set (BT03, BT04, BT05, S1 PR — 27 Cards)
  // ==========================================
  {
    id: 'dp_g0_enigman_flow',
    name: 'Enigman Flow',
    clan: 'Dimension Police',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'enigman_flow_search',
        type: 'AUTO',
        trigger: 'CARD_RODE_OVER_SELF',
        zones: ['VC'],
        optional: true,
        conditions: [{ type: 'RODE_BY_NAME', cardName: 'Enigman Ripple' }],
        description:
          'AUTO: When "Enigman Ripple" rides this unit, search your deck for up to one "Enigman Wave", add it to your hand, and shuffle your deck.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Enigman Wave' }],
      },
    ],
  },
  {
    id: 'dp_g0_workerpod_saturday',
    name: 'Workerpod, Saturday',
    clan: 'Dimension Police',
    grade: 0,
    basePower: 6000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'dp_g0_justice_cobalt',
    name: 'Justice Cobalt',
    clan: 'Dimension Police',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'CRITICAL',
    abilities: [],
  },
  {
    id: 'dp_g0_army_penguin',
    name: 'Army Penguin',
    clan: 'Dimension Police',
    grade: 0,
    basePower: 5000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'DRAW',
    abilities: [],
  },
  {
    id: 'dp_g0_cosmo_fang',
    name: 'Cosmo Fang',
    clan: 'Dimension Police',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [],
  },
  {
    id: 'dp_g0_justice_rose',
    name: 'Justice Rose',
    clan: 'Dimension Police',
    grade: 0,
    basePower: 5000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'HEAL',
    abilities: [],
  },
  {
    id: 'dp_g0_guide_dolphin',
    name: 'Guide Dolphin',
    clan: 'Dimension Police',
    grade: 0,
    basePower: 4000,
    baseShield: 10000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    triggerType: 'STAND',
    abilities: [
      {
        id: 'guide_dolphin_soul_buff',
        type: 'ACT',
        zones: ['RC'],
        costs: [{ type: 'PUT_SELF_TO_SOUL' }],
        description:
          'ACT [RC]: [Put this unit into your soul] Choose up to one of your Dimension Police, and it gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Dimension Police',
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
    id: 'dp_g1_karenroid_daisy',
    name: 'Karenroid, Daisy',
    clan: 'Dimension Police',
    grade: 1,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [],
  },
  {
    id: 'dp_g1_diamond_ace',
    name: 'Diamond Ace',
    clan: 'Dimension Police',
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
        conditions: [{ type: 'ATTACKED_UNIT_IS_CLAN', clan: 'Dimension Police' }],
        description: 'Sentinel: [Discard 1 Dimension Police] When placed on GC, nullify the attack.',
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
    id: 'dp_g1_commander_laurel',
    name: 'Commander Laurel',
    clan: 'Dimension Police',
    grade: 1,
    basePower: 4000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'laurel_restand_vg',
        type: 'AUTO',
        trigger: 'ALLY_VG_ATTACK_HIT',
        zones: ['RC'],
        optional: true,
        conditions: [{ type: 'VG_CLAN', clan: 'Dimension Police' }],
        costs: [{ type: 'REST_ALLY_RGS', count: 4, clan: 'Dimension Police' }],
        description:
          'AUTO [RC]: [Rest 4 of your Dimension Police rear-guards] When your Dimension Police vanguard\'s attack hits, you may pay the cost. If you do, Stand your vanguard.',
        effects: [{ type: 'STAND_VANGUARD' }],
      },
    ],
  },
  {
    id: 'dp_g1_cosmo_roar',
    name: 'Cosmo Roar',
    clan: 'Dimension Police',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'cosmo_roar_buff',
        type: 'ACT',
        zones: ['RC'],
        conditions: [{ type: 'IS_STANDING' }],
        costs: [{ type: 'REST_SELF' }],
        description:
          'ACT [RC]: [Rest this unit] Choose another of your Dimension Police, and it gets +2000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Dimension Police',
            includeVanguard: true,
            excludeSelf: true,
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g1_enigman_ripple',
    name: 'Enigman Ripple',
    clan: 'Dimension Police',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'enigman_ripple_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Enigman Flow' }],
        description: 'CONT [VC]: If you have "Enigman Flow" in your soul, this unit gets +2000 Power.',
        contModifiers: [{ stat: 'POWER', value: 2000 }],
      },
      {
        id: 'enigman_ripple_search',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        optional: true,
        costs: [{ type: 'DISCARD_HAND', count: 1, sameClan: true, grade: 3 }],
        description:
          'AUTO: [Discard a Grade 3 Dimension Police] When placed on RC, search your deck for up to one "Enigman Storm", add it to your hand, and shuffle your deck.',
        effects: [{ type: 'SEARCH_DECK_TO_HAND', exactName: 'Enigman Storm' }],
      },
    ],
  },
  {
    id: 'dp_g1_glory_maker',
    name: 'Glory Maker',
    clan: 'Dimension Police',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'glory_maker_boost',
        type: 'AUTO',
        trigger: 'BOOST_DECLARED',
        zones: ['RC'],
        conditions: [
          { type: 'BOOSTED_UNIT_IS_CLAN', clan: 'Dimension Police', isVanguard: true },
          { type: 'DAMAGE_AT_LEAST', count: 4 },
        ],
        description:
          'AUTO [RC]: When this unit boosts a Dimension Police vanguard, if you have 4 or more cards in your Damage Zone, the boosted unit gets +4000 Power until end of battle.',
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
    id: 'dp_g1_magical_police_quilt',
    name: 'Magical Police Quilt',
    clan: 'Dimension Police',
    grade: 1,
    basePower: 6000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'quilt_filter',
        type: 'AUTO',
        trigger: 'BOOSTED_ATTACK_HIT',
        zones: ['RC'],
        optional: true,
        costs: [{ type: 'DISCARD_HAND', count: 1 }],
        description:
          'AUTO [RC]: [Discard 1 card] When an attack hits during the battle that this unit boosted, draw 1 card.',
        effects: [{ type: 'DRAW', count: 1 }],
      },
    ],
  },
  {
    id: 'dp_g1_enigship',
    name: 'Land Battle Support Type, Enigship',
    clan: 'Dimension Police',
    grade: 1,
    basePower: 7000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'BOOST',
    abilities: [
      {
        id: 'enigship_pump',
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
    id: 'dp_g2_masked_police_grander',
    name: 'Masked Police, Grander',
    clan: 'Dimension Police',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'grander_vg_buff',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['RC'],
        conditions: [{ type: 'VG_CLAN', clan: 'Dimension Police' }],
        description:
          'AUTO [RC]: When this unit attacks, if you have a Dimension Police vanguard, your vanguard gets +2000 Power until end of turn.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'VANGUARD',
            stat: 'POWER',
            value: 2000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g2_enigman_wave',
    name: 'Enigman Wave',
    clan: 'Dimension Police',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'enigman_wave_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Enigman Ripple' }],
        description: 'CONT [VC]: If you have "Enigman Ripple" in your soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'enigman_wave_atk_step',
        type: 'AUTO',
        trigger: 'ATTACK_STEP_BEGIN',
        zones: ['VC'],
        conditions: [{ type: 'SELF_POWER_AT_LEAST', power: 14000 }],
        description:
          'AUTO [VC]: At the beginning of your attack step, if this unit\'s Power is 14000 or greater, this unit gets "AUTO [VC]: When this unit\'s attack hits a vanguard, draw 1 card." until end of battle.',
        effects: [
          {
            type: 'GRANT_TEMP_ABILITY',
            duration: 'UNTIL_END_OF_BATTLE',
            ability: {
              id: 'enigman_wave_onhit_draw',
              type: 'AUTO',
              trigger: 'ATTACK_HIT_VG',
              zones: ['VC'],
              description: 'AUTO [VC]: When this unit\'s attack hits a vanguard, draw 1 card.',
              effects: [{ type: 'DRAW', count: 1 }],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g2_cosmo_beak',
    name: 'Cosmo Beak',
    clan: 'Dimension Police',
    grade: 2,
    basePower: 8000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'cosmo_beak_buff',
        type: 'AUTO',
        trigger: 'UNIT_PLACED',
        zones: ['RC'],
        optional: true,
        costs: [{ type: 'COUNTER_BLAST', count: 2 }],
        description:
          'AUTO: [Counter Blast 2] When placed on RC, choose another of your Dimension Police, and it gets +4000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Dimension Police',
            includeVanguard: true,
            excludeSelf: true,
            stat: 'POWER',
            value: 4000,
            duration: 'UNTIL_END_OF_TURN',
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g2_twin_order',
    name: 'Twin Order',
    clan: 'Dimension Police',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [],
  },
  {
    id: 'dp_g2_platinum_ace',
    name: 'Platinum Ace',
    clan: 'Dimension Police',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'platinum_ace_crit',
        type: 'AUTO',
        trigger: 'ATTACK_STEP_BEGIN',
        zones: ['VC'],
        conditions: [{ type: 'SELF_POWER_AT_LEAST', power: 13000 }],
        description:
          'AUTO [VC]: At the beginning of your attack step, if this unit\'s Power is 13000 or greater, this unit gets +1 Critical until end of battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'CRITICAL',
            value: 1,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g2_enigroid_comrade',
    name: 'Enigroid Comrade',
    clan: 'Dimension Police',
    grade: 2,
    basePower: 10000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'enigroid_comrade_penalty',
        type: 'CONT',
        zones: ['VC', 'RC'],
        conditions: [{ type: 'VG_NAME_NOT_IN', cardNames: ['Enigman Storm', 'Enigman Wave'] }],
        description:
          'CONT [VC/RC]: If you do not have "Enigman Storm" or "Enigman Wave" on VC, this unit gets -5000 Power.',
        contModifiers: [{ stat: 'POWER', value: -5000 }],
      },
      {
        id: 'enigroid_comrade_atk',
        type: 'AUTO',
        trigger: 'ATTACK_DECLARED',
        zones: ['VC', 'RC'],
        description: 'AUTO [VC/RC]: When this unit attacks, this unit gets +2000 Power until end of battle.',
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
    id: 'dp_g2_dailady',
    name: 'Super Dimensional Robo, Dailady',
    clan: 'Dimension Police',
    grade: 2,
    basePower: 9000,
    baseShield: 5000,
    baseCritical: 1,
    skillIcon: 'INTERCEPT',
    abilities: [
      {
        id: 'dailady_onhit_buff',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['RC'],
        description:
          'AUTO [RC]: When this unit\'s attack hits a vanguard, choose one of your Dimension Police, and it gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Dimension Police',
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
    id: 'dp_g3_daiyusha',
    name: 'Super Dimensional Robo, Daiyusha',
    clan: 'Dimension Police',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'daiyusha_crit',
        type: 'AUTO',
        trigger: 'ATTACK_STEP_BEGIN',
        zones: ['VC'],
        conditions: [{ type: 'SELF_POWER_AT_LEAST', power: 14000 }],
        description:
          'AUTO [VC]: At the beginning of your attack step, if this unit\'s Power is 14000 or greater, this unit gets +1 Critical until end of battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'CRITICAL',
            value: 1,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g3_enigman_storm',
    name: 'Enigman Storm',
    clan: 'Dimension Police',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'enigman_storm_cont',
        type: 'CONT',
        zones: ['VC'],
        conditions: [{ type: 'SOUL_CONTAINS_NAME', cardName: 'Enigman Wave' }],
        description: 'CONT [VC]: If you have "Enigman Wave" in your soul, this unit gets +1000 Power.',
        contModifiers: [{ stat: 'POWER', value: 1000 }],
      },
      {
        id: 'enigman_storm_crit',
        type: 'AUTO',
        trigger: 'ATTACK_STEP_BEGIN',
        zones: ['VC'],
        conditions: [{ type: 'SELF_POWER_AT_LEAST', power: 15000 }],
        description:
          'AUTO [VC]: At the beginning of your attack step, if this unit\'s Power is 15000 or greater, this unit gets +1 Critical until end of battle.',
        effects: [
          {
            type: 'ADD_MODIFIER',
            target: 'SELF',
            stat: 'CRITICAL',
            value: 1,
            duration: 'UNTIL_END_OF_BATTLE',
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g3_enigman_rain',
    name: 'Enigman Rain',
    clan: 'Dimension Police',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'enigman_rain_atk_step',
        type: 'AUTO',
        trigger: 'ATTACK_STEP_BEGIN',
        zones: ['VC'],
        conditions: [{ type: 'SELF_POWER_AT_LEAST', power: 12000 }],
        description:
          'AUTO [VC]: At the beginning of your attack step, if this unit\'s Power is 12000 or greater, this unit gets "AUTO [VC]: When this unit\'s attack hits a vanguard, choose one of your rear-guards, and Stand it." until end of battle.',
        effects: [
          {
            type: 'GRANT_TEMP_ABILITY',
            duration: 'UNTIL_END_OF_BATTLE',
            ability: {
              id: 'enigman_rain_onhit_stand',
              type: 'AUTO',
              trigger: 'ATTACK_HIT_VG',
              zones: ['VC'],
              description: 'AUTO [VC]: When this unit\'s attack hits a vanguard, choose one of your rear-guards, and Stand it.',
              effects: [{ type: 'STAND_ALLY_RG', count: 1 }],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'dp_g3_enigman_shine',
    name: 'Enigman Shine',
    clan: 'Dimension Police',
    grade: 3,
    basePower: 9000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'enigman_shine_onhit_buff',
        type: 'AUTO',
        trigger: 'ATTACK_HIT_VG',
        zones: ['VC', 'RC'],
        description:
          'AUTO [VC/RC]: When this unit\'s attack hits a vanguard, choose one of your Dimension Police, and it gets +3000 Power until end of turn.',
        effects: [
          {
            type: 'BUFF_ALLY_RGS',
            maxCount: 1,
            clan: 'Dimension Police',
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
    id: 'dp_g3_miracle_beauty',
    name: 'Miracle Beauty',
    clan: 'Dimension Police',
    grade: 3,
    basePower: 10000,
    baseShield: 0,
    baseCritical: 1,
    skillIcon: 'TWIN_DRIVE',
    abilities: [
      {
        id: 'miracle_beauty_stand_col',
        type: 'AUTO',
        trigger: 'UNIT_STOOD',
        zones: ['RC'],
        conditions: [
          { type: 'IN_PHASE', phase: 'BATTLE' },
          { type: 'IS_YOUR_TURN' },
          { type: 'VG_CLAN', clan: 'Dimension Police' },
        ],
        description:
          'AUTO [RC]: During your battle phase, when this unit becomes Stand, if you have a Dimension Police vanguard, choose another of your rear-guards in the same column as this unit, and Stand it.',
        effects: [{ type: 'STAND_SAME_COLUMN_RG' }],
      },
    ],
  },
];

const ALL_CARDS: CardDefinition[] = [
  ...CARDS,
  ...ROYAL_PALADIN_EXPANSION_CARDS,
  ...KAGERO_EXPANSION_CARDS,
  ...ORACLE_THINK_TANK_CARDS,
  ...NOVA_GRAPPLER_CARDS,
  ...GRANBLUE_CARDS,
  ...SPIKE_BROTHERS_CARDS,
  ...TACHIKAZE_CARDS,
  ...PALE_MOON_CARDS,
  ...BERMUDA_TRIANGLE_CARDS,
  ...MEGACOLONY_CARDS,
  ...MURAKUMO_CARDS,
  ...NEO_NECTAR_CARDS,
  ...NUBATAMA_AND_GREAT_NATURE_CARDS,
];

export const CARD_REGISTRY: Record<string, CardDefinition> = Object.fromEntries(
  ALL_CARDS.map((c) => [c.id, c])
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
  sp_g0_fullbau: 'High Beast',
  sp_g0_zappbau: 'High Beast',
  sp_g0_phantom_bringer: 'Demon',
  sp_g0_grim_reaper: 'Demon',
  sp_g0_death_feather: 'High Beast',
  sp_g0_abyss_freezer: 'Angel',
  sp_g0_darkside_trumpeter: 'Angel',
  sp_g0_abyss_healer: 'Angel',
  sp_g1_charon: 'Giant',
  sp_g1_mac_lir: 'Human',
  sp_g1_blaster_javelin: 'Human',
  sp_g1_gururubau: 'High Beast',
  sp_g1_doranbau: 'High Beast',
  sp_g1_arianrhod: 'Elf',
  sp_g1_apocalypse_bat: 'Ghost',
  sp_g1_nightmare_painter: 'Sylph',
  sp_g2_blaster_dark: 'Human',
  sp_g2_rugos: 'Human',
  sp_g2_macha: 'Human',
  sp_g2_nemain: 'Elf',
  sp_g2_cursed_lancer: 'Human',
  sp_g2_fatalita: 'Golem',
  sp_g2_donnerschlag: 'Golem',
  sp_g2_vaha: 'Elf',
  sp_g2_masquerade: 'Human',
  sp_g3_pbd: 'Abyss Dragon',
  sp_g3_pbo: 'Abyss Dragon',
  sp_g3_dark_metal: 'Abyss Dragon',
  sp_g3_badhabh_caar: 'Elf',
  sp_g3_gusion: 'Demon',
  sp_g3_skull_face: 'Human',
  di_g0_vermillion: 'Demon',
  di_g0_rock_the_wall: 'Ogre',
  di_g0_blitzritter: 'Elf',
  di_g0_dark_queen: 'Human',
  di_g0_hades_puppet: 'Ghost',
  di_g0_cursed_doctor: 'Human',
  di_g0_hysteric_shirley: 'Human',
  di_g1_prisoner_beast: 'Chimera',
  di_g1_march_rabbit: 'Warbeast',
  di_g1_doreen: 'Elf',
  di_g1_alluring_succubus: 'Succubus',
  di_g1_bloody_calf: 'Elf',
  di_g1_poet_amon: 'Demon',
  di_g1_nightmare_baby: 'Demon',
  di_g1_devil_child: 'Demon',
  di_g2_werwolf_sieger: 'Warbeast',
  di_g2_gwynn: 'Elf',
  di_g2_saraqael: 'Angel',
  di_g2_aspiration_amon: 'Demon',
  di_g2_decadent_succubus: 'Succubus',
  di_g2_blue_dust: 'Human',
  di_g2_dark_soul_conductor: 'Elf',
  di_g2_knowledge_drunkard: 'Demon',
  di_g3_stil_vampir: 'Vampire',
  di_g3_amon: 'Demon',
  di_g3_edel_rose: 'Vampire',
  di_g3_demon_eater: 'Elf',
  di_g3_beelzebub: 'Demon',
  di_g3_death_anchor: 'Ghost',
  dp_g0_enigman_flow: 'Alien',
  dp_g0_workerpod_saturday: 'Workeroid',
  dp_g0_justice_cobalt: 'Alien',
  dp_g0_army_penguin: 'Workeroid',
  dp_g0_cosmo_fang: 'Battleroid',
  dp_g0_justice_rose: 'Alien',
  dp_g0_guide_dolphin: 'High Beast',
  dp_g1_karenroid_daisy: 'Battleroid',
  dp_g1_diamond_ace: 'Alien',
  dp_g1_commander_laurel: 'Alien',
  dp_g1_cosmo_roar: 'Battleroid',
  dp_g1_enigman_ripple: 'Alien',
  dp_g1_glory_maker: 'Alien',
  dp_g1_magical_police_quilt: 'Human',
  dp_g1_enigship: 'Battleroid',
  dp_g2_masked_police_grander: 'Human',
  dp_g2_enigman_wave: 'Alien',
  dp_g2_cosmo_beak: 'Battleroid',
  dp_g2_twin_order: 'Battleroid',
  dp_g2_platinum_ace: 'Alien',
  dp_g2_enigroid_comrade: 'Battleroid',
  dp_g2_dailady: 'Battleroid',
  dp_g3_daiyusha: 'Battleroid',
  dp_g3_enigman_storm: 'Alien',
  dp_g3_enigman_rain: 'Alien',
  dp_g3_enigman_shine: 'Alien',
  dp_g3_miracle_beauty: 'Alien',
};

for (const id of Object.keys(CARD_REGISTRY)) {
  if (!CARD_REGISTRY[id].imageUrl) {
    CARD_REGISTRY[id].imageUrl = `cards/non-cutouts/${id}.webp`;
  }
  if (CARD_RACES[id]) {
    CARD_REGISTRY[id].race = CARD_RACES[id];
  }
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

export function getPhantomBlasterOverlordDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'sp_g0_fullbau',
    deck: [
      ...repeat('sp_g0_grim_reaper', 4), // 4 Crit
      ...repeat('sp_g0_death_feather', 4), // 4 Crit
      ...repeat('sp_g0_abyss_freezer', 4), // 4 Draw
      ...repeat('sp_g0_abyss_healer', 4), // 4 Heal
      ...repeat('sp_g1_mac_lir', 4), // 4 PG
      ...repeat('sp_g1_blaster_javelin', 4), // 4 Blaster Javelin
      ...repeat('sp_g1_charon', 4), // 4 Charon
      ...repeat('sp_g1_nightmare_painter', 2), // 2 Nightmare Painter
      ...repeat('sp_g2_blaster_dark', 4), // 4 Blaster Dark
      ...repeat('sp_g2_masquerade', 4), // 4 Masquerade
      ...repeat('sp_g2_nemain', 3), // 3 Skull Witch, Nemain
      ...repeat('sp_g3_pbo', 4), // 4 Phantom Blaster Overlord
      ...repeat('sp_g3_pbd', 4), // 4 Phantom Blaster Dragon
    ],
  };
}

export function getPhantomBlasterDragonDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'sp_g0_fullbau',
    deck: [
      ...repeat('sp_g0_grim_reaper', 4), // 4 Crit
      ...repeat('sp_g0_death_feather', 4), // 4 Crit
      ...repeat('sp_g0_abyss_freezer', 4), // 4 Draw
      ...repeat('sp_g0_abyss_healer', 4), // 4 Heal
      ...repeat('sp_g1_mac_lir', 4), // 4 PG
      ...repeat('sp_g1_blaster_javelin', 4), // 4 Blaster Javelin
      ...repeat('sp_g1_doranbau', 3), // 3 Doranbau
      ...repeat('sp_g1_apocalypse_bat', 3), // 3 Apocalypse Bat
      ...repeat('sp_g2_blaster_dark', 4), // 4 Blaster Dark
      ...repeat('sp_g2_macha', 4), // 4 Darkness Maiden, Macha
      ...repeat('sp_g2_donnerschlag', 3), // 3 DonnerSchlag
      ...repeat('sp_g3_pbd', 4), // 4 Phantom Blaster Dragon
      ...repeat('sp_g3_badhabh_caar', 4), // 4 Badhabh Caar
    ],
  };
}

export function getDarkMetalBeatdownDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'sp_g0_zappbau',
    deck: [
      ...repeat('sp_g0_grim_reaper', 4), // 4 Crit
      ...repeat('sp_g0_darkside_trumpeter', 4), // 4 Stand
      ...repeat('sp_g0_abyss_freezer', 4), // 4 Draw
      ...repeat('sp_g0_abyss_healer', 4), // 4 Heal
      ...repeat('sp_g1_mac_lir', 4), // 4 PG
      ...repeat('sp_g1_charon', 4), // 4 Charon
      ...repeat('sp_g1_gururubau', 4), // 4 Gururubau
      ...repeat('sp_g1_arianrhod', 2), // 2 Arianrhod
      ...repeat('sp_g2_rugos', 4), // 4 Rugos
      ...repeat('sp_g2_cursed_lancer', 4), // 4 Cursed Lancer
      ...repeat('sp_g2_fatalita', 3), // 3 Fatalita
      ...repeat('sp_g3_dark_metal', 4), // 4 Dark Metal Dragon
      ...repeat('sp_g3_gusion', 4), // 4 Silver Spear Demon, Gusion
    ],
  };
}

export function getSkullFaceMegablastDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'sp_g0_phantom_bringer',
    deck: [
      ...repeat('sp_g0_grim_reaper', 4), // 4 Crit
      ...repeat('sp_g0_death_feather', 4), // 4 Crit
      ...repeat('sp_g0_abyss_freezer', 4), // 4 Draw
      ...repeat('sp_g0_abyss_healer', 4), // 4 Heal
      ...repeat('sp_g1_mac_lir', 4), // 4 PG
      ...repeat('sp_g1_nightmare_painter', 4), // 4 Nightmare Painter
      ...repeat('sp_g1_charon', 4), // 4 Charon
      ...repeat('sp_g1_arianrhod', 2), // 2 Arianrhod
      ...repeat('sp_g2_vaha', 4), // 4 Moonlight Witch, Vaha
      ...repeat('sp_g2_cursed_lancer', 4), // 4 Cursed Lancer
      ...repeat('sp_g2_nemain', 3), // 3 Nemain
      ...repeat('sp_g3_skull_face', 4), // 4 Knight of Purgatory, Skull Face
      ...repeat('sp_g3_pbo', 4), // 4 Phantom Blaster Overlord
    ],
  };
}

export function getAmonDarkIrregularsDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'di_g0_vermillion',
    deck: [
      ...repeat('di_g0_blitzritter', 4), // 4 Crit
      ...repeat('di_g0_dark_queen', 4), // 4 Stand
      ...repeat('di_g0_hysteric_shirley', 4), // 4 Draw
      ...repeat('di_g0_cursed_doctor', 4), // 4 Heal
      ...repeat('di_g1_march_rabbit', 4), // 4 PG
      ...repeat('di_g1_doreen', 4), // 4 Doreen the Thruster
      ...repeat('di_g1_alluring_succubus', 4), // 4 Alluring Succubus
      ...repeat('di_g1_poet_amon', 2), // 2 Poet of Darkness, Amon
      ...repeat('di_g2_gwynn', 4), // 4 Gwynn the Ripper
      ...repeat('di_g2_aspiration_amon', 4), // 4 Demon of Aspiration, Amon
      ...repeat('di_g2_decadent_succubus', 3), // 3 Decadent Succubus
      ...repeat('di_g3_amon', 4), // 4 Demon World Marquis, Amon
      ...repeat('di_g3_beelzebub', 4), // 4 King of Diptera, Beelzebub
    ],
  };
}

export function getStilVampirEdelRoseDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'di_g0_vermillion',
    deck: [
      ...repeat('di_g0_blitzritter', 4), // 4 Crit
      ...repeat('di_g0_dark_queen', 4), // 4 Stand
      ...repeat('di_g0_hysteric_shirley', 4), // 4 Draw
      ...repeat('di_g0_cursed_doctor', 4), // 4 Heal
      ...repeat('di_g1_march_rabbit', 4), // 4 PG
      ...repeat('di_g1_doreen', 4), // 4 Doreen
      ...repeat('di_g1_prisoner_beast', 3), // 3 Prisoner Beast
      ...repeat('di_g1_alluring_succubus', 3), // 3 Alluring Succubus
      ...repeat('di_g2_werwolf_sieger', 4), // 4 Werwolf Sieger
      ...repeat('di_g2_dark_soul_conductor', 4), // 4 Dark Soul Conductor
      ...repeat('di_g2_gwynn', 3), // 3 Gwynn the Ripper
      ...repeat('di_g3_stil_vampir', 4), // 4 Stil Vampir
      ...repeat('di_g3_edel_rose', 4), // 4 Edel Rose
    ],
  };
}

export function getBeelzebubSoulDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'di_g0_rock_the_wall',
    deck: [
      ...repeat('di_g0_blitzritter', 4), // 4 Crit
      ...repeat('di_g0_hades_puppet', 4), // 4 Stand
      ...repeat('di_g0_hysteric_shirley', 4), // 4 Draw
      ...repeat('di_g0_cursed_doctor', 4), // 4 Heal
      ...repeat('di_g1_march_rabbit', 4), // 4 PG
      ...repeat('di_g1_devil_child', 4), // 4 Devil Child
      ...repeat('di_g1_nightmare_baby', 3), // 3 Nightmare Baby
      ...repeat('di_g1_bloody_calf', 3), // 3 Bloody Calf
      ...repeat('di_g2_blue_dust', 4), // 4 Blue Dust
      ...repeat('di_g2_knowledge_drunkard', 4), // 4 Knowledge Drunkard
      ...repeat('di_g2_saraqael', 3), // 3 Imprisoned Fallen Angel, Saraqael
      ...repeat('di_g3_beelzebub', 4), // 4 King of Diptera, Beelzebub
      ...repeat('di_g3_demon_eater', 4), // 4 Demon Eater
    ],
  };
}

export function getDeathAnchorDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'di_g0_vermillion',
    deck: [
      ...repeat('di_g0_blitzritter', 4), // 4 Crit
      ...repeat('di_g0_dark_queen', 4), // 4 Stand
      ...repeat('di_g0_hysteric_shirley', 4), // 4 Draw
      ...repeat('di_g0_cursed_doctor', 4), // 4 Heal
      ...repeat('di_g1_march_rabbit', 4), // 4 PG
      ...repeat('di_g1_doreen', 4), // 4 Doreen
      ...repeat('di_g1_devil_child', 3), // 3 Devil Child
      ...repeat('di_g1_alluring_succubus', 3), // 3 Alluring Succubus
      ...repeat('di_g2_dark_soul_conductor', 4), // 4 Dark Soul Conductor
      ...repeat('di_g2_aspiration_amon', 4), // 4 Demon of Aspiration, Amon
      ...repeat('di_g2_decadent_succubus', 3), // 3 Decadent Succubus
      ...repeat('di_g3_death_anchor', 4), // 4 No Life King, Death Anchor
      ...repeat('di_g3_amon', 4), // 4 Demon World Marquis, Amon
    ],
  };
}

export function getEnigmanStormDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'dp_g0_enigman_flow',
    deck: [
      ...repeat('dp_g0_justice_cobalt', 4), // 4 Crit
      ...repeat('dp_g0_guide_dolphin', 4), // 4 Stand (+3000 soul buff)
      ...repeat('dp_g0_army_penguin', 4), // 4 Draw
      ...repeat('dp_g0_justice_rose', 4), // 4 Heal
      ...repeat('dp_g1_diamond_ace', 4), // 4 PG
      ...repeat('dp_g1_enigman_ripple', 4), // 4 Enigman Ripple
      ...repeat('dp_g1_cosmo_roar', 3), // 3 Cosmo Roar
      ...repeat('dp_g1_commander_laurel', 3), // 3 Commander Laurel
      ...repeat('dp_g2_enigman_wave', 4), // 4 Enigman Wave
      ...repeat('dp_g2_enigroid_comrade', 4), // 4 Enigroid Comrade
      ...repeat('dp_g2_cosmo_beak', 3), // 3 Cosmo Beak
      ...repeat('dp_g3_enigman_storm', 4), // 4 Enigman Storm
      ...repeat('dp_g3_enigman_rain', 4), // 4 Enigman Rain
    ],
  };
}

export function getDaiyushaJusticeDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'dp_g0_workerpod_saturday',
    deck: [
      ...repeat('dp_g0_justice_cobalt', 4), // 4 Crit
      ...repeat('dp_g0_guide_dolphin', 4), // 4 Stand
      ...repeat('dp_g0_army_penguin', 4), // 4 Draw
      ...repeat('dp_g0_justice_rose', 4), // 4 Heal
      ...repeat('dp_g1_diamond_ace', 4), // 4 PG
      ...repeat('dp_g1_karenroid_daisy', 4), // 4 Karenroid, Daisy
      ...repeat('dp_g1_glory_maker', 3), // 3 Glory Maker
      ...repeat('dp_g1_commander_laurel', 3), // 3 Commander Laurel
      ...repeat('dp_g2_dailady', 4), // 4 Super Dimensional Robo, Dailady
      ...repeat('dp_g2_masked_police_grander', 4), // 4 Masked Police, Grander
      ...repeat('dp_g2_cosmo_beak', 3), // 3 Cosmo Beak
      ...repeat('dp_g3_daiyusha', 4), // 4 Super Dimensional Robo, Daiyusha
      ...repeat('dp_g3_enigman_shine', 4), // 4 Enigman Shine
    ],
  };
}

export function getMiracleBeautyStandDeck(): { starter: string; deck: string[] } {
  // 16 triggers + 14 G1 + 11 G2 + 8 G3 = 49 + 1 starter = 50 cards
  return {
    starter: 'dp_g0_workerpod_saturday',
    deck: [
      ...repeat('dp_g0_guide_dolphin', 4), // 4 Stand
      ...repeat('dp_g0_cosmo_fang', 4), // 4 Stand
      ...repeat('dp_g0_army_penguin', 4), // 4 Draw
      ...repeat('dp_g0_justice_rose', 4), // 4 Heal
      ...repeat('dp_g1_diamond_ace', 4), // 4 PG
      ...repeat('dp_g1_cosmo_roar', 4), // 4 Cosmo Roar
      ...repeat('dp_g1_magical_police_quilt', 3), // 3 Magical Police Quilt
      ...repeat('dp_g1_enigship', 3), // 3 Land Battle Support Type, Enigship
      ...repeat('dp_g2_twin_order', 4), // 4 Twin Order
      ...repeat('dp_g2_platinum_ace', 4), // 4 Platinum Ace
      ...repeat('dp_g2_dailady', 3), // 3 Super Dimensional Robo, Dailady
      ...repeat('dp_g3_miracle_beauty', 4), // 4 Miracle Beauty
      ...repeat('dp_g3_enigman_rain', 4), // 4 Enigman Rain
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
  {
    id: 'sp_pbo_crossride',
    name: 'Phantom Blaster Overlord',
    clan: 'Shadow Paladin',
    coverCardId: 'sp_g3_pbo',
    subtitle: 'Phantom Blaster Overlord • Crossride',
    getDeck: getPhantomBlasterOverlordDeck,
  },
  {
    id: 'sp_pbd_chain',
    name: 'Phantom Blaster Dragon',
    clan: 'Shadow Paladin',
    coverCardId: 'sp_g3_pbd',
    subtitle: 'Fullbau Ride Chain • Macha & Badhabh Caar',
    getDeck: getPhantomBlasterDragonDeck,
  },
  {
    id: 'sp_dark_metal',
    name: 'Dark Metal Beatdown',
    clan: 'Shadow Paladin',
    coverCardId: 'sp_g3_dark_metal',
    subtitle: 'Dark Metal Dragon • Gururubau & Cursed Lancer',
    getDeck: getDarkMetalBeatdownDeck,
  },
  {
    id: 'sp_skull_face',
    name: 'Purgatory Megablast',
    clan: 'Shadow Paladin',
    coverCardId: 'sp_g3_skull_face',
    subtitle: 'Skull Face • Vaha & Phantom Bringer',
    getDeck: getSkullFaceMegablastDeck,
  },
  {
    id: 'di_amon',
    name: 'Demon World Marquis, Amon',
    clan: 'Dark Irregulars',
    coverCardId: 'di_g3_amon',
    subtitle: 'Amon • Doreen the Thruster & Soul Charge',
    getDeck: getAmonDarkIrregularsDeck,
  },
  {
    id: 'di_stil_vampir',
    name: 'Stil Vampir & Edel Rose',
    clan: 'Dark Irregulars',
    coverCardId: 'di_g3_stil_vampir',
    subtitle: 'Stil Vampir Megablast • Edel Rose & Sieger',
    getDeck: getStilVampirEdelRoseDeck,
  },
  {
    id: 'di_beelzebub',
    name: 'King of Diptera, Beelzebub',
    clan: 'Dark Irregulars',
    coverCardId: 'di_g3_beelzebub',
    subtitle: 'Beelzebub • Demon Eater & Saraqael',
    getDeck: getBeelzebubSoulDeck,
  },
  {
    id: 'di_death_anchor',
    name: 'No Life King, Death Anchor',
    clan: 'Dark Irregulars',
    coverCardId: 'di_g3_death_anchor',
    subtitle: 'Death Anchor • 5-Damage Soul Burst',
    getDeck: getDeathAnchorDeck,
  },
  {
    id: 'dp_enigman_storm',
    name: 'Enigman Storm Ride Chain',
    clan: 'Dimension Police',
    coverCardId: 'dp_g3_enigman_storm',
    subtitle: 'Enigman Storm • Flow/Ripple/Wave Ride Chain',
    getDeck: getEnigmanStormDeck,
  },
  {
    id: 'dp_daiyusha',
    name: 'Super Dimensional Robo, Daiyusha',
    clan: 'Dimension Police',
    coverCardId: 'dp_g3_daiyusha',
    subtitle: 'Daiyusha • Commander Laurel & Power Boost',
    getDeck: getDaiyushaJusticeDeck,
  },
  {
    id: 'dp_miracle_beauty',
    name: 'Miracle Beauty & Enigman Rain',
    clan: 'Dimension Police',
    coverCardId: 'dp_g3_miracle_beauty',
    subtitle: 'Miracle Beauty • Column Restand & Platinum Ace',
    getDeck: getMiracleBeautyStandDeck,
  },
  ...SEASON1_EXPANSION_PRESETS,
  ...SEASON1_COMBO_PRESETS,
];
