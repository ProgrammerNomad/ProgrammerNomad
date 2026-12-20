import { projectSearchRecords } from "@/lib/content/search-index";
export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(await projectSearchRecords(), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
