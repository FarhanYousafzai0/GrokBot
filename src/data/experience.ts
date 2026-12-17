export type Company = {
  slug: string;
  name: string;
  role: string;
  /** What the company does. */
  about: string;
  /** What I do there. */
  work: string;
  url: string;
  domain: string;
  /** Official logo. `share` is its width as a percentage of the logo panel. */
  logo: { src: string; width: number; height: number; share: number; panel: string };
  /** Brand color, used for the dot beside the role. */
  accent: string;
};

export const companies: Company[] = [
  {
    slug: "metaklouds",
    name: "MetaKlouds",
    role: "AI Engineer",
    about: "Builds custom AI document automation for B2B service firms, with people reviewing and approving the results.",
    work: "I work on the team as an AI engineer.",
    url: "https://www.metaklouds.com/",
    domain: "metaklouds.com",
    logo: { src: "/companies/metaklouds.webp", width: 963, height: 140, share: 68, panel: "#eaf0ff" },
    accent: "#0038ff",
  },
  {
    slug: "ai-skool",
    name: "AI Skool",
    role: "Technical Lead & Mentor",
    about: "Teaches AI in person in Nowshera, with a 12‑week program for students and short courses for professionals.",
    work: "I lead the technical side and mentor.",
    url: "https://www.aiskool.pk/",
    domain: "aiskool.pk",
    logo: { src: "/companies/ai-skool.webp", width: 900, height: 194, share: 66, panel: "#e6fbf0" },
    accent: "#00d873",
  },
  {
    slug: "easyskills",
    name: "EasySkills",
    role: "Tools & Website Developer",
    about: "Offers courses and one-on-one mentorship for people starting YouTube automation channels.",
    work: "I handle the website and all the technical tools.",
    url: "https://easyskills.org/",
    domain: "easyskills.org",
    logo: { src: "/companies/easyskills.webp", width: 205, height: 136, share: 40, panel: "#e9f6f4" },
    accent: "#1fb59b",
  },
  {
    slug: "parwaaz",
    name: "Parwaaz",
    role: "Tools & Website Developer",
    about: "Teaches copywriting and how to win clients on Upwork, with courses and free resources for freelancers.",
    work: "I handle the website and all the technical tools.",
    url: "https://www.gorillacopywriter.com/",
    domain: "gorillacopywriter.com",
    logo: { src: "/companies/parwaaz.svg", width: 379, height: 78, share: 52, panel: "#0b120c" },
    accent: "#5fdc1a",
  },
  {
    slug: "parwaaz-consultancy",
    name: "Parwaaz Consultancy",
    role: "Tools & Website Developer",
    about: "Helps students in Pakistan apply for master's programs in Germany, from profile evaluation to application.",
    work: "I handle the website and all the technical tools.",
    url: "https://www.parwaazconsultancy.com/",
    domain: "parwaazconsultancy.com",
    logo: { src: "/companies/parwaaz-consultancy.webp", width: 900, height: 251, share: 66, panel: "#f3f9dc" },
    accent: "#c3ea4a",
  },
];
