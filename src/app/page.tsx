import type { Metadata } from "next";
import Image from "next/image";
import AnimatedContent from "@/components/animated-content";
import GridMotion from "@/components/grid-motion";
import { PhotoGrid } from "@/components/photo-grid";
import { getSiteData } from "@/lib/site";
import { getCollections } from "@/lib/works";

const site = getSiteData();
const collections = getCollections();
const motionItems = collections
  .flatMap((collection) =>
    collection.photos.map((photo) => ({ src: photo.src })),
  )
  .slice(0, 20);

export const metadata: Metadata = {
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
      <div className="relative h-[calc(100dvh-12rem)] w-full overflow-hidden rounded-sm">
        <GridMotion
          items={motionItems}
          rows={5}
          aspectRatio={1.05}
          gap={10}
          radius={10}
          angle={-5}
          tilt={7}
          speed={12}
          direction="alternate"
          parallax={0.35}
          spotlight={0.45}
          dim={0.3}
          fade={0.4}
          grayscale={false}
          theme="light"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-background)]/70 via-transparent to-[var(--color-background)]/75" />
      </div>
      <AnimatedContent
        duration={1.2}
        className="max-w-md space-y-6 absolute top-[60dvh] left-8 md:left-12 xl:left-48"
      >
        <h1 className="font-display leading-tight tracking-tight text-[var(--color-text)]">
          <Image
            className="max-h-20 max-w-sm max-[460px]:w-9/10"
            src={"signature/completed.svg"}
            alt="Assinatura Jefferson Bueno"
            width={1600}
            height={1860}
          ></Image>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-taupe-800 font-semibold">
          {site.tagline}
        </p>

        <nav aria-label="Indice de colecoes" className="pt-3">
          <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm uppercase tracking-[0.12em] text-taupe-800 font-semibold">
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
