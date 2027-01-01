import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';

const repository = process.env.GITHUB_REPOSITORY;
const [owner, name] = repository?.split('/') ?? [];
const base =
  process.env.GITHUB_ACTIONS === 'true' &&
  name &&
  name.toLowerCase() !== `${owner}.github.io`.toLowerCase()
    ? `/${name}/`
    : '/';

const EXCLUDED_DIRS = new Set(['card sharp']);
const EXCLUDED_FILES = new Set(['asset-manifest.json', 'sw.js']);

interface CachedFileHash {
  mtimeMs: number;
  size: number;
  hash: string;
}

function hashFileWithCache(
  absPath: string,
  cache?: Map<string, CachedFileHash>
): string {
  const stat = fs.statSync(absPath);
  const cached = cache?.get(absPath);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.hash;
  }
  const hash = crypto
    .createHash('sha256')
    .update(fs.readFileSync(absPath))
    .digest('hex')
    .slice(0, 12);
  cache?.set(absPath, { mtimeMs: stat.mtimeMs, size: stat.size, hash });
  return hash;
}

function collectManifestFiles(
  baseDir: string,
  relPrefix = '',
  out: Array<[string, string]> = [],
  cache?: Map<string, CachedFileHash>
): Array<[string, string]> {
  if (!fs.existsSync(baseDir)) return out;
  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    const absPath = path.join(baseDir, entry.name);
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name) || EXCLUDED_DIRS.has(relPath)) continue;
      collectManifestFiles(absPath, relPath, out, cache);
    } else if (entry.isFile()) {
      if (EXCLUDED_FILES.has(relPath) || entry.name.endsWith('.map')) continue;
      out.push([relPath, hashFileWithCache(absPath, cache)]);
    }
  }
  return out;
}

function generateAssetManifest(
  dir: string,
  cache?: Map<string, CachedFileHash>
): { version: string; files: Record<string, string> } {
  const pairs = collectManifestFiles(dir, '', [], cache).sort(([a], [b]) =>
    a.localeCompare(b)
  );
  const files: Record<string, string> = {};
  for (const [relPath, hash] of pairs) {
    files[relPath] = hash;
  }
  const version = crypto
    .createHash('sha256')
    .update(JSON.stringify(files))
    .digest('hex')
    .slice(0, 16);
  return { version, files };
}

function assetManifestPlugin(): Plugin {
  let resolvedConfig: ResolvedConfig;
  const devHashCache = new Map<string, CachedFileHash>();

  return {
    name: 'vanguard-asset-manifest',
    configResolved(config) {
      resolvedConfig = config;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url ?? '').split('?')[0];
        const manifestUrl = `${resolvedConfig.base}asset-manifest.json`;
        if (pathname === manifestUrl || pathname === '/asset-manifest.json') {
          const manifest = generateAssetManifest(
            resolvedConfig.publicDir,
            devHashCache
          );
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(manifest));
          return;
        }
        next();
      });
    },
    closeBundle() {
      const outDir = path.resolve(
        resolvedConfig.root,
        resolvedConfig.build.outDir
      );
      const manifest = generateAssetManifest(outDir);
      fs.writeFileSync(
        path.join(outDir, 'asset-manifest.json'),
        JSON.stringify(manifest, null, 2),
        'utf-8'
      );
    },
  };
}

export default defineConfig({
  base,
  plugins: [assetManifestPlugin()],
  server: {
    host: true,
    port: 5173,
  },
});
