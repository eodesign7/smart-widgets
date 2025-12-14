# Smart Widgets Repo

Monorepo pre rodinu Smart Widget produktov.

## Štruktúra

- `try-on/` - Try-on widget (prvý produkt)

## Technológie

- **Monorepo**: pnpm workspaces + Turborepo
- **Framework**: Next.js 16
- **Jazyk**: TypeScript
- **Styling**: Tailwind CSS 4
- **Linting**: Biome

## Inštalácia

```bash
pnpm install
```

## Vývoj

```bash
# Spustiť všetky projekty v dev móde
pnpm dev

# Spustiť konkrétny projekt
pnpm --filter try-on dev
```

## Build

```bash
pnpm build
```

## Linting & Formatting

```bash
pnpm lint
pnpm format
```

