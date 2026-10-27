import React from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Seo from "./Seo";

interface LayoutProps {
  title?: string;
  description?: string;
  path: string;
  noindex?: boolean;
  children: React.ReactNode;
}

export default function Layout({ title, description, path, noindex, children }: LayoutProps) {
  return (
    <>
      <Seo title={title} description={description} path={path} noindex={noindex} />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
