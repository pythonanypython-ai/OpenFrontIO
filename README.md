<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="proprietary/images/VoxaWarLogo.svg">
    <source media="(prefers-color-scheme: light)" srcset="proprietary/images/VoxaWarLogoDark.svg">
    <img src="proprietary/images/VoxaWarLogo.svg" alt="Voxa War Logo" width="300">
  </picture>
</p>

# Voxa War

Voxa War is a real-time multiplayer strategy game about territorial control and alliance building. Expand your nation, build structures, forge strategic alliances, and dominate the map against human and AI opponents across maps based on real-world geography.

Conquer. Unite. Dominate.

## License

Voxa War is a modified version of the OpenFront project. The source code is licensed under the **GNU Affero General Public License v3.0**, with the additional terms in [LICENSE](LICENSE).

Current copyright notices appear in:

- Footer: "© OpenFront and Contributors"
- Loading screen: "© OpenFront and Contributors"

Modified versions must preserve these notices in reasonably visible locations. See [LICENSE](LICENSE) for complete requirements, [LICENSING.md](LICENSING.md) for license history, and [LICENSE-ASSETS](LICENSE-ASSETS) for asset licensing. This project is not affiliated with or endorsed by the OpenFront project.

Assets in `/resources` are licensed CC BY-SA 4.0; assets in `/proprietary` remain subject to [proprietary/LICENSE](proprietary/LICENSE). The Voxa War name, logo, and visual identity are original to this project.

## Features

- **Real-time multiplayer strategy**: expand territory and engage in strategic battles in large live lobbies
- **Alliance system**: form alliances, coordinate attacks, and share defense with other players
- **Multiple maps and game modes**: free-for-all, team games, ranked play, and custom lobbies across real-world and fictional maps
- **Units and structures**: armies, navies, cities, factories, missile silos, SAM launchers, warships, and nuclear weapons
- **Bots and AI nations**: fill lobbies or play solo against AI opponents
- **Clans, leaderboards, and progression**: clan play, rankings, levels, cosmetics, and player cards
- **Cross-platform**: play in any modern web browser, on desktop, tablet, and mobile

## Technology Stack

- **Client**: TypeScript, Lit web components, Vite, Tailwind CSS, WebGL map rendering
- **Server**: Node.js, Express, WebSocket real-time synchronization
- **Simulation**: deterministic game engine (`packages/engine`) with a shared wire protocol (`packages/shared`, `packages/zbin`)
- **Tooling**: npm workspaces monorepo, Vitest, oxlint/oxfmt, Docker

## Prerequisites

- [Node.js](https://nodejs.org/) v24.15.0 or newer in the Node 24 release line (see `engines` in `package.json`)
- [npm](https://www.npmjs.com/) v12.1.0 or newer in the npm 12 release line
- A modern web browser (Chrome, Edge, Safari, etc.; Chromium-based browsers perform best)

## Installation

1. **Clone the repository**

   ```bash
   git clone <this-repository-url>
   cd voxawar
   ```

2. **Install dependencies**

   ```bash
   npm run inst
   ```

   Use `npm run inst`; it runs `npm ci --ignore-scripts` to install exactly the versions in `package-lock.json` without running lifecycle scripts.

## Running the Game

### Development Mode

Run both the client and server in development mode with live reloading:

```bash
npm run dev
```

### Client Only

```bash
npm run start:client
```

### Server Only

```bash
npm run start:server-dev
```

## Build Instructions

```bash
npm run build-dev   # development build
npm run build-prod  # production build (typecheck + Vite build + asset hashes)
npm run typecheck   # TypeScript checks across all workspace packages
npm run lint        # oxlint
npm test            # Vitest (client, client-forks, node projects)
```

## Deployment

The production build is a static client bundle plus the Node.js game server in `src/server`. A multi-stage `Dockerfile` is provided: it installs dependencies with `npm ci`, runs `npm run build-prod`, and serves the game server. Server behavior is configured through environment variables (see `src/server/ServerEnv.ts` and `docs/`); no production domain is assumed — set your own domain, API, and secrets before deploying.

## Documentation

- [docs/Architecture.md](docs/Architecture.md) — system architecture
- [docs/API.md](docs/API.md) — API reference
- [docs/MultiServer.md](docs/MultiServer.md) — multi-server deployment
- [CONTRIBUTING.md](CONTRIBUTING.md) — contribution workflow
- [CREDITS.md](CREDITS.md) — third-party and contributor credits

## Project Structure

- `/src/client` - Frontend game client
- `/src/server` - Backend game server
- `/packages/engine` - Deterministic game simulation
- `/packages/engine-api` - The engine's contract: types, schemas, game updates and the worker protocol
- `/packages/engine-lib` - Engine code also used outside the engine: map grid, rules, helpers
- `/packages/shared` - Code shared by client and server: wire schemas, env, asset URLs
- `/packages/zbin` - Compact binary wire format for zod schemas (self-contained, zod-only)
- `/resources` - Static assets (images, maps, translations, etc.)
- `/proprietary` - Brand and identity assets served through the same asset pipeline

## Contributing

Contributions and translations are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow.
