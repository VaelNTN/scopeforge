export interface ProLicenseState {
  active: boolean;
  key: string;
  validatedAt: string;
  customerEmail?: string;
}

const STORAGE_KEY = 'scopeforge_pro_v1';

export function getStoredProState(): ProLicenseState {
  if (typeof window === 'undefined') {
    return { active: false, key: '', validatedAt: '' };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { active: false, key: '', validatedAt: '' };
    const parsed = JSON.parse(raw) as Partial<ProLicenseState>;
    return {
      active: Boolean(parsed.active && parsed.key),
      key: typeof parsed.key === 'string' ? parsed.key : '',
      validatedAt: typeof parsed.validatedAt === 'string' ? parsed.validatedAt : '',
      customerEmail: typeof parsed.customerEmail === 'string' ? parsed.customerEmail : undefined,
    };
  } catch {
    return { active: false, key: '', validatedAt: '' };
  }
}

export function clearStoredProState(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
}

function saveProState(state: ProLicenseState): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export interface LicenseValidationResult {
  ok: boolean;
  message: string;
  state?: ProLicenseState;
}

/** The Polar API version this site is written for (sent as the Polar-Version header). */
export const POLAR_API_VERSION = '2026-10';

export async function validatePolarLicenseKey(rawKey: string): Promise<LicenseValidationResult> {
  const key = rawKey.trim();
  if (!key) {
    return { ok: false, message: 'Please enter your Polar license key.' };
  }

  // Strictly dev-only test key for local QA — never active in production builds
  if (import.meta.env.DEV && key === 'DEV-PRO-TEST') {
    const devState: ProLicenseState = {
      active: true,
      key,
      validatedAt: new Date().toISOString(),
      customerEmail: 'dev@local.test',
    };
    saveProState(devState);
    return { ok: true, message: 'Local dev Pro mode activated.', state: devState };
  }

  const organizationId = (import.meta.env.PUBLIC_POLAR_ORGANIZATION_ID || '').trim();
  if (!organizationId) {
    return {
      ok: false,
      message:
        'Polar checkout is not configured on this deployment yet (missing PUBLIC_POLAR_ORGANIZATION_ID).',
    };
  }

  try {
    const response = await fetch('https://api.polar.sh/v1/customer-portal/license-keys/validate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        // pinned: Polar versions its API; without this header the version silently moves with each new release
        'Polar-Version': POLAR_API_VERSION,
      },
      body: JSON.stringify({
        key,
        organization_id: organizationId,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: 'License key could not be verified. Double-check the key from your Polar receipt.',
      };
    }

    const data = (await response.json()) as {
      status?: string;
      customer?: { email?: string };
    };

    if (data.status && data.status !== 'granted') {
      return {
        ok: false,
        message: `License key status is "${data.status}" and is not active.`,
      };
    }

    const nextState: ProLicenseState = {
      active: true,
      key,
      validatedAt: new Date().toISOString(),
      customerEmail: data.customer?.email,
    };
    saveProState(nextState);
    return { ok: true, message: 'ScopeForge Pro unlocked! All Pro exports & branding are active.', state: nextState };
  } catch {
    return {
      ok: false,
      message: 'Network error while reaching Polar.sh. Please try again in a moment.',
    };
  }
}

export function getPolarCheckoutUrl(): string {
  return (import.meta.env.PUBLIC_POLAR_CHECKOUT_URL || '').trim();
}
