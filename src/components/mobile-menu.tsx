"use client";

import { useState } from "react";
import { NavLink } from "@/components/nav-link";

const navItems = [
  { href: "/", label: "Trabalhos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden z-10">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border)] px-4 text-sm text-[var(--color-text)] transition hover:border-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        onClick={() => setIsOpen((current) => !current)}
      >
        Menu
      </button>
      {isOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Menu principal"
          className="absolute left-0 right-0 top-full border-y border-[var(--color-border)] bg-[var(--color-background)] px-6 py-5"
        >
          <ul className="flex flex-col gap-4 text-base">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  onNavigate={() => setIsOpen(false)}
                />
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
