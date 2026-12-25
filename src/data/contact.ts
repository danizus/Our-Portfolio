export interface ProfileLink {
  name: string;
  role: string;
  url: string;
  sameAs: string[];
}

export const CONTACT_CONFIG = {
  /** Replace with your live Cal.com or Calendly booking URL */
  bookingUrl: "https://cal.com",
  /** Replace with your real shared or direct contact email */
  email: "hello@daniyalhassan.dev",
  availability: "Open for Freelance Projects",
  engagement: "Direct to Engineers",
  coreFocus: "AI Agents, Parsing & Platforms",
  profiles: [
    {
      name: "Daniyal",
      role: "Platform Engineer",
      /** Replace with Daniyal's LinkedIn or GitHub URL */
      url: "https://linkedin.com",
      sameAs: [
        "https://linkedin.com/in/daniyal-placeholder",
        "https://github.com/daniyal-placeholder",
      ],
    },
    {
      name: "Hassan",
      role: "AI Engineer",
      /** Replace with Hassan's LinkedIn or GitHub URL */
      url: "https://linkedin.com",
      sameAs: [
        "https://linkedin.com/in/hassan-placeholder",
        "https://github.com/hassan-placeholder",
      ],
    },
  ] satisfies ProfileLink[],
};
