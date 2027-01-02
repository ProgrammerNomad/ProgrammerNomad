import Link from "next/link";
import { JsonLdScript } from "@/lib/seo/json-ld";
import { siteUrl } from "@/lib/env";
type Film = {
  transcript?: string;
  chapters: { seconds: number; title: string }[];
  source: string;
};
// Only add checked material from the original film.
const verified: Record<string, Film> = {
  VZnuoGkIyEA: {
    source:
      "Chapter times from the original YouTube film. English chapter summaries.",
    chapters: [
      { seconds: 0, title: "Leaving the village" },
      { seconds: 20, title: "The family picnic near Dharkundi" },
      { seconds: 119, title: "Angakar roti with chokha" },
      { seconds: 148, title: "Sharing lunch" },
      { seconds: 166, title: "Dharkundi Ashram and Purwa Falls" },
    ],
  },
};
const places: Record<string, string> = {
  VZnuoGkIyEA: "dharkundi-purwa-2026",
  qMyDSgP3hWU: "chitrakoot-2018",
  Wni1tt9tVcU: "chitrakoot-2018",
  "-wTR2MjyZ1g": "chitrakoot-2018",
  "9izcxPhPw6U": "bangkok-2024",
  ckPfzp1RMuQ: "bangkok-2024",
  "NvNR-hbgaSU": "thailand-krabi-phuket-pattaya-2026",
  s9oKBKPvJfU: "west-bengal-kolkata-digha-sundarbans",
  jLPh3DCiqkI: "thailand-krabi-phuket-pattaya-2026",
  "-Vpb8nXS4NI": "thailand-krabi-phuket-pattaya-2026",
  Oz65gpUq9q0: "bangkok-2024",
  XfjmAVBLyVA: "thailand-krabi-phuket-pattaya-2026",
};
export function FilmEvidence({ id }: { id: string }) {
  const f = verified[id];
  return (
    <>
      {id === "DZH0tjZxetg" && (
        <Link className="dispatch-link" href="/writing/shivrajpur-beach">
          Plan a short beach film in Gujarat ↗
        </Link>
      )}
      {id === "s9oKBKPvJfU" && (
        <section className="mt-8 max-w-prose">
          <h2>West Bengal and Paschim Banga</h2>
          <p lang="hi">
            पश्चिम बंगाल को बांग्ला में পশ্চিমবঙ্গ कहते हैं। इस वीडियो का विषय
            बंगाल के विभाजन और राज्य के नाम का इतिहास है।
          </p>
          <p className="mt-3">
            Paschim Banga is a rendering of the Bengali name for West Bengal. A
            difference in language alone does not establish an official name
            change. Check the{" "}
            <a className="underline" href="https://wb.gov.in/">
              state portal
            </a>{" "}
            for current usage.
          </p>
        </section>
      )}
      {places[id] && (
        <div className="my-6 flex flex-wrap gap-4 text-lime">
          <Link href={"/field-notes/" + places[id]}>Related journey ↗</Link>
          <Link href="/tools/photo-storage">Plan camera storage ↗</Link>
        </div>
      )}
      {f && (
        <section>
          <h2 className="text-2xl font-display">
            Film chapters{f.transcript ? " and transcript" : ""}
          </h2>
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
          {f.transcript && (
            <p className="whitespace-pre-line">{f.transcript}</p>
          )}
          <p>{f.source}</p>
        </section>
      )}
    </>
  );
}
