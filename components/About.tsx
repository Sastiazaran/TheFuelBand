import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { site, type MemberId } from "@/lib/site";

type AboutCopy = {
  index: string;
  title: string;
  body: string;
  photoAlt: string;
  photoCaption: string;
  membersTitle: string;
};

export function About({
  t,
  roles,
  alts,
}: {
  t: AboutCopy;
  roles: Record<MemberId, string>;
  alts: Record<MemberId, string>;
}) {
  return (
    <section id="about" className="paper-wash px-6 py-28 text-ink">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal variant="strike">
              <p className="font-headline text-[11px] text-blood">
                {t.index} / {t.title}
              </p>
              <h2 className="font-display mt-2 text-5xl sm:text-6xl">{t.title}</h2>
              <div className="tire-rule mt-6 max-w-40 bg-[repeating-linear-gradient(90deg,#c1121f_0_10px,transparent_10px_16px)]" />
            </Reveal>
          </div>
          <Reveal variant="slam" className="md:col-span-8" delayMs={80}>
            <p className="text-lg leading-relaxed text-ink/85 md:pt-10">{t.body}</p>
          </Reveal>
        </div>

        <Reveal variant="rise" className="mt-14">
          <figure className="mx-auto max-w-3xl border border-ink/15 bg-ink p-2 sm:p-3">
            <Image
              src={site.bandPhoto.src}
              alt={t.photoAlt}
              width={site.bandPhoto.width}
              height={site.bandPhoto.height}
              sizes="(max-width: 768px) 100vw, 48rem"
              className="h-auto w-full object-contain"
            />
            <figcaption className="font-headline mt-3 px-1 pb-1 text-center text-[11px] text-bone">
              {t.photoCaption}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal variant="strike" className="mt-20">
          <h3 className="font-display text-4xl sm:text-5xl">{t.membersTitle}</h3>
        </Reveal>

        <div className="mt-8 grid items-start gap-6 sm:grid-cols-2">
          {site.members.map((member, index) => (
            <Reveal key={member.id} variant="slam" delayMs={index * 80}>
              <article className="border border-ink/15 bg-ink">
                <div className="bg-asphalt">
                  <Image
                    src={member.src}
                    alt={alts[member.id]}
                    width={member.width}
                    height={member.height}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 px-5 py-4">
                  <h4 className="font-display text-4xl leading-none text-bone">{member.name}</h4>
                  <p className="font-headline text-[11px] text-sunset">{roles[member.id]}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
