import type { NextPage } from "next";
import Link from "next/link";
import React from "react";
import Layout from "../components/Layout";
import Window from "../components/Window";
import { workshops } from "../data/workshops";

const NotFound: NextPage = () => (
  <Layout title="Page not found" path="/404" noindex>
    <section className="bg-ink">
      <div className="wrap py-16 sm:py-24">
        <Window path="sbhs@csclub:~$" className="max-w-2xl" bodyClassName="p-6 font-mono">
          <p className="text-gold">$ cd this-page</p>
          <p className="mt-1 text-white/80">bash: cd: this-page: No such file or directory</p>
        </Window>
        <h1 className="section-title mt-10">Page not found</h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">
          The link may be old. Try the homepage, or jump to a workshop:
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          <li>
            <Link href="/">
              <a className="btn-gold">Homepage</a>
            </Link>
          </li>
          {workshops.map((w) => (
            <li key={w.slug}>
              <Link href={`/workshops/${w.slug}`}>
                <a className="btn-ghost-dark">{w.name}</a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </Layout>
);

export default NotFound;
