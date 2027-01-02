import records from "../../content/youtube/transcripts.json";
export function transcripts(id: string) {
  const all: Record<string, Partial<Record<"hi" | "en", string>>> = records;
  return Object.entries(all[id] ?? {});
}
