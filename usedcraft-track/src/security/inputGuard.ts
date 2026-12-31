const rateBuckets = new Map<string, number[]>();

export function sanitizeInput(value: string): string {
  return value.replace(/[<>"'`;]/g, '').trim();
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  return /^\+?[0-9\s-]{8,15}$/.test(phone.trim());
}

export function validateRcNumber(rc: string): boolean {
  return /^[A-Z]{2}[- ]?\d{2}[- ]?[A-Z]{1,2}[- ]?\d{4}$/i.test(rc.trim());
}

export function rateLimitCheck(
  key: string,
  maxRequests = 20,
  windowMs = 60_000
): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter(
    (t) => now - t < windowMs
  );
  if (timestamps.length >= maxRequests) {
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return true;
}
