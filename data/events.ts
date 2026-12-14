export type CategoryKey = "Pride" | "Health" | "Workshop" | "Advocacy" | "Cultural" | "Social";

export interface Event {
  id: string;
  title: string;
  /** Final event date in YYYY-MM-DD format, used to remove completed listings. */
  dateISO: string;
  dateDisplay: string;
  time: string;
  location: string;
  description: string;
  category: CategoryKey;
  tags: string[];
  image: string;
  link?: string;
  featured?: boolean;
  ongoing?: boolean;
}

// Verified against official organizer pages and reputable news sources on December 13, 2026.
export const ALL_EVENTS: Event[] = [
  {
    id: "huling-talak-2026",
    title: "Huling Talak: The DRPH S4 Farewell Concert",
    dateISO: "2026-12-13",
    dateDisplay: "December 13, 2026",
    time: "4:00 PM - 9:30 PM",
    location: "Illumination Studios, Mandaluyong City",
    description: "A farewell gathering for the Drag Race Philippines Season 4 cast, featuring the season's queens alongside Arizona Brandy, Hana Beshie, Khianna, and local performers. Expect numbers, throwbacks, and a final chance to celebrate the season with the fandom. Tickets start at PHP 1,600.",
    category: "Cultural",
    tags: ["Drag", "Drag Race Philippines", "Farewell Concert", "Mandaluyong"],
    image: "https://v2-veent.sgp1.cdn.digitaloceanspaces.com/media/production/b5582759-68ed-45c4-a040-6524d0fa93a2.webp",
    link: "https://hulingtalak.veent.net/",
    featured: true,
  },
  {
    id: "all-out-2026",
    title: "ALL OUT 2026: The Year End Drag Concert",
    dateISO: "2026-12-19",
    dateDisplay: "December 19, 2026",
    time: "6:00 PM",
    location: "SM City North EDSA Skydome, Quezon City",
    description: "The year closes with one stage and a full lineup of Philippine drag royalty, including Marina Summers, Eva Le Queen, Precious Paula Nicole, Brigiding, Captivating Katkat, Minty Fresh, Viñas Deluxe, Arizona Brandy, Khianna, Hana Beshie, Katana, Maureen Biology, Taylor Sheesh, Manza, and Shewarma. Tickets range from PHP 960 for balcony side to PHP 2,770 for platinum, excluding online fees.",
    category: "Cultural",
    tags: ["Drag", "Concert", "Quezon City", "Year-End"],
    image: "https://homeekbdlldmeneqbslb.supabase.co/storage/v1/object/public/event-images/social/posts/event-all-out-2026-year-end-drag-concert/hero.jpg",
    link: "https://blog.ticketmaster.ph/music/all-out-2026-the-year-end-drag-concert-20945",
    featured: true,
  },
  {
    id: "baklang-kanal-christmas-special-2026",
    title: "The Baklang Kanal: Christmas Special",
    dateISO: "2026-12-19",
    dateDisplay: "December 19, 2026",
    time: "8:00 PM",
    location: "The KoolPals Bar at the Cellar, Century Park Hotel, 599 P. Ocampo Street, Malate, Manila",
    description: "Comedian Inah Evans headlines a Christmas edition of The Baklang Kanal, billed as \"Pamaskong Handog ni Inah Evans\" and presented by Comedy Manila. General admission is PHP 1,500; the official HangHut page listed the show as sold out as of December 13, so check the organizer page for updates.",
    category: "Social",
    tags: ["Stand-Up Comedy", "Christmas", "Manila", "Comedy Manila"],
    image: "https://api.hanghut.com/storage/v1/object/public/event-covers/2d98efd5-518a-4673-b02b-38b2f358b726/1794205880031-1fb9928c-a636-405d-816e-181b557c791b.jpg",
    link: "https://comedymanila.hanghut.com/events/the-baklang-kanal-christmas-special",
    featured: true,
  },
  {
    id: "batangas-city-free-hiv-testing-2026",
    title: "Free HIV Testing at Batangas City Social Hygiene Clinic",
    dateISO: "2026-10-08",
    dateDisplay: "Ongoing",
    time: "Clinic hours not published; contact the City Health Office before visiting",
    location: "Batangas City Social Hygiene Clinic, Batangas City",
    description: "The Batangas City Local AIDS Council encourages residents to access free HIV testing and treatment through the city's Social Hygiene Clinic. The official announcement does not state clinic hours or whether an appointment is required.",
    category: "Health",
    tags: ["Batangas City", "Free HIV Testing", "HIV Treatment", "Local AIDS Council"],
    image: "https://www.batangascity.gov.ph/web/images/News/2026/October/08/d/01.jpg",
    link: "https://www.batangascity.gov.ph/web/current-news/8472-hiv-awareness-at-testing-pinalalakas-ng-batangas-city-local-aids-council",
    featured: true,
    ongoing: true,
  },
];
