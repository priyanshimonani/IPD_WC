/**
 * DEMO_SENIOR — the sample senior (Kamala Sharma) used in dev builds when no real
 * senior is linked yet, so caretaker screens agree with each other in a demo.
 * Release builds get null and show only real links.
 */
import { MOCK_LINKED_SENIORS } from '@/data';

export const DEMO_SENIOR = __DEV__
  ? {
      ...MOCK_LINKED_SENIORS[0],
      connection_id: 'demo',
      senior_name: MOCK_LINKED_SENIORS[0].fullName,
      senior_phone: null,
    }
  : null;
