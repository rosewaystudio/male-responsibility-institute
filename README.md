# Male Responsibility Institute — Odis Bellinger

Next.js (App Router, TypeScript) landing page for the Male Responsibility Institute: the Positive Redirection Program for schools, Odis Bellinger's books, and a school inquiry form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check; run this before every push
```

## Where things live

| To change… | Edit |
| --- | --- |
| Any copy, program details, prices, book links, testimonials, contact info | `lib/content.ts` |
| Partner schools and logos | `partners` in `lib/content.ts` (logos in `public/images/`) |
| Classroom photos | files in `public/images/classroom/`, then `classroomPhotos` in `lib/content.ts` |
| News items | `news` in `lib/content.ts` |
| Inquiry form choices | `roleOptions`, `serviceOptions`, `startOptions` in `lib/content.ts` |
| Where school inquiries and email sign-ups go | `lib/delivery.ts` |
| Styling and colors | `app/globals.css` |
| Page layout and section order | `app/page.tsx` |
| Browser tab title and social preview | `site` in `lib/content.ts`, `app/layout.tsx` |

In `lib/content.ts`, **PLACEHOLDER** marks content waiting on Odis and **VERIFY** marks content to confirm before launch.

## Waiting on Odis

- [ ] **Partner schools.** Names, and written permission before using any logo.
- [ ] **News.** Articles and segments, with links.
- [ ] **Genius Report.** Reward details; confirm whether "Taki Tuesdays" can be named publicly.
- [ ] **Classroom photos.** Signed releases for any recognizable student. Until then, use photos without faces.
- [ ] **Program and steps wording.** Program descriptions and the three "What happens next" steps beside the form are first drafts.
- [ ] **Books in contracts.** How many books per participating school.
- [ ] **Book links and sales channel.** Order Direct, Amazon paperback, Kindle (all `#` right now).
- [ ] **First book's title.** The cover says "7 Steps to Promote the Success of Young African American Males"; confirm it replaces "No Reason Why You Can't Win", and confirm the award name on the cover.
- [ ] **Second book.** A one- or two-line description.
- [ ] **Testimonials.** Consent from each person to be quoted by name.
- [ ] **Contact.** Domain, email, real phone number.

## Before launch

- [ ] **Inquiry form and email sign-up destinations.** Not wired yet. In dev, submissions print to the terminal. In production, each form says it isn't open yet instead of pretending to succeed. Implement the two functions in `lib/delivery.ts`.
- [ ] **Privacy policy.** Both forms collect personal information, and the email sign-up builds a mailing list.
- [ ] **Domain.** Buy it, add it in Vercel → Project → Domains, set `NEXT_PUBLIC_SITE_URL`.

## Deploy (Vercel)

Every push to `main` deploys to the live site. To review changes without the public seeing placeholders, push to another branch instead; Vercel gives each branch its own preview URL.
