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

// Verified against official organizer pages and reputable news sources on December 4, 2026.
export const ALL_EVENTS: Event[] = [
  {
    id: "colors-of-inclusion-2026",
    title: "Colors of Inclusion: Pixels of Resilience",
    dateISO: "2026-12-06",
    dateDisplay: "December 6, 2026",
    time: "Program schedule to be announced by the organizer",
    location: "Espasyo by Wagayway Equality, 3rd Floor, Golden Core Building, Nueva Villa, Alangilan, Batangas City",
    description: "A World AIDS Day 2026 digital poster contest and art gathering inviting artists, advocates, students, and allies to challenge stigma and promote access to HIV prevention, testing, treatment, and quality healthcare. This year's theme is \"Ending AIDS Starts with Access.\" No need to be a pro - just bring your heart and creativity.",
    category: "Cultural",
    tags: ["World AIDS Day", "Digital Art", "Batangas City", "HIV Stigma", "Youth"],
    image: "/images/events/colors-of-inclusion-2026.svg",
    link: "https://forms.gle/nRPAUMMZmzWGuEpd6",
    featured: true,
  },
  {
    id: "human-rights-day-2026",
    title: "Human Rights Day 2026",
    dateISO: "2026-12-10",
    dateDisplay: "December 10, 2026",
    time: "Local activities to be announced",
    location: "Philippines and worldwide",
    description: "The annual United Nations observance marks the adoption of the Universal Declaration of Human Rights and offers communities a platform to affirm dignity, equality, and the human rights of LGBTQIA+ people.",
    category: "Advocacy",
    tags: ["Human Rights", "Equality", "United Nations", "LGBTQIA+ Rights"],
    image: "/images/gallery/HUMAN-RIGHTS-101-by-Wagayway-Equality.jpg",
    link: "https://www.un.org/en/observances/human-rights-day",
  },
  {
    id: "rampa-o-bawi-2026",
    title: "Rampa O Bawi: Christmas Party-Party!",
    dateISO: "2026-12-11",
    dateDisplay: "December 11, 2026",
    time: "7:00 PM - 10:00 PM",
    location: "Rampa Club, Quezon City",
    description: "Adonis Production House closes the year with a Christmas drag party headlined by Precious Paula Nicole, Brigiding, Arizona Brandy, Khianna, Katana, and Maureen Biology, with Edsa Xxtra and Kieffy Nicole. Host Buknoy Gonzales leads an evening of performances, parlor games, and raffle prizes. Tickets start at PHP 1,000.",
    category: "Social",
    tags: ["Drag", "Christmas", "Quezon City", "Party"],
    image: "https://v2-veent.sgp1.cdn.digitaloceanspaces.com/media/production/01e77947-8d98-4663-b2e5-f417e0d9c0a8.webp",
    link: "https://rampaobawi.veent.net/",
    featured: true,
  },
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
