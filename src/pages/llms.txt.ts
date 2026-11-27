import type { APIRoute } from 'astro';
import { site, fit, process, valueAdd } from '../data/site';

export const GET: APIRoute = () => {
  const body = `# ${site.name}

> ${site.description}

## Why Debt, Why Vaultbridge
${valueAdd.map((v) => `- ${v.title}: ${v.body}`).join('\n')}

## Who We Work With
${fit.items.map((i) => `- ${i}`).join('\n')}

## Process
${process.steps.map((s) => `${s.step}. ${s.title}: ${s.body}`).join('\n')}

## Contact
${site.email}
${site.url}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
