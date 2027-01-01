"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeftIcon,
  ChevronRightIcon
} from "@heroicons/react/24/outline";

export type ProjectImage = {
  src: string;
  alt: string;
};

const SWIPE_PX = 40;

export default function ProjectGallery({
  images,
  title
}: {
  images: readonly ProjectImage[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const count = images.length;
  const current = images[index] ?? images[0];

  useEffect(() => {
    setIndex(0);
  }, [images]);

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex((next + count) % count);
    },
    [count]
  );

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    startX.current = event.clientX;
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const delta = event.clientX - startX.current;
    startX.current = null;
    if (delta <= -SWIPE_PX) goTo(index + 1);
    if (delta >= SWIPE_PX) goTo(index - 1);
  };

  if (!current) return null;

  return (
    <div
      data-project-gallery=""
      className="relative aspect-[16/10] overflow-hidden bg-slate-900 touch-pan-y"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        startX.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          event.stopPropagation();
          goTo(index + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          event.stopPropagation();
          goTo(index - 1);
        }
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      <Image
        src={current.src}
        alt={current.alt}
        fill
        draggable={false}
        className="object-contain object-center select-none"
        sizes="(min-width: 768px) 50vw, 100vw"
      />

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            onPointerDown={(event) => event.stopPropagation()}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-2 text-white shadow-md ring-1 ring-white/25 hover:bg-black/90"
            aria-label={`Previous ${title} screenshot`}
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            onPointerDown={(event) => event.stopPropagation()}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-2 text-white shadow-md ring-1 ring-white/25 hover:bg-black/90"
            aria-label={`Next ${title} screenshot`}
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
          <div className="absolute bottom-2 left-0 right-0 flex justify-center">
            <div className="flex gap-1.5 rounded-full bg-black/55 px-2.5 py-1.5">
              {images.map((image, imageIndex) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => goTo(imageIndex)}
                  onPointerDown={(event) => event.stopPropagation()}
                  className={`h-2 w-2 rounded-full ${
                    imageIndex === index ? "bg-white" : "bg-white/45"
                  }`}
                  aria-label={`Show ${title} screenshot ${imageIndex + 1}`}
                  aria-current={imageIndex === index}
                />
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {current.alt}. {index + 1} of {count}
          </p>
        </>
      ) : null}
    </div>
  );
}
