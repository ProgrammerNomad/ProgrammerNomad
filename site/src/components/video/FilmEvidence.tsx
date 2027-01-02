import Link from "next/link";
import { JsonLdScript } from "@/lib/seo/json-ld";
import { siteUrl } from "@/lib/env";
type Film = {
  transcript: string;
  chapters: { seconds: number; title: string }[];
  source: string;
};
// Only add checked material from the original film.
const verified: Record<string, Film> = {};
const places: Record<string, string> = {
  jLPh3DCiqkI: "thailand-krabi-phuket-pattaya-2026",
  "-Vpb8nXS4NI": "thailand-krabi-phuket-pattaya-2026",
  Oz65gpUq9q0: "bangkok-2024",
  XfjmAVBLyVA: "thailand-krabi-phuket-pattaya-2026",
};
export function FilmEvidence({ id }: { id: string }) {
  const f = verified[id];
  return (
    <>
      {places[id] && (
        <div className="my-6 flex flex-wrap gap-4 text-lime">
          <Link href={"/field-notes/" + places[id]}>Read the journey ↗</Link>
          <Link href="/tools/photo-storage">Plan camera storage ↗</Link>
        </div>
      )}
      {f && (
        <section>
          <h2>Chapters and transcript</h2>
          <JsonLdScript
            data={{
              "@context": "https://schema.org",
              "@type": "ItemList",
              url: siteUrl + "/videos/" + id,
              itemListElement: f.chapters.map((ch, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: ch.title,
                url:
                  "https://www.youtube.com/watch?v=" + id + "&t=" + ch.seconds,
              })),
            }}
          />
          {f.chapters.map((c) => (
            <a
              key={c.seconds}
              className="block text-lime"
              href={"https://www.youtube.com/watch?v=" + id + "&t=" + c.seconds}
            >
              {Math.floor(c.seconds / 60)}:
              {String(c.seconds % 60).padStart(2, "0")} {c.title}
            </a>
          ))}
          <p className="whitespace-pre-line">{f.transcript}</p>
          <p>{f.source}</p>
        </section>
      )}
    </>
  );
}
