import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('../', import.meta.url));

/** Pages that are allowed to skip their own title; each should get its own follow-up. */
const ALLOW_LIST = [
  // Home inherits the default document title from the root layout.
  'src/app/page.tsx',
  // Redirect-only admin index.
  'src/app/admin/page.tsx',
  // Offline shell shown without a navigable document title.
  'src/app/offline/page.tsx',
];

function listPageFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      listPageFiles(full, acc);
    } else if (entry === 'page.tsx') {
      acc.push(full);
    }
  }
  return acc;
}

function hasTitleExport(source: string): boolean {
  const hasMetadata =
    /export\s+(?:const|let|var)\s+metadata\b/.test(source) ||
    /export\s+async\s+function\s+generateMetadata\b/.test(source) ||
    /export\s+function\s+generateMetadata\b/.test(source);
  return hasMetadata && /\btitle\b/.test(source);
}

describe('page titles', () => {
  it('gives every page.tsx its own title, apart from the allow list', () => {
    const appDir = join(root, 'src/app');
    const pages = listPageFiles(appDir)
      .map((full) => full.slice(root.length).replace(/\\/g, '/'))
      .sort();
    expect(pages.length).toBeGreaterThan(0);

    for (const relativePath of pages) {
      if (ALLOW_LIST.includes(relativePath)) continue;
      const source = readFileSync(join(root, relativePath), 'utf8');
      expect(
        hasTitleExport(source),
        `${relativePath} must export metadata or generateMetadata with a title`,
      ).toBe(true);
    }
  });

  it('keeps the allow list entries as real page files', () => {
    for (const relativePath of ALLOW_LIST) {
      expect(() => statSync(join(root, relativePath))).not.toThrow();
    }
  });
});
