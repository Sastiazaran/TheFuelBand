"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { galleryItems, type GalleryId, type GalleryItem } from "@/lib/site";

type GalleryCopy = {
  index: string;
  title: string;
  cta: string;
  pageLead: string;
  close: string;
  previous: string;
  next: string;
};

export function GalleryGrid({
  items,
  captions,
  closeLabel,
  previousLabel,
  nextLabel,
}: {
  items: readonly GalleryItem[];
  captions: Record<GalleryId, string>;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? null : items[open];

  const close = useCallback(() => setOpen(null), []);
  const showPrev = useCallback(() => {
    setOpen((current) =>
      current === null ? current : (current + items.length - 1) % items.length,
    );
  }, [items.length]);
  const showNext = useCallback(() => {
    setOpen((current) => (current === null ? current : (current + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, showPrev, showNext]);

  const featured = items.find((item) => item.id === "band-bw");
  const rest = items.filter((item) => item.id !== "band-bw");

  return (
    <>
      {featured ? (
        <Reveal variant="rise" className="mb-4">
          <GalleryTile
            item={featured}
            caption={captions[featured.id]}
            onOpen={() => setOpen(items.findIndex((item) => item.id === featured.id))}
            featured
          />
        </Reveal>
      ) : null}

      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {rest.map((item, index) => (
          <Reveal
            key={item.id}
            variant="rise"
            delayMs={index * 50}
            className="mb-3 break-inside-avoid"
          >
            <GalleryTile
              item={item}
              caption={captions[item.id]}
              onOpen={() => setOpen(items.findIndex((entry) => entry.id === item.id))}
            />
          </Reveal>
        ))}
      </div>

      {active && open !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={captions[active.id]}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            className="font-headline absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 border border-white/20 bg-asphalt px-4 py-3 text-2xl leading-none text-bone md:left-6 md:block"
            aria-label={previousLabel}
          >
            ‹
          </button>
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center px-2 md:px-16"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={captions[active.id]}
              width={active.width}
              height={active.height}
              className="h-auto max-h-[72vh] w-auto max-w-full object-contain md:max-h-[80vh]"
              sizes="100vw"
            />
            <p className="font-headline mt-3 text-center text-xs text-bone">
              {captions[active.id]}
            </p>
            <p className="font-headline mt-2 text-[10px] text-muted">
              {open + 1} / {items.length}
            </p>
            <div className="mt-4 flex items-center gap-6">
              <button
                type="button"
                onClick={showPrev}
                className="font-headline border border-white/20 bg-asphalt px-4 py-2 text-2xl leading-none text-bone md:hidden"
                aria-label={previousLabel}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={close}
                className="font-headline text-xs text-ember"
              >
                {closeLabel}
              </button>
              <button
                type="button"
                onClick={showNext}
                className="font-headline border border-white/20 bg-asphalt px-4 py-2 text-2xl leading-none text-bone md:hidden"
                aria-label={nextLabel}
              >
                ›
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="font-headline absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 border border-white/20 bg-asphalt px-4 py-3 text-2xl leading-none text-bone md:right-6 md:block"
            aria-label={nextLabel}
          >
            ›
          </button>
        </div>
      ) : null}
    </>
  );
}

function GalleryTile({
  item,
  caption,
  onOpen,
  featured = false,
}: {
  item: GalleryItem;
  caption: string;
  onOpen: () => void;
  featured?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block w-full overflow-hidden bg-asphalt text-left ${
        featured ? "mx-auto max-w-3xl" : ""
      }`}
    >
      <Image
        src={item.src}
        alt={caption}
        width={item.width}
        height={item.height}
        sizes={
          featured
            ? "(max-width: 768px) 100vw, 48rem"
            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        }
        className="h-auto w-full object-contain transition duration-700 group-hover:opacity-90"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blood/25 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      <span className="font-headline absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/85 to-transparent p-3 text-[10px] text-bone">
        {caption}
      </span>
    </button>
  );
}

export function GalleryTeaser({
  locale,
  t,
  captions,
}: {
  locale: string;
  t: GalleryCopy;
  captions: Record<GalleryId, string>;
}) {
  const preview = galleryItems.slice(0, 6);

  return (
    <section id="gallery" className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between gap-4">
          <Reveal variant="strike">
            <p className="font-headline text-[11px] text-sunset">
              {t.index} / {t.title}
            </p>
            <h2 className="font-display mt-2 text-5xl text-bone sm:text-6xl">{t.title}</h2>
          </Reveal>
          <Link
            href={`/${locale}/gallery`}
            className="font-headline text-[11px] text-ember underline-offset-4 hover:underline"
          >
            {t.cta}
          </Link>
        </div>
        <GalleryGrid
          items={preview}
          captions={captions}
          closeLabel={t.close}
          previousLabel={t.previous}
          nextLabel={t.next}
        />
      </div>
    </section>
  );
}
