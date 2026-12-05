// All page copy and links live here, so text edits never require touching layout code.
// PLACEHOLDER = waiting on Odis. VERIFY = in the design, but confirm before launch.

export const site = {
  name: "Male Responsibility Institute",
  title: "Male Responsibility Institute · Positive Redirection Program for Schools",
  description:
    "The Male Responsibility Institute brings the Positive Redirection Program into K–12 schools: one-on-one behavioral intervention, small-group sessions, and the Genius Report incentive program, led by Odis Bellinger, MA, LLPC.",
  founded: "1991",
  contact: {
    email: "booking@maleresponsibility.org", // PLACEHOLDER: domain not purchased yet
    phone: "(313) 555 · 0142", // PLACEHOLDER: 555 is not a real number
    location: "Detroit, MI",
  },
  credit: { label: "Roseway Studio", href: "https://rosewaystudio.com" }, // VERIFY URL
};

// Privacy policy and accessibility statement. Fill in before launch.
export const legal = {
  entity: "Male Responsibility Institute", // VERIFY: exact legal business name (e.g. "Male Responsibility Institute, LLC")
  mailingAddress: "", // PLACEHOLDER: business mailing address, shown on the privacy page once filled in
  privacyEmail: site.contact.email, // VERIFY: inbox that handles privacy and accessibility requests
  // PLACEHOLDER: the services that will receive form submissions, once chosen (e.g. "Resend (email delivery)", "Mailchimp (newsletter)")
  providers: [] as string[],
  privacyUpdated: "December 5, 2026", // change whenever the privacy policy changes
  accessibilityUpdated: "December 5, 2026", // change whenever the accessibility statement changes
  accessibilityReplyDays: 5, // VERIFY: business days to reply to accessibility requests
};

// Years of service, counted from the founding year so it never goes stale.
// Updates with each deploy (a redeploy in January rolls it forward).
export const yearsOfService = new Date().getFullYear() - Number(site.founded);

// Books. Links: "#" means the destination isn't decided yet. Paste full URLs when you have them.
export const books = [
  {
    title: "7 Steps to Promote the Success of Young African American Males", // VERIFY: confirm this replaces "No Reason Why You Can't Win"
    titleLead: "7 Steps to Promote the Success of ",
    titleEm: "Young African American Males",
    note: "Winner of the 2016 White House Community Service Award", // VERIFY: exact award name, as printed on the cover
    description:
      "The message Odis has given in classrooms, gyms, and detention centers, in book form. Written for young men and for the parents, mentors, and educators working alongside them.",
    cover: "/images/book-7-steps.png",
    price: "$15", // VERIFY: Kindle earns 35% royalty above $9.99
    buyHref: "#", // PLACEHOLDER: payment link, once a sales channel is chosen
    amazonHref: "#", // PLACEHOLDER: Amazon paperback listing
    kindleHref: "#", // PLACEHOLDER: Amazon Kindle listing
  },
  {
    title: "100 Effective Strategies for Single Mothers Raising Black Boys",
    titleLead: "100 Effective Strategies for Single Mothers Raising ",
    titleEm: "Black Boys",
    note: "Forewords by Dr. Truman Hudson Jr. and Ms. Sheila Clay",
    description: "One- or two-line description of the book goes here.", // PLACEHOLDER
    cover: "/images/book-100-strategies.png",
    price: "$15",
    buyHref: "#", // PLACEHOLDER
    amazonHref: "#", // PLACEHOLDER
    kindleHref: "#", // PLACEHOLDER
  },
];

// VERIFY: confirm each person agreed to be quoted, by name, on a public site.
export const testimonials = [
  {
    quote:
      "As a kid growing up in the inner city, Odis helped me make the right decisions, not the wrong ones. He always said, write it down. Put it on your refrigerator.",
    name: "Michael Jackson",
    role: "Program Attendee · Detroit",
  },
  {
    quote: "I invited brother Odis to come speak to our young boys. What an impact he made.",
    name: "School Principal",
    role: "Detroit, MI",
  },
  {
    quote: "MRI has had a powerful positive effect on our grandsons, who went from below grade level to above it.",
    name: "Grandparent & Guardian",
    role: "Metro Detroit",
  },
];

// The Positive Redirection Program. Wording is a first draft for Odis to confirm.
export const program = [
  {
    name: "Behavioral Intervention",
    format: ["1:1", "3–5 minutes"],
    body: "A short classroom pullout to address a behavior concern in the moment, so the student can get back to learning.",
  },
  {
    name: "Small Group Sessions",
    format: ["6–8 students", "30–60 minutes"],
    body: "A curriculum-based intervention built around journaling and writing.",
  },
  {
    name: "Genius Report",
    format: ["Incentive program", "Weekly reward"], // PLACEHOLDER: reward details (Taki Tuesdays) to come from Odis
    body: "Recognizes academic achievement and rewards students for the progress they make.",
  },
];

// Current partner schools: PLACEHOLDER. Add `logo` (an image path) only with the school's written OK.
export const partners: { name: string; logo?: string }[] = [
  { name: "Partner school" },
  { name: "Partner school" },
  { name: "Partner school" },
  { name: "Partner school" },
  { name: "Partner school" },
];

// Classroom photos, in carousel order. Files live in /public/images/classroom.
// Only photos without recognizable students are used until signed releases are in hand.
export const classroomPhotos: { src?: string; alt: string }[] = [
  { src: "/images/classroom/classroom-01.webp", alt: "A presenter speaks to a classroom of students" },
  { src: "/images/classroom/classroom-02.webp", alt: "Odis Bellinger talks with a small group of students in a meeting room" },
  { src: "/images/classroom/classroom-03.webp", alt: "Odis Bellinger serves food at a school lunch" },
  { src: "/images/classroom/classroom-04.webp", alt: "A team member leads a class discussion as students raise their hands" },
  { src: "/images/classroom/classroom-05.webp", alt: "A presenter talks with high school students in a science classroom" },
  { src: "/images/classroom/classroom-06.webp", alt: "Odis Bellinger speaks to young students" },
  { src: "/images/classroom/classroom-07.webp", alt: "A presenter teaches students how to tie a tie" },
];

// How a school gets started. Steps are a first draft for Odis to confirm.
export const getStartedSteps = [
  { title: "Reach out", body: "Tell us about your school and the students you want to support." },
  { title: "Intro call", body: "We talk through your needs, and how the program fits your school's schedule." },
  { title: "Proposal", body: "You get a proposal for the school year, with books for participating students built in." },
  { title: "Start in your school", body: "Odis and his team begin working with students on site." },
];

// Odis in the news: PLACEHOLDER until Odis sends articles and segments with links.
export const news = [
  { outlet: "Outlet name", headline: "Headline of the article or segment", date: "Month YYYY", href: "#" },
  { outlet: "Outlet name", headline: "Headline of the article or segment", date: "Month YYYY", href: "#" },
  { outlet: "Outlet name", headline: "Headline of the article or segment", date: "Month YYYY", href: "#" },
];

// Inquiry form choices.
export const roleOptions = [
  "Principal / assistant principal",
  "Counselor / social worker",
  "District administrator",
  "Teacher",
  "Other",
];

export const startOptions = ["This semester", "Next semester", "Next school year", "Not sure yet"];
