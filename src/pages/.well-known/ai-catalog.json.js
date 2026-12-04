import { profile } from '../../config/profile.js';
import { siteUrl, mcpDescription } from '../../config/agentDiscovery.js';

// AI catalog: what this site is and where an agent can read it.
export function GET() {
  const urn = (id) => `urn:air:roganov.me:content:${id}`;
  const body = {
    specVersion: '0.2',
    host: {
      name: profile.name,
      url: `${siteUrl}/`,
      description: profile.meta.description,
    },
    entries: [
      {
        identifier: urn('llms-txt'),
        displayName: `${profile.name} — site index (llms.txt)`,
        type: 'text/markdown',
        url: `${siteUrl}/llms.txt`,
        description:
          'Index of the site: who Ivan Roganov is, his projects, contact details and every blog post with a one-line summary.',
        representativeQueries: [
          'who is Ivan Roganov',
          'list the blog posts on roganov.me',
          'how do I contact Ivan Roganov',
        ],
      },
      {
        identifier: urn('page-markdown'),
        displayName: `${profile.name} — pages as Markdown`,
        type: 'text/markdown',
        url: `${siteUrl}/`,
        description:
          'Every page returns Markdown instead of HTML when the request sends Accept: text/markdown, or when index.md is added to the page address.',
        representativeQueries: [
          'read a roganov.me blog post as markdown',
          'get the text of a page on roganov.me without the HTML',
        ],
      },
      {
        identifier: urn('sitemap'),
        displayName: `${profile.name} — sitemap`,
        type: 'application/xml',
        url: `${siteUrl}/sitemap-index.xml`,
        description: 'XML sitemap of every indexable page, with last-modified dates.',
        representativeQueries: ['which pages exist on roganov.me', 'what changed recently on roganov.me'],
      },
      {
        identifier: urn('rss'),
        displayName: `${profile.name} — blog feed`,
        type: 'application/rss+xml',
        url: `${siteUrl}/rss.xml`,
        description: 'RSS feed of the English blog, newest first. The Russian feed is at /ru/rss.xml.',
        representativeQueries: ['latest posts by Ivan Roganov'],
      },
      {
        identifier: 'urn:air:roganov.me:mcp:site',
        displayName: `${profile.name} — MCP server`,
        type: 'application/mcp-server-card+json',
        url: `${siteUrl}/.well-known/mcp/server-card.json`,
        description: mcpDescription,
        representativeQueries: [
          'search Ivan Roganov\'s articles',
          'what does Ivan Roganov say about AI agents',
          'how do I hire Ivan Roganov',
        ],
      },
      {
        identifier: urn('agent-skills'),
        displayName: `${profile.name} — agent skills`,
        type: 'application/json',
        url: `${siteUrl}/.well-known/agent-skills/index.json`,
        description: 'Agent Skills index with one skill: how to read this site and how to hire Ivan Roganov.',
        representativeQueries: ['how should an agent read roganov.me', 'how do I hire Ivan Roganov', 'who can integrate AI agents into my business'],
      },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
