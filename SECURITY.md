# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| Latest release on `main` | Yes |
| Older releases | No. Upgrade to the latest release first. |

## Reporting a vulnerability

**Do not open a public issue for security problems.**

Use GitHub's private vulnerability reporting: open the repository's **Security** tab and choose **Report a vulnerability**. Include:

- the affected version or commit,
- steps to reproduce, or a proof of concept,
- the impact you expect (for example, credential exposure or unauthenticated API access).

You should get an acknowledgement within 7 days. Fixes are released as patch versions and noted in the [changelog](CHANGELOG.md).

If the issue also affects the original project, please report it upstream as well: [darkzOGx/youtube-automation-agent](https://github.com/darkzOGx/youtube-automation-agent).

## How the app handles secrets

- API keys and OAuth tokens live in `.env`, `config/credentials.json`, `config/tokens.json` and `config/workspaces/`. All of these are git-ignored. Credential and token files are written owner-only (`0600`).
- Only placeholder values are committed, in [`.env.example`](.env.example) and [`config/credentials.example.json`](config/credentials.example.json).
- The dashboard listens on `127.0.0.1` by default. If you set `HOST=0.0.0.0`, also set `API_KEY`. Mutating API routes then require the `x-api-key` header, and non-loopback mutating requests are refused when `API_KEY` is empty.
- Videos are uploaded as `private` unless you change `DEFAULT_PRIVACY_STATUS`, and manual approval is on by default.
- Anonymous telemetry is **off** unless you set both `ANONYMOUS_TELEMETRY_ENABLED` and `ANONYMOUS_TELEMETRY_ENDPOINT`.

If you suspect a key has leaked, revoke it at the provider first. Deleting it from a file, or from the latest commit, does not remove it from git history.

## Dependency audit status

Checked with `npm audit` on 2026-12-14 for this release. The remaining advisories have no non-breaking fix:

| Package | Severity | Path | Why it remains |
| --- | --- | --- | --- |
| `tar` 7.x | High | `sqlite3` → `tar`, `node-gyp` | Used only when `sqlite3` is compiled from source during `npm install`. The prebuilt binary is the normal path. `tar` 8 is outside `sqlite3`'s supported range. |
| `uuid` 8.x | Moderate | `node-cron` → `uuid` | The advisory covers `v3`/`v5`/`v6` with a caller-supplied buffer. `node-cron` only calls `uuid.v4()`. Fixing it needs `node-cron` 4, which changes the scheduling API used in `schedules/daily-automation.js`. |
| `glob`, `minimatch`, `rimraf` | Moderate | `googleapis` → `gaxios` | Transitive in the Google client libraries; not reachable with user-controlled patterns in this app. Resolved when `googleapis` updates `gaxios`. |

CI fails on any **critical** advisory in runtime dependencies.
