import type { Localized } from "@/shared/i18n/types";

type SocialLink = { label: string; href: string };

export const SITE: {
  /** Production origin, used for canonical URLs, og:image and the sitemap. No trailing slash. */
  url: string;
  name: string;
  email: string;
  location: Localized;
  socials: readonly SocialLink[];
} = {
  url: "https://andrewturpo.com",
  name: "Andrew Turpo",
  email: "andrewturpo573@gmail.com",
  location: { en: "Arequipa, Peru", es: "Arequipa, Perú" },
  // TODO: replace with the real profile URLs.
  socials: [
    { label: "GitHub", href: "https://github.com/CrhistianT7" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/crhistianturpo/" },
  ],
};
