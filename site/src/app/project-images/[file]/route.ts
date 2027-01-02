import { readFile } from "node:fs/promises";
import { getPublishedSlugs } from "@/lib/content/loader";
export const dynamic = "force-dynamic";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const project =
    file === "2.png"
      ? "shiprocket-woo-shipping"
      : ["homepage.png", "homepage-dark.png", "blog.png"].includes(file)
        ? "laracorekit"
        : null;
  if (!project || !(await getPublishedSlugs("work")).includes(project))
    return new Response(null, { status: 404 });
  const data = await readFile(process.cwd() + "/content/screens/" + file);
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, no-store",
    },
  });
}
