// One place for quotes so a page can't drift from the approved wording.
export const BRENT_GARRARD = {
  quote:
    "After nearly 30 years of preaching, I value how PreachingHub’s sermon feedback affirms my strengths and offers practical ways to grow, helping me step into the pulpit more confident and better prepared.",
  name: "Brent Garrard",
  role: "Lead Pastor, Augusta GA",
};

// Shown on /churches. Quotes already published on the home and feature pages, word for word.
// The page hides the section if this list is empty.
export const CHURCHES_TESTIMONIALS: { quote: string; name: string; role: string; photo: string }[] = [
  { ...BRENT_GARRARD, photo: "/images/testimonials/brent-garrard.jpg" },
  { quote: "PreachingHub has become my central place for sermon preparation and development, and I genuinely believe every preacher would benefit from using this tool.", name: "Benjamin Jones", role: "Pasadena, CA", photo: "/images/testimonials/benjamin-jones.jpg" },
  { quote: "The feedback feature alone has been worth it, giving me real confidence that my message is ready before I ever step into the pulpit!", name: "Cody Smith", role: "Tallahassee, FL", photo: "/images/testimonials/Cody-Smith.jpeg" },
  { quote: "It's like having a preaching coach in my pocket.", name: "Chris Zauner", role: "Eugene, OR", photo: "/images/testimonials/Chris-Zauner.jpeg" },
];
