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

  loadConnectedCaregivers: async () => {
  set({ isLoading: true, error: null });

  const result =
    await connectionService.getConnectedCaregivers();

  if (!result.success) {
    set({
      error: result.error,
      isLoading: false,
    });
    return;
  }

  set({
    connectedCaregivers: result.caregivers.map((c) => ({
      ...c,
      name: c.caregiver_name?.split(' ')[0],
      fullName: c.caregiver_name,
      phone: c.caregiver_phone,
      email: c.caregiver_email,
    })),
    isLoading: false,
  });
},

loadConnectedSeniors: async () => {
  set({ isLoading: true, error: null });

  const result =
    await connectionService.getConnectedSeniors();

  if (!result.success) {
    set({
      error: result.error,
      isLoading: false,
    });
    return;
  }

  set({
    connectedSeniors: result.seniors.map((s) => ({
      ...s,
      name: s.senior_name?.split(' ')[0],
      fullName: s.senior_name,
      phone: s.senior_phone,
      email: s.senior_email,
    })),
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