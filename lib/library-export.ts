export interface ExportableBookQuote {
  text: string;
  chapter?: string;
  page?: number;
  context?: string;
}

export interface ExportableBookChapter {
  number: number;
  title: string;
  summary: string;
  keyIdea: string;
}

export interface ExportableBookReview {
  slug: string;
  title: string;
  author: string;
  coverImage: string;
  rating: number;
  reviewDate: string;
  categories: string[];
  readingTime: string;
  keyInsights: string[];
  bestFor: string[];
  tldr?: string;
  hasCover?: boolean;
  quotes?: ExportableBookQuote[];
  chapters?: ExportableBookChapter[];
}

export interface LibraryStats {
  totalBooks: number;
  totalCategories: number;
  totalInsights: number;
  totalQuotes: number;
  deepDiveCount: number;
  categories: Array<{ name: string; count: number }>;
  featured: ExportableBookReview[];
}

export interface LibraryFilter {
  category?: string | null;
  slug?: string | null;
  query?: string | null;
}

export function getLibraryStats(reviews: readonly ExportableBookReview[]): LibraryStats {
  const categoryMap = new Map<string, number>();
  let totalInsights = 0;
  let totalQuotes = 0;
  let deepDiveCount = 0;

  for (const review of reviews) {
    totalInsights += review.keyInsights.length;
    totalQuotes += review.quotes?.length ?? 0;
    if ((review.chapters?.length ?? 0) > 0 || (review.quotes?.length ?? 0) > 0) {
      deepDiveCount += 1;
    }
    for (const cat of review.categories) {
      categoryMap.set(cat, (categoryMap.get(cat) ?? 0) + 1);
    }
  }

  const categories = Array.from(categoryMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const featured = [...reviews]
    .sort((a, b) => {
      const aRich = (a.chapters?.length ?? 0) + (a.quotes?.length ?? 0);
      const bRich = (b.chapters?.length ?? 0) + (b.quotes?.length ?? 0);
      if (bRich !== aRich) return bRich - aRich;
      return b.rating - a.rating || b.reviewDate.localeCompare(a.reviewDate);
    })
    .slice(0, 4);

  return {
    totalBooks: reviews.length,
    totalCategories: categories.length,
    totalInsights,
    totalQuotes,
    deepDiveCount,
    categories,
    featured,
  };
}

export function filterReviews(
  reviews: readonly ExportableBookReview[],
  filter: LibraryFilter = {},
): ExportableBookReview[] {
  const slug = filter.slug?.trim().toLowerCase() ?? '';
  const category = filter.category?.trim().toLowerCase() ?? '';
  const query = filter.query?.trim().toLowerCase() ?? '';

  return reviews.filter((review) => {
    if (slug && review.slug.toLowerCase() !== slug) {
      return false;
    }
    if (
      category &&
      !review.categories.some((cat) => cat.toLowerCase() === category)
    ) {
      return false;
    }
    if (query) {
      const haystack = [
        review.title,
        review.author,
        review.tldr ?? '',
        ...review.categories,
        ...review.keyInsights,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function exportLibraryJson(
  reviews: readonly ExportableBookReview[],
  filter: LibraryFilter = {},
) {
  const matched = filterReviews(reviews, filter);
  return {
    schema: 'library-os.export.v1',
    source: 'data/book-reviews.ts',
    count: matched.length,
    filter: {
      category: filter.category?.trim() || null,
      slug: filter.slug?.trim() || null,
      query: filter.query?.trim() || null,
    },
    items: matched.map((review) => ({
      slug: review.slug,
      title: review.title,
      author: review.author,
      rating: review.rating,
      reviewDate: review.reviewDate,
      readingTime: review.readingTime,
      categories: review.categories,
      tldr: review.tldr ?? null,
      keyInsights: review.keyInsights,
      bestFor: review.bestFor,
      quotesCount: review.quotes?.length ?? 0,
      chaptersCount: review.chapters?.length ?? 0,
    })),
  };
}

export function exportLibraryMarkdown(
  reviews: readonly ExportableBookReview[],
  filter: LibraryFilter = {},
): string {
  const matched = filterReviews(reviews, filter);
  const lines: string[] = [
    '# Library OS Export',
    '',
    `- Books exported: ${matched.length}`,
    `- Source: \`data/book-reviews.ts\``,
    '',
  ];

  if (matched.length === 0) {
    lines.push('No books matched the requested filter.');
    return lines.join('\n') + '\n';
  }

  for (const review of matched) {
    lines.push(`## ${review.title} — ${review.author}`);
    lines.push('');
    lines.push(
      `- Slug: \`${review.slug}\` | Rating: ${review.rating}/5 | Categories: ${review.categories.join(', ')}`,
    );
    if (review.tldr) {
      lines.push(`- TL;DR: ${review.tldr}`);
    }
    lines.push('');
    lines.push('### Key insights');
    for (const insight of review.keyInsights) {
      lines.push(`- ${insight}`);
    }
    if (review.quotes && review.quotes.length > 0) {
      lines.push('');
      lines.push('### Marked quotes');
      for (const q of review.quotes) {
        const ref = [q.chapter, q.page ? `p. ${q.page}` : undefined].filter(Boolean).join(', ');
        lines.push(`> "${q.text}"${ref ? ` (${ref})` : ''}`);
      }
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function buildLlmsTxt(reviews: readonly ExportableBookReview[]): string {
  const stats = getLibraryStats(reviews);
  const lines: string[] = [
    '# Library OS',
    '',
    '> Structured reading library with human-curated insights, chapter breakdowns, marked quotes, and machine-readable exports.',
    '',
    '## Overview',
    `- Books indexed: ${stats.totalBooks}`,
    `- Categories: ${stats.totalCategories}`,
    `- Key insights: ${stats.totalInsights}`,
    `- Marked quotes: ${stats.totalQuotes}`,
    '',
    '## Endpoints',
    '- `/library` — Browse all indexed book reviews and deep-dives',
    '- `/library/quotes` — Browse all marked quotes with source book links',
    '- `/library/approach` — Reading capture, distillation, and publishing workflow',
    '- `/api/library/export?format=json` — Export structured book insights as JSON (`?category=`, `?slug=`, `?q=`)',
    '- `/api/library/export?format=markdown` — Export Obsidian/Notion-ready Markdown bundle',
    '- `/api/quote/random` — Random quote JSON',
    '- `/api/quote/today` — Deterministic daily quote JSON',
    '',
    '## Indexed Books',
  ];

  for (const review of reviews) {
    lines.push(
      `- [${review.title}](/library/${review.slug}) by ${review.author} — ${review.categories.join(', ')} (${review.keyInsights.length} insights)`,
    );
  }

  return lines.join('\n') + '\n';
}
