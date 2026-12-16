import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-start justify-center gap-5">
      <p className="text-sm uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
        Erro 404
      </p>
      <h1 className="font-display text-4xl tracking-tight md:text-5xl">
        Pagina nao encontrada
      </h1>
      <p className="text-[var(--color-text-muted)]">
        O link pode estar desatualizado. Volte para os trabalhos principais.
      </p>
      <Link
        href="/"
        className="inline-flex h-11 items-center rounded-full border border-[var(--color-border)] px-5 text-sm uppercase tracking-[0.1em] transition hover:border-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
      >
        Voltar para Trabalhos
      </Link>
    </section>
  );
}
