import { About } from "@/components/About";
import { GalleryTeaser } from "@/components/GalleryGrid";
import { Hero } from "@/components/Hero";
import { InstagramReel } from "@/components/InstagramReel";
import { LiveVideo } from "@/components/LiveVideo";
import { Music } from "@/components/Music";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Hero t={t.hero} />
      <div className="slash-edge bg-asphalt" />
      <Music t={t.music} />
      <div className="slash-edge bg-ink" />
      <LiveVideo t={t.live} />
      <div className="slash-edge bg-paper" />
      <About t={t.about} roles={t.memberRoles} alts={t.memberAlts} />
      <div className="slash-edge bg-ink" />
      <InstagramReel t={t.reel} />
      <GalleryTeaser locale={locale} t={t.gallery} captions={t.galleryCaptions} />
    </>
  );
}
