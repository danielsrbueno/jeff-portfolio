import type { Metadata } from "next";
import AnimatedContent from "@/components/animated-content";
import { SocialLink } from "@/components/social-link";
import {
  buildInstagramUrl,
  buildWhatsAppUrl,
  formatInstagramHandle,
  formatWhatsAppNumber,
} from "@/lib/links";
import { getSiteData } from "@/lib/site";

const site = getSiteData();

export const metadata: Metadata = {
  title: "Contato",
  description: site.seo.description,
  openGraph: {
    title: `${site.name} | Contato`,
    description: site.seo.description,
    url: "/contato",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Contato`,
    description: site.seo.description,
  },
};

export default function ContactPage() {
  const instagramUrl = buildInstagramUrl(site.contact.instagram);
  const whatsappUrl = buildWhatsAppUrl(site.contact.whatsapp);

  return (
    <section className="mx-auto max-w-4xl space-y-8">
      <AnimatedContent duration={1.2}>
        <header className="space-y-3">
          <h1 className="font-display text-4xl tracking-tight md:text-5xl italic font-semibold">
            Contato
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
            Escolha o canal que for mais fácil para você. Respondo pelo
            Instagram ou pelo WhatsApp.
          </p>
        </header>
      </AnimatedContent>

      <AnimatedContent delay={0.2} duration={1.2}>
        <div className="grid gap-4">
          <SocialLink
            kind="instagram"
            href={instagramUrl}
            label="Instagram"
            value={formatInstagramHandle(site.contact.instagram.handle)}
            size="large"
          />
          <SocialLink
            kind="whatsapp"
            href={whatsappUrl}
            label="WhatsApp"
            value={formatWhatsAppNumber(site.contact.whatsapp.number)}
            size="large"
          />
        </div>
      </AnimatedContent>
    </section>
  );
}
