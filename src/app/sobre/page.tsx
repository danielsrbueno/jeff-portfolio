import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedContent from "@/components/animated-content";
import { getSiteData } from "@/lib/site";

const site = getSiteData();

export const metadata: Metadata = {
  title: "Sobre",
  description: site.seo.description,
  openGraph: {
    title: `${site.name} | Sobre`,
    description: site.seo.description,
    url: "/sobre",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Sobre`,
    description: site.seo.description,
  },
};

export default function AboutPage() {
  return (
    <article className="grid gap-10 md:grid-cols-[minmax(280px,420px)_1fr] md:gap-14 lg:gap-20">
      <AnimatedContent duration={1.2}>
        <div className="md:sticky md:top-8 md:self-start">
          <Image
            src={site.about.portrait.src}
            alt={site.about.portrait.alt}
            width={site.about.portrait.width}
            height={site.about.portrait.height}
            priority
            sizes="(max-width: 767px) 100vw, 38vw"
            className="h-auto w-full rounded-sm"
          />
        </div>
      </AnimatedContent>

      <AnimatedContent delay={0.2} duration={1.2} className="space-y-8">
        <header className="space-y-4">
          <h1 className="font-display text-4xl leading-tight tracking-tight md:text-5xl">
            {site.about.headline}
          </h1>
        </header>

        <div className="space-y-4 text-base leading-relaxed text-[var(--color-text-muted)] md:text-lg">
          {site.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="grid gap-4 border-t border-[var(--color-border)] pt-6 sm:grid-cols-2">
          {site.about.highlights.map((highlight) => (
            <div key={highlight.label} className="space-y-1">
              <dt className="text-sm uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                {highlight.label}
              </dt>
              <dd className="font-display text-3xl text-[var(--color-text)] italic font-semibold pl-4">
                {(new Date().getFullYear() - 2025).toString().padStart(2, "0")}
              </dd>
            </div>
          ))}
        </dl>

        <p className="pt-2 text-[var(--color-text-muted)]">
          Para conversar sobre ensaios, projetos editoriais ou cobertura de
          eventos, visite a página de contato.
        </p>
        <Link
          href="/contato"
          className="inline-flex h-11 min-w-11 items-center rounded-full border border-[var(--color-border)] px-5 text-sm uppercase tracking-[0.1em] text-[var(--color-text)] transition hover:border-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          Ir para contato
        </Link>
      </AnimatedContent>
    </article>
  );
}
