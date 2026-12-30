import type { APIRoute } from 'astro';

// Search engines and AI assistants are welcome on every public page. The AI crawlers are
// named so the choice is explicit: to block one, move it to its own group with "Disallow: /".
const bots = ['*', 'Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Applebot', 'Applebot-Extended'];

export const GET: APIRoute = ({ site }) =>
  new Response(`${bots.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
