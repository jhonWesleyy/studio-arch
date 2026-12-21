import { isIP } from "node:net";

export const minimumFillTimeMs = 2000;
const windowMs = 60_000;
const requestLimit = 12;
const maxClients = 2048;
const sharedClient = "shared";

export function clientKey(vercel: boolean, forwardedFor: string | null): string {
  const value = forwardedFor?.trim() ?? "";
  return vercel && isIP(value) ? value : sharedClient;
}

export function waitedLongEnough(openedAt: number, now: number): boolean {
  return Number.isSafeInteger(openedAt) && now - openedAt >= minimumFillTimeMs;
}

export function createRequestLimiter() {
  const clients = new Map<string, { count: number; expiresAt: number }>();

  return (client: string, now: number): boolean => {
    const current = clients.get(client);
    if (current && now < current.expiresAt) {
      if (current.count >= requestLimit) return false;
      current.count++;
      return true;
    }

    // Ao chegar ao teto, libera as entradas já vencidas sem descartar limites ativos.
    if (clients.size >= maxClients) {
      for (const [key, entry] of clients) {
        if (now >= entry.expiresAt) clients.delete(key);
      }
      if (clients.size >= maxClients) return false;
    }

    clients.set(client, { count: 1, expiresAt: now + windowMs });
    return true;
  };
}
