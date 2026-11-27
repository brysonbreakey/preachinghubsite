// Spam protection shared by the lead form APIs: a per-IP limit (per server instance, so best
// effort) and a check that the email's domain can receive mail.
import { resolveMx } from "dns/promises";

export const MIN_FILL_MS = 3000;
const IP_LIMIT = 8;
const IP_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

export function overIpLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < IP_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > IP_LIMIT;
}

export async function hasMailServer(email: string): Promise<boolean> {
  try {
    return (await resolveMx(email.split("@")[1])).length > 0;
  } catch {
    return false;
  }
}
