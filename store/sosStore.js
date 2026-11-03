import { create } from 'zustand';

const createEvent = (type, incidentId) => ({
  id: `${incidentId}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  type,
  timestamp: new Date().toISOString(),
  incidentId,
});

const createIncidentId = (isSimulated = false) =>
  `${isSimulated ? 'test-' : ''}${Date.now()}-${Math.random().toString(36).slice(2)}`;

const ACTIVE_STATUSES = ['countdown', 'alerting', 'acknowledged', 'escalating'];

export const useSOSStore = create((set, get) => ({
  status: 'idle',
  incident: null,
  events: [],
  activationLog: [],

  startFallCountdown: ({ seniorName = 'Senior', isSimulated = false } = {}) => {
    const state = get();
    if (ACTIVE_STATUSES.includes(state.status) && state.incident) {
      const event = createEvent('repeated_fall_detection', state.incident.id);
      set((current) => ({
        status:
          current.status === 'acknowledged' ||
          current.status === 'escalating'
            ? 'alerting'
            : current.status,
        incident: {
          ...current.incident,
          repeatedFallCount: (current.incident.repeatedFallCount || 0) + 1,
          fallDetectionTimestamps: [
            ...(current.incident.fallDetectionTimestamps || []),
            event.timestamp,
          ],
        },
        events: [...current.events, event],
      }));
      return;
    }

    const now = new Date().toISOString();
    const incidentId = createIncidentId(isSimulated);
    const event = createEvent('fall_detected', incidentId);
    set({
      status: 'countdown',
      incident: {
        id: incidentId,
        seniorName,
        isSimulated,
        trigger: 'fall',
        countdownKind: 'fall',
        startedAt: now,
        response: 'No response',
        repeatCount: 0,
        repeatedFallCount: 0,
        fallDetectionTimestamps: [now],
        activationTimestamps: [],
      },
      events: [event, createEvent('countdown_started', incidentId)],
      activationLog: get().activationLog,
    });
  },

  startSOSCountdown: ({ seniorName = 'Senior' } = {}) => {
    const state = get();
    if (state.status === 'countdown' && state.incident) {
      const event = {
        ...createEvent('repeated_sos_press_during_countdown', state.incident.id),
        source: 'manual',
      };
      set((current) => ({
        incident: {
          ...current.incident,
          repeatCount: (current.incident.repeatCount || 0) + 1,
          repeatTimestamps: [
            ...(current.incident.repeatTimestamps || []),
            event.timestamp,
          ],
        },
        events: [...current.events, event],
      }));
      return;
    }

    if (ACTIVE_STATUSES.includes(state.status) && state.incident) {
      const event = {
        ...createEvent('repeated_sos_countdown_started', state.incident.id),
        source: 'manual',
      };
      set((current) => ({
        status: 'countdown',
        incident: {
          ...current.incident,
          pendingRepeat: true,
          countdownKind: 'manual',
          countdownPreviousStatus: current.status,
          repeatCount: (current.incident.repeatCount || 0) + 1,
          repeatTimestamps: [
            ...(current.incident.repeatTimestamps || []),
            event.timestamp,
          ],
        },
        events: [...current.events, event],
      }));
      return;
    }

    const now = new Date().toISOString();
    const incidentId = createIncidentId();
    const event = {
      ...createEvent('sos_countdown_started', incidentId),
      source: 'manual',
    };
    set({
      status: 'countdown',
      incident: {
        id: incidentId,
        seniorName,
        isSimulated: false,
        trigger: 'manual',
        countdownKind: 'manual',
        startedAt: now,
        response: 'No response',
        repeatCount: 0,
        activationTimestamps: [],
      },
      events: [event],
    });
  },

  cancelCountdown: () => {
    if (get().status !== 'countdown') return;
    const { incident } = get();
    const incidentId = incident?.id;
    if (incident?.pendingRepeat) {
      set((state) => ({
        status: incident.countdownPreviousStatus || 'alerting',
        incident: {
          ...incident,
          pendingRepeat: false,
          countdownKind: undefined,
          countdownPreviousStatus: undefined,
        },
        events: [...state.events, createEvent('repeated_sos_cancelled', incidentId)],
      }));
      return;
    }

    set((state) => ({
      status: 'cancelled',
      incident: {
        ...state.incident,
        countdownKind: undefined,
        response: "I'm OK",
      },
      events: [...state.events, createEvent('senior_cancelled', incidentId)],
    }));
  },

  recordSeniorResponse: (response, eventType) => {
    const incidentId = get().incident?.id;
    set((state) => ({
      incident: state.incident
        ? { ...state.incident, response, respondedAt: new Date().toISOString() }
        : state.incident,
      events: eventType
        ? [...state.events, createEvent(eventType, incidentId)]
        : state.events,
    }));
  },

  recordSOSActivation: ({ source = 'manual', seniorName = 'Senior' } = {}) => {
    const state = get();
    const now = new Date().toISOString();
    const previousIncident = state.incident;
    const isRepeat = ACTIVE_STATUSES.includes(state.status) && Boolean(previousIncident);

    if (state.status === 'countdown' && previousIncident) {
      const isRepeatedActivation = Boolean(previousIncident.pendingRepeat);
      const event = {
        ...createEvent(
          isRepeatedActivation ? 'repeated_sos_press' : 'sos_activated',
          previousIncident.id
        ),
        source,
      };
      set((current) => ({
        status: 'alerting',
        incident: {
          ...current.incident,
          pendingRepeat: false,
          countdownKind: undefined,
          countdownPreviousStatus: undefined,
          response: source === 'senior_help_now' ? 'GET HELP' : current.incident.response,
          lastSOSAt: now,
          activationTimestamps: [
            ...(current.incident.activationTimestamps || []),
            now,
          ],
        },
        events: [...current.events, event],
        activationLog: [...current.activationLog, event],
      }));
      return;
    }

    if (isRepeat) {
      const event = {
        ...createEvent('repeated_sos_press', previousIncident.id),
        source,
      };
      set((current) => ({
        status:
          current.status === 'acknowledged' ||
          current.status === 'escalating'
            ? 'alerting'
            : current.status,
        incident: {
          ...current.incident,
          repeatCount: (current.incident.repeatCount || 0) + 1,
          lastSOSAt: now,
          activationTimestamps: [
            ...(current.incident.activationTimestamps || []),
            now,
          ],
        },
        events: [...current.events, event],
        activationLog: [...current.activationLog, event],
      }));
      return;
    }

    const incidentId = createIncidentId();
    const event = {
      ...createEvent('sos_activated', incidentId),
      source,
    };
    set((current) => ({
      status: 'alerting',
      incident: {
        id: incidentId,
        seniorName,
        isSimulated: false,
        trigger: source,
        startedAt: now,
        lastSOSAt: now,
        response: 'No response',
        repeatCount: 0,
        activationTimestamps: [now],
      },
      events: [event],
      activationLog: [...current.activationLog, event],
    }));
  },

  undoSOSActivation: () => {
    if (!['alerting', 'acknowledged'].includes(get().status)) return;
    const incidentId = get().incident?.id;
    set((state) => ({
      status: 'cancelled',
      incident: {
        ...state.incident,
        response: 'SOS activation undone by senior',
      },
      events: [...state.events, createEvent('sos_activation_undone', incidentId)],
    }));
  },

  acknowledge: () => {
    if (!['alerting', 'escalating'].includes(get().status)) return;
    const incidentId = get().incident?.id;
    set((state) => ({
      status: 'acknowledged',
      events: [...state.events, createEvent('guardian_acknowledged', incidentId)],
    }));
  },

  resolve: () => {
    if (!['alerting', 'acknowledged', 'escalating'].includes(get().status)) return;
    const incidentId = get().incident?.id;
    set((state) => ({
      status: 'resolved',
      incident: { ...state.incident, resolvedAt: new Date().toISOString() },
      events: [...state.events, createEvent('incident_resolved', incidentId)],
    }));
  },

  reset: () => set({ status: 'idle', incident: null, events: [] }),
}));
