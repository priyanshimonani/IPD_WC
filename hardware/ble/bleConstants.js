// ── Primary Service ───────────────────────────────────────────
export const SERVICES = {
  WEARCARE_PRIMARY: "4fafc201-1fb5-459e-8fcc-c5c9c331914b",
};

// ── Characteristics ───────────────────────────────────────────
export const CHARACTERISTICS = {
  COMMAND_WRITE: "beb5483e-36e1-4688-b7f5-ea07361b26a8",

  SENSOR_DATA: "00000000-0000-0000-0000-000000000001",
  DEVICE_STATUS: "00000000-0000-0000-0000-000000000002",
  GPS_DATA: "00000000-0000-0000-0000-000000000003",
  ALERT_NOTIFY: "00000000-0000-0000-0000-000000000004",
};

export const DEVICE = {
  NAME_PREFIX: "WearCare",
};

export const SCAN = {
  DURATION_MS: 10000,
  ALLOW_DUPLICATES: false,
};