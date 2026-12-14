import { create } from 'zustand';
import { api, refreshSession, hasAccessToken, type Me } from '@als/api-client';

type Status = 'booting' | 'anonymous' | 'authenticated';

interface SessionState {
  status: Status;
  me: Me | null;
  /** Set when the API reports the session ended (401 after refresh failed). */
  expired: boolean;
  boot: () => Promise<void>;
  loadMe: () => Promise<Me>;
  signedOut: (reason?: 'logout' | 'expired') => void;
}

export const useSession = create<SessionState>((set, get) => ({
  status: 'booting',
  me: null,
  expired: false,
  async boot() {
    // The access token only lives in memory; after a reload the httpOnly refresh cookie gets a new one.
    if (!hasAccessToken() && !(await refreshSession())) return set({ status: 'anonymous' });
    try {
      await get().loadMe();
    } catch {
      set({ status: 'anonymous', me: null });
    }
  },
  async loadMe() {
    const me = await api.me();
    set({ status: 'authenticated', me, expired: false });
    return me;
  },
  signedOut(reason = 'logout') {
    set({ status: 'anonymous', me: null, expired: reason === 'expired' });
  },
}));
