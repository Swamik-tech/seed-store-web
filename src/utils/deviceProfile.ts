export type HardwareTier = 1 | 2 | 3;

export interface DeviceProfile {
  readonly tier: HardwareTier;
  readonly cores: number;
  readonly memoryGb: number;
  readonly reducedMotion: boolean;
}

let cachedProfile: DeviceProfile | null = null;

export function getDeviceProfile(): DeviceProfile {
  if (cachedProfile) return cachedProfile;

  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 4;
  const memoryGb = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const reducedMotion =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  let tier: HardwareTier = 2;
  if (reducedMotion || memoryGb <= 4 || cores <= 2) tier = 1;
  else if (memoryGb >= 12 && cores >= 8) tier = 3;

  cachedProfile = Object.freeze({ tier, cores, memoryGb, reducedMotion });
  return cachedProfile;
}

export function applyDeviceProfileClasses(): DeviceProfile {
  const profile = getDeviceProfile();
  const root = document.documentElement;
  root.classList.remove('tier-1', 'tier-2', 'tier-3', 'reduced-motion');
  root.classList.add(`tier-${profile.tier}`);
  if (profile.reducedMotion) root.classList.add('reduced-motion');
  return profile;
}
