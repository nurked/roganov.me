import { createHash } from 'node:crypto';
import { siteUrl, siteContentSkill, siteContentSkillDescription } from '../../../config/agentDiscovery.js';

// Agent Skills discovery index. The digest is computed from the SKILL.md
// text at build time, so it can never drift from the file it describes.
export function GET() {
  const digest = createHash('sha256').update(siteContentSkill, 'utf8').digest('hex');
  const body = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [
      {
        name: 'site-content',
        type: 'skill-md',
        description: siteContentSkillDescription,
        url: `${siteUrl}/.well-known/agent-skills/site-content/SKILL.md`,
        digest: `sha256:${digest}`,
      },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
