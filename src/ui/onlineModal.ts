import {
  isSupabaseConfigured,
  isValidRoomCode,
  normalizeRoomCode,
  type MatchStartPayload,
  OnlineRoomClient,
} from '../net/multiplayer.ts';
import type { PlayerId } from '../engine/types.ts';
import type { OnlineDeckController } from './deckBuilder.ts';
import { playMenuClickSound } from './sound.ts';

const PLAYER_NAME_STORAGE_KEY = 'vg_online_player_name';

export interface OnlineModalOptions {
  deckController: OnlineDeckController;
  initialRoomCode?: string;
  onMatchReady: (
    room: OnlineRoomClient,
    payload: MatchStartPayload,
    localRole: PlayerId
  ) => void;
  onClose?: () => void;
}

function getSavedPlayerName(): string {
  try {
    return window.localStorage.getItem(PLAYER_NAME_STORAGE_KEY)?.trim() || '';
  } catch {
    return '';
  }
}

function savePlayerName(name: string): void {
  try {
    window.localStorage.setItem(PLAYER_NAME_STORAGE_KEY, name.trim());
  } catch {
    // Ignore storage quota/privacy errors
  }
}

export function getInviteLinkForRoom(code: string): string {
  if (typeof window === 'undefined') return code;
  const url = new URL(window.location.href);
  url.searchParams.set('room', code);
  return url.toString();
}

export function openOnlineRoomModal(options: OnlineModalOptions): () => void {
  const overlay = document.createElement('div');
  overlay.className = 'mobile-drawer-backdrop online-modal-overlay';

  const card = document.createElement('div');
  card.className = 'mobile-drawer online-modal-card';
  overlay.appendChild(card);

  let activeRoom: OnlineRoomClient | null = null;
  let handoffComplete = false;
  let mode: 'CHOOSING' | 'WAITING_HOST' | 'JOINING' = 'CHOOSING';
  let statusMessage = isSupabaseConfigured()
    ? ''
    : 'Online multiplayer is not configured.';
  let statusTone: 'neutral' | 'ok' | 'err' = isSupabaseConfigured() ? 'neutral' : 'err';
  let currentRoomCode = normalizeRoomCode(options.initialRoomCode ?? '');
  let playerName = getSavedPlayerName() || 'Fighter';

  const cleanup = (disconnectRoom = true) => {
    if (disconnectRoom && activeRoom && !handoffComplete) {
      void activeRoom.disconnect();
      activeRoom = null;
    }
    overlay.remove();
    options.onClose?.();
  };

  overlay.addEventListener('click', (ev) => {
    if (ev.target === overlay) {
      playMenuClickSound();
      cleanup(true);
    }
  });

  const makeRoomClient = (): OnlineRoomClient => {
    return new OnlineRoomClient({
      onStatusChange: (msg) => {
        statusMessage = msg;
        statusTone = 'neutral';
        render();
      },
      onError: (msg) => {
        statusMessage = msg;
        statusTone = 'err';
        mode = 'CHOOSING';
        render();
      },
      onMatchStart: (payload, localRole) => {
        handoffComplete = true;
        const room = activeRoom!;
        overlay.remove();
        options.onMatchReady(room, payload, localRole);
      },
      onRemoteInput: () => {
        // Handled after handoff to MinimalVanguardApp
      },
      onSyncRequested: () => {
        // Handled after handoff to MinimalVanguardApp
      },
      onSyncState: () => {
        // Handled after handoff to MinimalVanguardApp
      },
    });
  };

  const render = () => {
    card.innerHTML = '';

    const head = document.createElement('div');
    head.className = 'mobile-drawer-head online-modal-head';
    head.innerHTML = `<span>ONLINE DUEL</span>`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mobile-drawer-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.textContent = '✕';
    closeBtn.onclick = () => {
      playMenuClickSound();
      cleanup(true);
    };
    head.appendChild(closeBtn);
    card.appendChild(head);

    const deckWrap = document.createElement('div');
    deckWrap.className = 'online-deck-card-wrap';
    deckWrap.appendChild(
      options.deckController.renderDeckCard({
        disabled: mode !== 'CHOOSING',
        onChanged: () => render(),
        onNavigateOut: () => {
          overlay.style.display = 'none';
        },
        onNavigateBack: () => {
          overlay.style.display = '';
          render();
        },
      })
    );
    card.appendChild(deckWrap);

    if (mode === 'WAITING_HOST') {
      const waitBox = document.createElement('div');
      waitBox.className = 'online-wait-box';
      waitBox.innerHTML = `
        <div class="online-wait-label">SHARE THIS ROOM CODE</div>
        <div class="online-room-code">${currentRoomCode}</div>
      `;

      const copyRow = document.createElement('div');
      copyRow.className = 'online-copy-row';

      const copyCodeBtn = document.createElement('button');
      copyCodeBtn.type = 'button';
      copyCodeBtn.className = 'db-btn accent-outline';
      copyCodeBtn.textContent = 'Copy Code';
      copyCodeBtn.onclick = async () => {
        playMenuClickSound();
        try {
          await navigator.clipboard.writeText(currentRoomCode);
          statusMessage = `Copied room code ${currentRoomCode}!`;
          statusTone = 'ok';
          render();
        } catch {
          statusMessage = `Room code: ${currentRoomCode}`;
          statusTone = 'neutral';
          render();
        }
      };

      const copyLinkBtn = document.createElement('button');
      copyLinkBtn.type = 'button';
      copyLinkBtn.className = 'db-btn primary';
      copyLinkBtn.textContent = 'Copy Invite Link';
      copyLinkBtn.onclick = async () => {
        playMenuClickSound();
        const link = getInviteLinkForRoom(currentRoomCode);
        try {
          await navigator.clipboard.writeText(link);
          statusMessage = 'Invite link copied to clipboard!';
          statusTone = 'ok';
          render();
        } catch {
          statusMessage = link;
          statusTone = 'neutral';
          render();
        }
      };

      copyRow.append(copyCodeBtn, copyLinkBtn);
      waitBox.appendChild(copyRow);
      card.appendChild(waitBox);

      if (statusMessage) {
        const statusEl = document.createElement('div');
        statusEl.className = `online-status is-${statusTone}`;
        statusEl.textContent = statusMessage;
        card.appendChild(statusEl);
      }

      const cancelWaitBtn = document.createElement('button');
      cancelWaitBtn.type = 'button';
      cancelWaitBtn.className = 'db-btn secondary online-full-btn';
      cancelWaitBtn.textContent = 'Cancel Room';
      cancelWaitBtn.onclick = async () => {
        playMenuClickSound();
        if (activeRoom) {
          await activeRoom.disconnect();
          activeRoom = null;
        }
        mode = 'CHOOSING';
        statusMessage = '';
        statusTone = 'neutral';
        render();
      };
      card.appendChild(cancelWaitBtn);
      return;
    }

    const configured = isSupabaseConfigured();
    const deckValid = options.deckController.isValid();

    const nameGroup = document.createElement('label');
    nameGroup.className = 'online-field';
    nameGroup.innerHTML = `<span>Display Name</span>`;
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.maxLength = 18;
    nameInput.placeholder = 'Your Fighter Name';
    nameInput.value = playerName;
    nameInput.disabled = mode === 'JOINING';
    nameInput.oninput = () => {
      playerName = nameInput.value;
    };
    nameGroup.appendChild(nameInput);
    card.appendChild(nameGroup);

    const createBtn = document.createElement('button');
    createBtn.type = 'button';
    createBtn.className = 'db-btn primary online-full-btn';
    createBtn.textContent = 'Create Room';
    createBtn.disabled = !configured || !deckValid || mode === 'JOINING';
    createBtn.onclick = async () => {
      playMenuClickSound();
      if (!options.deckController.isValid()) return;
      const resolvedDeck = options.deckController.resolveDeckForMatch();
      const trimmedName = playerName.trim() || 'Player 1';
      playerName = trimmedName;
      savePlayerName(trimmedName);
      mode = 'JOINING';
      statusMessage = 'Creating room...';
      statusTone = 'neutral';
      render();
      try {
        activeRoom = makeRoomClient();
        const code = await activeRoom.createRoom(trimmedName, resolvedDeck);
        currentRoomCode = code;
        mode = 'WAITING_HOST';
        statusMessage = `Waiting for opponent to join room ${code}...`;
        statusTone = 'neutral';
        render();
      } catch (err) {
        statusMessage = err instanceof Error ? err.message : String(err);
        statusTone = 'err';
        mode = 'CHOOSING';
        render();
      }
    };
    card.appendChild(createBtn);

    const divider = document.createElement('div');
    divider.className = 'online-divider';
    divider.innerHTML = '<span>OR JOIN EXISTING ROOM</span>';
    card.appendChild(divider);

    const joinRow = document.createElement('div');
    joinRow.className = 'online-join-row';

    const codeInput = document.createElement('input');
    codeInput.type = 'text';
    codeInput.maxLength = 8;
    codeInput.placeholder = 'ROOM CODE';
    codeInput.value = currentRoomCode;
    codeInput.className = 'online-code-input';
    codeInput.disabled = !configured || mode === 'JOINING';
    codeInput.oninput = () => {
      currentRoomCode = normalizeRoomCode(codeInput.value);
      codeInput.value = currentRoomCode;
    };

    const joinBtn = document.createElement('button');
    joinBtn.type = 'button';
    joinBtn.className = 'db-btn accent-outline';
    joinBtn.textContent = mode === 'JOINING' ? 'Joining...' : 'Join Room';
    joinBtn.disabled = !configured || !deckValid || mode === 'JOINING';
    joinBtn.onclick = async () => {
      playMenuClickSound();
      if (!options.deckController.isValid()) return;
      const code = normalizeRoomCode(codeInput.value);
      if (!isValidRoomCode(code)) {
        statusMessage = 'Enter a valid 5-character room code.';
        statusTone = 'err';
        render();
        return;
      }
      const resolvedDeck = options.deckController.resolveDeckForMatch();
      const trimmedName = playerName.trim() || 'Player 2';
      playerName = trimmedName;
      savePlayerName(trimmedName);
      currentRoomCode = code;
      mode = 'JOINING';
      statusMessage = `Joining room ${code}...`;
      statusTone = 'neutral';
      render();
      try {
        activeRoom = makeRoomClient();
        await activeRoom.joinRoom(code, trimmedName, resolvedDeck);
        statusMessage = `Joined room ${code}! Waiting for host to start duel...`;
        statusTone = 'ok';
        render();
      } catch (err) {
        statusMessage = err instanceof Error ? err.message : String(err);
        statusTone = 'err';
        mode = 'CHOOSING';
        render();
      }
    };

    joinRow.append(codeInput, joinBtn);
    card.appendChild(joinRow);

    if (statusMessage) {
      const statusEl = document.createElement('div');
      statusEl.className = `online-status is-${statusTone}`;
      statusEl.textContent = statusMessage;
      card.appendChild(statusEl);
    }
  };

  render();
  document.body.appendChild(overlay);
  return () => cleanup(true);
}
