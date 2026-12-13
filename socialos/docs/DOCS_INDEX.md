# SocialOS Docs Index

This index is the fastest way for a human reviewer or a future agent to understand which document to read next and which files are authoritative.

## Fast Paths
- Judges and first-time reviewers: start with [`/README.md`](../../README.md)
- Incoming agents: start with [`/AGENTS.md`](../../AGENTS.md)
- Operators and maintainers: use [`socialos/docs/AGENT_PLAYBOOK.md`](AGENT_PLAYBOOK.md)
- Machines and tooling: use [`socialos/docs/SYSTEM_MANIFEST.json`](SYSTEM_MANIFEST.json)

## Product and Architecture
- [`socialos/docs/PRODUCT.md`](PRODUCT.md)
  Product behavior and the user-facing loop.
- [`socialos/docs/ARCHITECTURE.md`](ARCHITECTURE.md)
  System design, data flow, and subsystem layout.
- [`socialos/docs/SAFETY.md`](SAFETY.md)
  Safety posture and boundaries.
- [`socialos/docs/EMBEDDINGS.md`](EMBEDDINGS.md)
  Retrieval and embeddings strategy.

## Demo and Pitch
- [`socialos/docs/DEMO_SCRIPT.md`](DEMO_SCRIPT.md)
  Demo runbook and live flow.
- [`socialos/docs/HACKATHON_BOUNTIES.md`](HACKATHON_BOUNTIES.md)
  Bounty-by-bounty fit, routes, proof surfaces, and honest integration status.
- [`socialos/docs/HACKATHON_LIVE_PROVIDER_SETUP.md`](HACKATHON_LIVE_PROVIDER_SETUP.md)
  Live GLM + FLock verification and proof-refresh workflow for the final submission pack.
- [`socialos/docs/pitch/PITCH_5_MIN.md`](pitch/PITCH_5_MIN.md)
  Five-minute pitch structure and timing.
- [`socialos/docs/pitch/JUDGE_BRIEF.md`](pitch/JUDGE_BRIEF.md)
  Short judge-oriented product brief.
- [`socialos/docs/pitch/DEMO_TALK_TRACK.md`](pitch/DEMO_TALK_TRACK.md)
  Exact talk track and URLs for the live demo.
- [`socialos/docs/pitch/DORAHACKS_MASTER_SCRIPT.md`](pitch/DORAHACKS_MASTER_SCRIPT.md)
  Main 8-9 minute English script for the recording.
- [`socialos/docs/pitch/DORAHACKS_BOUNTY_SWAPS.md`](pitch/DORAHACKS_BOUNTY_SWAPS.md)
  Bounty-specific integration modules used inside the five independent videos.
- [`socialos/docs/pitch/REHEARSAL_CUES_CN.md`](pitch/REHEARSAL_CUES_CN.md)
  Chinese rehearsal prompts keyed to the English script.
- [`socialos/docs/pitch/RECORDING_AND_SUBMISSION_RUNBOOK.md`](pitch/RECORDING_AND_SUBMISSION_RUNBOOK.md)
  End-to-end recording, export, and DoraHacks submission checklist.
- [`socialos/docs/pitch/VC_DECK_SPEC.md`](pitch/VC_DECK_SPEC.md)
  VC-facing deck source of truth: slide order, copy, and visual intent.
- [`socialos/docs/pitch/DECK_MAINTENANCE.md`](pitch/DECK_MAINTENANCE.md)
  How to maintain the public deck without drifting from the pitch docs.

## Evidence and Generated Status
- [`socialos/docs/EVIDENCE.md`](EVIDENCE.md)
  Curated public evidence and demo assets.
- [`socialos/docs/STATUS.md`](STATUS.md)
  Generated public repo status snapshot.
- [`socialos/docs/agent/REPO_STATE.md`](agent/REPO_STATE.md)
  Generated repo-state handoff for agents.
- [`socialos/docs/evidence/LATEST_VALIDATION.md`](evidence/LATEST_VALIDATION.md)
  Generated latest validation snapshot.
- [`socialos/docs/pitch/DECK_STATUS.json`](pitch/DECK_STATUS.json)
  Generated VC deck status payload: repo head, validation marker, demo summary, and curated evidence pointers.

## Future Implementation Specs
- [`socialos/docs/IMPORT_INBOX_SPEC.md`](IMPORT_INBOX_SPEC.md)
  Real-data onboarding and review-first import flow.
- [`socialos/docs/MULTI_ENTITY_CAPTURE.md`](MULTI_ENTITY_CAPTURE.md)
  Multi-person, multi-interaction capture design.
- [`socialos/docs/LINKEDIN_MENTION_STRATEGY.md`](LINKEDIN_MENTION_STRATEGY.md)
  Suggested mentions and assisted handoff roadmap.

## Authoritative Code Files
- UI shell: [`socialos/apps/web/server.mjs`](../apps/web/server.mjs)
- API and persistence: [`socialos/apps/api/server.mjs`](../apps/api/server.mjs)
- Product heuristics: [`socialos/lib/product-core.mjs`](../lib/product-core.mjs)
- Foundry task model: [`socialos/lib/foundry-tasks.mjs`](../lib/foundry-tasks.mjs)
- Database schema: [`infra/db/schema.sql`](../../infra/db/schema.sql)
- Graph/linking layer: [`infra/db/schema.sql`](../../infra/db/schema.sql) (`EventPersonLink`) and [`socialos/apps/api/server.mjs`](../apps/api/server.mjs)
- Public deck route and rendering shell: [`socialos/apps/web/server.mjs`](../apps/web/server.mjs) (`/deck`)
- Deck runtime assets: [`socialos/apps/web/vendor/reveal/reveal.min.js`](../apps/web/vendor/reveal/reveal.min.js), [`socialos/apps/web/vendor/reveal/reveal.min.css`](../apps/web/vendor/reveal/reveal.min.css)
- Static deck export: [`scripts/export_vc_deck.mjs`](../../scripts/export_vc_deck.mjs)
- Hackathon proof capture: [`scripts/capture_hackathon_proofs.mjs`](../../scripts/capture_hackathon_proofs.mjs)
- Recording preflight: [`scripts/hackathon_preflight.sh`](../../scripts/hackathon_preflight.sh)
- Live provider bootstrap: [`scripts/hackathon_live.sh`](../../scripts/hackathon_live.sh)
- Pages deployment workflow: [`.github/workflows/deploy-deck.yml`](../../.github/workflows/deploy-deck.yml)

## Static vs Generated
- Curated static contracts:
  - `README.md`
  - `AGENTS.md`
  - `PRODUCT.md`
  - `ARCHITECTURE.md`
  - `SAFETY.md`
  - pitch pack docs
- Generated status outputs:
  - `STATUS.md`
  - `agent/REPO_STATE.md`
  - `evidence/LATEST_VALIDATION.md`

Refresh generated docs safely with:

```bash
node scripts/refresh_public_docs.mjs
```

Export the public deck as a static site artifact with:

```bash
node scripts/export_vc_deck.mjs
```

Refresh the hackathon proof snapshots with:

```bash
node scripts/capture_hackathon_proofs.mjs
```

Switch into live GLM + FLock provider mode with:

```bash
bash scripts/hackathon_live.sh env-check
```
