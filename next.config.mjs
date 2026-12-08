// @ts-check
import { env } from "./src/env/server.mjs";

/**
 * Don't be scared of the generics here.
 * All they do is to give us autocompletion when using this.
 *
 * @template {import('next').NextConfig} T
 * @param {T} config - A generic parameter that flows through to the return type
 * @constraint {{import('next').NextConfig}}
 */
function defineNextConfig(config) {
  return config;
}

/*
  Two builds from one codebase:
  - Vercel (default): a normal Next.js server build with i18n routing and redirects.
  - GitHub Pages (GITHUB_PAGES=true, see .github/workflows/pages.yml): a static export served from the
    /sbcsclub-website folder, so no server features (i18n routing, redirects, the image optimizer).
*/
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? process.env.NEXT_PUBLIC_BASE_PATH ?? "/sbcsclub-website" : "";

export default defineNextConfig({
  reactStrictMode: true,
  swcMinify: true,
  ...(pages
    ? {
        basePath,
        // every page becomes folder/index.html, so /photos and the photos/ image folder can't collide
        trailingSlash: true,
        images: { unoptimized: true },
        env: { NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : {
        // Next.js i18n docs: https://nextjs.org/docs/advanced-features/i18n-routing
        i18n: {
          locales: ["en"],
          defaultLocale: "en",
        },
        // Old page names keep working
        async redirects() {
          return [
            { source: "/events", destination: "/hackathons", permanent: true },
            { source: "/gallery", destination: "/photos", permanent: true },
          ];
        },
      }),
});
