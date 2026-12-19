import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

type LiveCopy = {
  index: string;
  kicker: string;
  title: string;
  body: string;
  cta: string;
  iframeTitle: string;
};

export function LiveVideo({ t }: { t: LiveCopy }) {
  return (
    <section id="live" className="relative overflow-hidden bg-ink px-6 py-24">
      <p
        aria-hidden
        className="font-display pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 text-[22vw] leading-none text-bone/[0.04]"
      >
        LIVE
      </p>
      <div className="relative mx-auto max-w-6xl">
        <Reveal variant="strike">
          <p className="font-headline text-[11px] text-sunset">
            {t.index} / {t.kicker}
          </p>
          <h2 className="font-display mt-2 text-5xl text-bone sm:text-7xl">{t.title}</h2>
          <div className="tire-rule mt-6 max-w-40" />
          <p className="mt-6 max-w-2xl text-lg text-bone/80">{t.body}</p>
        </Reveal>
        <Reveal variant="rise" className="mt-10" delayMs={80}>
          <div className="relative aspect-video overflow-hidden border border-white/10 bg-asphalt shadow-[0_0_80px_rgba(193,18,31,0.18)]">
            <iframe
              src={site.liveVideo.embedUrl}
              title={t.iframeTitle}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <a
            href={site.liveVideo.watchUrl}
            target="_blank"
            rel="noreferrer"
            className="font-headline mt-6 inline-flex items-center gap-3 bg-blood px-8 py-4 text-xs text-bone transition hover:bg-sunset"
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
