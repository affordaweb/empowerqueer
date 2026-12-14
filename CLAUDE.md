Site Facts Requirement



Before performing any content, SEO, or design changes:



/\* READ\_SITE\_FACTS \*/



Agents must read SITE\_FACTS.md.



SITE\_FACTS.md contains the authoritative information for:



• business context

• services

• content voice

• design philosophy

• brand messaging



Agents must not invent or override information defined there.



Repository Management



All repositories must be created under the AffordaWeb GitHub organization.



Personal accounts must never be used.



/\* GITHUB\_RULES \*/



Allowed

AffordaWeb organization repositories



Not allowed

Personal repositories



This ensures all projects remain within the managed infrastructure.



Date Reference

/\* CURRENT\_DATE \*/



Today's date is:



2026-06-23



Agents should use the current date for logs, documentation updates, and project records.



Project README Requirements



Project-specific README files must follow a consistent structure.



/\* README\_RULES \*/



Every README must start with:



The technology stack



Any mandatory operational information



Examples



• framework

• language

• hosting provider

• Vercel dev URL

• production domain



README files should remain concise and practical.



Avoid unnecessary explanations.



Documentation Style



The project owner prefers documentation that is:



• accurate

• current

• succinct



README files must remain up to date with the current project configuration.



Avoid command snippets unless absolutely required.



Do not wrap instructions in backticks.



Autonomous Agent Requirements



Projects using autonomous agents must include an agents directory.



/\* AGENT\_DIRECTORY\_RULE \*/



Required structure



/agents/



Inside the agents directory there must be a root README.md.



This file should contain copy-and-paste commands to run the agents.



Example execution command



WORK=\~/affordaweb/CLIENT-NAME/agents/design-agent MODEL="sonnet" MAX\_LOOPS=5 bash \~/affordaweb/ENGINE/run.sh



Rules



• Keep instructions short

• Do not describe how the agents work

• Do not list all parameters or model options

• Only provide runnable commands



Browser Automation Rules



When using Playwright or other browser automation tools:



/\* BROWSER\_AUTOMATION\_RULES \*/



Always run browsers in headless mode.



This prevents automation tools from interrupting the user’s workspace.



Agents must avoid launching visible browser windows unless debugging is required.



Universal Agent Guardrails



All agents operating within the project must follow these safety constraints.



/\* UNIVERSAL\_AGENT\_GUARDRAILS \*/

Respect Project Facts



Agents must treat SITE\_FACTS.md as the authoritative source.



Never invent business details.



Preserve Site Structure



Agents must not:



• restructure navigation

• remove core sections

• modify architecture



Structural changes require human approval.



Maintain Performance



Agents must avoid changes that significantly reduce:



• page speed

• Core Web Vitals

• layout stability



Protect SEO Foundations



Agents must not remove or damage:



• page titles

• canonical URLs

• schema markup

• sitemap entries



unless replacing them with improved versions.



Follow Design Constraints



Visual changes must respect the design philosophy defined in SITE\_FACTS.md.



Agents must reject changes that conflict with the defined aesthetic.



Single Improvement Rule



Each agent should perform one improvement per run.



This prevents large, risky automated changes.



Purpose of This Document



These rules exist to ensure that:



• autonomous agents behave predictably

• repositories remain organized

• documentation stays consistent

• automation does not disrupt the user



The rules help maintain stable, high-quality AffordaWeb projects.



/\* END\_PROJECT\_RULES \*/

## Session Memory — Last Update: 2026-06-23

### Events Added to data/events.ts
- 11th LGBTQIA+ Celebration — Province of Batangas (Nov 5) — featured
- White Party Manila (Jun 27) — enhanced with performers Ben&Ben, Gloc-9, Maki, Marina Summers, 15 ambassadors, Mentorque Productions
- Free HIV Testing at Espasyo (Ongoing) — Wagayway Equality, Batangas City
- Project L.I.G.T.A.S. (Jul 15) — Community HIV & SOGIESC Outreach, Batangas
- EmpowerQueer Financial Literacy Training (Aug 22) — Batangas City
- VSO Voyage 2026 (Sep 12-13) — Volunteers' Academy, Batangas City
- Kopisodes Podcast (Jul 10) — Wagayway Equality bi-monthly podcast on YouTube

### PRIDEcast Moved from Events to Kopisodes
- 2 PRIDEcast episodes (Jun 12 & Jun 19) removed from data/events.ts (past dates get auto-pruned)
- Added to prisma/seed.ts KOPISODES array as entries order:7 and order:8
- Seed logic changed from createMany-only-on-empty to individual upsert-by-slug
- To deploy: run `npx prisma db seed` on production DB

### Homepage Changes (app/page.tsx)
- PRIDEcast Ep. 1 is the featured video (replaced old Facebook reel)
- PRIDEcast Ep. 1 & 2 shown as top 2 "Latest Episodes" in sidebar
- Both added to footer "Recent Posts" with direct slug links
- Stats updated from "10+" to "12+ Episodes"
- Badge changed from "Featured" to "PRIDEcast"

### Key Architecture Facts
- Events: hardcoded in data/events.ts, auto-pruned weekly by scripts/fetch-content.ts
- Kopisodes: stored in Prisma DB (Kopisode model), fetched at runtime
- Homepage Kopisodes section: hardcoded data (not from DB)
- Kopisodes page (app/kopisodes/page.tsx): fetches from Prisma
- Facebook videos blocked by automated requests — no direct scraping
- Wagayway Equality founder: Aivan Alvarez, operates at Espasyo, Batangas City

### Bulk Data Update — 2026-07-09
- **events.ts**: Added 4 new post-Pride events (Cebu LGBTQ+ Mass Wedding Aug 21, Samesex Dancesport Aug 23, QCinema Pride Film Festival Oct 7-16, Batangas Pride Month Closing Jun 30)
- **trainings.ts**: Added 4 new trainings (Masbate City Livelihood Training, Rainbow Rights Paralegal Training, Queer Safe Spaces SOGIESC Training, LRTA Inclusivity Training, PQSC Workshop Track)
- **resources.ts**: Added 3 new resources (SCOT Ruling on Same-Sex Property Co-Ownership, Tawag Paglaum Helpline, HOPELINE Crisis Hotline)
- **opportunities.ts**: Added 5 new opportunities (Sherri Eisenpress Scholarship, PCAFPD Scholarship, Point Foundation Flagship, Jonathan Lax Scholarship, UNDP PH Program Officer)
- **directory.ts**: Added 6 new listings (Youth Voices Count, Bisdak Pride Inc., LGBTQ 4th District Batangas, TransMan Pilipinas, Tawag Paglaum, HOPELINE)

### Bulk Data Update — 2026-07-13
- **events.ts**: Added 4 new events (Intensity Manila Circuit Oct 2-3, ICLAPM-26 Conference Oct 9-10, ICEPGI-26 Conference Nov 30-Dec 1, Dancesport venue updated to IBG-KAL Theater UP Diliman)
- **trainings.ts**: Added 4 new trainings (CAMP Pag-ayo HCT Certification, CAMP Pag-ayo SOGIESC Seminar-Lecture, CAMP Pag-ayo IPECS Training, Balangaw SOGIESC-Sensitive Healthcare Module)
- **directory.ts**: Added 3 new listings (CAMP Pag-ayo Inc., Bahaghari Soccsksargen, LGBTQIA-Silbi Batangas City Inc.)
- **opportunities.ts**: Added 5 new opportunities (Babaylanes Programs Officer, LoveYourself Compliance Specialist, LoveYourself Registered Nurse, ILGA World Giving Specialist, UPCWGS Research Grant)

### Bulk Data Update — 2026-11-05
- **events.ts**: Verified-date header updated to November 5, 2026. Added Mr Gay World 2026 (Cebu City, Nov 22 - Dec 1; featured) and Transgender Awareness Week 2026 (Nov 13-19). Updated World AIDS Day 2026 copy to the UNAIDS theme "Ending AIDS starts with access" and linked the UNAIDS campaign page.
- **trainings.ts**: Verified-date header updated to November 5, 2026. Expanded the CAMP Pag-ayo HCT entry from 2026 Batch 9 alone to the confirmed schedule through 2027 Q1 (Dec 9-13, 2026; Jan 25-29, Feb 17-21, Mar 15-19, 2027) and clarified that current rates should be confirmed. Added SHIP HIV Telehealth Training Program.
- **opportunities.ts**: Verified-date header updated to November 5, 2026. Added ILGA World Advocacy Specialist: Treaty Bodies (Geneva, deadline Nov 10, 2026; featured).
- **resources.ts**: Verified-date header updated to November 5, 2026. Added UNAIDS "United to End AIDS" special report (July 2026), UNAIDS World AIDS Day 2026 campaign page, and HRW World Report 2026: Philippines.
- Source policy: only official organizer/agency pages were used (Mr Gay World, GLAAD, UNAIDS, CAMP Pag-ayo, SHIP, ILGA World, HRW). Leads that could not be confirmed as current (APCOM SOGIESC Rights Officer, expired scholarships, past PNCA/QCinema Pride dates) were intentionally excluded.

### Bulk Data Update - 2026-11-22
- **events.ts**: Verified-date header updated to November 22, 2026. Removed 4 past listings (PFIP Q4 Fellowship, PFIP The Transgender Experience, Transgender Awareness Week 2026, Transgender Day of Remembrance 2026). Added CAKE: In the Name of Love (Dec 2, Music Museum, Greenhills; World AIDS Day benefit with LoveYourself; featured). Expanded the World AIDS Day 2026 description with DOH's free-condom distribution through regional health offices, partner LGUs, and DOH-certified HIV treatment hubs.
- **trainings.ts**: Verified-date header updated to November 22, 2026. Removed the past PFIP Transgender Experience session. Clarified CAMP Pag-ayo HCT enrollment deadlines (Dec 1, 2026 for Batch 9; Jan 17 / Feb 9 / Mar 7, 2027 for 2027 Q1). Added CGBP Gender Sensitivity in the Workplace (online, Dec 1, PHP 3,980), ECCP Safe Spaces Act & Workplace Harassment Prevention (online, Dec 1), PSSC DREAMS research-ethics workshop (Nov 25-26, Quezon City), and the Babaylanes SOGIESC, Well-being, and Inclusion workplace facilitator module.
- **resources.ts**: Verified-date header updated to November 22, 2026. Expanded the Q2 2026 HIV surveillance entry with DOH estimates (288,000 PLHIV, 56% diagnosed, 69% of diagnosed on ART, 39% drop in newly reported cases year on year). Added Philstar Life's SOGIE Equality Bill plenary explainer (featured), the ILGA World Philippines database profile, WHO's World AIDS Day 2026 page (featured), and UNAIDS' "Prevention Revolution 2.0" youth feature that includes Wagayway Equality's Equality Desk.
- **opportunities.ts**: Verified-date header updated to November 22, 2026. Removed 2 expired entries (ILGA World Advocacy Specialist: Treaty Bodies, deadline Nov 10; Point Foundation Flagship Scholarship, deadline Nov 19). Added ILGA World Director for Movement Building and Partnerships (global remote, deadline Dec 4, 2026; featured) and the Roots of Health HIV Program Landscape Analysis Consultant (Puerto Princesa City; rolling).
- **prisma/seed.ts**: Added Kopisode "Spooktacular Gathering 2026: That's a Wrap!" (slug `spooktacular-gathering-2026-recap`, November 1, 2026, order -1) as a recap of Wagayway Equality's Halloween community gathering. Requires `npx prisma db seed` on the production database to appear on /kopisodes. Also added it to the hardcoded homepage "Latest Conversations" list and footer "Recent Posts" in app/page.tsx.
- Source policy: official organizer/agency pages plus reputable news (Philstar, Philstar Life, WhenInManila, UNAIDS, WHO, ILGA World, CGBP, ECCP, PSSC, CAMP Pag-ayo, Roots of Health). Leads without a verifiable public listing or usable image (Homme Party, RE:WILDING, Rampa O Bawi) and non-Philippine scholarships were intentionally excluded.
- Note: no new Kopisodes YouTube episodes have been published since "KOPISODES 4" (January 27, 2026); the new entry is a Wagayway Equality channel video recap, consistent with existing event-recap entries.

### Bulk Data Update - 2026-12-04
- **events.ts**: Verified-date header updated to December 4, 2026. Removed 4 past listings (Mr Gay World 2026, CAKE: In the Name of Love, QCinema 2026, World AIDS Day 2026). Added Colors of Inclusion: Pixels of Resilience (Dec 6, Espasyo by Wagayway Equality, Alangilan, Batangas City; registration via Google Forms; featured), Rampa O Bawi: Christmas Party-Party! (Dec 11, Rampa Club; featured), Huling Talak: The DRPH S4 Farewell Concert (Dec 13, Illumination Studios, Mandaluyong; featured), and ALL OUT 2026: The Year End Drag Concert (Dec 19, SM City North EDSA Skydome; featured).
- **app/page.tsx**: Replaced the expired Bisexual Visibility Day popup with `ColorsOfInclusionPopup`. It uses sessionStorage key `colors-of-inclusion-popup-dismissed`, expires at `2026-12-07T00:00:00+08:00` (Manila midnight after the event), links to the registration form, and displays the locally authored SVG poster at `public/images/events/colors-of-inclusion-2026.svg`. The unrelated JPEG previously created for this slot was deleted.
- **trainings.ts**: Verified-date header updated to December 4, 2026. Removed 4 past sessions (CGBP Gender Sensitivity, ECCP Safe Spaces Act, PSSC DREAMS, PFIP Transgender Experience T3). Updated the CAMP Pag-ayo HCT entry to the 2027 Q1 batches (Jan 25-29, Feb 17-21, Mar 15-19; enrollment deadlines Jan 17, Feb 9, Mar 7, 2027) and noted that 2026 Batch 9 enrollment has closed.
- **opportunities.ts**: Verified-date header updated to December 4, 2026. Removed the ILGA World Director for Movement Building and Partnerships (deadline Dec 4). Added Roots of Health Clinic Physician and HIV Care Coordinator (both Puerto Princesa City, full-time, rolling) from the official jobs page.
- **resources.ts**: Verified-date header updated to December 4, 2026. Added the Q3 2026 HIV/AIDS surveillance summary (4,400 new cases, 48/day, up from 2,994 in Q2; 31% aged 15-24 and 45% aged 25-34; ABS-CBN/DOH), the UNAIDS Global AIDS Update 2026 "Ending AIDS Starts with Access" report, and the accompanying Asia-Pacific fact sheet.
- Source policy: official organizer pages plus reputable news (Wagayway Equality, Ticketmaster Philippines, Veent Tix, Roots of Health, LoveYourself, UNAIDS, WHO, ABS-CBN, DOH). The Colors of Inclusion poster is a locally authored branded SVG because no official poster file was publicly available.

### Bulk Data Update - 2026-12-13
- **events.ts**: Verified-date header updated to December 13, 2026. Removed 3 past listings (Colors of Inclusion, Dec 6; Human Rights Day 2026, Dec 10; Rampa O Bawi, Dec 11). Kept Huling Talak (Dec 13), ALL OUT 2026 (Dec 19), and the ongoing Batangas City free HIV testing listing. Added The Baklang Kanal: Christmas Special (Dec 19, 8:00 PM, The KoolPals Bar at the Cellar, Century Park Hotel, Malate, Manila; PHP 1,500 general admission via HangHut; featured), noting that the official HangHut page listed the show as sold out as of December 13.
- **trainings.ts**: Verified-date header updated to December 13, 2026. Reviewed CAMP Pag-ayo HCT and other providers; no new publicly confirmed SOGIESC or HIV training session was found for January 2027 beyond the existing 2027 Q1 CAMP batches (Jan 25-29, Feb 17-21, Mar 15-19; enrollment deadlines Jan 17, Feb 9, Mar 7, 2027), so no listings were added or removed.
- **opportunities.ts**: Verified-date header updated to December 13, 2026. Added Roots of Health HIV Clinic Encoder (Puerto Princesa City, posted Dec 11, 2026; featured) and HIV Programs Manager (Palawan-based, posted Nov 13, 2026; featured) from the official jobs page. Added ILGA World's Call for Session Proposals for the 2027 conference in Buenos Aires (Sept 7-10, 2027; deadline Jan 15, 2027, 23:59 CET; listed under Advocacy & Activism; featured). ILGA World's jobs and consultancies pages currently list no openings.
- **resources.ts**: Verified-date header updated to December 13, 2026. Added ILGA World's Intersex Legal Mapping Report (2026), launched December 10, 2026, covering all 193 UN Member States with detailed analysis of 38 countries (featured). The rumored DOH Department Circular 2026-0393 on PLHIV estimates for CY 2026-2030 could not be verified on an official DOH page, so it was not added.
- **app/page.tsx**: The Colors of Inclusion popup code remains in place but is inert because its expiry (`2026-12-07T00:00:00+08:00`) has passed; no replacement popup was requested.
- Source policy: official organizer/agency pages plus reputable event listings (Comedy Manila/HangHut, What's On Manila, Roots of Health, ILGA World, CAMP Pag-ayo). Only current, verifiable items were added.

### January-March 2027 Philippines Event Search - 2026-12-13
- Rule: only Philippines-based events. International listings (Auckland Pride, Bangkok conferences, ILGA World in Buenos Aires, etc.) were excluded even when they appeared in regional event searches.
- **events.ts**: Added SUGBO FIESTA: Sinulog Weekend Kickoff with CUESHÉ (Jan 15, 2027, Social Park Avenue, Cebu City; PHP 800 pre-selling / PHP 1,000 walk-in per Ticketmelon; drag troupe Big Fat Divas among the performers; category Social, not featured) and Sinulog Drag Weekend 2027 (Jan 16-17, 2027, Onyx Superclub, Censored and other Cebu clubs; recurring GayOut listing for the Dragdagulan/Slaynulog/Drag Rhapsody circuit, with exact 2027 lineups pending venue announcements; category Cultural, not featured). Downloaded the official Ticketmelon poster to `public/images/events/sugbo-fiesta-2027.jpg`; the Sinulog drag listing uses a locally authored SVG at `public/images/events/sinulog-drag-weekend-2027.svg` because no 2027 event artwork exists yet.
- Not added: ALL SORTS by Queer Safe Spaces PH (Jan 16, 2027, Makati) because its HangHut event page 404s and QSS's ticketing profile says nothing is on sale; Cebu Grand Pride Parade 2027 and Davao Pride 2027 because they fall in June; CAMP Pag-ayo 2027 Q1 HCT batches because they are already in `data/trainings.ts`; non-queer Q1 fixtures (Panagbenga, Heathers, Chicago, etc.). Sinulog Grand Parade itself is a religious/cultural festival, not an LGBTQIA+ event, so it was not listed separately.
- Note: the Q1 2027 queer calendar is genuinely thin as of December 13, 2026; most Manila drag producers have not announced January-March dates yet.
- Source policy: official organizer/ticketing pages (Ticketmelon, Sinulog Foundation) plus reputable listings (GayOut, Rappler, Philstar/The Freeman, Proud Bisaya Bai). Only Philippines-based, verifiable items were added.


