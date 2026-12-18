import { NextResponse } from 'next/server';
import { bookReviews } from '@/data/book-reviews';
import { buildLlmsTxt } from '@/lib/library-export';

export async function GET() {
  const body = buildLlmsTxt(bookReviews);
  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
