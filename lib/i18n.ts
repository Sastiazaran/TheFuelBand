import type { GalleryId, MemberId } from "@/lib/site";
import type { Locale } from "@/lib/locales";

const galleryCaptions = {
  en: {
    "band-bw": "THE FUEL — all four",
    "band-wall": "Full band",
    "band-graffiti-lineup": "Lineup",
    "band-graffiti-group": "The four",
    "band-graffiti-fun": "Off the leash",
    "live-bassist": "Bass, live",
    "live-bassist-mic": "Bass and voice",
    "live-guitarist": "Guitar, live",
    "live-guitarist-dark": "Guitar in the dark",
  },
  es: {
    "band-bw": "THE FUEL — los cuatro",
    "band-wall": "La banda completa",
    "band-graffiti-lineup": "Alineación",
    "band-graffiti-group": "Los cuatro",
    "band-graffiti-fun": "Sin freno",
    "live-bassist": "Bajo en vivo",
    "live-bassist-mic": "Bajo y voz",
    "live-guitarist": "Guitarra en vivo",
    "live-guitarist-dark": "Guitarra en la oscuridad",
  },
} satisfies Record<Locale, Record<GalleryId, string>>;

const memberRoles = {
  en: {
    asti: "Lead singer",
    ati: "Drums",
    beto: "Bass",
    alan: "Guitar",
  },
  es: {
    asti: "Voz",
    ati: "Batería",
    beto: "Bajo",
    alan: "Guitarra",
  },
} satisfies Record<Locale, Record<MemberId, string>>;

const memberAlts = {
  en: {
    asti: "Asti, lead singer of THE FUEL",
    ati: "Ati, drummer of THE FUEL",
    beto: "Beto playing bass live with THE FUEL",
    alan: "Alan, guitarist of THE FUEL",
  },
  es: {
    asti: "Asti, voz de THE FUEL",
    ati: "Ati, baterista de THE FUEL",
    beto: "Beto tocando el bajo en vivo con THE FUEL",
    alan: "Alan, guitarrista de THE FUEL",
  },
} satisfies Record<Locale, Record<MemberId, string>>;

export const dictionaries = {
  en: {
    meta: {
      title: "THE FUEL",
      description:
        "THE FUEL — hard rock with classic muscle and modern grit. Devil's Girl is out now, with Get Away and Don’t Disappoint Me.",
    },
    nav: {
      home: "Home",
      music: "Music",
      live: "Live",
      about: "Band",
      gallery: "Gallery",
      skip: "Skip to content",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      kicker: "the fuel",
      title: "THE FUEL",
      genre: "the fuel",
      lead: "Classic muscle. Modern grit. No apology.",
      ctaMusic: "Singles",
      ctaGallery: "Gallery",
      scroll: "Scroll",
    },
    music: {
      index: "01",
      title: "Singles",
      featuredKicker: "New single",
      featuredTitle: "Devil's Girl",
      featuredLead: "The new single from THE FUEL. Turn it up.",
      listen: "Listen",
      outNow: "Out now",
      spotify: "Spotify",
      apple: "Apple Music",
      youtube: "YouTube Music",
      more: "More singles",
    },
    live: {
      index: "02",
      kicker: "Live video",
      title: "Don't Disappoint Me",
      body: "THE FUEL live. Watch the full performance.",
      cta: "Watch on YouTube",
      iframeTitle: "The Fuel - Don't Disappoint Me (LIVE VIDEO)",
    },
    about: {
      index: "03",
      title: "The Band",
      body: "THE FUEL is built on classic hard rock muscle and a modern charge — loud, lean, restless. Grit in the riffs, heat in the hooks, no polish for polish’s sake. Just a redline pulse and songs that don’t ask permission.",
      photoAlt: "THE FUEL — Asti, Beto, Alan, and Ati together under the band name",
      photoCaption: "Asti, Beto, Alan, Ati",
      membersTitle: "Meet the band",
    },
    reel: {
      index: "04",
      kicker: "Instagram",
      title: "Latest reel",
      body: "Fresh heat from @thefuel.official.",
      cta: "Watch the reel",
    },
    gallery: {
      index: "05",
      title: "Gallery",
      cta: "See it all",
      pageLead: "The band, live heat, all four in frame.",
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
    },
    footer: {
      rights: "THE FUEL",
      follow: "Follow",
    },
    notFound: {
      title: "Lost in the dark",
      body: "This page burned out.",
      home: "Back to THE FUEL",
    },
    galleryCaptions: galleryCaptions.en,
    memberRoles: memberRoles.en,
    memberAlts: memberAlts.en,
  },
  es: {
    meta: {
      title: "THE FUEL",
      description:
        "THE FUEL — hard rock con músculo clásico y grit moderno. Devil's Girl ya disponible, junto con Get Away y Don’t Disappoint Me.",
    },
    nav: {
      home: "Inicio",
      music: "Música",
      live: "En vivo",
      about: "Banda",
      gallery: "Galería",
      skip: "Saltar al contenido",
      menu: "Menú",
      close: "Cerrar",
    },
    hero: {
      kicker: "the fuel",
      title: "THE FUEL",
      genre: "the fuel",
      lead: "Músculo clásico. Grit moderno. Sin pedir perdón.",
      ctaMusic: "Singles",
      ctaGallery: "Galería",
      scroll: "Bajar",
    },
    music: {
      index: "01",
      title: "Singles",
      featuredKicker: "Nuevo single",
      featuredTitle: "Devil's Girl",
      featuredLead: "El nuevo single de THE FUEL. Súbele.",
      listen: "Escuchar",
      outNow: "Ya disponible",
      spotify: "Spotify",
      apple: "Apple Music",
      youtube: "YouTube Music",
      more: "Más singles",
    },
    live: {
      index: "02",
      kicker: "Video en vivo",
      title: "Don't Disappoint Me",
      body: "THE FUEL en vivo. Mira la presentación completa.",
      cta: "Ver en YouTube",
      iframeTitle: "The Fuel - Don't Disappoint Me (LIVE VIDEO)",
    },
    about: {
      index: "03",
      title: "La banda",
      body: "THE FUEL nace del músculo del hard rock clásico y de una carga moderna — alta, afilada, inquieta. Grit en los riffs, calor en los hooks, sin barniz de más. Solo pulso a fondo y canciones que no piden permiso.",
      photoAlt: "THE FUEL — Asti, Beto, Alan y Ati juntos bajo el nombre de la banda",
      photoCaption: "Asti, Beto, Alan, Ati",
      membersTitle: "Conoce a la banda",
    },
    reel: {
      index: "04",
      kicker: "Instagram",
      title: "Último reel",
      body: "Fuego nuevo de @thefuel.official.",
      cta: "Ver el reel",
    },
    gallery: {
      index: "05",
      title: "Galería",
      cta: "Ver todo",
      pageLead: "La banda, el directo, los cuatro en cuadro.",
      close: "Cerrar",
      previous: "Foto anterior",
      next: "Foto siguiente",
    },
    footer: {
      rights: "THE FUEL",
      follow: "Seguir",
    },
    notFound: {
      title: "Perdido en la oscuridad",
      body: "Esta página se apagó.",
      home: "Volver a THE FUEL",
    },
    galleryCaptions: galleryCaptions.es,
    memberRoles: memberRoles.es,
    memberAlts: memberAlts.es,
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
