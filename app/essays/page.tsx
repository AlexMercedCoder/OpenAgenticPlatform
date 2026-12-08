import type { Metadata } from 'next';
import Link from 'next/link';
import WebMCP from '../WebMCP';
import { kbManifest } from '../_data/kb-manifest';
import { SiteHeader } from '../_components/SiteHeader';
import { NewsletterBand, SiteFooter } from '../_components/SiteFooter';
import { essays } from './_content';

const BASE = 'https://openagenticplatform.com';

export const metadata: Metadata = {
  title: 'Essays',
  description: 'Long-form essays on the operating costs of the AI buildout and the culture it lands in, from the team behind the open agentic platform reference.',
  keywords: ['AI essays', 'Alex Merced essays', 'AI and water', 'data center water use', 'agentic platform'],
  alternates: { canonical: '/essays' },
  openGraph: {
    title: 'Essays | Open Agentic Platform',
    description: 'Long-form essays on the operating costs of the AI buildout.',
    url: `${BASE}/essays`,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Essays on the Open Agentic Platform' }],
  },
};

export default function EssayIndex() {
  return (
    <main>
      <WebMCP knowledgeBase={kbManifest} />
      <SiteHeader />

      <section className="wrap kb-hero">
        <p className="section-label">ESSAYS / LONG FORM</p>
        <h1>Essays</h1>
        <p className="kb-hero-copy">
          Reference pages explain how the stack is put together. These essays take on the questions that sit
          underneath it: what a buildout costs in resources, which numbers people quote about it, who gets to call
          themselves a musician when a model makes the sound, and where the evidence stops supporting the story.
        </p>
      </section>

      <section className="wrap">
        <ul className="essay-list">
          {essays.map((entry) => (
            <li className="essay-item" key={entry.slug}>
              <div className="essay-item-meta">
                <time dateTime={entry.published}>
                  {new Date(`${entry.published}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
                </time>
                <span>{Math.max(1, Math.round(entry.wordCount / 250))} min read</span>
              </div>
              <div>
                <h2><Link href={`/essays/${entry.slug}`}>{entry.title}</Link></h2>
                <p>{entry.standfirst}</p>
                <Link className="essay-item-link" href={`/essays/${entry.slug}`}>Read the essay ↗</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <NewsletterBand />
      <SiteFooter />
    </main>
  );
}
