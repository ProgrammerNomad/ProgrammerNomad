import Image from "next/image";
import Link from "next/link";
import type { ContentEntry } from "@/lib/content/loader";
import { readingTimeMinutes } from "@/lib/content/reading-time";

export function WritingCards({ entries }: { entries: ContentEntry[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {entries.map(({ frontmatter: post, body }) => (
        <Link
          key={post.slug}
          href={`/writing/${post.slug}`}
          className="group min-w-0 border-b border-paper/20 pb-7 focus-visible:outline-2 focus-visible:outline-lime"
        >
          {post.cover && (
            <div className="relative aspect-[16/9] overflow-hidden bg-elevated">
              <Image
                fill
                src={post.cover}
                alt=""
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                sizes="(min-width: 1200px) 560px, (min-width:768px) 46vw, 94vw"
              />
            </div>
          )}
          <p className="atlas-meta mt-5">
            {post.date} / {readingTimeMinutes(body)} min read
          </p>
          <h2 className="my-3 font-display text-2xl leading-tight text-paper group-hover:text-lime md:text-3xl">
            {post.title} ↗
          </h2>
          <p className="leading-relaxed text-paper/80">{post.summary}</p>
        </Link>
      ))}
    </div>
  );
}
