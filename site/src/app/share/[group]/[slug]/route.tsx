import { paths } from "@/lib/paths";
import { ImageResponse } from "next/og";
import { getAllEntries } from "@/lib/content/loader";
import { tools } from "@/lib/tools";
import type { WorkFrontmatter } from "@/lib/validation/schemas";
export const dynamic = "force-dynamic";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ group: string; slug: string }> },
) {
  const { group, slug } = await params;
  const entry =
    group === "work"
      ? (await getAllEntries<WorkFrontmatter>("work")).find(
          (e) =>
            e.frontmatter.slug === slug &&
            e.frontmatter.published &&
            e.frontmatter.detailPage !== false,
        )?.frontmatter
      : undefined;
  const title =
    entry?.title ??
    (group === "paths"
      ? paths.find((p) => p.slug === slug)?.title
      : group === "tools"
        ? tools.find((t) => t.slug === slug)?.title
        : undefined);
  if (!title) return new Response(null, { status: 404 });
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0b100f",
        color: "#fff9ee",
        padding: 70,
        borderBottom: "10px solid #bcff45",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          color: "#bcff45",
          letterSpacing: 4,
        }}
      >
        NOMAD PROGRAMMER /{" "}
        {entry ? "PROJECTS" : group === "paths" ? "LEARNING PATH" : "TOOLS"}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 34 ? 58 : 80,
          letterSpacing: -2,
          maxWidth: 1060,
          flexWrap: "wrap",
        }}
      >
        {title.replace(/[-_]/g, "$&\u200b")}
      </div>
      <div style={{ display: "flex", fontSize: 29 }}>
        nomadprogrammer.in / {entry?.tech.slice(0, 4).join(" + ") || group}
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "no-store" } },
  );
}
