/**
 * Past sponsors of the club hackathon, newest first. Logos come from each sponsor's own website and live in
 * public/sponsors/. `logoHasName` means the logo already spells out the name, so the banner doesn't repeat it.
 * Only list sponsors the board has confirmed.
 */

export interface Sponsor {
  name: string;
  year: string;
  href: string;
  logo: string;
  logoHasName: boolean;
  /** The banner's colour */
  color: string;
}

export const pastSponsors: Sponsor[] = [
  { name: "RoboZone", year: "2025", href: "https://robozone.world", logo: "/sponsors/robozone.png", logoHasName: false, color: "#1f7fd6" },
  { name: "Steam Works Studio", year: "2024", href: "https://www.steamworksstudio.com", logo: "/sponsors/steamworks.png", logoHasName: true, color: "#2f8f9d" },
];

/** The subject line for emails about sponsoring the next hackathon */
export const sponsorSubject = "Sponsoring the SBHS CS Club hackathon";
