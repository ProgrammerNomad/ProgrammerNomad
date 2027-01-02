import Link from "next/link";

const notes: Record<
  string,
  {
    heading: string;
    lead: string;
    paragraphs: string[];
    map: string;
    source: string;
    related: string;
    label: string;
  }
> = {
  jLPh3DCiqkI: {
    heading: "Where is Phuket Old Town Sunday night market?",
    lead: "Phuket Walking Street runs along Thalang Road on Sundays. The Tourism Authority of Thailand lists 4 pm to 10 pm local time. Confirm the schedule for your particular Sunday before arranging a ride.",
    paragraphs: [
      "For a first visit, start with Soi Romanee while there is daylight. Turn onto Thalang Road, walk the length of the stalls once and note a side street for meeting your group. The old town is a district you can visit on other days. The Sunday food market is a weekly event.",
      "For a street-food dinner, choose one savoury stop, a drink and a dessert on the walk back. Look for a vendor preparing a small portion, ask about ingredients and check whether a marked price is per piece or per serving. If you have 300 baht set aside, a sample split is 150 for food, 60 for a drink and 90 in reserve. These are planning limits, not vendor prices.",
      "Save the street name and your pickup point before entering the crowd. If you arrive on a weekday, use the same walk for the shophouses and cafés. Check a specific venue before assuming there will be a night market.",
    ],
    map: "Thalang Road Phuket Walking Street",
    source: "https://www.tourismthailand.org/Attraction/phuket-old-town",
    related: "/field-notes/thailand-krabi-phuket-pattaya-2026",
    label: "Plan the rest of a Phuket day",
  },
  "-Vpb8nXS4NI": {
    heading: "Choosing an island tour from Krabi",
    lead: "For a short outing compare a boat to Ko Poda from Ao Nang with a Four Islands package. The tourism board describes both independent boat hire and organized trips.",
    paragraphs: [
      "A typical itinerary can include Ko Poda, the sandbar area around Ko Kai, Ko Thap and Ko Mo, and Railay Beach. These are route examples. The film does not identify every island by name.",
      "Ask for the actual pier, pickup time, included fees, minutes ashore and return transfer. Two trips with the same island count can leave very different amounts of time to walk or take photos. Check the operator's weather policy before committing to a connection.",
    ],
    map: "Ao Nang Krabi Thailand",
    source: "https://www.tourismthailand.org/Attraction/ko-poda",
    related: "/field-notes/thailand-krabi-phuket-pattaya-2026",
    label: "Compare Krabi and Phuket stops",
  },
  Oz65gpUq9q0: {
    heading: "How to find Wat Traimit and the Golden Buddha",
    lead: "Wat Traimit is the Golden Buddha temple near Bangkok’s Chinatown. Start at Hua Lamphong MRT and walk toward Wat Traimit before continuing into Yaowarat.",
    paragraphs: [
      "Pin the temple by its Thai place name or use the map below. A generic Buddha search can lead to Wat Pho, the reclining Buddha temple elsewhere in Bangkok. Check exhibition and temple access separately if your visit depends on both.",
      "For a short visit, make the temple the first stop and let the Chinatown walk expand into any remaining time. Check posted photography rules inside.",
    ],
    map: "Wat Traimit Bangkok",
    source:
      "https://www.tourismthailand.org/Articles/the-adventure-through-bangkok-s-chinatown",
    related: "/field-notes/bangkok-2024",
    label: "Explore the Bangkok journal",
  },
  XfjmAVBLyVA: {
    heading: "Wat Chalong and Big Buddha in Phuket",
    lead: "Wat Chalong, also called Wat Chai Tharam, is the temple complex. The Big Buddha is a separate hilltop destination. Save two pins if you are comparing them.",
    paragraphs: [
      "Plan around Wat Chalong first. Check current local access restrictions for the Big Buddha road and site before setting out. Older footage cannot confirm that visitors can enter today.",
      "If access is restricted, leave the hill out of the itinerary. On a Sunday, Old Town and the Thalang Road market give you an alternative evening. Keep the return pickup separate from any temple visit.",
    ],
    map: "Wat Chalong Phuket",
    source:
      "https://www.tourismthailand.org/Articles/10-things-to-do-in-phuket",
    related: "/videos/jLPh3DCiqkI",
    label: "Visit the Sunday market in Old Town",
  },
};
export function FilmNotes({ id }: { id: string }) {
  const note = notes[id];
  if (!note) return null;
  return (
    <section className="prose mt-12 max-w-prose">
      <h2>{note.heading}</h2>
      <p>{note.lead}</p>
      {note.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p>
        <a
          href={
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(note.map)
          }
        >
          Map of {note.map}
        </a>{" "}
        · <a href={note.source}>Tourism Authority of Thailand</a>
      </p>
      <Link href={note.related}>{note.label} ↗</Link>
      <p>
        Planning a call around this stop?{" "}
        <Link href="/tools/timezone-converter">
          Convert the time in Asia/Bangkok
        </Link>{" "}
        and check the date at both ends.
      </p>
    </section>
  );
}
