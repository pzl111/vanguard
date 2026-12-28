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
  | 'POWER_PER_ALLY_RG';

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
  | 'UNIT_PLACED_ON_GC'
  | 'ATTACK_DECLARED'
  | 'ATTACK_HIT'
  | 'ATTACK_HIT_VG'
  | 'BOOSTED_ATTACK_HIT';

export type ConditionDef =
  | { type: 'DAMAGE_AT_LEAST'; count: number } // Limit Break 4 / 5
  | { type: 'SOUL_CONTAINS_NAME'; cardName: string } // Crossride / Soul check
  | { type: 'VG_NAME_CONTAINS'; substring: string }
  | { type: 'BOOSTED_UNIT_NAME_CONTAINS'; substring: string }
  | { type: 'IN_ZONE'; zone: 'VC' | 'RC' | 'GC' }
  | { type: 'IS_STANDING' }
  | { type: 'ONCE_PER_TURN' }
  | { type: 'IS_YOUR_TURN' };

export type CostDef =
  | { type: 'COUNTER_BLAST'; count: number }
  | { type: 'SOUL_BLAST'; count: number }
  | { type: 'REST_SELF' }
  | { type: 'PUT_SELF_TO_SOUL' }
  | { type: 'RETIRE_SELF' }
  | { type: 'DISCARD_HAND'; count: number; sameClan?: boolean; exactName?: string };

export type EffectDef =
  | {
      type: 'ADD_MODIFIER';
      target: 'SELF' | 'NEW_VANGUARD' | 'ATTACKED_UNIT' | 'VANGUARD';
      stat: ModifierStat;
      value: number | boolean;
      duration: ModifierDuration;
    }
  | { type: 'DRAW'; count: number }
  | { type: 'SOUL_CHARGE'; count: number }
  | { type: 'COUNTER_CHARGE'; count: number }
  | { type: 'RETIRE_OPPONENT_RG'; count: number; maxGrade?: number; minGrade?: number }
  | { type: 'STAND_SELF' }
  | { type: 'MOVE_SELF_TO_RC' }
  | { type: 'SUPERIOR_CALL_FROM_DECK'; maxGrade: number }
  | { type: 'SEARCH_DECK_TO_HAND'; maxGrade?: number; nameContains?: string };

export interface AbilityDef {
  id: string;
  type: AbilityType;
  description: string;
  zones: ('VC' | 'RC' | 'GC')[];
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
  context: {
    newVanguardId?: string;
    attackedUnitId?: string;
  };
}

export interface PendingTriggerState {
  source: 'DRIVE' | 'DAMAGE';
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
  context: {
    newVanguardId?: string;
    attackedUnitId?: string;
  };
  step: 'CONFIRM' | 'PAY_DISCARD' | 'SELECT_RETIRE_TARGET' | 'SELECT_CIRCLE';
  remainingCosts: CostDef[];
  remainingEffects: EffectDef[];
  discardSameClan?: string;
  discardCount?: number;
  retireMaxGrade?: number;
  announced?: boolean;
}

export type GameEventType =
  | 'GAME_STARTED'
  | 'REDRAW_DONE'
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
