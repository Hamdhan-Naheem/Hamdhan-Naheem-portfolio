import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const cvFiles = {
  uae: { source: 'HAMDHAN-NAHEEM.pdf', filename: 'Hamdhan-Naheem-CV-UAE.pdf' },
  default: { source: 'HAMDHAN_NAHEEM-SE.pdf', filename: 'Hamdhan-Naheem-CV.pdf' },
};

const downloadHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Vercel-CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
};

async function serveCv(request: Request, includeBody: boolean) {
  const country = request.headers.get('x-vercel-ip-country')?.trim().toUpperCase();
  const { source, filename } = country === 'AE' ? cvFiles.uae : cvFiles.default;
  const assetPath = join(process.cwd(), 'assets', 'cv', source);

  try {
    const pdf = await readFile(assetPath);

    return new Response(includeBody ? Uint8Array.from(pdf) : null, {
      headers: {
        ...downloadHeaders,
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('CV_ASSET_UNAVAILABLE');
    if (process.env.NODE_ENV === 'development') {
      console.error('CV download development details:', assetPath, error);
    }
    return new Response(includeBody ? 'The CV download is temporarily unavailable.' : null, {
      status: 503,
      headers: downloadHeaders,
    });
  }
}

export function GET(request: Request) {
  return serveCv(request, true);
}

export function HEAD(request: Request) {
  return serveCv(request, false);
}

function methodNotAllowed() {
  return new Response(null, {
    status: 405,
    headers: { ...downloadHeaders, Allow: 'GET, HEAD' },
  });
}

export {
  methodNotAllowed as DELETE,
  methodNotAllowed as OPTIONS,
  methodNotAllowed as PATCH,
  methodNotAllowed as POST,
  methodNotAllowed as PUT,
};
