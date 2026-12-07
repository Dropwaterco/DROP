/** An explicit invalid Origin must never be rescued by a different Referer. */
export function isAllowedRequestOrigin(origin: string | null, referer: string | null, allowed: ReadonlySet<string>): boolean {
  if (origin !== null) return allowed.has(origin);
  if (!referer) return false;
  try { return allowed.has(new URL(referer).origin); }
  catch { return false; }
}
