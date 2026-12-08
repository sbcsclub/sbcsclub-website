/**
 * The site's base path. Empty on Vercel; "/sbcsclub-website" on GitHub Pages, where the site lives in a
 * folder (set by NEXT_PUBLIC_BASE_PATH at build time, see .github/workflows/pages.yml).
 * Plain <a> tags and image paths don't get it automatically, so every internal link and public file goes
 * through withBase(). On Pages, page links also get a trailing slash (pages are folder/index.html there),
 * so the browser goes straight to the page instead of being redirected.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (!BASE) return path;
  const cut = path.search(/[?#]/);
  const pathname = cut === -1 ? path : path.slice(0, cut);
  const rest = cut === -1 ? "" : path.slice(cut);
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  const page = isFile || pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${BASE}${page}${rest}`;
}
