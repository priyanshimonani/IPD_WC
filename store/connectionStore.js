import { create } from 'zustand';
import { connectionService } from '@/services';

export const useConnectionStore = create((set) => ({
  // ── State ───────────────────────────────────────────────
  pendingReceived: [],
  pendingSent: [],

  connectedCaregivers: [],
  connectedSeniors: [],

  isLoading: false,
  error: null,

  // ── Pending Requests ────────────────────────────────────

  loadReceivedRequests: async () => {
    set({ isLoading: true, error: null });

    const result = await connectionService.getReceivedRequests();

    if (!result.success) {
      set({
        error: result.error,
        isLoading: false,
      });
      return;
    }

    set({
      pendingReceived: result.requests,
      isLoading: false,
    });
  },

  loadSentRequests: async () => {
    set({ isLoading: true, error: null });

    const result = await connectionService.getSentRequests();

    if (!result.success) {
      set({
        error: result.error,
        isLoading: false,
      });
      return;
    }

    set({
      pendingSent: result.requests,
      isLoading: false,
    });
  },

 acceptRequest: async (connectionId) => {
  const result =
    await connectionService.acceptConnection(connectionId);

  if (result.success) {
    await useConnectionStore.getState().loadReceivedRequests();
  }

  return result;
},

  rejectRequest: async (connectionId) => {
  const result =
    await connectionService.rejectConnection(connectionId);

  if (result.success) {
    await useConnectionStore.getState().loadReceivedRequests();
  }

  return result;
},

  clear: () =>
    set({
      pendingReceived: [],
      pendingSent: [],
      connectedCaregivers: [],
      connectedSeniors: [],
      error: null,
    }),
}));