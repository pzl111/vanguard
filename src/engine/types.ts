export type PlayerId = 'P1' | 'P2';

export type Zone =
  | 'DECK'
  | 'HAND'
  | 'VC'
  | 'RC'
  | 'GC'
  | 'SOUL'
  | 'TRIGGER'
  | 'DAMAGE'
  | 'DROP'
  | 'BIND';

export type FrontCircleId = 'FL' | 'VC' | 'FR';
export type BackCircleId = 'BL' | 'BC' | 'BR';
export type RearguardCircleId = 'FL' | 'FR' | 'BL' | 'BC' | 'BR';
export type CircleId = FrontCircleId | BackCircleId;

export type Orientation = 'STAND' | 'REST';
export type SkillIcon = 'BOOST' | 'INTERCEPT' | 'TWIN_DRIVE';
export type TriggerType = 'CRITICAL' | 'DRAW' | 'STAND' | 'HEAL';

export type Phase =
  | 'SETUP'
  | 'STAND'
  | 'DRAW'
  | 'RIDE'
  | 'MAIN'
  | 'BATTLE'
  | 'END'
  | 'GAME_OVER';

export type BattleStep =
  | 'IDLE'
  | 'ATTACK'
  | 'GUARD'
  | 'DRIVE'
  | 'DAMAGE'
  | 'CLOSE';

export type ModifierStat =
  | 'POWER'
  | 'CRITICAL'
  | 'SHIELD'
  | 'GRADE'
  | 'DRIVE_COUNT'
  | 'CANNOT_HIT'
  | 'CANNOT_BE_BOOSTED'
  | 'CANNOT_INTERCEPT_OPPONENT'
  | 'CANNOT_INTERCEPT_SELF'
  | 'GRANT_INTERCEPT'
  | 'CAN_INTERCEPT_FROM_BACK_ROW'
  | 'CANNOT_GUARD_GRADE_0'
  | 'CANNOT_NORMAL_CALL_GUARD'
  | 'DOES_NOT_DEAL_DAMAGE'
  | 'CANNOT_STAND_NEXT_STAND_PHASE'
  | 'CAN_ATTACK_BACK_ROW'
  | 'CANNOT_ATTACK'
  | 'CANNOT_ATTACK_RG'
  | 'CANNOT_BOOST_RG'
  | 'CANNOT_BOOST_MAX_GRADE_2'
  | 'LOSE_CONT_ABILITIES'
  | 'ATTACK_ALL_FRONT_ROW'
  | 'POWER_PER_ALLY_RG'
  | 'POWER_PER_OTHER_SAME_NAME'
  | 'POWER_PER_ALLY_SNOGAL_BRUGAL'
  | 'POWER_PER_SOUL_CLAN'
  | 'POWER_PER_SOUL_NAME_CONTAINS'
  | 'POWER_PER_SOUL_EXACT_NAME'
  | 'ARBOROS_SAME_NAME_AURA'
  | 'FRONT_ROW_ALLY_RG_POWER'
  | 'CANNOT_CALL_G1_OR_HIGHER_GUARD'
  | 'LOSE_TWIN_DRIVE'
  | 'RESTRAINT'
  | 'REMOVE_RESTRAINT';

export type ModifierDuration =
  | 'UNTIL_END_OF_BATTLE'
  | 'UNTIL_END_OF_TURN'
  | 'PERMANENT';

export interface Modifier {
  id: string;
  sourceInstanceId: string;
  targetInstanceId: string;
  stat: ModifierStat;
  value: number | boolean;
  duration: ModifierDuration;
}

export type AbilityType = 'CONT' | 'ACT' | 'AUTO';

export type TriggerEventName =
  | 'CARD_RODE_OVER_SELF'
  | 'RODE_CLAN_UNIT'
  | 'ALLY_VG_PLACED'
  | 'RIDE_PHASE_START'
  | 'OPPONENT_RIDE_PHASE_START'
  | 'UNIT_PLACED'
  | 'UNIT_PLACED_FROM_SOUL'
  | 'UNIT_PLACED_FROM_DECK'
  | 'UNIT_PLACED_FROM_DROP'
  | 'OTHER_ALLY_PLACED_ON_RC'
  | 'OTHER_ALLY_PLACED_FROM_SOUL'
  | 'UNIT_PLACED_ON_GC'
  | 'UNIT_PUT_TO_DROP_FROM_GC'
  | 'UNIT_PUT_TO_DROP_FROM_RC'
  | 'OTHER_ALLY_RG_PUT_TO_DROP'
  | 'RETURNED_TO_HAND_FROM_RC'
  | 'UNIT_INTERCEPTED'
  | 'MAIN_PHASE_START'
  | 'END_PHASE_START'
  | 'CARD_PUT_TO_SOUL'
  | 'CARD_PUT_TO_DAMAGE'
  | 'CARD_DRAWN'
  | 'OPPONENT_RG_RETIRED'
  | 'ATTACK_STEP_BEGIN'
  | 'GUARD_STEP_BEGIN'
  | 'CLOSE_STEP_ATTACK_DID_NOT_HIT'
  | 'CLOSE_STEP_SELF_ATTACKED'
  | 'CLOSE_STEP_SELF_ATTACKED_VG'
  | 'CLOSE_STEP_AFTER_BOOST'
  | 'ATTACK_DECLARED'
  | 'ATTACK_DECLARED_VG'
  | 'ALLY_UNIT_ATTACK_DECLARED'
  | 'BOOST_DECLARED'
  | 'UNIT_BOOSTED'
  | 'ATTACK_HIT'
  | 'ATTACK_HIT_VG'
  | 'ATTACK_HIT_RG'
  | 'ALLY_VG_ATTACK_HIT'
  | 'ALLY_RG_ATTACK_HIT_VG'
  | 'BOOSTED_ATTACK_HIT'
  | 'BOOSTED_ATTACK_HIT_VG'
  | 'UNIT_STOOD'
  | 'ALLY_RG_RESTED'
  | 'DRIVE_CHECK_REVEALED';

export interface AbilityContext {
  newVanguardId?: string;
  previousVanguardId?: string;
  attackedUnitId?: string;
  attackerUnitId?: string;
  boostedUnitId?: string;
  boosterUnitId?: string;
  placedUnitId?: string;
  retiredUnitId?: string;
  restedUnitId?: string;
  revealedCardId?: string;
}

export type ConditionDef =
  | { type: 'DAMAGE_AT_LEAST'; count: number } // Limit Break 4 / 5
  | { type: 'OPPONENT_DAMAGE_AT_LEAST'; count: number }
  | { type: 'OPPONENT_FACEUP_DAMAGE_AT_LEAST'; count: number }
  | { type: 'SOUL_CONTAINS_NAME'; cardName: string } // Crossride / Soul check
  | { type: 'NOT_SOUL_CONTAINS_NAME'; cardName: string }
  | { type: 'SOUL_CONTAINS_ALL_NAMES'; cardNames: string[] }
  | { type: 'SOUL_CLAN_AT_LEAST'; clan: string; count: number }
  | { type: 'SOUL_CLAN_NAME_CONTAINS_AT_LEAST'; clan: string; substring: string; count: number }
  | { type: 'SOUL_AT_MOST'; count: number }
  | { type: 'BIND_COUNT_EXACT'; count: number }
  | { type: 'NO_OTHER_CLAN_IN_SAME_COLUMN'; clan: string }
  | { type: 'OTHER_ALLY_RG_CLAN_AT_LEAST'; clan: string; count: number }
  | { type: 'RODE_BY_CLAN_MIN_GRADE'; clan: string; minGrade: number }
  | { type: 'PLACED_UNIT_CLAN_GRADE'; clan: string; grade: number }
  | { type: 'HAND_AT_LEAST'; count: number }
  | { type: 'HAND_EXACT'; count: number }
  | { type: 'HAND_GREATER_THAN_OPPONENT' }
  | { type: 'HAND_LESS_THAN_OPPONENT' }
  | { type: 'VG_NAME_CONTAINS'; substring: string }
  | { type: 'VG_NAME_NOT_IN'; cardNames: string[] }
  | { type: 'VG_CLAN'; clan: string }
  | { type: 'VG_GRADE_EXACT'; grade: number }
  | { type: 'VG_GRADE_AT_LEAST'; grade: number }
  | { type: 'VG_GRADE_AT_MOST'; grade: number }
  | { type: 'OPPONENT_VG_GRADE_AT_LEAST'; grade: number }
  | { type: 'NO_OTHER_SAME_CLAN_UNIT' }
  | { type: 'NO_OTHER_NAME_CONTAINS_UNIT'; substring: string }
  | { type: 'HAS_NON_CLAN_UNIT'; clan: string }
  | { type: 'ALLY_GRADE_CLAN_AT_LEAST'; grade: number; clan: string; count: number }
  | { type: 'ALLY_RG_COUNT_EXACT'; count: number }
  | { type: 'ALLY_RG_CLAN_AT_LEAST'; clan: string; count: number }
  | { type: 'ALLY_RG_NAME_CONTAINS_AT_LEAST'; substring: string; count: number }
  | { type: 'OTHER_ALLY_RC_HAS_EXACT_NAME'; cardName: string }
  | { type: 'ALLY_CLAN_RETIRED_THIS_TURN'; clan: string }
  | { type: 'BATTLE_OPPONENT_POWER_AT_MOST'; power: number }
  | { type: 'ALLY_UNIT_CLAN_AT_LEAST'; clan: string; count: number }
  | { type: 'MORE_RGS_THAN_OPPONENT' }
  | { type: 'OPPONENT_RG_AT_MOST'; count: number }
  | { type: 'ALL_OPPONENT_UNITS_RESTED' }
  | { type: 'BACK_ROW_SAME_COLUMN_NAME'; cardName: string }
  | { type: 'ALLY_RC_HAS_NAME'; cardName: string }
  | { type: 'CIRCLE_AND_OTHER_CIRCLE_NAME'; selfCircle: RearguardCircleId; otherCircle: RearguardCircleId; otherName: string }
  | { type: 'DROP_CONTAINS_NAME'; cardName: string }
  | { type: 'BOOSTED_UNIT_NAME_CONTAINS'; substring: string }
  | { type: 'BOOSTED_UNIT_EXACT_NAME'; cardName: string }
  | { type: 'BOOSTED_UNIT_IS_CLAN'; clan: string; isVanguard?: boolean }
  | { type: 'BOOSTER_IS_CLAN'; clan: string }
  | { type: 'PLACED_UNIT_IS_CLAN'; clan: string }
  | { type: 'RETIRED_UNIT_IS_CLAN'; clan: string }
  | { type: 'RESTED_UNIT_IS_CLAN'; clan: string }
  | { type: 'ATTACKER_IS_CLAN'; clan: string }
  | { type: 'ATTACKER_IS_VG_MAX_GRADE'; maxGrade: number }
  | { type: 'ATTACKED_UNIT_IS_CLAN'; clan: string }
  | { type: 'ATTACKED_UNIT_IS_SELF' }
  | { type: 'NO_BOOSTER_IN_BATTLE' }
  | { type: 'HAS_RESTRAINT' }
  | { type: 'RODE_BY_NAME'; cardName: string }
  | { type: 'RODE_BY_CLAN'; clan: string }
  | { type: 'RODE_BY_CLAN_NOT_NAME'; clan: string; excludeName: string }
  | { type: 'RODE_OVER_CLAN'; clan: string }
  | { type: 'REVEALED_CARD_CLAN'; clan: string; grade?: number }
  | { type: 'SELF_POWER_AT_LEAST'; power: number }
  | { type: 'IN_ZONE'; zone: 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP' | 'SOUL' | 'DAMAGE' }
  | { type: 'IN_PHASE'; phase: Phase }
  | { type: 'IS_STANDING' }
  | { type: 'ONCE_PER_TURN' }
  | { type: 'IS_YOUR_TURN' }
  | { type: 'IS_OPPONENT_TURN' }
  | { type: 'BATTLE_COUNT_EXACT'; count: number }
  | { type: 'BATTLE_COUNT_AT_LEAST'; count: number }
  | { type: 'DAMAGE_AT_LEAST_OPPONENT' }
  | { type: 'DAMAGE_CONTAINS_NAME'; cardName: string }
  | { type: 'BOOSTED_UNIT_NAME_CONTAINS'; substring: string }
  | { type: 'ALLY_RG_CLAN_AT_LEAST'; clan: string; count: number };

export type CostDef =
  | { type: 'COUNTER_BLAST'; count: number }
  | { type: 'SOUL_BLAST'; count: number }
  | { type: 'SOUL_BLAST_CLAN'; count: number; clan: string }
  | { type: 'SOUL_BLAST_NAMES'; cardNames: string[] }
  | { type: 'PUT_SELF_FROM_SOUL_TO_DROP' }
  | { type: 'REST_SELF' }
  | { type: 'REST_ALLY_RGS'; count: number; clan?: string }
  | { type: 'REST_ALLY_RGS_NAME_CONTAINS'; count: number; substring: string; excludeSelf?: boolean }
  | { type: 'REST_SAME_COLUMN_RG'; clan?: string }
  | { type: 'PUT_SELF_TO_SOUL' }
  | { type: 'PUT_SELF_TO_TOP_OF_DECK' }
  | { type: 'PUT_SELF_TO_BOTTOM_OF_DECK' }
  | { type: 'PUT_SELF_FROM_HAND_TO_BOTTOM_OF_DECK' }
  | { type: 'BIND_SELF_FROM_HAND' }
  | { type: 'PUT_ALLY_RG_TO_SOUL'; count: number; clan?: string; excludeSelf?: boolean; minGrade?: number }
  | { type: 'PUT_ALLY_RGS_NAME_CONTAINS_TO_SOUL'; count: number; substring: string }
  | { type: 'PUT_DROP_NORMAL_NAME_CONTAINS_TO_BOTTOM'; count: number; substring: string }
  | { type: 'PUT_HAND_TO_SOUL'; count: number; clan?: string }
  | { type: 'PUT_FACEUP_DAMAGE_TO_SOUL'; count: number; clan?: string }
  | { type: 'PUT_RC_NAMES_TO_SOUL'; cardNames: string[] }
  | { type: 'RETURN_SELF_FROM_HAND_TO_DECK' }
  | { type: 'RETURN_ALLY_RG_TO_HAND'; count: number; clan?: string; excludeSelf?: boolean }
  | { type: 'MILL_DECK'; count: number }
  | { type: 'PUT_BIND_TO_BOTTOM_OF_DECK'; count: number }
  | { type: 'RETIRE_SELF' }
  | { type: 'RETIRE_ALLY_RGS'; count: number; clan?: string; minGrade?: number; excludeSelf?: boolean }
  | { type: 'RETIRE_ALLY_RGS_NAME_CONTAINS'; count: number; substring: string; excludeSelf?: boolean }
  | { type: 'RETIRE_ALLY_RG_NAMES'; cardNames: string[] }
  | { type: 'PUT_HAND_TO_DAMAGE'; count: number; clan?: string; faceUp?: boolean }
  | { type: 'PUT_ALLY_RGS_TO_DAMAGE'; count: number; clan?: string; excludeSelf?: boolean }
  | { type: 'PUT_ALLY_RGS_TO_BOTTOM_OF_DECK'; count: number; clan?: string; excludeSelf?: boolean }
  | { type: 'FLIP_SELF_FACEDOWN_IN_DAMAGE' }
  | { type: 'DISCARD_HAND'; count: number; sameClan?: boolean; exactName?: string; grade?: number; clan?: string };

export type EffectDef =
  | {
      type: 'ADD_MODIFIER';
      target: 'SELF' | 'NEW_VANGUARD' | 'ATTACKED_UNIT' | 'ATTACKER' | 'VANGUARD' | 'BOOSTED_UNIT';
      stat: ModifierStat;
      value: number | boolean;
      duration: ModifierDuration;
    }
  | {
      type: 'BUFF_ALLY_RGS';
      maxCount: number;
      clan?: string;
      minGrade?: number;
      nameContains?: string;
      includeVanguard?: boolean;
      excludeSelf?: boolean;
      stat: ModifierStat;
      value: number;
      duration: ModifierDuration;
      retireAtEnd?: boolean;
    }
  | {
      type: 'BUFF_ALLY_RGS_WITH_END_PHASE_TRIGGER';
      maxCount: number;
      clan: string;
      excludeSelf?: boolean;
      power?: number;
      critical?: number;
      standFirst?: boolean;
      retireAtEnd?: boolean;
      grantedEndAbility?: AbilityDef;
    }
  | { type: 'DRAW'; count: number }
  | { type: 'EACH_PLAYER_DRAW'; count: number }
  | { type: 'DRAW_AND_PUT_HAND_TO_BOTTOM'; drawCount: number; putCount: number }
  | { type: 'DRAW_AND_PUT_HAND_TO_SOUL'; drawCount: number; putCount: number }
  | { type: 'DRAW_AND_RETURN_HAND_TO_DECK'; drawCount: number; returnCount: number }
  | { type: 'SOUL_CHARGE'; count: number }
  | { type: 'COUNTER_CHARGE'; count: number }
  | { type: 'COUNTER_CHARGE_ALL' }
  | { type: 'MILL_DECK'; count: number }
  | { type: 'PUT_BIND_TO_BOTTOM_OF_DECK'; count: number }
  | { type: 'RETIRE_OPPONENT_RG'; count: number; maxGrade?: number; minGrade?: number; all?: boolean; frontRowOnly?: boolean }
  | { type: 'PUT_OPPONENT_RGS_TO_SOUL'; maxGrade?: number; all?: boolean }
  | { type: 'OPPONENT_RETIRE_OWN_RG'; count: number }
  | { type: 'RETIRE_ALLY_RG'; count: number; clan?: string }
  | { type: 'OPPONENT_DISCARD_HAND'; count: number }
  | { type: 'BIND_OPPONENT_HAND_RANDOM_UNTIL_END'; count: number }
  | { type: 'ZANBAKU_RIDE_RESTRICT' }
  | { type: 'REST_OPPONENT_RG'; count: number; maxGrade?: number }
  | { type: 'STUN_OPPONENT_RG'; count: number; all?: boolean }
  | { type: 'DISABLE_OPPONENT_RG_INTERCEPT'; count: number; duration: ModifierDuration }
  | { type: 'SELF_DAMAGE_TEMP_FACEDOWN' }
  | { type: 'ADD_CRIT_PER_ALLY_RC_NAME'; cardName: string; duration: ModifierDuration }
  | { type: 'ADD_POWER_PER_ALLY_RC_NAME'; cardName: string; powerPerUnit: number; duration: ModifierDuration }
  | { type: 'BIND_TOP_DECK'; count: number }
  | { type: 'LOSE_ALLY_CONT_ABILITIES'; clan: string; duration: ModifierDuration }
  | { type: 'MILL_AND_BUFF_ATTACKER_IF_CLAN'; clan: string; power: number; critical: number; duration: ModifierDuration }
  | { type: 'STIL_VAMPIR_SWAP' }
  | { type: 'STAND_SELF' }
  | { type: 'STAND_VANGUARD' }
  | { type: 'STAND_ALL_UNITS' }
  | { type: 'STAND_SAME_COLUMN_ALL' }
  | { type: 'STAND_ALLY_RG'; count: number; clan?: string; maxGrade?: number; nameContains?: string; excludeSelf?: boolean }
  | { type: 'STAND_SAME_COLUMN_RG' }
  | { type: 'MOVE_SELF_TO_RC' }
  | { type: 'PUT_SELF_FROM_DROP_TO_SOUL' }
  | { type: 'RETURN_SELF_FROM_DROP_TO_HAND' }
  | { type: 'RETURN_SELF_TO_HAND' }
  | { type: 'RETURN_ALL_CLAN_RGS_TO_HAND'; clan: string }
  | { type: 'RETURN_ALLY_RG_TO_HAND'; count: number; clan?: string; excludeSelf?: boolean }
  | { type: 'RETURN_SELF_TO_DECK' }
  | { type: 'PUT_ALL_NAME_CONTAINS_RGS_TO_SOUL'; substring: string }
  | {
      type: 'SUPERIOR_CALL_FROM_DECK';
      count?: number;
      maxGrade?: number;
      minGrade?: number;
      exactName?: string;
      exactNames?: string[];
      nameContains?: string;
      race?: string;
      clan?: string;
      allowTrigger?: boolean;
      sameColumn?: boolean;
      openOnly?: boolean;
      asRest?: boolean;
      bottomAtEnd?: boolean;
    }
  | { type: 'REVEAL_TOP_CALL_IF_CLAN'; clan: string; minGrade?: number; maxGrade?: number }
  | { type: 'REVEAL_TOP_RIDE_SAME_GRADE_OR_DROP'; clan: string }
  | { type: 'LOOK_TOP_AND_TOP_OR_BOTTOM'; canBottom: boolean }
  | { type: 'LOOK_TOP_RIDE_AND_BOTTOM_REST'; count: number; exactName: string }
  | {
      type: 'LOOK_TOP_SEARCH_TO_HAND';
      count: number;
      exactName?: string;
      exactNames?: string[];
      nameContains?: string;
      grade?: number;
      clan?: string;
      restToBottom?: boolean;
    }
  | { type: 'LOOK_TOP_CALL_MULTIPLE'; count: number; maxCall: number; clan: string }
  | { type: 'SEARCH_DECK_TO_DROP'; clan?: string }
  | { type: 'SUPERIOR_RIDE_FROM_DECK'; exactName: string }
  | { type: 'SUPERIOR_RIDE_SELF_FROM_HAND' }
  | { type: 'SUPERIOR_RIDE_SELF_FROM_DROP' }
  | {
      type: 'CALL_FROM_SOUL';
      count?: number;
      exactName?: string;
      clan?: string;
      nameContains?: string;
      excludeName?: string;
      asRest?: boolean;
      openOnly?: boolean;
      buffSelfByCalledPower?: boolean;
      buffCalledPower?: number;
      returnToSoulAtEnd?: boolean;
    }
  | { type: 'CALL_SELF_FROM_SOUL_TO_RC'; sameColumnAsVg?: boolean }
  | { type: 'CALL_SELF_FROM_SOUL_TO_GC_REST' }
  | { type: 'CALL_SELF_FROM_DROP_TO_RC' }
  | { type: 'CALL_SELF_FROM_DROP_SAME_COLUMN_AS_VG' }
  | { type: 'CALL_FROM_DROP_TO_RC'; count: number; clan?: string; excludeName?: string }
  | { type: 'CALL_FROM_HAND_TO_RC'; clan?: string; openOnly?: boolean; returnToHandAtEnd?: boolean }
  | { type: 'CALL_REVEALED_CARD_TO_RC'; openOnly?: boolean }
  | { type: 'PUT_HAND_TO_SOUL'; clan?: string }
  | { type: 'SEARCH_DECK_TO_HAND'; maxGrade?: number; nameContains?: string; exactName?: string; clan?: string }
  | { type: 'GRANT_TEMP_ABILITY'; ability: AbilityDef; duration: ModifierDuration; targetAllyName?: string }
  | { type: 'SCHEDULE_RETURN_SELF_TO_DECK_AT_END' }
  | { type: 'SCHEDULE_RETURN_SELF_TO_DECK_AT_CLOSE' }
  | { type: 'SCHEDULE_END_OF_TURN_DAMAGE'; count: number }
  | { type: 'RETIRE_SELF' }
  | { type: 'LOOK_TOP_RIDE_CLAN_GRADE'; count: number; clan: string; grade: number }
  | { type: 'BIND_ALL_OPPONENT_RGS_TEMP_RETURN_4' }
  | { type: 'SEARCH_DECK_TO_SOUL'; maxGrade?: number; clan?: string; count?: number }
  | { type: 'SEARCH_DECK_SAME_NAME_AS_ALLY_RG_TO_SOUL'; count: number; clan: string }
  | { type: 'POWER_PER_SOUL_CLAN_ONCE'; clan: string; powerPerCard: number; duration: ModifierDuration }
  | { type: 'SUPERIOR_RIDE_FROM_DECK_NAME_CONTAINS'; grade: number; substring: string }
  | { type: 'ADD_MODIFIER_OPPONENT_VG'; stat: ModifierStat; value: number; duration: ModifierDuration }
  | { type: 'DEBUFF_OPPONENT_VG_PER_ALLY_RG'; clan: string; powerPerRg: number; duration: ModifierDuration }
  | { type: 'RETIRE_OPPONENT_RGS_MAX_POWER'; maxPower: number }
  | { type: 'LOOK_TOP_TO_DROP'; count: number; clan: string }
  | { type: 'LOOK_TOP_TO_SOUL'; count: number; clan: string }
  | { type: 'SUPERIOR_RIDE_FROM_DROP_AND_LOCK_NORMAL_RIDE'; exactName: string }
  | { type: 'SUPERIOR_RIDE_SELF_FROM_BIND' }
  | { type: 'RETURN_RETIRED_UNIT_TO_HAND' }
  | { type: 'CALL_RETIRED_UNIT_TO_OPEN_RC' }
  | { type: 'SUPERIOR_CALL_SAME_NAME_AS_ALLY_RG'; clan: string; minGrade?: number; excludeName?: string; bottomAtEnd?: boolean }
  | { type: 'LOOK_TOP_CALL_NAME_CONTAINS'; count: number; substring: string; buffPower?: number }
  | { type: 'STAND_ALL_ALLY_RGS_AND_CRIT_IF_4'; clan: string }
  | { type: 'DRAW_AND_DISCARD'; drawCount: number; discardCount: number }
  | { type: 'LUQUIER_CALL_0_1_2_3'; clan: string }
  | { type: 'AMY_SOUL_SWAP_5'; clan: string }
  | { type: 'ADD_RETIRED_COST_ORIGINAL_POWER'; duration: ModifierDuration }
  | {
      type: 'LOOK_TOP_CALL_OPEN_RC';
      count: number;
      clan?: string;
      buffSelfByCalledPower?: boolean;
      restCalled?: boolean;
    }
  | { type: 'PLATINA_EZEL_LB5'; clan: string; power: number }
  | { type: 'SUPERIOR_RIDE_SELF_FROM_RC_STAND' }
  | { type: 'TAKE_DAMAGE_TO_HAND'; count: number }
  | {
      type: 'CALL_FROM_DAMAGE_TO_RC';
      count: number;
      clan?: string;
      faceUpOnly?: boolean;
      replaceTopDeckFaceDown?: boolean;
      replaceTopDeckFaceUp?: boolean;
      exactName?: string;
    }
  | { type: 'HEAL_DAMAGE'; count?: number; perAllyRgClan?: string }
  | { type: 'EXCHANGE_SAME_COLUMN_RG'; clan?: string; atCloseStep?: boolean }
  | { type: 'RETIRE_ALL_OPPONENT_RGS' }
  | { type: 'BUFF_ALLY_VG'; power: number; duration: ModifierDuration };

export interface AbilityDef {
  id: string;
  type: AbilityType;
  description: string;
  zones: ('VC' | 'RC' | 'GC' | 'HAND' | 'DROP' | 'SOUL' | 'DAMAGE' | 'BIND')[];
  /** Required for AUTO abilities */
  trigger?: TriggerEventName;
  conditions?: ConditionDef[];
  costs?: CostDef[];
  /** For CONT abilities: stat modifiers applied while conditions hold */
  contModifiers?: {
    stat: ModifierStat;
    value: number | boolean;
  }[];
  /** For ACT and AUTO abilities */
  effects?: EffectDef[];
  /** If true, player is prompted before paying cost & resolving */
  optional?: boolean;
}

export interface CardDefinition {
  id: string;
  name: string;
  clan: string;
  race?: string;
  grade: 0 | 1 | 2 | 3;
  basePower: number;
  baseShield: number;
  baseCritical: number;
  skillIcon: SkillIcon;
  triggerType?: TriggerType;
  tags?: string[];
  /** Original card artwork (used on card faces & skill box) */
  imageUrl?: string;
  /** Transparent PNG character cutout (used for 3D field hologram projection) */
  cutoutUrl?: string;
  abilities: AbilityDef[];
}

export interface CardInstance {
  instanceId: string;
  cardDefId: string;
  ownerId: PlayerId;
  zone: Zone;
  circleId?: CircleId;
  orientation: Orientation;
  faceUp: boolean;
}

export interface BattleTargetEntry {
  targetId: string;
  targetCircle: CircleId;
  guardIds: string[];
  interceptOrigins?: Record<string, RearguardCircleId>;
  lockedGuardIds?: string[];
  didHit?: boolean;
}

export interface BattleContext {
  step: BattleStep;
  attackerId: string;
  attackerCircle: FrontCircleId;
  boosterId?: string;
  targetId: string;
  targetCircle: CircleId;
  guardIds: string[];
  interceptOrigins?: Record<string, RearguardCircleId>;
  lockedGuardIds?: string[];
  /** Multi-target battle entries (e.g. Dragonic Kaiser Vermillion attacking all front-row units). */
  allTargets?: BattleTargetEntry[];
  /** Index into allTargets currently being guarded during the GUARD step. */
  guardTargetIndex?: number;
  remainingDrives: number;
  remainingDamage: number;
  didHit?: boolean;
  guardStepEntered?: boolean;
}

export interface PlayerState {
  id: PlayerId;
  name: string;
  deck: string[]; // top of deck is index 0
  hand: string[];
  circles: Record<CircleId, string | null>;
  soul: string[];
  damage: string[];
  drop: string[];
  bind: string[];
  redrawDone: boolean;
}

export type Prompt =
  | {
      type: 'REDRAW';
      playerId: PlayerId;
    }
  | {
      type: 'GUARD_ACTION';
      playerId: PlayerId;
      attackerId: string;
      targetId: string;
    }
  | {
      type: 'TRIGGER_POWER_TARGET';
      playerId: PlayerId;
      triggerCardId: string;
      triggerType: TriggerType;
      validTargetIds: string[];
    }
  | {
      type: 'TRIGGER_EFFECT_TARGET';
      playerId: PlayerId;
      triggerCardId: string;
      triggerType: 'CRITICAL' | 'STAND' | 'HEAL';
      validTargetIds: string[];
    }
  | {
      type: 'ABILITY_CONFIRM';
      playerId: PlayerId;
      sourceInstanceId: string;
      abilityId: string;
      description: string;
    }
  | {
      type: 'CHOOSE_CARD';
      playerId: PlayerId;
      reason: string;
      validCardIds: string[];
      /** Optional fuller list of cards to display (e.g. all 5 looked cards, with only validCardIds selectable). */
      displayCardIds?: string[];
      min: number;
      max: number;
    }
  | {
      type: 'CHOOSE_CIRCLE';
      playerId: PlayerId;
      reason: string;
      validCircles: RearguardCircleId[];
    };

export interface PendingAutoAbility {
  id: string;
  playerId: PlayerId;
  sourceInstanceId: string;
  ability: AbilityDef;
  context: AbilityContext;
}

export interface GrantedAbility {
  id: string;
  targetInstanceId: string;
  ability: AbilityDef;
  duration: ModifierDuration;
}

export interface PendingTriggerState {
  playerId: PlayerId;
  triggerCardId: string;
  triggerType: TriggerType;
  powerAssigned: boolean;
  effectResolved: boolean;
}

export interface PendingEffectStep {
  playerId: PlayerId;
  sourceInstanceId: string;
  ability: AbilityDef;
  context: AbilityContext;
  step:
    | 'CONFIRM'
    | 'PAY_DISCARD'
    | 'PAY_SOUL_BLAST'
    | 'PAY_RETIRE_ALLY_RG'
    | 'PAY_REST_ALLY_RG'
    | 'PAY_PUT_ALLY_RG_TO_SOUL'
    | 'PAY_PUT_HAND_TO_SOUL'
    | 'PAY_PUT_FACEUP_DAMAGE_TO_SOUL'
    | 'PAY_RETURN_ALLY_RG_TO_HAND'
    | 'SELECT_RETIRE_TARGET'
    | 'SELECT_RETIRE_ALLY_RG'
    | 'SELECT_OPPONENT_OWN_RETIRE'
    | 'SELECT_OPPONENT_DISCARD'
    | 'SELECT_ZANBAKU_DISCARD'
    | 'SELECT_REST_OPPONENT_RG'
    | 'SELECT_STUN_OPPONENT_RG'
    | 'SELECT_DISABLE_INTERCEPT_TARGET'
    | 'SELECT_LOSE_CONT_TARGET'
    | 'SELECT_STIL_VAMPIR_TARGET'
    | 'SELECT_FORCED_RIDE_FROM_SOUL'
    | 'SELECT_CIRCLE'
    | 'SELECT_CALL_CARD_FROM_DECK'
    | 'SELECT_CALL_CARD_FROM_SOUL'
    | 'SELECT_CALL_CARD_FROM_DROP'
    | 'SELECT_CALL_CARD_FROM_HAND'
    | 'SELECT_CALL_CIRCLE'
    | 'SELECT_SEARCH_DECK_TO_HAND'
    | 'SELECT_SEARCH_DECK_TO_DROP'
    | 'SELECT_LOOK_TOP_BOTTOM_CHOICE'
    | 'SELECT_LOOK_TOP_RIDE'
    | 'SELECT_LOOK_TOP_TO_HAND'
    | 'SELECT_LOOK_TOP_CALL'
    | 'SELECT_HAND_TO_SOUL'
    | 'SELECT_HAND_TO_BOTTOM'
    | 'SELECT_HAND_TO_DECK'
    | 'SELECT_RETURN_ALLY_RG_TO_HAND'
    | 'SELECT_BUFF_TARGETS'
    | 'SELECT_STAND_ALLY_RG';
  remainingCosts: CostDef[];
  remainingEffects: EffectDef[];
  discardSameClan?: string;
  discardCount?: number;
  retireMaxGrade?: number;
  buffEffect?: { stat: ModifierStat; value: number; duration: ModifierDuration; retireAtEnd?: boolean };
  pendingCallCardId?: string;
  pendingCallCardIds?: string[];
  pendingCallFromZone?: 'DECK' | 'SOUL' | 'DROP' | 'HAND';
  pendingCallSameColumn?: boolean;
  pendingCallOpenOnly?: boolean;
  pendingCallAsRest?: boolean;
  pendingCallBottomAtEnd?: boolean;
  pendingCallReturnToHandAtEnd?: boolean;
  pendingCallBuffSelfByPower?: boolean;
  lookedCardIds?: string[];
  lookedRestToBottom?: boolean;
  announced?: boolean;
}

export type GameEventType =
  | 'GAME_STARTED'
  | 'REDRAW_DONE'
  | 'STAND_UP_VANGUARD'
  | 'PHASE_CHANGED'
  | 'CARD_DRAWN'
  | 'CARD_RODE'
  | 'UNIT_CALLED'
  | 'UNITS_SWAPPED'
  | 'ATTACK_DECLARED'
  | 'UNIT_BOOSTED'
  | 'GUARD_CALLED'
  | 'INTERCEPTED'
  | 'DRIVE_CHECKED'
  | 'TRIGGER_ACTIVATED'
  | 'ATTACK_HIT'
  | 'ATTACK_MISSED'
  | 'DAMAGE_CHECKED'
  | 'DAMAGE_PLACED'
  | 'DAMAGE_HEALED'
  | 'UNIT_RETIRED'
  | 'UNIT_STOOD'
  | 'ABILITY_ACTIVATED'
  | 'MODIFIER_ADDED'
  | 'GAME_OVER';

export interface GameEvent {
  seq: number;
  type: GameEventType;
  playerId?: PlayerId;
  payload: Record<string, unknown>;
}

export interface GameState {
  seed: number;
  rngState: number;
  turnNumber: number;
  activePlayer: PlayerId;
  phase: Phase;
  winner: PlayerId | null;
  winReason: string | null;
  players: Record<PlayerId, PlayerState>;
  cards: Record<string, CardInstance>;
  modifiers: Modifier[];
  grantedAbilities: GrantedAbility[];
  endOfTurnReturnToDeck: string[];
  endOfTurnReturnToBottom: string[];
  endOfTurnReturnToHand: string[];
  endOfTurnReturnToSoul: string[];
  endOfTurnRetire: string[];
  endOfTurnReturnBoundToHand: { playerId: PlayerId; cardId: string }[];
  endOfTurnReturnBoundOpponentRgs: { playerId: PlayerId; cardIds: string[] }[];
  closeStepReturnToDeck: string[];
  cannotNormalRideThisTurn: PlayerId[];
  endOfTurnForcedRideFromSoul: PlayerId[];
  endOfTurnSelfDamage: { playerId: PlayerId; count: number }[];
  endOfTurnReturnDamageToDeck: { playerId: PlayerId; count: number }[];
  retiredClanThisTurn: string[];
  lastRetiredCostOriginalPower: number;
  battlesThisTurn: number;
  endOfBattleExchangeColumn: { cardId: string; clan?: string }[];
  battle: BattleContext | null;
  pendingAutos: PendingAutoAbility[];
  pendingTrigger: PendingTriggerState | null;
  pendingEffect: PendingEffectStep | null;
  usedOncePerTurn: string[]; // `${sourceInstanceId}:${abilityId}`
  prompt: Prompt | null;
  eventSeq: number;
}

export type PlayerInput =
  | { type: 'REDRAW'; playerId: PlayerId; returnCardIds: string[] }
  | { type: 'RIDE'; playerId: PlayerId; cardInstanceId: string }
  | { type: 'SKIP_RIDE'; playerId: PlayerId }
  | {
      type: 'CALL';
      playerId: PlayerId;
      cardInstanceId: string;
      circleId: RearguardCircleId;
    }
  | { type: 'SWAP_COLUMN'; playerId: PlayerId; frontCircle: 'FL' | 'FR' }
  | {
      type: 'ACTIVATE_ACT';
      playerId: PlayerId;
      sourceInstanceId: string;
      abilityId: string;
    }
  | { type: 'ENTER_BATTLE'; playerId: PlayerId }
  | {
      type: 'DECLARE_ATTACK';
      playerId: PlayerId;
      attackerCircle: FrontCircleId;
      targetCircle: CircleId;
      boost: boolean;
    }
  | { type: 'CALL_GUARD'; playerId: PlayerId; cardInstanceId: string }
  | { type: 'REMOVE_GUARD'; playerId: PlayerId; cardInstanceId: string }
  | { type: 'INTERCEPT'; playerId: PlayerId; circleId: RearguardCircleId }
  | { type: 'PASS_GUARD'; playerId: PlayerId }
  | { type: 'END_BATTLE'; playerId: PlayerId }
  | { type: 'END_TURN'; playerId: PlayerId }
  | {
      type: 'RESPOND_PROMPT';
      playerId: PlayerId;
      selectedIds?: string[];
      selectedCircle?: RearguardCircleId;
      accept?: boolean;
    };

export interface StepResult {
  state: GameState;
  events: GameEvent[];
  error?: string;
}
