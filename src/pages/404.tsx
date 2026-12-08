import type { NextPage } from "next";
import React from "react";
import Layout, { PageHead } from "../components/Site";
import { workshops } from "../data/workshops";
import { withBase } from "../lib/base";

const NotFound: NextPage = () => (
  <Layout title="Page not found" path="/404" noindex>
    <div className="pg">
      <PageHead labelledBy="nf-h" title="Lost at sea">
        <p className="t-lead">That page doesn’t exist. The link may be old.</p>
        <div className="btn-row">
          <a className="btn btn--gold" href={withBase("/")}>
            Sail back home
          </a>
        </div>
      </PageHead>
      <section className="pg-section" aria-labelledby="nf-ws">
        <div className="wrap grid">
          <div className="span-5 pg-head">
            <h2 id="nf-ws">Or jump to a workshop</h2>
          </div>
          <ul className="rows span-6 start-7">
            {workshops.map((w) => (
              <li key={w.slug}>
                <span className="rows__name">
                  <a className="link" href={withBase(`/workshops/${w.slug}`)}>
                    {w.name}
                  </a>
                </span>
                <span className="rows__value">{w.room}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  </Layout>
);

export default NotFound;
