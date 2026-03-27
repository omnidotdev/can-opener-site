# Can-Opener Website

Product website for [Can-Opener](https://can-opener.omni.dev), built with [TanStack Start](https://tanstack.com/start).

## Features

- **Modern React Stack**: Built with TanStack Start and TypeScript
- **UI/UX**: [Ark UI](https://ark-ui.com) and [shadcn/ui](https://ui.shadcn.com) patterns with [Tailwind CSS](https://tailwindcss.com) v4
- **Testing**: Unit tests with [Bun test runner](https://bun.sh/docs/cli/test), E2E tests with [Playwright](https://playwright.dev)
- **Developer Experience**: [Biome](https://biomejs.dev) for linting/formatting, [Knip](https://knip.dev) for unused dependency detection, [Husky](https://typicode.github.io/husky) git hooks, [Tilt](https://tilt.dev) for local dev

## Local Development

First, `cp .env.local.template .env.local` and fill in values as needed.

### Building and Running

Run `tilt up`, or:

```sh
bun i
```

```sh
bun dev
```

## Docker

Build and run with Docker:

```sh
docker build -t can-opener-site .
docker run -p 3000:3000 can-opener-site
```

The Dockerfile uses a multi-stage build:

1. **deps**: Install dependencies with `bun install --frozen-lockfile`
2. **builder**: Build the application with `bun run build`
3. **runner**: Production image with only `.output` and `node_modules`

## Testing

### Unit Tests

```sh
bun test

# or in watch mode
bun test:watch

# or test with coverage reporting
bun test:coverage
```

### E2E Tests

```sh
# first, ensure Playwright browsers are installed
bunx playwright install

# run E2E tests
bun test:e2e

# or run with UI
bun test:e2e:ui
```

## License

The code in this repository is licensed under Apache 2.0, &copy; [Omni LLC](https://omni.dev). See [LICENSE.md](LICENSE.md) for more information.
