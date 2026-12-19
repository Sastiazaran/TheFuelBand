import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

type MusicCopy = {
  index: string;
  title: string;
  featuredKicker: string;
  featuredTitle: string;
  featuredLead: string;
  listen: string;
  outNow: string;
  spotify: string;
  apple: string;
  youtube: string;
  more: string;
};

export function Music({ t }: { t: MusicCopy }) {
  const featured = site.singles[0];
  const rest = site.singles.slice(1);

  const streamLinks = [
    { href: featured.links.spotify, label: t.spotify },
    { href: featured.links.apple, label: t.apple },
    { href: featured.links.youtube, label: t.youtube },
  ];

  return (
    <section id="music" className="bg-asphalt px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal variant="strike">
          <p className="font-headline text-[11px] text-sunset">
            {t.index} / {t.title}
          </p>
          <h2 className="font-display mt-2 text-5xl text-bone sm:text-6xl">{t.title}</h2>
        </Reveal>

        <Reveal variant="slam" className="mt-12">
          <article className="grid overflow-hidden border border-blood/50 bg-ink md:grid-cols-2">
            <div className="relative aspect-square bg-ink">
              <Image
                src={featured.cover}
                alt={featured.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="font-headline inline-flex w-fit bg-blood px-3 py-1 text-[11px] text-bone">
                {t.outNow}
              </p>
              <p className="font-headline mt-5 text-[11px] text-sunset">{t.featuredKicker}</p>
              <h3 className="font-display mt-2 text-5xl leading-none text-bone sm:text-7xl">
                {t.featuredTitle}
              </h3>
              <p className="mt-4 max-w-md text-lg text-bone/80">{t.featuredLead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {streamLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-headline border border-ember/70 px-4 py-3 text-[11px] text-ember transition hover:bg-ember hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        </Reveal>

        <p className="font-headline mt-14 text-[11px] text-sunset">{t.more}</p>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {rest.map((single, index) => (
            <Reveal key={single.id} variant="slam" delayMs={index * 120}>
              <article className="group flex h-full flex-col border border-white/10 bg-ink sm:flex-row">
                <div className="relative aspect-square overflow-hidden bg-ink sm:w-48 sm:shrink-0">
                  <Image
                    src={single.cover}
                    alt={single.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 12rem"
                    className="object-cover transition duration-700 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5">
                  <p className="font-headline text-[10px] text-sunset">{t.outNow}</p>
                  <h3 className="font-display mt-2 text-3xl leading-none text-bone">
                    {single.title}
                  </h3>
                  <a
                    href={single.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-headline mt-6 inline-flex w-fit text-[11px] text-ember underline-offset-4 hover:underline"
                  >
                    {t.listen}
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
