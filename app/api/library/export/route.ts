import { NextRequest, NextResponse } from 'next/server';
import { bookReviews } from '@/data/book-reviews';
import { exportLibraryJson, exportLibraryMarkdown } from '@/lib/library-export';

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const format = (params.get('format') || 'json').toLowerCase();
  const filter = {
    category: params.get('category'),
    slug: params.get('slug'),
    query: params.get('q'),
  };
  const download = params.get('download') === '1';

  if (format !== 'json' && format !== 'markdown' && format !== 'md') {
    return NextResponse.json(
      { error: 'Unsupported format. Use format=json or format=markdown.' },
      { status: 400 },
    );
  }

  if (format === 'markdown' || format === 'md') {
    const markdown = exportLibraryMarkdown(bookReviews, filter);
    const headers: Record<string, string> = {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    };
    if (download) {
      headers['Content-Disposition'] = 'attachment; filename="library-os-export.md"';
    }
    return new NextResponse(markdown, { status: 200, headers });
  }

  const payload = exportLibraryJson(bookReviews, filter);
  const headers: Record<string, string> = {
    'Cache-Control': 'public, max-age=300',
  };
  if (download) {
    headers['Content-Disposition'] = 'attachment; filename="library-os-export.json"';
  }
  return NextResponse.json(payload, { status: 200, headers });
}
