import { fetchOriginals } from "./github.mjs";

// Share one in-flight check per server. Never serve stale URLs while refreshing.
type Check = { expires: number; urls: Promise<ReadonlySet<string>> };
const server = globalThis as typeof globalThis & { nomadVisibility?: Check };
export function visibleUrls(): Promise<ReadonlySet<string>> {
  const now = Date.now();
  const cached = server.nomadVisibility;
  if (cached && now < cached.expires) return cached.urls;
  const check: Check = {
    expires: now + 300_000,
    urls: fetchOriginals()
      .then((rows) => new Set<string>(rows.map((row) => row.url.toLowerCase())))
      .catch((error) => {
        console.warn(
          "Project visibility unavailable",
          error instanceof Error ? error.message : "GitHub request failed",
        );
        check.expires = Date.now() + 60_000;
        return new Set<string>();
      }),
  };
  server.nomadVisibility = check;
  return check.urls;
}
