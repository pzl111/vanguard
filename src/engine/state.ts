import {
  BackCircleId,
  CardDefinition,
  CardInstance,
  CircleId,
  FrontCircleId,
  GameState,
  PlayerId,
  RearguardCircleId,
} from './types.ts';

export const FRONT_CIRCLES: FrontCircleId[] = ['FL', 'VC', 'FR'];
export const BACK_CIRCLES: BackCircleId[] = ['BL', 'BC', 'BR'];
export const ALL_CIRCLES: CircleId[] = ['FL', 'VC', 'FR', 'BL', 'BC', 'BR'];
export const REARGUARD_CIRCLES: RearguardCircleId[] = ['FL', 'FR', 'BL', 'BC', 'BR'];

export const BEHIND_CIRCLE: Record<FrontCircleId, BackCircleId> = {
  FL: 'BL',
  VC: 'BC',
  FR: 'BR',
};

export const FRONT_OF_CIRCLE: Record<BackCircleId, FrontCircleId> = {
  BL: 'FL',
  BC: 'VC',
  BR: 'FR',
};

export function opponentOf(playerId: PlayerId): PlayerId {
  return playerId === 'P1' ? 'P2' : 'P1';
}

export function getCardDef(
  registry: Record<string, CardDefinition>,
  instance: CardInstance
): CardDefinition {
  const def = registry[instance.cardDefId];
  if (!def) {
    throw new Error(`Unknown card definition: ${instance.cardDefId}`);
  }
  return def;
}

export function getFieldUnitIds(state: GameState, playerId: PlayerId): string[] {
  const circles = state.players[playerId].circles;
  const ids: string[] = [];
  for (const c of ALL_CIRCLES) {
    const id = circles[c];
    if (id) ids.push(id);
  }
  return ids;
}

export function getRearguardIds(state: GameState, playerId: PlayerId): string[] {
  const circles = state.players[playerId].circles;
  const ids: string[] = [];
  for (const c of REARGUARD_CIRCLES) {
    const id = circles[c];
    if (id) ids.push(id);
  }
  return ids;
}

export function getVanguard(state: GameState, playerId: PlayerId): CardInstance | null {
  const vgId = state.players[playerId].circles.VC;
  return vgId ? state.cards[vgId] : null;
}

export function cloneState(state: GameState): GameState {
  return structuredClone(state);
}
