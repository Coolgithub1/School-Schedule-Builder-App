// Passwords never leave the device: only a salted SHA-256 hash is kept with the profile in
// localStorage. It's a prototype without a server, so this stops casual sign-ins after logging
// out — it isn't a substitute for real server-side authentication.

const fallbackHash = (text: string) => {
  // FNV-1a, only used where WebCrypto is unavailable (non-secure contexts)
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return "fnv:" + h.toString(16)
}

export async function hashPassword(email: string, password: string): Promise<string> {
  const text = `yustudy:${email.trim().toLowerCase()}:${password}`
  if (!globalThis.crypto?.subtle) return fallbackHash(text)
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))
  return "sha256:" + [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("")
}

export const MIN_PASSWORD = 8
