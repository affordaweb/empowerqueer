export interface Training {
  id: string;
  title: string;
  org: string;
  category: string;
  description: string;
  format?: string;
  duration?: string;
  cost?: string;
  cover?: string;
  link?: string;
  tags?: string[];
  featured?: boolean;
}

// Current scheduled, on-demand, and self-paced programs verified December 13, 2026.
export const ALL_TRAININGS: Training[] = [
  {
    id: "camp-hct-2027-q1",
    title: "HIV Counseling and Testing (HCT) Training - 2027 Q1",
    org: "CAMP Pag-ayo, Inc.",
    category: "hiv-sexual-health",
    description: "A five-day DOH-aligned HIV counseling and testing certification workshop for medical and non-medical professionals, advocates, and key-population support workers. CAMP's confirmed 2027 first-quarter schedule offers three batches in January, February, and March. Enrollment for the December 2026 Batch 9 has closed; interested participants should register for a 2027 batch.",
    format: "In-Person - Jade Hotel and Suites, Makati City",
    duration: "5 days; January 25-29, February 17-21, or March 15-19, 2027",
    cost: "Confirm current rates with organizer (2026 rate: PHP 25,000 individual; PHP 23,500 each for groups of at least four)",
    link: "https://forms.gle/s2VQoWEPXmjrZbq96",
    tags: ["HIV", "Counseling", "Certification", "DOH", "Makati", "CAMP Pag-ayo", "2027"],
    featured: true,
  },
  {
    id: "babaylanes-sogiesc-workplace-module",
    title: "SOGIESC, Well-being, and Inclusion in the Workplace",
    org: "Babaylanes, Inc.",
    category: "inclusion-diversity",
    description: "A facilitator's module for a two-phase workshop - one for employees, one for management and HR - covering SOGIESC concepts, well-being, discrimination, inclusive policies, and gender-sensitive protocols for serving diverse clients. Online and face-to-face versions are available on request.",
    format: "On Request / Facilitator Module",
    cost: "Request a copy from Babaylanes",
    link: "https://www.babaylanes.org/publications/sogiescwellbeing",
    tags: ["SOGIESC", "Workplace Inclusion", "Human Resources", "Facilitator Guide"],
  },
  {
    id: "up-sogie-self-paced",
    title: "Anong Bet Mo? Girl, Boy, Bakla, Tomboy: A SOGIE Training",
    org: "UP Rainbow Research Hub",
    category: "inclusion-diversity",
    description: "A self-directed Philippine learning resource with video and guided activities introducing SOGIESC through wellbeing, inclusion, stigma, and discrimination.",
    format: "Online / Self-Directed",
    duration: "Self-directed",
    cost: "Free",
    cover: "https://rainbowresearchhub.up.edu.ph/wp-content/uploads/2023/06/UP-RRH-Thumbnail-01-1024x576.png",
    link: "https://rainbowresearchhub.up.edu.ph/resources/anong-bet-mo-girl-boy-bakla-tomboy-a-sogie-training/",
    tags: ["SOGIESC", "Wellbeing", "Inclusion", "Philippines", "Self-Directed"],
    featured: true,
  },
  {
    id: "updgo-on-demand",
    title: "Gender Sensitivity Training (GST) and Gender Sensitivity Orientation (GSO)",
    org: "UP Diliman Gender Office",
    category: "inclusion-diversity",
    description: "On-demand Gender Sensitivity Training for UP Diliman personnel and Gender Sensitivity Orientation for students. Requested seminars may address SOGIE, gender-based violence, paralegal work, interviewing, and masculinities.",
    format: "On Request",
    cost: "Contact organizer",
    cover: "https://dgo.upd.edu.ph/wp-content/uploads/2021/03/GST-About.jpg",
    link: "https://dgo.upd.edu.ph/category-trainings-and-seminars-trainings-and-seminars/about-the-program/",
    tags: ["UP Diliman", "Gender Sensitivity", "SOGIE", "On Request"],
  },
  {
    id: "violence-free-philippines",
    title: "Violence-Free Philippines: Online SOGIESC Course",
    org: "Outright International",
    category: "human-rights",
    description: "A free 20-lesson course on human rights, SOGIESC, Philippine law, gender-based violence remedies, psychosocial support, and affirmative counseling. Certificate requirements include reflection papers and an inclusive action plan.",
    format: "Online / Self-Paced",
    duration: "Approximately 6 hours of video / 20 lessons",
    cost: "Free",
    cover: "https://import.cdn.thinkific.com/940806/h6sZ0hIiTLOydNZFds43_onlinetraining.png",
    link: "https://outright-online-gbv.thinkific.com/courses/outright-onlineGBV",
    tags: ["Philippines", "Human Rights", "Gender-Based Violence", "SOGIESC", "Certificate"],
    featured: true,
  },
  {
    id: "camp-ipecs-on-request",
    title: "Integrated Peer Education and Community-Based Screening Training",
    org: "CAMP Pag-ayo, Inc.",
    category: "community-organizing",
    description: "An on-request HIV peer-education and community-outreach program using arts and social media to build stigma-reduction materials. Participants may qualify as peer educators or community-based screening motivators based on performance.",
    format: "In-Person / On Request",
    cost: "Contact organizer",
    link: "https://www.campincph.org/home/training-programs",
    tags: ["Peer Education", "HIV", "Community Outreach", "Stigma Reduction", "CAMP Pag-ayo"],
  },
  {
    id: "building-rainbow-communities",
    title: "Building Rainbow Communities: LGBTQI Community-Based Organizing Modules",
    org: "Babaylanes, Inc.",
    category: "community-organizing",
    description: "Three downloadable modules for LGBTQI organizers, especially in provincial communities, covering educational seminars, organizational development, and public-policy engagement.",
    format: "Online / Downloadable",
    cost: "Free",
    link: "https://www.balangaw.ph/resources/learning-materials/building-rainbow-communities-lgbtqi-community-based-organizing-modules",
    tags: ["LGBTQI Organizing", "Provincial Communities", "Organizational Development", "Public Policy"],
    featured: true,
  },
  {
    id: "ship-hiv-telehealth-training",
    title: "HIV Telehealth Training Program (HTTP)",
    org: "Sustained Health Initiatives of the Philippines",
    category: "hiv-sexual-health",
    description: "An online upskilling program for doctors, nurses, and allied health professionals on HIV prevention, treatment, and care, delivered through telehealth sessions. SHIP's program page invites healthcare workers and institutions to register interest in future batches; confirm current schedules and requirements with the organizer.",
    format: "Online / Blended",
    duration: "No current public schedule; inquire with SHIP",
    cost: "Contact organizer",
    link: "https://www.ship.ph/programs/telehealth/",
    tags: ["HIV", "Telehealth", "Healthcare Workers", "SHIP"],
  },
];
