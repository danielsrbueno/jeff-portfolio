import type { Metadata } from "next";
import AnimatedContent from "@/components/animated-content";
import { PhotoGrid } from "@/components/photo-grid";
import { getSiteData } from "@/lib/site";
import { getCollections } from "@/lib/works";

const site = getSiteData();
const collections = getCollections();

export const metadata: Metadata = {
  title: "Trabalhos",
  description: site.seo.description,
  openGraph: {
    title: `${site.name} | Trabalhos`,
    description: site.seo.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Trabalhos`,
    description: site.seo.description,
  },
};

export default function Home() {
  return (
    <div className="space-y-14 md:space-y-20">
      <AnimatedContent duration={1.2} className="max-w-4xl space-y-6">
        <h1 className="font-display text-4xl leading-tight tracking-tight text-[var(--color-text)] md:text-6xl italic">
          {site.name}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
          {site.tagline}
        </p>

        <nav aria-label="Indice de colecoes" className="pt-3">
          <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            {collections.map((collection) => (
              <li key={collection.id}>
                <a
                  href={`#${collection.id}`}
                  className="transition hover:text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  {collection.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </AnimatedContent>

      {collections.map((collection, index) => (
        <AnimatedContent delay={0.4} duration={1.2} key={collection.id}>
          <PhotoGrid
            collection={collection}
            priorityCount={index === 0 ? 3 : 0}
          />
        </AnimatedContent>
      ))}
    </div>
  );
}
