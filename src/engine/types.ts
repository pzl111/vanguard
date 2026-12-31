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
  | 'POWER_PER_ALLY_RG'
  | 'POWER_PER_SOUL_CLAN'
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
  | 'UNIT_PLACED'
  | 'OTHER_ALLY_PLACED_ON_RC'
  | 'UNIT_PLACED_ON_GC'
  | 'UNIT_PUT_TO_DROP_FROM_GC'
  | 'UNIT_INTERCEPTED'
  | 'MAIN_PHASE_START'
  | 'CARD_PUT_TO_SOUL'
  | 'OPPONENT_RG_RETIRED'
  | 'ATTACK_STEP_BEGIN'
  | 'ATTACK_DECLARED'
  | 'ATTACK_DECLARED_VG'
  | 'BOOST_DECLARED'
  | 'UNIT_BOOSTED'
  | 'ATTACK_HIT'
  | 'ATTACK_HIT_VG'
  | 'ATTACK_HIT_RG'
  | 'ALLY_VG_ATTACK_HIT'
  | 'BOOSTED_ATTACK_HIT'
  | 'BOOSTED_ATTACK_HIT_VG'
  | 'UNIT_STOOD'
  | 'DRIVE_CHECK_REVEALED';

export interface AbilityContext {
  newVanguardId?: string;
  attackedUnitId?: string;
  boostedUnitId?: string;
  boosterUnitId?: string;
  placedUnitId?: string;
  revealedCardId?: string;
}

export type ConditionDef =
  | { type: 'DAMAGE_AT_LEAST'; count: number } // Limit Break 4 / 5
  | { type: 'SOUL_CONTAINS_NAME'; cardName: string } // Crossride / Soul check
  | { type: 'SOUL_CLAN_AT_LEAST'; clan: string; count: number }
  | { type: 'VG_NAME_CONTAINS'; substring: string }
  | { type: 'VG_NAME_NOT_IN'; cardNames: string[] }
  | { type: 'VG_CLAN'; clan: string }
  | { type: 'VG_GRADE_EXACT'; grade: number }
  | { type: 'NO_OTHER_SAME_CLAN_UNIT' }
  | { type: 'HAS_NON_CLAN_UNIT'; clan: string }
  | { type: 'ALLY_GRADE_CLAN_AT_LEAST'; grade: number; clan: string; count: number }
  | { type: 'OPPONENT_RG_AT_MOST'; count: number }
  | { type: 'BOOSTED_UNIT_NAME_CONTAINS'; substring: string }
  | { type: 'BOOSTED_UNIT_EXACT_NAME'; cardName: string }
  | { type: 'BOOSTED_UNIT_IS_CLAN'; clan: string; isVanguard?: boolean }
  | { type: 'BOOSTER_IS_CLAN'; clan: string }
  | { type: 'PLACED_UNIT_IS_CLAN'; clan: string }
  | { type: 'ATTACKED_UNIT_IS_CLAN'; clan: string }
  | { type: 'HAS_RESTRAINT' }
  | { type: 'RODE_BY_NAME'; cardName: string }
  | { type: 'RODE_BY_CLAN'; clan: string }
  | { type: 'REVEALED_CARD_CLAN'; clan: string }
  | { type: 'SELF_POWER_AT_LEAST'; power: number }
  | { type: 'IN_ZONE'; zone: 'VC' | 'RC' | 'GC' | 'HAND' | 'DROP' }
  | { type: 'IN_PHASE'; phase: Phase }
  | { type: 'IS_STANDING' }
  | { type: 'ONCE_PER_TURN' }
  | { type: 'IS_YOUR_TURN' };

export type CostDef =
  | { type: 'COUNTER_BLAST'; count: number }
  | { type: 'SOUL_BLAST'; count: number }
  | { type: 'REST_SELF' }
  | { type: 'REST_ALLY_RGS'; count: number; clan?: string }
  | { type: 'PUT_SELF_TO_SOUL' }
  | { type: 'PUT_ALLY_RG_TO_SOUL'; count: number; clan?: string }
  | { type: 'PUT_HAND_TO_SOUL'; count: number; clan?: string }
  | { type: 'PUT_FACEUP_DAMAGE_TO_SOUL'; count: number; clan?: string }
  | { type: 'PUT_RC_NAMES_TO_SOUL'; cardNames: string[] }
  | { type: 'RETURN_SELF_FROM_HAND_TO_DECK' }
  | { type: 'RETIRE_SELF' }
  | { type: 'RETIRE_ALLY_RGS'; count: number; clan?: string }
  | { type: 'DISCARD_HAND'; count: number; sameClan?: boolean; exactName?: string; grade?: number };

export type EffectDef =
  | {
      type: 'ADD_MODIFIER';
      target: 'SELF' | 'NEW_VANGUARD' | 'ATTACKED_UNIT' | 'VANGUARD' | 'BOOSTED_UNIT';
      stat: ModifierStat;
      value: number | boolean;
      duration: ModifierDuration;
    }
  | {
      type: 'BUFF_ALLY_RGS';
      maxCount: number;
      clan?: string;
      includeVanguard?: boolean;
      excludeSelf?: boolean;
      stat: ModifierStat;
      value: number;
      duration: ModifierDuration;
    }
  | { type: 'DRAW'; count: number }
  | { type: 'SOUL_CHARGE'; count: number }
  | { type: 'COUNTER_CHARGE'; count: number }
  | { type: 'RETIRE_OPPONENT_RG'; count: number; maxGrade?: number; minGrade?: number; all?: boolean }
  | { type: 'OPPONENT_RETIRE_OWN_RG'; count: number }
  | { type: 'STIL_VAMPIR_SWAP' }
  | { type: 'STAND_SELF' }
  | { type: 'STAND_VANGUARD' }
  | { type: 'STAND_ALLY_RG'; count: number }
  | { type: 'STAND_SAME_COLUMN_RG' }
  | { type: 'MOVE_SELF_TO_RC' }
  | { type: 'PUT_SELF_FROM_DROP_TO_SOUL' }
  | { type: 'RETURN_SELF_TO_DECK' }
  | {
      type: 'SUPERIOR_CALL_FROM_DECK';
      maxGrade?: number;
      exactNames?: string[];
      nameContains?: string;
      race?: string;
      clan?: string;
      allowTrigger?: boolean;
      sameColumn?: boolean;
    }
  | { type: 'REVEAL_TOP_CALL_IF_CLAN'; clan: string }
  | { type: 'SUPERIOR_RIDE_FROM_DECK'; exactName: string }
  | { type: 'CALL_FROM_SOUL'; exactName: string }
  | { type: 'PUT_HAND_TO_SOUL'; clan?: string }
  | { type: 'SEARCH_DECK_TO_HAND'; maxGrade?: number; nameContains?: string; exactName?: string; clan?: string }
  | { type: 'GRANT_TEMP_ABILITY'; ability: AbilityDef; duration: ModifierDuration }
  | { type: 'SCHEDULE_RETURN_SELF_TO_DECK_AT_END' }
  | { type: 'SCHEDULE_END_OF_TURN_DAMAGE'; count: number };

export interface AbilityDef {
  id: string;
  type: AbilityType;
  description: string;
  zones: ('VC' | 'RC' | 'GC' | 'HAND' | 'DROP')[];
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

export interface BattleContext {
  step: BattleStep;
  attackerId: string;
  attackerCircle: FrontCircleId;
  boosterId?: string;
  targetId: string;
  targetCircle: FrontCircleId;
  guardIds: string[];
  interceptOrigins?: Record<string, 'FL' | 'FR'>;
  lockedGuardIds?: string[];
  remainingDrives: number;
  remainingDamage: number;
  didHit?: boolean;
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
    | 'SELECT_RETIRE_TARGET'
    | 'SELECT_OPPONENT_OWN_RETIRE'
    | 'SELECT_STIL_VAMPIR_TARGET'
    | 'SELECT_FORCED_RIDE_FROM_SOUL'
    | 'SELECT_CIRCLE'
    | 'SELECT_CALL_CARD_FROM_DECK'
    | 'SELECT_CALL_CIRCLE'
    | 'SELECT_SEARCH_DECK_TO_HAND'
    | 'SELECT_HAND_TO_SOUL'
    | 'SELECT_BUFF_TARGETS'
    | 'SELECT_STAND_ALLY_RG';
  remainingCosts: CostDef[];
  remainingEffects: EffectDef[];
  discardSameClan?: string;
  discardCount?: number;
  retireMaxGrade?: number;
  buffEffect?: { stat: ModifierStat; value: number; duration: ModifierDuration };
  pendingCallCardId?: string;
  pendingCallFromZone?: 'DECK' | 'SOUL';
  pendingCallSameColumn?: boolean;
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
  endOfTurnForcedRideFromSoul: PlayerId[];
  endOfTurnSelfDamage: { playerId: PlayerId; count: number }[];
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
      targetCircle: FrontCircleId;
      boost: boolean;
    }
  | { type: 'CALL_GUARD'; playerId: PlayerId; cardInstanceId: string }
  | { type: 'REMOVE_GUARD'; playerId: PlayerId; cardInstanceId: string }
  | { type: 'INTERCEPT'; playerId: PlayerId; circleId: 'FL' | 'FR' }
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
