# Buildra — Node/TS tool template

The starting point for Buildra projects that aren't web apps: scripts, CLI
utilities, agents, scrapers, bots, MCP servers.

Deliberately unopinionated. There is no framework and no dev server — just
TypeScript that runs. Install whatever the job needs:

```bash
npm install @google/adk        # an agent
npm install playwright         # a scraper
npm install @modelcontextprotocol/sdk
```

## Run it

```bash
npm start          # runs src/index.ts via tsx
npm start -- foo   # with arguments
npm run typecheck  # tsc --noEmit
```

## Why there's no dev server

Web templates run a long-lived server on port 3000 and Buildra shows it in an
iframe. A tool has no HTTP surface: it runs, prints, and exits. Buildra shows
its output instead. That's why `APP_TEMPLATES.tool` sets no `devCommand` — see
`lib/templates.ts` in the Buildra repo.
