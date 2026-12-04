// Astro integration: after the build, write a Markdown copy next to every
// HTML page (dist/blog/foo/index.html -> dist/blog/foo/index.md).
// CloudFront serves the copy when a request sends "Accept: text/markdown"
// (see infra/cloudfront/viewer-request.js).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { unified } from 'unified';
import rehypeParse from 'rehype-parse';
import rehypeRemark from 'rehype-remark';
import remarkGfm from 'remark-gfm';
import remarkStringify from 'remark-stringify';

const DROP = new Set(['script', 'style', 'noscript', 'svg', 'iframe', 'nav', 'header', 'footer', 'form', 'button']);

// Keep only the page's main content and drop chrome and code-only elements.
function pruneToMain() {
  const find = (node, tag) => {
    if (node.type === 'element' && node.tagName === tag) return node;
    for (const child of node.children ?? []) {
      const hit = find(child, tag);
      if (hit) return hit;
    }
    return null;
  };
  const strip = (node) => {
    if (!node.children) return;
    node.children = node.children.filter(
      (c) => !(c.type === 'element' && DROP.has(c.tagName)) && c.type !== 'comment',
    );
    node.children.forEach(strip);
  };
  return (tree) => {
    const root = find(tree, 'main') ?? find(tree, 'article') ?? find(tree, 'body') ?? tree;
    strip(root);
    return { type: 'root', children: [root] };
  };
}

const processor = unified()
  .use(rehypeParse)
  .use(pruneToMain)
  .use(rehypeRemark)
  .use(remarkGfm)
  .use(remarkStringify, { bullet: '-', fences: true });

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name === 'index.html') yield path;
  }
}

export default function markdownPages() {
  return {
    name: 'markdown-pages',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let count = 0;
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
          const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
          const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? '';
          const body = String(await processor.process(html)).trim();
          const front = ['---', `title: ${JSON.stringify(title)}`];
          if (description) front.push(`description: ${JSON.stringify(description)}`);
          if (canonical) front.push(`url: ${canonical}`);
          front.push('---', '');
          await writeFile(file.replace(/index\.html$/, 'index.md'), `${front.join('\n')}\n${body}\n`);
          count++;
        }
        logger.info(`wrote ${count} Markdown page copies`);
      },
    },
  };
}
