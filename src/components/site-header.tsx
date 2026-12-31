import Image from "next/image";
import Link from "next/link";
import AnimatedContent from "@/components/animated-content";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLink } from "@/components/nav-link";

const navItems = [
  { href: "/", label: "Trabalhos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--color-border)] fixed top-0 z-10 w-full bg-background">
      <AnimatedContent duration={1} direction="vertical" reverse>
        <div className="container-layout relative flex items-center justify-between py-6">
          <Link
            href="/"
            className="font-display text-2xl leading-none tracking-tight text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] italic"
          >
            <Image
              className="max-h-16 max-w-16"
              src={"signature/abbreviation.svg"}
              alt="Assinatura Jefferson Bueno"
              width={1600}
              height={1860}
            ></Image>
          </Link>

          <nav aria-label="Menu principal" className="hidden md:block">
            <ul className="flex items-center gap-4 text-sm uppercase tracking-[0.16em]">
              {navItems.map((item, index) => (
                <li key={item.href} className="flex items-center gap-4">
                  <NavLink href={item.href} label={item.label} />
                  {index < navItems.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="text-[var(--color-text-muted)]"
                    >
                      ·
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <MobileMenu />
        </div>
      </AnimatedContent>
    </header>
  );
}
