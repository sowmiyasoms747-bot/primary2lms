// Runtime switches for the mock API (mock mode only). Changed from the mock panel or URL parameters.
const KEY = 'als-mock-settings';

export interface MockSettings {
  /** 300–800 ms random latency on every call. */
  latency: boolean;
  /** Every request fails as a network error. */
  offline: boolean;
  /** Seconds before a submitted assignment shows the (mock) teacher's marks. */
  gradeDelaySec: number;
}

function load(): MockSettings {
  const defaults: MockSettings = { latency: true, offline: false, gradeDelaySec: 20 };
  try {
    return { ...defaults, ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<MockSettings>) };
  } catch {
    return defaults;
  }
}

export const mockSettings: MockSettings = load();

export function updateMockSettings(patch: Partial<MockSettings>): void {
  Object.assign(mockSettings, patch);
  localStorage.setItem(KEY, JSON.stringify(mockSettings));
}
