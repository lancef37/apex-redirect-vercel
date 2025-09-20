export const config = { runtime: 'edge' };

export default function handler(req: Request): Response {
  const url = new URL(req.url);
  // Force apex → www, preserve path & query
  url.hostname = 'www.sundaytansa.com';
  const location = url.toString();

  return new Response(null, {
    status: 308,
    headers: {
      'Location': location,
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Cache-Control': 'no-store',
      'X-Debug-Project': 'apex-edge' // lets us confirm your code is serving the redirect
    }
  });
}