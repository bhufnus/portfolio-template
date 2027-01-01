# Portfolio follow-ups

Work that still needs assets, other repos, hosting, or a decision from Brian.

## Blocking for a hiring screen

- [ ] Add a resume PDF at `public/resume.pdf`, set `resumeUrl` in `config/site.ts`, and keep the title as Software Engineer II.
- [ ] Replace the outdoor selfie with a plain-background headshot. The current photo still shows a RAPID7 shirt.
- [ ] Redeploy Render so [brian-hufnus-portfolio.onrender.com](https://brian-hufnus-portfolio.onrender.com) matches this branch. The live site is stale until then.
- [ ] Rename the GitHub repo from `portfolio-template` to something like `portfolio` or `brian-hufnus-portfolio`, and put the live URL on the repo, GitHub profile, and LinkedIn.
- [ ] Update the GitHub profile README at `bhufnus/bhufnus`: Software Engineer II, `brian.hufnus@gmail.com`, featured Ares / Ink Time / Wall Designer instead of memory game leftovers.
- [ ] Put `DISCORD_WEBHOOK_URL` in `.env.local` and on Render, then send one real contact-form submission and confirm it lands in Discord.

## Featured work that cannot be inspected yet

- [ ] Publish source or a short architecture note for Ares Expedition, Project Ink Time, and Wall Designer. Recruiters currently get a live demo only.
- [ ] Hide **Dev mode** on the Project Ink Time production start screen.
- [ ] Recapture the Ink Time screenshot after Dev mode is gone.
- [ ] Keep Render demos from cold-starting during a job search, or move the three demos to always-on hosting.
- [ ] Fill the Myo handwriting repo README if that project stays on GitHub. It is no longer on the featured grid.

## Proof that still needs Brian

- [ ] Add the Google Cybersecurity certificate verification URL once the credential ID is on hand.
- [ ] Add NM outcomes only if they can be defended in an interview. No invented percentages, latency cuts, or user counts.
- [ ] Custom domain, if wanted. Until then the canonical URL is the Render host.

## Projects that would impress an auditor

A reviewer who has to verify claims will look for public evidence: a repo, a live demo, tests, and a short write-up of failure cases. These are stronger than another UI toy. Keep NM internals out.

1. **Append-only audit log.** A small service that records who did what, when, and on which record. Hash-chain the entries so a later edit is detectable. Include a page that shows the chain and one broken-hash example.
2. **Authz on a REST API.** Roles, forbidden actions, and tests that prove a caller cannot read another tenant's row. Publish the failing cases, not only the happy path.
3. **Idempotent Kafka consumer.** Read events, retry with backoff, ignore duplicates, and document poison messages. A reviewer should be able to replay the same event twice and see one write.
4. **Redis cache with invalidation.** Cache a read path, then show write, TTL expiry, and stampede behavior. Include the cache key scheme and what happens when Redis is down.
5. **Terraform + container deploy.** One module that provisions a service, health check, and logs. Keep the plan output and rollback notes in the repo.
6. **Kubernetes rollout with a failed probe.** A Deployment with probes and resource limits, plus notes on how a not-ready pod was detected.
7. **MongoDB query/index note.** A fake dataset, the query, the index, and `explain` before and after.
8. **CI evidence pack.** Typecheck, unit tests, and a dependency audit on every push. Badge or README should point at a recent green run.

Prefer one finished write-up with a public repo over three unfinished demos. Put the write-up on the portfolio as Selected work once a live link exists.

## More systems examples

- [ ] **Background job with retries.** A queue worker, poison-message handling, and a dashboard or log line a reviewer can follow. This sits next to the auditor list above.

## BrizkitAnalytics (`game-analytics`)

Personal collector for Ares, Ink Time, and Wall Designer traffic and game records. Strong systems story (ingest boundary, ops, privacy). **Not** a fourth live demo — reviewers cannot hit your home box. Portfolio value = public repo + architecture write-up + sanitized screenshots.

**Do not expose**

- [ ] Do **not** point Tailscale Funnel at dashboard port (4800). Ingest only (4801).
- [ ] Do **not** publish real `data/`, `.env`, analytics DB, or records with feedback PII.
- [ ] Do **not** list a homelab URL on the portfolio. No “live demo” for this project.

**Ship for hiring**

- [ ] Scrub and publish `game-analytics` on GitHub (gitignore `data/`, `.env`; README already good).
- [ ] Polish `PLAN.md` or add `docs/architecture.md`: diagram ingest → SQLite → dashboard; 4800 vs 4801; Tailscale; key auth; retention; sleep/off data loss; Render `HEALTH_URLS` keepalive; IP truncation and EU skip.
- [ ] Run `npm run demo`, capture screenshots (Traffic + Data) for a future portfolio card or README only.
- [ ] Confirm `npm test` is green in CI or document how to run tests in README.
- [ ] Optional portfolio entry: “Owner-operated analytics” with repo link + bullets — no live link.
- [ ] Interview one-liner ready: games POST to funnel ingest only; dashboard local; privacy-truncated geo; SQLite caps; pings keep Render warm.

**Relation to auditor list above**

- Complements featured games (you operate what you ship).
- Does **not** replace a public Kafka/Redis/cache sample if you want NM stack proof on GitHub.

## Later polish

- [ ] Pin the portfolio and one systems repo on the GitHub profile.
- [ ] Submit the live URL in Google Search Console after redeploy.
- [ ] Add a custom favicon description in the repo if the gem `B` mark is meant to stay.
