import { profile } from '../../config/profile.js';
import { siteUrl } from '../../config/agentDiscovery.js';

// RFC 9727 API catalog. The site has no API, so the linkset points at the
// documents an agent can read. The file has no extension: deploy.sh uploads
// it as application/linkset+json.
export function GET() {
  const body = {
    linkset: [
      {
        anchor: `${siteUrl}/`,
        'service-doc': [
          {
            href: `${siteUrl}/llms.txt`,
            type: 'text/markdown',
            title: `${profile.name} — site index for agents`,
          },
        ],
        describedby: [
          {
            href: `${siteUrl}/.well-known/ai-catalog.json`,
            type: 'application/json',
            title: `${profile.name} — AI catalog`,
          },
        ],
        alternate: [
          {
            href: `${siteUrl}/rss.xml`,
            type: 'application/rss+xml',
            title: `${profile.name} — blog feed`,
          },
        ],
      },
      {
        anchor: `${siteUrl}/mcp`,
        'service-desc': [
          {
            href: `${siteUrl}/.well-known/mcp/server-card.json`,
            type: 'application/json',
            title: `${profile.name} — MCP server card`,
          },
        ],
      },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/linkset+json; charset=utf-8' },
  });
}
