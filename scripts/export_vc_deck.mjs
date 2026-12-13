#!/usr/bin/env node

import fs from 'node:fs/promises';
import path from 'node:path';

const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outputRoot = path.resolve(process.env.SOCIALOS_DECK_OUTPUT_DIR || path.join(repoRoot, '.deck-site'));
const webBaseUrl = process.env.SOCIALOS_WEB_BASE_URL || 'http://127.0.0.1:4173';
const evidenceRoot = path.join(repoRoot, 'socialos', 'docs', 'evidence');
// The public site is served from GitHub Pages under the project path. Set
// SOCIALOS_DECK_DOMAIN to export for a custom domain served from its root instead.
const customDomain = (process.env.SOCIALOS_DECK_DOMAIN || '').trim();
const basePath = customDomain
  ? ''
  : (process.env.SOCIALOS_DECK_BASE_PATH ?? '/openclaw-foundry-socialos').replace(/\/+$/u, '');
const publicOrigin = customDomain
  ? `https://${customDomain}`
  : `https://zhouyi-xiaoxiao.github.io${basePath}`;
const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="SocialOS"><rect width="64" height="64" rx="14" fill="#15130F"/><path d="M18 22h28M18 32h20M18 42h28" fill="none" stroke="#F5F4F0" stroke-linecap="round" stroke-width="5"/></svg>`;
const FAVICON_ICO_BASE64 = 'AAABAAEAEBAAAAAAIABzAAAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAQAAAAEAgGAAAAH/P/YQAAADpJREFUeJxjFBXm/89AAWCiRPMwMYAFXeDBw4cENSnIy1PPBYyURiMLKV5AdvoQ9cLgjAUmSl1AsQEAMjYN+0I4kNwAAAAASUVORK5CYII=';
const bountyIds = ['claw-for-human', 'animoca', 'human-for-claw', 'z-ai-general', 'ai-agents-for-good'];

async function ensureDir(target) {
  await fs.mkdir(target, { recursive: true });
}

async function writeFile(target, content) {
  await ensureDir(path.dirname(target));
  await fs.writeFile(target, content, 'utf8');
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return await response.text();
}

// Pages are rendered for a site root; prefix root-relative links with the base path.
function withBasePath(html) {
  if (!basePath) return html;
  return html.replace(/(\s(?:href|src|action)=")\/(?!\/)/gu, `$1${basePath}/`);
}

const personEntity = {
  '@type': 'Person',
  '@id': 'https://zhouyixiaoxiao.com/#person',
  name: 'Zhouyi Xiaoxiao',
  alternateName: ['Xiaoxiao Zhouyi', '周易潇潇'],
  url: 'https://zhouyixiaoxiao.com/',
  jobTitle: 'PhD Researcher & R&D Scientist (AI)',
  affiliation: { '@type': 'Organization', name: 'University of Bristol', url: 'https://www.bristol.ac.uk/' },
  sameAs: [
    'https://github.com/zhouyi-xiaoxiao',
    'https://www.linkedin.com/in/zhouyixiaoxiao/',
    'https://x.com/xiaoxiaozhouyi',
    'https://research-information.bris.ac.uk/en/persons/xiaoxiao-zhouyi/',
    'https://zhouyixiaoxiao.com/',
  ],
};

function enrichHead(html, canonicalUrl) {
  const description = 'SocialOS is a local-first prototype for relationship memory, grounded reflections, and approval-gated social drafts.';
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'SocialOS',
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'macOS, Linux',
        url: canonicalUrl,
        description,
        author: { '@id': personEntity['@id'] },
      },
      personEntity,
    ],
  };
  const head = `
    <link rel="canonical" href="${canonicalUrl}" />
    <meta name="description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="SocialOS" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Zhouyi Xiaoxiao" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="SocialOS" />
    <meta name="twitter:description" content="${description}" />
    <script type="application/ld+json">${JSON.stringify(graph).replace(/</gu, '\\u003c')}</script>`;
  return html.replace('</head>', `${head}\n  </head>`);
}

function canonicalFor(output) {
  const relative = output.replace(/\/index\.html$/u, '').replace(/^index\.html$/u, '');
  return `${publicOrigin}/${relative}`.replace(/\/$/u, '') + '/';
}

async function copyFile(sourcePath, outputPath) {
  const content = await fs.readFile(sourcePath, 'utf8');
  await writeFile(outputPath, content);
}

function buildRedirectHtml(targetPath) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=${targetPath}" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>SocialOS</title>
  </head>
  <body>
    <p>Redirecting to <a href="${targetPath}">${targetPath}</a>…</p>
  </body>
</html>
`;
}

async function main() {
  const htmlPages = [
    { output: 'index.html', source: `${webBaseUrl}/deck` },
    { output: 'deck/index.html', source: `${webBaseUrl}/deck` },
    { output: 'deck/print/index.html', source: `${webBaseUrl}/deck?print-pdf` },
    { output: 'demo/index.html', source: `${webBaseUrl}/demo?mode=public` },
    { output: 'hackathon/index.html', source: `${webBaseUrl}/hackathon?mode=public` },
    { output: 'buddy/index.html', source: `${webBaseUrl}/buddy?mode=public` },
    ...bountyIds.map((bountyId) => ({
      output: `videos/${bountyId}/index.html`,
      source: `${webBaseUrl}/videos/${bountyId}`,
    })),
  ];
  const jsonExports = [
    { output: 'data/hackathon-overview.json', source: path.join(evidenceRoot, 'hackathon-overview.json') },
    { output: 'data/proofs/all.json', source: path.join(evidenceRoot, 'hackathon-proofs-all.json') },
    ...bountyIds.map((bountyId) => ({
      output: `data/proofs/${bountyId}.json`,
      source: path.join(evidenceRoot, `hackathon-proofs-${bountyId}.json`),
    })),
  ];

  await fs.rm(outputRoot, { recursive: true, force: true });
  await ensureDir(outputRoot);
  await writeFile(path.join(outputRoot, 'favicon.svg'), FAVICON_SVG);
  // Keep a successful legacy favicon.ico response for browsers that request it by default.
  await fs.writeFile(path.join(outputRoot, 'favicon.ico'), Buffer.from(FAVICON_ICO_BASE64, 'base64'));

  for (const page of htmlPages) {
    const html = await fetchText(page.source);
    await writeFile(path.join(outputRoot, page.output), enrichHead(withBasePath(html), canonicalFor(page.output)));
  }

  for (const item of jsonExports) {
    await copyFile(item.source, path.join(outputRoot, item.output));
  }

  await writeFile(path.join(outputRoot, '404.html'), buildRedirectHtml(`${basePath}/`));
  if (customDomain) {
    await writeFile(path.join(outputRoot, 'CNAME'), `${customDomain}\n`);
  }
  await writeFile(path.join(outputRoot, 'llms.txt'), `# SocialOS\n> A local-first prototype that turns notes and encounters into structured relationship memory, reflections, and drafts held for human approval.\n\n- Public site: ${publicOrigin}/\n- Repository: https://github.com/zhouyi-xiaoxiao/openclaw-foundry-socialos\n- Author: https://zhouyixiaoxiao.com/\n- Local quickstart: https://github.com/zhouyi-xiaoxiao/openclaw-foundry-socialos#run-it-locally\n- Architecture: https://github.com/zhouyi-xiaoxiao/openclaw-foundry-socialos/blob/main/socialos/docs/ARCHITECTURE.md\n- Evidence: https://github.com/zhouyi-xiaoxiao/openclaw-foundry-socialos/tree/main/socialos/docs/evidence\n- The hosted site is read-only. The interactive product runs locally.\n`);
  const sitemapPages = htmlPages.map((page) => `  <url><loc>${canonicalFor(page.output)}</loc><lastmod>2026-12-13</lastmod></url>`).join('\n');
  await writeFile(path.join(outputRoot, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPages}\n</urlset>\n`);
  await writeFile(path.join(outputRoot, 'robots.txt'), [
    'User-agent: OAI-SearchBot', 'Allow: /', '', 'User-agent: ChatGPT-User', 'Allow: /', '',
    'User-agent: PerplexityBot', 'Allow: /', '', 'User-agent: Claude-SearchBot', 'Allow: /', '',
    'User-agent: Googlebot', 'Allow: /', '', 'User-agent: Applebot', 'Allow: /', '',
    'User-agent: Bingbot', 'Allow: /', '', 'User-agent: *', 'Allow: /', '',
    `Sitemap: ${publicOrigin}/sitemap.xml`,
  ].join('\n') + '\n');

  const statusPayload = {
    generatedAt: new Date().toISOString(),
    source: webBaseUrl,
    customDomain: customDomain || null,
    publicOrigin,
    basePath,
    exportedFiles: [
      ...htmlPages.map((page) => page.output),
      ...jsonExports.map((item) => item.output),
      'favicon.svg',
      'favicon.ico',
      '404.html',
      ...(customDomain ? ['CNAME'] : []),
      'llms.txt',
      'sitemap.xml',
      'robots.txt',
    ],
  };
  await writeFile(path.join(outputRoot, 'deck-status.json'), JSON.stringify(statusPayload, null, 2));

  console.log(`export_vc_deck: PASS output=${outputRoot}`);
}

main().catch((error) => {
  console.error(`export_vc_deck: FAIL ${error.message}`);
  process.exitCode = 1;
});
