const memoryVault = new Map<string, string>();

export function encryptPayload(plainText: string, secretKey = 'usedcraft-aes'): string {
  // Lightweight obfuscation placeholder; swap with expo-crypto / AES-GCM in native builds
  const combined = `${secretKey}:${plainText}`;
  return Buffer.from(combined, 'utf8').toString('base64');
}

export function decryptPayload(cipherText: string, secretKey = 'usedcraft-aes'): string {
  const decoded = Buffer.from(cipherText, 'base64').toString('utf8');
  const prefix = `${secretKey}:`;
  return decoded.startsWith(prefix) ? decoded.slice(prefix.length) : '';
}

export async function saveSecureItem(key: string, value: string): Promise<void> {
  memoryVault.set(key, encryptPayload(value));
}

export async function getSecureItem(key: string): Promise<string | null> {
  const raw = memoryVault.get(key);
  return raw ? decryptPayload(raw) : null;
}

export async function removeSecureItem(key: string): Promise<void> {
  memoryVault.delete(key);
}
