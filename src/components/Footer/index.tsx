import Image from "next/future/image";
import Link from "next/link";
import React from "react";
import { site } from "../../data/site";
import { workshops } from "../../data/workshops";
import { GitHubIcon, InstagramIcon, MailIcon } from "../Icons";

export default function Footer() {
  return (
    <footer className="relative border-t-4 border-gold bg-ink text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image src="/brand/logo-mark.png" alt="" width={64} height={64} className="h-16 w-auto" />
            <p className="display text-3xl leading-none">
              SBHS <span className="text-gold">CS Club</span>
            </p>
          </div>
          <p className="mt-5 max-w-sm text-mutedDark">
            The {site.name}. Run by students, advised by teachers, open to every SBHS student.
          </p>
          <p className="mt-4 font-mono text-sm text-mutedDark">
            Google Classroom code: <span className="text-gold">{site.classroom.code}</span>
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-gold">Workshops</h2>
          <ul className="mt-4 space-y-2">
            {workshops.map((w) => (
              <li key={w.slug}>
                <Link href={`/workshops/${w.slug}`}>
                  <a className="text-white/90 hover:text-gold">{w.name}</a>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/workshops#archive">
                <a className="text-white/90 hover:text-gold">Past workshops</a>
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-gold">More</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <Link href="/events">
                <a className="text-white/90 hover:text-gold">Events &amp; hackathons</a>
              </Link>
            </li>
            <li>
              <Link href="/gallery">
                <a className="text-white/90 hover:text-gold">Photos</a>
              </Link>
            </li>
            <li>
              <Link href="/#faq">
                <a className="text-white/90 hover:text-gold">FAQ</a>
              </Link>
            </li>
          </ul>
          <ul className="mt-6 space-y-3">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-white/90 hover:text-gold">
                <MailIcon size={18} /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/90 hover:text-gold">
                <InstagramIcon size={18} /> Instagram {site.instagram.handle}
              </a>
            </li>
            <li>
              <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/90 hover:text-gold">
                <GitHubIcon size={18} /> GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-5 font-mono text-xs text-mutedDark">
          {site.schoolYear} · South Brunswick High School · Monmouth Junction, NJ
        </p>
      </div>
    </footer>
  );
}
