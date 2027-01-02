import { shouldAllowIndexing, siteUrl } from "@/lib/env";
import { getVideoLibrary } from "@/lib/youtube/rss";
const xml = (text: string) =>
  text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
export async function GET() {
  const videos = shouldAllowIndexing() ? await getVideoLibrary() : [];
  const entries = videos.map((v) => {
    const id = encodeURIComponent(v.id);
    return `<url><loc>${siteUrl}/videos/${id}</loc><video:video><video:thumbnail_loc>${xml(v.thumbnailUrl)}</video:thumbnail_loc><video:title>${xml(v.title)}</video:title><video:description>${xml(
      Array.from(v.description?.trim() || v.title)
        .slice(0, 2048)
        .join(""),
    )}</video:description><video:player_loc>https://www.youtube-nocookie.com/embed/${id}</video:player_loc>${v.durationSeconds ? "<video:duration>" + v.durationSeconds + "</video:duration>" : ""}<video:publication_date>${xml(v.publishedAt)}</video:publication_date></video:video></url>`;
  });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">' +
      entries.join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
