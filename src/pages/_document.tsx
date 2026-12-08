/* eslint-disable @next/next/no-page-custom-font */
import React from "react";
import Document, { Html, Head, Main, NextScript } from "next/document";
import { withBase } from "../lib/base";

/*
  Look: the club's Viking world (SBHS's mascot is a Viking): a fjord at night, the northern lights, a
  longship with the logo's black-and-gold sail. Drawn in components/Scene.tsx.
  Type: Archivo (headlines in a moderately wide cut), JetBrains Mono for real code, Caveat for the
  handwritten notes (polaroid captions, the map). Styles live in src/styles/globals.css.
*/

// Marks the page as script-capable before first paint, so the hero's entrance never flashes.
const JS_FLAG = `document.documentElement.classList.add('js')`;

class RootDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=JetBrains+Mono:wght@400;500&family=Caveat:wght@500;700&display=swap"
            rel="stylesheet"
          />
          <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
          <link rel="icon" href={withBase("/favicon.ico")} sizes="any" />
          <link rel="icon" type="image/png" href={withBase("/favicon.png")} />
          <link rel="apple-touch-icon" href={withBase("/apple-touch-icon.png")} />
          <link rel="manifest" href={withBase("/site.webmanifest")} />
          <meta name="theme-color" content="#0b1430" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default RootDocument;
