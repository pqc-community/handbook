// Fails the build if any JSON-LD block in the generated HTML points at a page
// on this site without the trailing slash its canonical URL has. Docusaurus
// leaves the slash off structured-data URLs; the theme overrides that call
// src/lib/structuredData.ts add it, and this guards against a new or
// upgraded component reintroducing slashless URLs, which Google crawls as
// redirects.
import fs from 'node:fs';
import path from 'node:path';

const JSON_LD = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

function* strings(value) {
  if (typeof value === 'string') yield value;
  else if (Array.isArray(value)) for (const item of value) yield* strings(item);
  else if (value !== null && typeof value === 'object') {
    for (const item of Object.values(value)) yield* strings(item);
  }
}

function isSlashlessPage(value, siteUrl) {
  if (!value.startsWith(`${siteUrl}/`) && value !== siteUrl) return false;
  const {pathname} = new URL(value);
  const lastSegment = pathname.split('/').pop() ?? '';
  return !pathname.endsWith('/') && !lastSegment.includes('.');
}

export default function structuredDataCheck() {
  return {
    name: 'structured-data-check',
    async postBuild({outDir, siteConfig}) {
      if (siteConfig.trailingSlash !== true) return;
      const violations = [];
      for (const file of htmlFiles(outDir)) {
        const html = fs.readFileSync(file, 'utf8');
        for (const [, body] of html.matchAll(JSON_LD)) {
          for (const value of strings(JSON.parse(body))) {
            if (isSlashlessPage(value, siteConfig.url)) {
              violations.push(`${path.relative(outDir, file)}: ${value}`);
            }
          }
        }
      }
      if (violations.length > 0) {
        throw new Error(
          `Structured data has ${violations.length} page URL(s) without a trailing slash:\n  ${violations.slice(0, 20).join('\n  ')}`,
        );
      }
    },
  };
}
