import Link from "next/link";
import { WhatsappLogoIcon, InstagramLogoIcon } from "@phosphor-icons/react/ssr";

type SocialKind = "instagram" | "whatsapp";

interface SocialLinkProps {
  kind: SocialKind;
  href: string;
  label?: string;
  value: string;
  size?: "default" | "large";
}

function SocialIcon({ kind }: { kind: SocialKind }) {
  if (kind === "instagram") {
    return (
      <InstagramLogoIcon className="text-2xl" />
    );
  }

  return (
      <WhatsappLogoIcon className="text-2xl" />
  );
}

export function SocialLink({
  kind,
  href,
  label,
  value,
  size = "default",
}: SocialLinkProps) {
  const wrapperClass =
    size === "large"
      ? "group flex min-h-28 items-center justify-between rounded-2xl border border-[var(--color-border)] px-6 py-5 text-[var(--color-text)] transition hover:border-[var(--color-text)]"
      : "inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] transition hover:text-[var(--color-text)]";

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${wrapperClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]`}
    >
      <span className="flex items-center gap-2">
        <SocialIcon kind={kind} />
        <span className={size === "large" ? "text-lg" : "text-sm"}>
          {label}
        </span>
      </span>
      <span
        className={
          size === "large"
            ? "font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]"
            : "text-[var(--color-text-muted)] -ml-3"
        }
      >
        {value}
      </span>
    </Link>
  );
}
