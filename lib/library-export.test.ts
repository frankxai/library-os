import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getLibraryStats,
  filterReviews,
  exportLibraryJson,
  exportLibraryMarkdown,
  buildLlmsTxt,
  // @ts-ignore
} from './library-export.ts';
// @ts-ignore
import { bookReviews } from '../data/book-reviews.ts';

test('getLibraryStats computes deterministic non-zero totals from bookReviews', () => {
  const stats = getLibraryStats(bookReviews);
  assert.equal(stats.totalBooks, bookReviews.length);
  assert.ok(stats.totalCategories >= 5);
  assert.ok(stats.totalInsights >= bookReviews.length);
  assert.ok(stats.deepDiveCount >= 2);
  assert.equal(stats.featured.length, 4);
});

test('filterReviews narrows by slug, category, and free-text query', () => {
  const bySlug = filterReviews(bookReviews, { slug: 'profit-first' });
  assert.equal(bySlug.length, 1);
  assert.equal(bySlug[0].title, 'Profit First');

  const byCat = filterReviews(bookReviews, { category: 'psychology' });
  assert.ok(byCat.length >= 1);
  assert.ok(byCat.every((r) => r.categories.some((c) => c.toLowerCase() === 'psychology')));

  const empty = filterReviews(bookReviews, { query: 'definitely-no-match-xyz-999' });
  assert.equal(empty.length, 0);
});

test('exportLibraryJson emits schema-versioned payload and respects filters', () => {
  const payload = exportLibraryJson(bookReviews, { slug: 'fabric-of-reality' });
  assert.equal(payload.schema, 'library-os.export.v1');
  assert.equal(payload.count, 1);
  assert.equal(payload.items[0].slug, 'fabric-of-reality');
  assert.ok(payload.items[0].keyInsights.length > 0);
});

test('exportLibraryMarkdown renders structured sections and handles empty matches cleanly', () => {
  const md = exportLibraryMarkdown(bookReviews, { slug: 'profit-first' });
  assert.match(md, /# Library OS Export/);
  assert.match(md, /## Profit First — Mike Michalowicz/);
  assert.match(md, /### Key insights/);

  const emptyMd = exportLibraryMarkdown(bookReviews, { slug: 'missing-book' });
  assert.match(emptyMd, /Books exported: 0/);
  assert.match(emptyMd, /No books matched the requested filter\./);
});

test('buildLlmsTxt indexes endpoints and every book in bookReviews', () => {
  const txt = buildLlmsTxt(bookReviews);
  assert.match(txt, /^# Library OS/m);
  assert.match(txt, /\/api\/library\/export\?format=json/);
  for (const review of bookReviews) {
    assert.ok(txt.includes(`/library/${review.slug}`), `Missing slug ${review.slug}`);
  }
});
