/**
 * Colleges that former club members went on to, as confirmed by the board.
 * Ordered with the strongest computer science programs first. Add a college only once it's confirmed;
 * never list individual students.
 * `logo` is a file in public/colleges/ (each school's seal or logo, from Wikipedia / Wikimedia Commons).
 * `colors` are the school's own colours for its banner: [field, trim].
 */

export interface College {
  name: string;
  short: string;
  logo: string;
  colors: [string, string];
}

export const alumniColleges: College[] = [
  { name: "Carnegie Mellon University", short: "Carnegie Mellon", logo: "cmu.webp", colors: ["#c41230", "#ffffff"] },
  { name: "University of California, Berkeley", short: "UC Berkeley", logo: "berkeley.webp", colors: ["#003262", "#fdb515"] },
  { name: "Cornell University", short: "Cornell", logo: "cornell.svg", colors: ["#b31b1b", "#ffffff"] },
  { name: "University of Pennsylvania", short: "Penn", logo: "penn.webp", colors: ["#011f5b", "#990000"] },
  { name: "University of Illinois Urbana-Champaign", short: "UIUC", logo: "uiuc.webp", colors: ["#13294b", "#ff5f05"] },
  { name: "Georgia Institute of Technology", short: "Georgia Tech", logo: "gatech.webp", colors: ["#003057", "#b3a369"] },
  { name: "University of Waterloo", short: "Waterloo", logo: "waterloo.webp", colors: ["#1a1a1a", "#fed34c"] },
  { name: "University of California San Diego", short: "UC San Diego", logo: "ucsd.webp", colors: ["#182b49", "#c69214"] },
  { name: "Purdue University", short: "Purdue", logo: "purdue.svg", colors: ["#1a1a1a", "#cfb991"] },
  { name: "University of Maryland", short: "Maryland", logo: "umd.svg", colors: ["#e21833", "#ffd200"] },
  { name: "New York University", short: "NYU", logo: "nyu.webp", colors: ["#57068c", "#ffffff"] },
  { name: "Northeastern University", short: "Northeastern", logo: "northeastern.webp", colors: ["#d41b2c", "#1a1a1a"] },
  { name: "Rutgers University", short: "Rutgers", logo: "rutgers.webp", colors: ["#cc0033", "#ffffff"] },
  { name: "New Jersey Institute of Technology", short: "NJIT", logo: "njit.svg", colors: ["#d22630", "#071d49"] },
];
