import { describe, expect, it } from 'vitest';
import {
  CARD_REGISTRY,
  getKageroStarterDeck,
  getRoyalPaladinStarterDeck,
} from '../../cards/starterDecks.ts';
import { applyInput, createInitialState } from '../../engine/engine.ts';
import type { PlayerInput } from '../../engine/types.ts';
import {
  generateRoomCode,
  isValidRoomCode,
  normalizeRoomCode,
} from '../multiplayer.ts';

describe('multiplayer utilities and lockstep determinism', () => {
  it('generates valid 5-character room codes without ambiguous chars', () => {
    for (let i = 0; i < 30; i++) {
      const code = generateRoomCode();
      expect(code).toHaveLength(5);
      expect(isValidRoomCode(code)).toBe(true);
      expect(code).not.toMatch(/[0O1I]/);
    }
  });

  it('normalizes and validates room codes', () => {
    expect(normalizeRoomCode('  ab-34k ')).toBe('AB34K');
    expect(isValidRoomCode('ab34k')).toBe(true);
    expect(isValidRoomCode('AB')).toBe(false);
    expect(isValidRoomCode('ABCDEFGHI')).toBe(false);
  });

  it('keeps two independent lockstep clients in identical state across turns', () => {
    const p1Deck = getRoyalPaladinStarterDeck();
    const p2Deck = getKageroStarterDeck();
    const opts = {
      seed: 424242,
      firstPlayer: 'P1' as const,
      p1Name: 'Host',
      p2Name: 'Guest',
      p1StarterDefId: p1Deck.starter,
      p1DeckDefIds: p1Deck.deck,
      p2StarterDefId: p2Deck.starter,
      p2DeckDefIds: p2Deck.deck,
      registry: CARD_REGISTRY,
    };

    let clientA = createInitialState(opts).state;
    let clientB = createInitialState(opts).state;
    expect(clientA).toEqual(clientB);

    const inputs: PlayerInput[] = [
      { type: 'REDRAW', playerId: 'P1', returnCardIds: [clientA.players.P1.hand[0]] },
      { type: 'REDRAW', playerId: 'P2', returnCardIds: [] },
      { type: 'SKIP_RIDE', playerId: 'P1' },
      { type: 'END_TURN', playerId: 'P1' },
    ];

    for (const input of inputs) {
      const resA = applyInput(clientA, CARD_REGISTRY, input);
      const resB = applyInput(clientB, CARD_REGISTRY, input);
      expect(resA.error).toBeUndefined();
      expect(resB.error).toBeUndefined();
      clientA = resA.state;
      clientB = resB.state;
      expect(clientA).toEqual(clientB);
    }
  });
});
