import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { site, type LatestVideoId } from "@/lib/site";

type ReelCopy = {
  index: string;
  kicker: string;
  title: string;
  body: string;
  cta: string;
  featured: string;
  watchInstagram: string;
  watchYoutube: string;
  items: Record<LatestVideoId, { label: string; alt: string }>;
};

export function InstagramReel({ t }: { t: ReelCopy }) {
  return (
    <section id="reel" className="relative overflow-hidden bg-ink px-6 py-28">
      <p
        aria-hidden
        className="font-display pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 text-[28vw] leading-none text-bone/[0.04]"
      >
        REEL
      </p>
      <div className="relative mx-auto max-w-6xl">
        <Reveal variant="strike" className="text-center">
          <p className="font-headline text-[11px] text-sunset">
            {t.index} / {t.kicker}
          </p>
          <h2 className="font-display mt-3 text-6xl text-bone sm:text-8xl">{t.title}</h2>
          <div className="tire-rule mx-auto mt-6 max-w-40" />
          <p className="mt-6 text-lg text-bone/80">{t.body}</p>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {site.latestVideos.map((video, index) => {
            const copy = t.items[video.id];
            const watchLabel =
              video.platform === "youtube" ? t.watchYoutube : t.watchInstagram;

            return (
              <Reveal key={video.id} variant="rise" delayMs={index * 90}>
                <a
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group mx-auto block max-w-[18.5rem] sm:max-w-none"
                >
                  <article
                    className={`overflow-hidden border bg-asphalt ${
                      video.featured
                        ? "border-blood/70 shadow-[0_0_80px_rgba(193,18,31,0.22)]"
                        : "border-white/10"
                    }`}
                  >
                    <div className="relative aspect-[9/16] bg-ink">
                      <Image
                        src={video.poster}
                        alt={copy.alt}
                        fill
                        sizes="(max-width: 640px) 18.5rem, 30vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                      {video.featured ? (
                        <p className="font-headline absolute left-3 top-3 bg-blood px-3 py-1 text-[10px] text-bone">
                          {t.featured}
                        </p>
                      ) : null}
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-bone/70 bg-ink/55 transition group-hover:border-ember group-hover:bg-blood"
                      >
                        <span className="ml-1 inline-block border-y-[9px] border-l-[14px] border-y-transparent border-l-bone" />
                      </span>
                    </div>
                    <div className="flex items-end justify-between gap-3 px-4 py-4">
                      <div>
                        <p className="font-headline text-[10px] text-sunset">
                          {video.platform === "youtube" ? "YouTube" : "Instagram"}
                        </p>
                        <h3 className="font-display mt-1 text-3xl leading-none text-bone sm:text-4xl">
                          {copy.label}
                        </h3>
                      </div>
                      <p className="font-headline pb-1 text-right text-[10px] text-ember">
                        {watchLabel}
                      </p>
                    </div>
                  </article>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="strike" className="mt-12 text-center">
          <a
            href={site.instagramReelUrl}
            target="_blank"
            rel="noreferrer"
            className="font-headline inline-flex items-center gap-3 bg-blood px-8 py-4 text-xs text-bone transition hover:bg-sunset"
          >
            <span
              aria-hidden
              className="inline-block border-y-[7px] border-l-[12px] border-y-transparent border-l-bone"
            />
            {t.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
