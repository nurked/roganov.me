import { siteContentSkill } from '../../../../config/agentDiscovery.js';

export function GET() {
  return new Response(siteContentSkill, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
