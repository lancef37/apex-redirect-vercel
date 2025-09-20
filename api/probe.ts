export const config = { runtime: 'edge' };

// 200 OK with headers so you can prove the apex request is hitting THIS project (not platform redirect)
export default function handler(): Response {
  return new Response('ok', {
    status: 200,
    headers: {
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
      'X-Debug-Project': 'apex-edge',
      'Content-Type': 'text/plain'
    }
  });
}