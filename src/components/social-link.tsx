import Link from "next/link";

type SocialKind = "instagram" | "whatsapp";

interface SocialLinkProps {
  kind: SocialKind;
  href: string;
  label: string;
  value: string;
  size?: "default" | "large";
}

function SocialIcon({ kind }: { kind: SocialKind }) {
  if (kind === "instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M20 12a8 8 0 0 1-11.91 7l-4.09 1 1.07-3.96A8 8 0 1 1 20 12Z" />
      <path d="M8.65 9.78c.16-.39.33-.4.56-.4h.48c.14 0 .35.05.54.25.18.2.67.66.67 1.61 0 .94-.69 1.86-.78 1.99-.1.13-.2.28-.04.55.16.26.69 1.13 1.48 1.84 1.01.89 1.87 1.16 2.14 1.29.26.13.41.11.56-.07.16-.2.67-.78.85-1.05.18-.26.35-.22.6-.13.24.08 1.52.71 1.78.84.26.13.44.2.51.31.07.11.07.66-.15 1.3-.22.65-1.24 1.26-1.72 1.33-.48.08-.95.36-3.19-.52-2.68-1.06-4.4-3.84-4.53-4.02-.13-.18-1.09-1.45-1.09-2.77 0-1.32.69-1.97.94-2.24Z" />
    </svg>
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
            : "text-[var(--color-text-muted)]"
        }
      >
        {value}
      </span>
    </Link>
  );
}
