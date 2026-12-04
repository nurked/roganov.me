import { profile } from '../../../config/profile.js';
import { siteUrl, mcpDescription } from '../../../config/agentDiscovery.js';

// MCP server card: tells an AI client that the site has an MCP server and
// where to connect. The server itself is infra/mcp (a Lambda behind /mcp).
export function GET() {
  const body = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
    name: 'me.roganov/site',
    version: '1.0.0',
    title: profile.name,
    description: mcpDescription,
    websiteUrl: `${siteUrl}/`,
    remotes: [{ type: 'streamable-http', url: `${siteUrl}/mcp` }],
    serverInfo: { name: 'roganov-me', version: '1.0.0', title: profile.name, websiteUrl: `${siteUrl}/` },
    authentication: { required: false },
    capabilities: { tools: {} },
    tools: ['search', 'fetch', 'list_pages', 'about_ivan'],
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
