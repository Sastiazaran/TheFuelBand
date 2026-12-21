export const site = {
  name: "THE FUEL",
  label: "the fuel",
  url: "https://thefuelband.vercel.app",
  logo: "/brand/the-fuel-logo.png",
  wordmark: "/brand/the-fuel-logo-transparent.png",
  bandPhoto: {
    src: "/band/band-bw.jpg",
    width: 1500,
    height: 1500,
  },
  hero: {
    video: "/hero/loop.mp4",
    poster: "/hero/loop-poster.jpg",
  },
  instagramReelUrl: "https://www.instagram.com/thefuel.official/",
  latestVideos: [
    {
      id: "day-2",
      platform: "instagram",
      href: "https://www.instagram.com/thefuel.official/reel/DhBhOzgvcUb/",
      poster: "/reels/day-2.jpg",
      width: 360,
      height: 640,
      featured: true,
    },
    {
      id: "day-1",
      platform: "instagram",
      href: "https://www.instagram.com/thefuel.official/reel/Dg8XoTaPvee/",
      poster: "/reels/day-1.jpg",
      width: 360,
      height: 640,
      featured: false,
    },
    {
      id: "new-short",
      platform: "youtube",
      href: "https://www.youtube.com/shorts/GQcV5yuxwPc",
      poster: "/reels/new-short.jpg",
      width: 1080,
      height: 1920,
      featured: false,
    },
  ],
  liveVideo: {
    id: "-t7kfHpTJoM",
    title: "The Fuel - Don't Disappoint Me (LIVE VIDEO)",
    watchUrl: "https://www.youtube.com/watch?v=-t7kfHpTJoM",
    embedUrl: "https://www.youtube-nocookie.com/embed/-t7kfHpTJoM",
  },
  socials: {
    instagram: "https://www.instagram.com/thefuel.official/",
    x: "https://x.com/thefuel_oficial",
    tiktok: "https://www.tiktok.com/@thefuel_official",
    spotify: "https://open.spotify.com/artist/2Lm2TP2aGGUfqoWxZlaqYw",
    youtube: "https://www.youtube.com/watch?v=-t7kfHpTJoM",
  },
  featuredSingleId: "devils-girl",
  singles: [
    {
      id: "devils-girl",
      title: "Devil's Girl",
      status: "out" as const,
      featured: true,
      cover: "/covers/devils-girl.jpg",
      href: "https://open.spotify.com/track/3XW1uxz8yEx1MIKExsifar",
      links: {
        spotify: "https://open.spotify.com/track/3XW1uxz8yEx1MIKExsifar",
        apple: "https://music.apple.com/mx/album/devils-girl-single/6835399132",
        youtube: "https://music.youtube.com/watch?v=H8kxn1Kt790",
      },
    },
    {
      id: "get-away",
      title: "Get Away",
      status: "out" as const,
      featured: false,
      cover: "/covers/get-away.jpg",
      href: "https://open.spotify.com/album/0kuGpYTfuaYe4k32I0WfcW",
      links: {
        spotify: "https://open.spotify.com/album/0kuGpYTfuaYe4k32I0WfcW",
      },
    },
    {
      id: "dont-disappoint-me",
      title: "Don’t Disappoint Me",
      status: "out" as const,
      featured: false,
      cover: "/covers/dont-disappoint-me.jpg",
      href: "https://open.spotify.com/album/0om2kKzvFMzerQoO1LWj99",
      links: {
        spotify: "https://open.spotify.com/album/0om2kKzvFMzerQoO1LWj99",
      },
    },
  ],
  members: [
    {
      id: "asti",
      name: "Asti",
      src: "/band/asti-profile.jpg",
      width: 1080,
      height: 1080,
    },
    {
      id: "ati",
      name: "Ati",
      src: "/band/ati-drums-red.jpg",
      width: 1400,
      height: 934,
    },
    {
      id: "beto",
      name: "Beto",
      src: "/band/beto-bass.jpg",
      width: 2000,
      height: 1333,
    },
    {
      id: "alan",
      name: "Alan",
      src: "/band/alan-jackson-studio.jpg",
      width: 1400,
      height: 934,
    },
  ],
} as const;

export const galleryItems = [
  {
    id: "band-bw",
    src: "/gallery/band-bw.jpg",
    width: 1500,
    height: 1500,
    group: true,
    featured: true,
  },
  {
    id: "band-wall",
    src: "/gallery/band-wall.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: true,
  },
  {
    id: "band-graffiti-lineup",
    src: "/gallery/band-graffiti-lineup.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: true,
  },
  {
    id: "band-graffiti-group",
    src: "/gallery/band-graffiti-group.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: false,
  },
  {
    id: "band-graffiti-fun",
    src: "/gallery/band-graffiti-fun.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: false,
  },
  {
    id: "band-wall-angle",
    src: "/gallery/band-wall-angle.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: true,
  },
  {
    id: "band-night",
    src: "/gallery/band-night.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: false,
  },
  {
    id: "band-graffiti-night",
    src: "/gallery/band-graffiti-night.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: false,
  },
  {
    id: "band-graffiti-red",
    src: "/gallery/band-graffiti-red.jpg",
    width: 2000,
    height: 1333,
    group: true,
    featured: false,
  },
] as const;

export type GalleryId = (typeof galleryItems)[number]["id"];
export type MemberId = (typeof site.members)[number]["id"];
export type SingleId = (typeof site.singles)[number]["id"];
export type LatestVideoId = (typeof site.latestVideos)[number]["id"];
export type LatestVideo = (typeof site.latestVideos)[number];

export type GalleryItem = (typeof galleryItems)[number];
export type Member = (typeof site.members)[number];
export type Single = (typeof site.singles)[number];
