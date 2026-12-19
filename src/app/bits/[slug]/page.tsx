import Link from 'next/link'
import { notFound } from 'next/navigation'
import { bits } from '@/utils/bits'
import type { Metadata } from 'next'

export const generateStaticParams = async () =>
  bits.map((bit) => ({ slug: bit.slug }));

/** Extract a clean description snippet from a bit's content. */
function getSnippet(content: string, maxLen = 155): string {
  const clean = content.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, clean.lastIndexOf(' ', maxLen)) + '...';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bit = bits.find((b) => b.slug === slug);
  if (!bit) return { title: 'bit not found' };

  const title = `${bit.title} | parthesh purohit`;
  const description = getSnippet(bit.content);
  const url = `https://parthesh.in/bits/${bit.slug}`;

  return {
    title: bit.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      locale: 'en_US',
      siteName: 'parthesh purohit',
      publishedTime: bit.isoDate,
      authors: ['https://parthesh.in'],
    },
    twitter: { card: 'summary_large_image', title, description, creator: '@parthesh28' },
  };
}

export default async function BitDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bit = bits.find((b) => b.slug === slug);
  if (!bit) notFound();

  const pageUrl = `https://parthesh.in/bits/${bit.slug}`;
  const snippet = getSnippet(bit.content);
  const paragraphs = bit.content.split(/\n\n+/);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    headline: bit.title,
    description: snippet,
    datePublished: bit.isoDate,
    dateModified: bit.isoDate,
    articleBody: bit.content,
    url: pageUrl,
    author: { '@type': 'Person', name: 'parthesh purohit', url: 'https://parthesh.in' },
    publisher: { '@type': 'Person', name: 'parthesh purohit', url: 'https://parthesh.in' },
  };

  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 min-h-0 w-full overflow-y-auto px-4 py-2 flex"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="my-auto mx-auto w-full max-w-[92vw] md:max-w-3xl flex flex-col gap-4 md:gap-5">

        <header className="flex items-center justify-between gap-4 shrink-0">
          <Link
            href="/bits"
            aria-label="back to bits list"
            className="text-base md:text-lg font-bold"
          >
            <span aria-hidden="true">&lt; </span>
            <span className="underline underline-offset-2 decoration-2">back</span>
          </Link>
          <div className="text-[clamp(12px,1.7dvh,14px)] md:text-sm font-bold opacity-70">
            <span>{bit.date}</span>
          </div>
        </header>

        <h1 className="text-[clamp(24px,3dvh,28px)] md:text-4xl font-bold leading-tight">{bit.title}</h1>

        <div className="flex flex-col gap-4 text-[clamp(14px,1.9dvh,16px)] md:text-base leading-relaxed font-medium">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>

      </article>
    </main>
  );
}