import Head from "next/head";
import React from "react";
import { site } from "../data/site";

interface SeoProps {
  /** Page title without the club name. Omit on the homepage. */
  title?: string;
  description?: string;
  /** Path beginning with "/", e.g. "/workshops/intro-to-python" */
  path: string;
  image?: string;
  noindex?: boolean;
}

export default function Seo({ title, description = site.description, path, image = site.socialImage, noindex }: SeoProps) {
  const fullTitle = title ? `${title} · ${site.shortName}` : `${site.shortName} · ${site.name}`;
  const url = `${site.url}${path === "/" ? "" : path}`;
  const imageUrl = image.startsWith("http") ? image : `${site.url}${image}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.shortName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="SBHS CS Club logo next to a photo of students at the 2026 kickoff meeting." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Head>
  );
}
