"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PhotoCard } from "@/components/photo-card";
import type { Photo } from "@/types/portfolio";

interface LightboxProps {
  photos: Photo[];
  priorityCount?: number;
}

export function Lightbox({ photos, priorityCount = 0 }: LightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusedElementRef = useRef<HTMLElement | null>(null);
  const dialogId = useId();

  const activePhoto = activeIndex === null ? null : photos[activeIndex];
  const isOpen = activePhoto !== null;
  const portalTarget = typeof document !== "undefined" ? document.body : null;

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) {
        return current;
      }
      return current === 0 ? photos.length - 1 : current - 1;
    });
  }, [photos.length]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) {
        return current;
      }
      return current === photos.length - 1 ? 0 : current + 1;
    });
  }, [photos.length]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      if (previousFocusedElementRef.current) {
        previousFocusedElementRef.current.focus();
      }
      return;
    }

    previousFocusedElementRef.current = document.activeElement as HTMLElement;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToPrevious();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToNext();
        return;
      }

      if (event.key === "Tab") {
        const focusableSelectors =
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
        const dialogRoot = document.getElementById(dialogId);
        const focusableElements = dialogRoot
          ? Array.from(
              dialogRoot.querySelectorAll<HTMLElement>(focusableSelectors),
            )
          : [];

        if (focusableElements.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;

        if (event.shiftKey && activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeLightbox, dialogId, goToNext, goToPrevious, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
        {photos.map((photo, index) => (
          <div key={photo.id} className="mb-4 break-inside-avoid">
            <PhotoCard
              photo={photo}
              priority={index < priorityCount}
              onOpen={() => setActiveIndex(index)}
            />
          </div>
        ))}
      </div>

      {isOpen && portalTarget
        ? createPortal(
            <div className="fixed inset-0 z-[100] overflow-hidden bg-black/90">
              <button
                type="button"
                aria-label="Fechar visualizacao ampliada"
                className="absolute inset-0"
                onClick={closeLightbox}
              />

              <div
                id={dialogId}
                role="dialog"
                aria-modal="true"
                aria-label="Visualizacao ampliada da foto"
                className="relative mx-auto h-dvh w-full max-w-6xl"
              >
                <p className="absolute left-6 top-6 z-10 text-sm text-white/80">
                  {activeIndex !== null ? activeIndex + 1 : 0} / {photos.length}
                </p>

                <button
                  type="button"
                  ref={closeButtonRef}
                  className="absolute right-6 top-6 z-10 h-11 min-w-11 rounded-full border border-white/40 px-4 text-sm text-white hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  onClick={closeLightbox}
                >
                  Fechar
                </button>

                <button
                  type="button"
                  className="absolute bottom-6 left-6 z-10 h-11 min-w-11 rounded-full border border-white/40 px-4 text-sm text-white hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  onClick={goToPrevious}
                >
                  Anterior
                </button>

                <button
                  type="button"
                  className="absolute bottom-6 right-6 z-10 h-11 min-w-11 rounded-full border border-white/40 px-4 text-sm text-white hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  onClick={goToNext}
                >
                  Proxima
                </button>

                {activePhoto ? (
                  <figure className="flex h-full flex-col items-center justify-center gap-4 px-2 pb-20 pt-16">
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      sizes="100vw"
                      className="max-h-[78vh] w-auto max-w-full object-contain"
                      priority
                    />
                    <figcaption className="text-center text-sm text-white/80">
                      {activePhoto.alt}
                    </figcaption>
                  </figure>
                ) : null}
              </div>
            </div>,
            portalTarget,
          )
        : null}
    </>
  );
}
