import Image from "next/image";
import type { Photo } from "@/types/portfolio";

interface PhotoCardProps {
  photo: Photo;
  priority?: boolean;
  onOpen: () => void;
}

export function PhotoCard({ photo, priority = false, onOpen }: PhotoCardProps) {
  return (
    <button
      type="button"
      className="group block w-full overflow-hidden rounded-sm bg-[var(--color-surface)] text-left"
      onClick={onOpen}
      aria-label={`Abrir foto ${photo.id}`}
    >
      <Image
        src={photo.src}
        alt=""
        width={photo.width}
        height={photo.height}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
        className="h-auto w-full transition duration-300 group-hover:scale-[1.01] motion-reduce:transition-none cursor-pointer"
      />
    </button>
  );
}
