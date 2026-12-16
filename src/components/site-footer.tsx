import { SocialLink } from "@/components/social-link";
import {
  buildInstagramUrl,
  buildWhatsAppUrl,
  formatInstagramHandle,
  formatWhatsAppNumber,
} from "@/lib/links";
import type { SiteData } from "@/types/portfolio";

interface SiteFooterProps {
  site: SiteData;
}

export function SiteFooter({ site }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const instagramUrl = buildInstagramUrl(site.contact.instagram);
  const whatsappUrl = buildWhatsAppUrl(site.contact.whatsapp);

  return (
    <footer className="mt-20 border-t border-[var(--color-border)]">
      <div className="container-layout flex flex-col gap-5 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <SocialLink
            kind="instagram"
            href={instagramUrl}
            label="Instagram"
            value={formatInstagramHandle(site.contact.instagram.handle)}
          />
          <SocialLink
            kind="whatsapp"
            href={whatsappUrl}
            label="WhatsApp"
            value={formatWhatsAppNumber(site.contact.whatsapp.number)}
          />
        </div>
        <p className="text-[var(--color-text-muted)]">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
