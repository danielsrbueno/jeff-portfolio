import { Lightbox } from "@/components/lightbox";
import type { Collection } from "@/types/portfolio";

interface PhotoGridProps {
  collection: Collection;
  priorityCount?: number;
}

export function PhotoGrid({ collection, priorityCount = 0 }: PhotoGridProps) {
  return (
    <section id={collection.id} aria-labelledby={`${collection.id}-title`}>
      <header className="mb-6">
        <h2
          id={`${collection.id}-title`}
          className="font-display text-3xl tracking-tight text-[var(--color-text)] md:text-4xl italic font-semibold" 
        >
          {collection.title}
        </h2>
        {collection.description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-text-muted)] md:text-base">
            {collection.description}
          </p>
        ) : null}
      </header>
      <Lightbox photos={collection.photos} priorityCount={priorityCount} />
    </section>
  );
}
