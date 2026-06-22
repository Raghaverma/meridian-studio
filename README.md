# Meridian Studio

Local dashboard for [Meridian](https://github.com/Raghaverma/meridianjs): provider health,
costs, circuit states, failovers, replay timelines, and schema drift.

This app is a pure client of the Meridian Studio HTTP API — it ships no SDK
dependency and talks to whatever API URL you point it at.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000, then set the **API URL** (top right) to wherever your
Studio API server is listening.

## Start the API server

From a project using `meridianjs`:

```ts
// Live data (health, cost, circuit breakers, recording control)
const studio = await meridian.studio({ port: 4243 });
```

or, for disk-only access to replay sessions and schema-drift history without a
running app:

```bash
npx meridian studio --port 4243
```

See [docs/studio.md](https://github.com/Raghaverma/meridianjs/blob/main/docs/studio.md)
in the main repo for the full route list and auth options.

## Pages

- **Overview** — recording controls (start/stop a reliability capture)
- **Health** — per-provider status, success rate, latency
- **Circuit Breakers** — state, failure counts, next retry time
- **Costs** — estimated spend by provider
- **Failovers** — failover hops from a recorded session
- **Replay** — full reliability timeline for a recorded session
- **Schema Drift** — versioned response-schema history per endpoint
