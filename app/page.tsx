import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { bookReviews } from '@/data/book-reviews';
import { getLibraryStats } from '@/lib/library-export';

export const metadata: Metadata = {
  title: 'Library OS — Permanent Knowledge From Every Book You Read',
  description:
    'Open-source reading intelligence system. Capture notes, distill chapters and quotes, publish schema-rich book pages, and export JSON or Markdown for AI agents.',
};

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Capture & Verify',
    detail:
      'Store margin notes, edition context, and source-backed quotes inside one typed TypeScript registry.',
    artifact: 'data/book-reviews.ts',
  },
  {
    step: '02',
    title: 'Distill Chapters & Practices',
    detail:
      'Turn highlights into structured key insights, chapter summaries, FAQ schemas, and daily practices.',
    artifact: '/library/[slug]',
  },
  {
    step: '03',
    title: 'Publish & Pipe to AI',
    detail:
      'Serve SEO pages, dynamic quote OG cards, /llms.txt discovery, and instant Markdown or JSON exports.',
    artifact: '/api/library/export',
  },
] as const;

export default function Home() {
  const stats = getLibraryStats(bookReviews);

  return (
    <main className="min-h-screen bg-[#0a0a0b] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06] px-6 pt-24 pb-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute top-12 left-1/4 h-80 w-80 rounded-full bg-amber-500/[0.06] blur-3xl" />
          <div className="absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-indigo-500/[0.05] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/[0.07] px-3.5 py-1 text-xs font-medium tracking-wide text-amber-300">
            <span>MIT Open Source</span>
            <span aria-hidden="true">·</span>
            <span>Next.js App Router</span>
          </div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl md:leading-[1.08]">
            Turn every book you read into a{' '}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
              permanent, AI-ready library
            </span>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
            Stop letting Kindle highlights and notebook margins vanish. Library OS publishes every
            book as a fast, schema-rich page with curated quotes, chapter distillations, and
            one-click JSON or Markdown exports.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/library"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              Explore the library
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="/api/library/export?format=markdown&download=1"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/90 transition-colors hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              Export Markdown bundle
            </a>
            <Link
              href="/library/quotes"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-colors hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              Browse quotes
            </Link>
          </div>

          {/* Registry-backed metrics */}
          <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <dt className="text-xs uppercase tracking-wider text-white/45">Indexed books</dt>
              <dd className="mt-1 text-2xl font-bold text-white">{stats.totalBooks}</dd>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <dt className="text-xs uppercase tracking-wider text-white/45">Key insights</dt>
              <dd className="mt-1 text-2xl font-bold text-amber-300">{stats.totalInsights}</dd>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <dt className="text-xs uppercase tracking-wider text-white/45">Marked quotes</dt>
              <dd className="mt-1 text-2xl font-bold text-white">{stats.totalQuotes}</dd>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <dt className="text-xs uppercase tracking-wider text-white/45">Topic shelves</dt>
              <dd className="mt-1 text-2xl font-bold text-white">{stats.totalCategories}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Featured Deep-Dives */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-400/80">
              Live from your shelf
            </p>
            <h2 id="featured-heading" className="mt-2 text-2xl font-bold text-white md:text-3xl">
              Featured book distillations
            </h2>
          </div>
          <Link
            href="/library"
            className="text-sm font-medium text-amber-300 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            View all {stats.totalBooks} books →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {stats.featured.map((review) => (
            <Link
              key={review.slug}
              href={`/library/${review.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors hover:border-amber-400/30 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <div>
                <div className="flex items-start gap-4">
                  {review.hasCover ? (
                    <div className="h-20 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/5">
                      <Image
                        src={review.coverImage}
                        alt={`${review.title} by ${review.author}`}
                        width={112}
                        height={160}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className="flex h-20 w-14 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] font-serif text-xl text-white/30"
                      aria-hidden="true"
                    >
                      {review.title.charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-lg font-semibold text-white group-hover:text-amber-300">
                      {review.title}
                    </h3>
                    <p className="text-sm text-white/50">by {review.author}</p>
                    <p className="mt-1 text-xs text-white/40">
                      {review.readingTime} · {review.keyInsights.length} insights
                      {review.quotes?.length ? ` · ${review.quotes.length} quotes` : ''}
                    </p>
                  </div>
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-white/70">
                  {review.tldr || review.keyInsights[0]}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {review.categories.slice(0, 3).map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-white/60"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3-Stage Architecture */}
      <section
        aria-labelledby="architecture-heading"
        className="border-y border-white/[0.06] bg-white/[0.015] px-6 py-16"
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-400/80">
            How it works
          </p>
          <h2 id="architecture-heading" className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Owned data. Zero vendor lock-in.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {WORKFLOW_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-white/[0.07] bg-[#0a0a0b] p-6"
              >
                <span className="font-mono text-xs font-semibold text-amber-300">
                  {stage.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{stage.detail}</p>
                <p className="mt-4 font-mono text-xs text-white/45">{stage.artifact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machine-Readable & Deploy Band */}
      <section aria-labelledby="export-heading" className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-amber-400/15 bg-amber-500/[0.03] p-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-300">
              Built for humans and agents
            </p>
            <h2 id="export-heading" className="mt-2 text-2xl font-bold text-white">
              Pipe your reading into Obsidian, Claude, or your own site
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Every book entry powers HTML deep-dives, dynamic OpenGraph quote cards, JSON quote
              APIs, <code className="text-white/85">/llms.txt</code> discovery, and filtered
              Markdown or JSON exports. Self-host free under MIT or customize{' '}
              <code className="text-white/85">data/book-reviews.ts</code> in minutes.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <a
              href="/api/library/export?format=json"
              className="inline-flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white hover:border-amber-400/35 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span>JSON export API</span>
              <code className="text-xs text-amber-300">/api/library/export</code>
            </a>
            <a
              href="/llms.txt"
              className="inline-flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white hover:border-amber-400/35 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span>LLM discovery index</span>
              <code className="text-xs text-amber-300">/llms.txt</code>
            </a>
            <Link
              href="/library/approach"
              className="inline-flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white hover:border-amber-400/35 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span>Read the methodology</span>
              <code className="text-xs text-white/55">/library/approach</code>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
