// Plain-text summary of the site for AI assistants (llmstxt.org), built from the same data as the pages.
import type { APIRoute } from 'astro';
import about from '../data/about.json';
import quick from '../data/home-faq.json';
import faqs from '../data/faq.json';
import { getPosts } from '../lib/blog';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = `# Sarasvi

> ${about.answers[0].a}

## Key facts

${about.facts.map(([k, v]) => `- ${k}: ${v}`).join('\n')}

## Main pages

- [Home](${url('/')}): features, product tour, pricing, FAQ and demo booking
- [School management software for India](${url('/school-management-software-india/')}): modules, pricing and common questions
- [Pricing](${url('/#pricing')}): Starter, Growth and Enterprise plans
- [Book a demo](${url('/#book-demo')}): request a free demo or trial

## Guides for schools

${getPosts().map((p) => `- [${p.meta.title}](${url(`/blog/${p.slug}/`)}): ${p.meta.description}`).join('\n')}

## Questions and answers

${[...about.answers.slice(1), ...quick, ...faqs].map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
