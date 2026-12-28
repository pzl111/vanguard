import { defineConfig } from 'vite';

const repository = process.env.GITHUB_REPOSITORY;
const [owner, name] = repository?.split('/') ?? [];
const base =
  process.env.GITHUB_ACTIONS === 'true' &&
  name &&
  name.toLowerCase() !== `${owner}.github.io`.toLowerCase()
    ? `/${name}/`
    : '/';

export default defineConfig({
  base,
  server: {
    host: true,
    port: 5173,
  },
});
