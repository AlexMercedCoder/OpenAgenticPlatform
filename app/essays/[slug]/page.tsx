import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import WebMCP from '../../WebMCP';
import { kbManifest } from '../../_data/kb-manifest';
import { SiteHeader } from '../../_components/SiteHeader';
import { NewsletterBand, SiteFooter } from '../../_components/SiteFooter';
import { getNetwork } from '../../_lib/network';
import { essays, essaysBySlug } from '../_content';

const BASE = 'https://openagenticplatform.com';

function essayUrl(slug: string): string {
  return `${BASE}/essays/${slug}`;
}

/**
 * The canonical home for an essay. Every essay here is a republication, so the module in
 * app/essays/_content carries the canonical URL (AlexMercedAI.com or AlexMercedMusic.com).
 */
function canonicalOf(essay: { slug: string; canonical?: string }): string {
  return essay.canonical ?? `https://alexmercedai.com/essays/${essay.slug}`;
}

/** The publisher's hostname, for the "originally published at" note. */
function originHost(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}

export function generateStaticParams() {
  return essays.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const essay = essaysBySlug.get(slug);
  if (!essay) return {};
  const url = essayUrl(essay.slug);
  return {
    title: essay.title,
    description: essay.description,
    keywords: essay.keywords,
    alternates: { canonical: canonicalOf(essay) },
    openGraph: {
      title: `${essay.title} | Open Agentic Platform`,
      description: essay.description,
      url,
      type: 'article',
      publishedTime: essay.published,
      authors: ['https://alexmerced.com/'],
      images: [{ url: '/og.png', width: 1200, height: 630, alt: essay.title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: getNetwork().twitterSite,
      title: essay.title,
      description: essay.description,
      images: ['/og.png'],
    },
  };
}

export default async function EssayArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const essay = essaysBySlug.get(slug);
  if (!essay) notFound();

  const url = essayUrl(essay.slug);
  const published = `${essay.published}T00:00:00Z`;
  const canonical = canonicalOf(essay);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: essay.title,
        description: essay.description,
        url,
        mainEntityOfPage: url,
        inLanguage: 'en-US',
        wordCount: essay.wordCount,
        datePublished: published,
        dateModified: published,
        isBasedOn: canonical,
        isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#website` },
        author: { '@id': 'https://alexmerced.com/#alexmerced' },
        publisher: { '@id': 'https://alexmerced.com/#alexmerced' },
        keywords: essay.keywords.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Essays', item: `${BASE}/essays` },
          { '@type': 'ListItem', position: 3, name: essay.title, item: url },
        ],
      },
    ],
  };

  return (
    <main>
      <WebMCP knowledgeBase={kbManifest} />
      <SiteHeader />

      <article className="kb-article">
        <div className="wrap kb-head">
          <nav className="kb-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/essays">Essays</Link>
          </nav>
          <p className="section-label">{essay.kicker}</p>
          <h1>{essay.title}</h1>
          <p className="kb-standfirst">{essay.standfirst}</p>
          <p className="essay-byline">
            <span>By Alex Merced</span>
            <time dateTime={essay.published}>
              {new Date(published).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
            </time>
            <span>{Math.max(1, Math.round(essay.wordCount / 250))} min read</span>
          </p>
          <p className="essay-note">
            Originally published at <a href={canonical} rel="noopener">{originHost(canonical)}</a>.
            That page carries the canonical version of this article.
          </p>
        </div>

        <div className="wrap kb-body-grid">
          <aside className="kb-toc" aria-label="On this page">
            <p className="footer-col-title">On this page</p>
            <ol>
              {essay.sections.map((section) => (
                <li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>
              ))}
            </ol>
          </aside>

          <div className="kb-prose" dangerouslySetInnerHTML={{ __html: essay.bodyHtml }} />
        </div>
      </article>

      <NewsletterBand />
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
