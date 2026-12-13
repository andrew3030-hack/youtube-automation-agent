<p align="center">
  <img src="assets/brand/logo.svg" width="64" alt="">
</p>

<h1 align="center">YouTube Automation Agent</h1>

<p align="center">
  <strong>Turn a topic, article or GitHub repository into a narrated YouTube video.</strong><br>
  Review the cut scene by scene, make Shorts and dubbed editions, then schedule the videos you approve.<br>
  Run one channel or a portfolio from a self-hosted dashboard, with cloud or fully local AI.
</p>

<p align="center">
  <a href="https://github.com/andrew3030-hack/youtube-automation-agent/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/andrew3030-hack/youtube-automation-agent/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/andrew3030-hack/youtube-automation-agent/releases"><img alt="Latest release" src="https://img.shields.io/github/v/release/andrew3030-hack/youtube-automation-agent?label=release"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <img alt="Node.js 20.17+" src="https://img.shields.io/badge/node-%E2%89%A520.17-339933?logo=nodedotjs&logoColor=white">
  <a href="https://github.com/darkzOGx/youtube-automation-agent"><img alt="Upstream: darkzOGx/youtube-automation-agent" src="https://img.shields.io/badge/upstream-darkzOGx%2Fyoutube--automation--agent-555?logo=github"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#features">Features</a> · <a href="#architecture">Architecture</a> · <a href="#configuration">Configuration</a> · <a href="#ai-providers">AI providers</a> · <a href="#automation">YouTube setup</a> · <a href="#security">Security</a> · <a href="#known-limitations">Limitations</a> · <a href="#roadmap">Roadmap</a>
</p>

> [!NOTE]
> This is an independently maintained distribution of **[darkzOGx/youtube-automation-agent](https://github.com/darkzOGx/youtube-automation-agent)**, created by [@darkzOGx](https://github.com/darkzOGx) and its contributors. The full upstream history is preserved. Changes made here are listed in the [changelog](CHANGELOG.md); see [NOTICE.md](NOTICE.md) for attribution.

[![Engineering Lab's Overview shows three videos awaiting review, completed jobs and a scheduled release.](assets/screenshots/studio-overview.png)](assets/screenshots/studio-overview.png)

### What it does

- **Write and render.** Generates the script, narration, visuals, captions, thumbnail and metadata, then assembles an MP4 locally with Chromium and FFmpeg.
- **Keep a human in the loop.** Every video goes through a review studio with quality checks, source evidence and scene-level repair before it can be scheduled. Manual approval is on by default.
- **Publish and learn.** Uploads approved videos through the YouTube Data API, then pulls analytics and comments back in to inform the next plan.
- **Run without API keys.** `npm run demo` opens a sandbox with sample data, and the [local stack](docs/providers.md#local-generation) (Ollama, Kokoro, Piper) generates videos without cloud keys.

## Quick start

### Explore the demo

This guide follows the [source checkout](package.json), which can be ahead of the published release. Use Node.js 20.17 or newer with npm. The demo needs no API keys or YouTube account.

```bash
git clone https://github.com/andrew3030-hack/youtube-automation-agent.git
cd youtube-automation-agent
npm ci
npm run demo
```

Open [localhost:3456](http://localhost:3456). In **Engineering Lab**, review the Concorde cut, see why the bridge video needs attention, then find the subway episode in **Calendar & ideas**. The demo uses temporary data and disables publishing.

<p align="center">
  <a href="assets/demo/artwork/concorde.jpg"><img width="24%" src="assets/demo/artwork/concorde.jpg" alt="Concorde above the clouds at sunset"></a>
  <a href="assets/demo/artwork/ocean.jpg"><img width="24%" src="assets/demo/artwork/ocean.jpg" alt="A diver beside a subsea data center"></a>
  <a href="assets/demo/artwork/bridge.jpg"><img width="24%" src="assets/demo/artwork/bridge.jpg" alt="Golden Gate Bridge in fog"></a>
  <a href="assets/demo/artwork/subway.jpg"><img width="24%" src="assets/demo/artwork/subway.jpg" alt="A pneumatic subway carriage in a brick tunnel"></a>
</p>

*The dashboard screenshots use these [AI-generated illustrations](assets/demo/artwork/README.md). With FFmpeg installed, the demo turns them into silent sample clips.*

<p align="center">
  <img src="assets/brand/demo.gif" width="90%" alt="A tour of the demo sandbox: Overview, Pipeline, Review studio, Calendar, Outlier radar and AI operator">
  <br><sub>A tour of the demo sandbox, recorded with <code>npm run docs:brand</code>.</sub>
</p>

### Make your first MP4

<img src="dashboard/first-video.svg" width="21%" align="right" alt="">

Stop the demo with **Ctrl+C**. You can render a video before connecting YouTube. For a hosted setup, run the commands below. For local generation, install Chromium, then use the [Ollama and Kokoro setup](docs/providers.md#local-generation) in place of the walkthrough.

```bash
npx playwright install chromium
npm run walkthrough
npm start
```

1. In the walkthrough, choose a text provider and skip YouTube for now. A Gemini key with text and speech access covers both scripts and voice. For a text-only provider, configure [narration](docs/providers.md#narration) separately.
2. Open **Channel setup** to set your voice, visual style and review preferences. Choose **Create video**, enter a topic or import a public URL, then select **Start generation**.
3. Follow the job on **Overview**. Open the video in **Pipeline** to play or download the MP4 and check its narration, captions and sources.

Rendering uses Chromium and FFmpeg. The optional `ffmpeg-static` dependency normally supplies FFmpeg. If it is missing, install FFmpeg or set `FFMPEG_PATH`. Simulated output is blocked from approval and upload.

> Configured cloud providers can charge for text, narration and images even with local slideshow rendering. Use **Pause automation** in the sidebar if you only want to create videos manually.

## Features

| [AI operator](docs/features.md#autonomous-channel-operator) | [Review studio](docs/features.md#finding-and-reviewing-a-video) |
| :--- | :--- |
| [![AI operator with channel goals, audience and publishing cadence](assets/screenshots/studio-operator.png)](assets/screenshots/studio-operator.png) | [![Review studio with a playable cut, quality checks, metadata and scheduling controls](assets/screenshots/studio-review.png)](assets/screenshots/studio-review.png) |

### Plan a channel

- **[Channels](docs/features.md#multi-channel-command-center)** lets you add, compare, switch and archive workspaces. Each channel has its own database, YouTube connection, media, approval rules, schedule and learning history.
- **[Outlier radar](docs/features.md#content-opportunity-radar-outlier-finder)** flags competitor videos with at least 2.5× their channel’s recent median views. Compare those signals with search results and audience requests, then approve ideas for the backlog.
- **Channel setup** defines your audience, brand voice, call to action, visual style, time zone and blocked topics. Set defaults for providers, captions, music and review.
- **AI operator** builds an editorial plan from your audience, topics, publishing cadence and success metric. It records the research and decisions behind each run. You can resume an interrupted plan.
- **[Create video](docs/features.md#viral-channel-recipes--url--github-repo-ingest)** starts from a topic, an agent suggestion, an article or a GitHub URL. Five recipes cover history and engineering, AI news, storytime, repository walkthroughs and quizzes.
- **Calendar & ideas** shows your backlog alongside 30 days of releases in the channel’s time zone. Select a day to filter releases.

### Produce a video

- **Script and packaging.** Generate a hook, script, call to action, thumbnail, title, description and tags in your channel’s voice. Choose an explainer, tutorial, list, review or story.
- **[Visuals](docs/features.md#ai-video-generation).** Combine generated images, Pexels or Pixabay footage, Ken Burns motion and transitions. In hybrid mode, use generated clips for selected scenes and render the rest locally.
- **[Sound and captions](docs/features.md#kinetic-captions-stock-b-roll-motion--auto-ducked-music).** Set pronunciations without changing the visible text. The app can retry narration with another provider, lower music under speech and target −14 LUFS. Long videos include SRT captions. Shorts can burn in animated word highlights.
- **[Pipeline](docs/features.md#resumable-generation).** Follow live progress, filter by status, cancel between stages or resume from a saved checkpoint. Press **Ctrl K**, **⌘ K** or **/** to search the latest 50 productions and commands. Press **N** to create a video. On mobile, open the menu to switch channels.

### Review, repurpose and distribute

Open a cut from **Overview** or **Pipeline**. Changes stay in the open form as you switch tabs. Save your draft before closing.

| Review studio tab | What you can do |
| --- | --- |
| **Details** | Watch or download the cut, inspect quality checks, edit metadata, confirm facts and media rights, and choose privacy and publish time. Approve, reject or regenerate the video. |
| **[Scenes](docs/features.md#scene-repair-studio-and-narration)** | Reorder or lock scenes, replace licensed media, regenerate one visual or repair narration alone. Rebuild the MP4 when ready. Intentional silence requires a recorded reason. |
| **[Evidence](docs/features.md#evidence-desk)** | Verify sources, link claims to supporting evidence, record exceptions with a reviewer note and set the synthetic media disclosure. |
| **[Shorts](docs/features.md#shorts-repurposing-studio)** | Propose up to three clips from existing scenes. Choose a vertical layout, render 9:16 MP4s locally and approve each Short separately. |
| **[Packaging](docs/features.md#youtube-feed-simulator-run-receipts--export-packs)** | Compare titles and thumbnails in light and dark desktop and mobile feeds. Inspect [DarkzSEO suggestions](docs/features.md#discoverability-preflight) for search and AI answers. |
| **[Distribution](docs/features.md#localization--dubbing-studio)** | Translate metadata, scripts and captions, dub into 10 languages using the existing visuals and approve each edition. Publish localized metadata and captions, then follow the YouTube Studio checklist for extra audio tracks. |

**Distribution** also creates a shareable 1200 × 630 SVG run receipt and [export packs](docs/features.md#youtube-feed-simulator-run-receipts--export-packs) with platform-specific copy and a file manifest for YouTube Shorts, TikTok, Instagram Reels, X and LinkedIn. You publish those posts yourself.

### Learn from each release

- **Analytics** shows lifetime channel totals and 28-day performance, including uploads made outside the app. The recent video score can include estimates.
- **[Learning](docs/features.md#learning-loop)** compares verified 24-hour and 7-day results with your channel’s history. [Scene retention](docs/features.md#scene-aware-retention) maps drop-offs and rewatches to the script. Approve the lessons you want the next plan to use.
- **[Outcome & ROI](docs/features.md#outcome--roi-studio)** tracks views, watch hours, net subscribers, engagement or revenue against a target. ROI requires both revenue and complete cost evidence. The monthly budget is a planning input.
- **[Growth experiments](docs/features.md#controlled-growth-experiments)** rotate approved title and thumbnail variants, check retention and traffic changes, then restore the original before you choose whether to apply a winner.
- **[Engagement](docs/features.md#audience-engagement-studio)** groups comments by theme, highlights questions, sets aside suspected spam and turns repeated requests into ideas. Edit and approve replies individually before posting.

## Architecture

The app is a single Node.js process. An Express server serves the dashboard and HTTP API, a set of agents does the pipeline work, and SQLite stores each channel's state. The CLI and MCP server load the same modules in-process rather than calling the HTTP API.

```mermaid
flowchart LR
  UI["Dashboard<br/>(dashboard/)"] -->|HTTP + SSE| API["Express server<br/>(index.js, routes/)"]
  CLI["CLI<br/>(bin/cli.js)"] --> Core
  MCP["MCP server<br/>(mcp/server.js)"] --> Services
  API --> Core["Agents<br/>(agents/)"]
  Cron["Scheduler<br/>(schedules/)"] --> Core
  Core --> Services["Services<br/>(utils/)"]
  Services --> AI["Text, voice, image<br/>and video providers"]
  Services --> Render["Chromium + FFmpeg<br/>rendering"]
  Services --> YT["YouTube Data and<br/>Analytics APIs"]
  Core --> DB[("SQLite per channel<br/>(database/, data/)")]
```

| Stage | Module |
| --- | --- |
| Strategy and planning | `agents/content-strategy-agent.js`, `utils/autonomous-channel-operator.js` |
| Script | `agents/script-writer-agent.js`, `utils/ai-text-service.js` |
| Thumbnail and SEO | `agents/thumbnail-designer-agent.js`, `agents/seo-optimizer-agent.js` |
| Media and rendering | `agents/production-management-agent.js`, `utils/ai-video-generator.js`, `utils/media-generation-service.js`, `utils/video-providers.js`, `utils/ffmpeg.js` |
| Publishing | `agents/publishing-scheduling-agent.js` |
| Analytics and learning | `agents/analytics-optimization-agent.js`, `utils/channel-learning-engine.js` |
| Channels | `utils/channel-workspace-manager.js`, `routes/workspaces-routes.js` |

### Technology stack

| Area | Technology |
| --- | --- |
| Runtime | Node.js 20.17+ (CommonJS JavaScript) |
| Server | Express, Server-Sent Events |
| Storage | SQLite (`sqlite3`), one database per channel |
| Rendering | Playwright Chromium, FFmpeg (`ffmpeg-static` or system), `sharp` |
| AI SDKs | `openai` (also used for OpenAI-compatible providers), `@google/genai`, `replicate` |
| YouTube | `googleapis` (Data API v3, Analytics API, OAuth 2.0 desktop flow) |
| Scheduling and logs | `node-cron`, `winston` |
| Dashboard | Plain HTML, CSS and JavaScript, no build step |
| Quality | ESLint, a system test suite (`test.js`), Playwright browser tests (`tests/`) |

## Configuration

### Prerequisites

- **Node.js 20.17 or newer** and npm.
- **Chromium for rendering:** `npx playwright install chromium`. The Docker image already includes it.
- **FFmpeg:** normally installed with the optional `ffmpeg-static` dependency. Otherwise install FFmpeg yourself or set `FFMPEG_PATH`.
- **One text provider** to generate real content: a cloud API key or a local Ollama / OpenAI-compatible server. The demo needs none.
- **A Google Cloud project** with the YouTube APIs, only if you want to publish. See [Automation](#automation).

### Environment

Copy the example file and fill in only what you use. Every key in it is commented out or a placeholder.

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, `OPENROUTER_API_KEY`, … | Pick one text provider. See [providers](docs/providers.md#text). |
| `OLLAMA_BASE_URL`, `OLLAMA_MODEL` / `LOCAL_LLM_BASE_URL` | Local text generation without cloud keys. |
| `TTS_PROVIDER`, `KOKORO_TTS_URL`, `ELEVENLABS_API_KEY` | Narration. See [narration](docs/providers.md#narration). |
| `VIDEO_PROVIDER`, `REPLICATE_API_TOKEN`, … | Optional AI video clips. The default `slideshow` renders locally at no cost. |
| `PEXELS_API_KEY`, `PIXABAY_API_KEY` | Optional free stock B-roll. |
| `FFMPEG_PATH` | Override the FFmpeg binary. |
| `PORT`, `HOST` | Dashboard address. Defaults to `127.0.0.1:3456`. |
| `API_KEY` | Required for mutating API calls when set. Set it whenever `HOST` is not loopback. |
| `DEFAULT_PRIVACY_STATUS` | Upload privacy. Defaults to `private`. |

`npm run walkthrough` asks for the same settings interactively and stores them in `config/credentials.json`, which is git-ignored. The full list is in [`.env.example`](.env.example) and the [provider guide](docs/providers.md#environment-variables).

### FFmpeg and local AI

- **FFmpeg** resolution order is `FFMPEG_PATH`, then the bundled `ffmpeg-static`, then `ffmpeg` on your `PATH`. Check it with `npm start`, which prints a capability check at startup.
- **Local generation**: install [Ollama](https://ollama.com) and a model, run [Kokoro-FastAPI](docs/providers.md#local-generation) for narration, then set `OLLAMA_BASE_URL`, `OLLAMA_MODEL` and `TTS_PROVIDER=local`. `docker compose --profile local up` starts Ollama next to the app.

## AI providers

**Catalog checked December 11, 2026.** The table highlights current choices by task. The [provider guide](docs/providers.md) lists the exact IDs, app defaults, keys and compatibility notes. Some models require an override or a different API. Access and pricing depend on your account.

| Task | Provider and model options |
| --- | --- |
| Scripts and planning | [Gemini 4](https://ai.google.dev/gemini-api/docs/models) Hydrogen, Neon and Carbon · [OpenAI](https://developers.openai.com/api/docs/models) GPT-6.3 Astra, GPT-6.2 Sol and GPT-6 Luna |
| Claude through OpenRouter | [Claude](https://platform.claude.com/docs/en/models/overview) Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 |
| Other text providers | [Kimi K3.1 Pro](https://platform.kimi.ai/docs/models.md) · [MiMo V2.6 Pro and Flash](https://mimo.mi.com/docs/en-US/updates/model) · [GLM-5.4](https://docs.z.ai/guides/llm/glm-5.4) · [DeepSeek V4.1 Flash and V4 Pro](https://api-docs.deepseek.com/) · [MiniMax M4](https://platform.minimax.io/docs/api-reference/text-openai-api) |
| Local text | Ollama with [Gemma 4](https://ollama.com/library/gemma4), [Qwen 4](https://ollama.com/library/qwen4) or [Llama 4](https://ollama.com/library/llama4) · OpenAI-compatible servers including LM Studio, vLLM and llama.cpp |
| Narration | [Gemini 3.8 Flash and Flash-Lite TTS](https://ai.google.dev/gemini-api/docs/speech-generation) · [Eleven v4](https://elevenlabs.io/docs/overview/models/) · [OpenAI speech](https://developers.openai.com/api/docs/guides/text-to-speech) · Kokoro · Piper · Edge-TTS (online) |
| Images and footage | [GPT Image 2.6 Flare and Sunburst](https://developers.openai.com/api/docs/guides/image-generation) · [Gemini Nano Banana 3](https://ai.google.dev/gemini-api/docs/image-generation) · Pexels and Pixabay stock · built-in slide and thumbnail designs |
| Video clips | [Seedance 2.5](https://replicate.com/bytedance/seedance-2.5) · [MiniMax H3](https://platform.minimax.io/docs/api-reference/video-generation-v2-create) · [Gemini Omni 1.2 Flash](https://ai.google.dev/gemini-api/docs/omni) · [Wan 3.0 and Prime](https://www.alibabacloud.com/help/en/model-studio/wan3-video-generation-guide) · [Kling 4.0](https://kling.ai/document-api/api/video/4-0/text-to-video) and [4.0 Flash](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) (adapter update needed) |

For a fresh setup, pair the provider key with its [model ID in `.env`](docs/providers.md#text). If you used the walkthrough, [check your saved model](docs/providers.md#environment-variables) first. The dashboard’s text override currently affects localization only.

> **OpenAI narration.** [OpenAI plans to retire `gpt-4o-mini-tts` on January 6, 2027](https://developers.openai.com/api/docs/guides/text-to-speech). Its replacement, `gpt-realtime-2.1-mini`, requires the Realtime API. Configure another [narration provider](docs/providers.md#narration) for continued use with this release.

## Automation

**Manual approval is on by default.** You can keep creating locally or connect a channel for publishing, analytics and comments.

1. In [Google Cloud Console](https://console.cloud.google.com/), enable **YouTube Data API v3** and **YouTube Analytics API**. Create a **Desktop app** OAuth client. If your app is in testing, add the channel owner under **Google Auth Platform → Audience**.
2. Run `npm run walkthrough` and enter the client ID and secret when prompted. Sign in with the channel owner, then restart the app.
3. In **Readiness**, choose **Run verified check**. This checks text, narration, video assembly, channel access and upload metadata. Text and voice requests can incur charges. Paid image and video probes are separate opt-ins.
4. In **Review studio → Details**, check the facts and media rights, set the local publish time and privacy, then choose **Approve & schedule**.

The scheduler uses **server time**. It checks for new work at 06:00, processes the publishing queue every 15 minutes and collects analytics at 09:00. [Full schedule](docs/features.md#automation-schedule) includes comment sync, experiments, optimization, strategy reviews and maintenance.

**Pause automation** stops scheduled work for the selected channel. **Pause operator** only pauses its strategy. Additional channel workspaces start with automation paused.

**Recent activity** on Overview shows operator notifications. Set `NOTIFICATION_WEBHOOK_URL` to forward them to your own service. The [HTTP API](docs/api.md) supports workspace selection with `x-workspace-id` and live updates over Server-Sent Events at `/api/events`.

## CLI, MCP and Docker

### Command line

Run the [CLI](bin/cli.js) from the project root. The `create` commands use your configured providers.

```bash
node bin/cli.js recipes
node bin/cli.js create "Why Concorde retired" --recipe faceless-history
node bin/cli.js create --from-url https://github.com/darkzOGx/youtube-automation-agent
```

Check the result in **Pipeline**. The `--short` flag targets a 2–4 minute video. Use **Review studio → Shorts** to create vertical clips. For an existing production in the default workspace, use `node bin/cli.js export-pack <productionId>` or `node bin/cli.js receipt <productionId>`.

### MCP server

Connect the [stdio server](mcp/server.js) to an MCP client such as Claude Code, Cursor, Windsurf or Antigravity. Replace the path with the absolute path to your checkout.

```json
{
  "mcpServers": {
    "youtube-automation-agent": {
      "command": "node",
      "args": ["/absolute/path/to/youtube-automation-agent/mcp/server.js"]
    }
  }
}
```

Try *“List the channel recipes and add a video idea about pneumatic subways to the backlog.”* The server can also import URLs, prepare briefs, propose Shorts for existing productions and build export packs and receipts in the default workspace. See the [agent skill](skills/youtube-automation-agent/SKILL.md).

### Docker

With your provider settings in place, run `docker compose up -d --build`. The [image](Dockerfile) includes Chromium and FFmpeg. [Compose](docker-compose.yml) mounts `data/`, `config/`, `logs/` and `uploads/`. Its optional `local` profile adds [Ollama](docs/providers.md#local-generation). Check which environment variables Compose forwards before using custom models.

The [Render blueprint](render.yaml) persists `/app/data`. Plan separate persistence for OAuth configuration before redeploying.

## Docs

[Feature guide](docs/features.md) · [Provider setup](docs/providers.md) · [HTTP API](docs/api.md) · [Troubleshooting](docs/troubleshooting.md) · [Changelog](CHANGELOG.md) · [Notice](NOTICE.md) · [Security](SECURITY.md)

Default workspace files live in `data/videos/`, `data/shorts/`, `data/localizations/` and `data/exports/`. Additional channels have separate directories under `data/workspaces/`. [Anonymous milestone reporting](docs/features.md#activation-measurement-and-privacy) is off by default.

## Project structure

```
youtube-automation-agent/
├── agents/        pipeline agents: strategy, script, thumbnail, SEO, production, publishing, analytics
├── assets/        README screenshots, brand assets and demo artwork
├── bin/           command-line interface (bin/cli.js)
├── config/        credential files (only *.example.json is committed)
├── dashboard/     web dashboard served by index.js
├── database/      SQLite schema and access layer
├── docs/          feature guide, provider setup, HTTP API, troubleshooting
├── examples/      verified output from real productions
├── mcp/           MCP server for Claude Code, Cursor and other clients
├── routes/        HTTP routes for channel workspaces
├── schedules/     cron-based automation
├── scripts/       docs screenshots, brand assets, growth snapshots
├── skills/        agent skill for MCP clients
├── tests/         Playwright dashboard tests
├── utils/         AI, media, rendering, YouTube and channel services
├── index.js       Express server and agent startup
├── walkthrough.js guided setup (npm run walkthrough)
└── test.js        system test suite (npm test)
```

Generated videos, databases and logs are written to `data/` and `logs/`, which are git-ignored.

## Security

- **Secrets stay local.** Keys and OAuth tokens live in `.env` and `config/`, are git-ignored and are written owner-only. Only placeholders are committed.
- **Local by default.** The dashboard binds to `127.0.0.1`. If you expose it with `HOST=0.0.0.0`, set `API_KEY`; non-loopback mutating requests are refused without it.
- **Nothing publishes by surprise.** Manual approval is on, uploads default to `private`, and simulated output is blocked from approval and upload.
- **No telemetry by default.** Anonymous milestone reporting needs two explicit settings to turn on.

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). It also lists the dependency advisories that remain open and why.

## Known limitations

- **Provider costs.** Cloud text, narration, image and video providers can charge per request, including during the readiness check. Local slideshow rendering itself is free.
- **Kling 4.0 and 4.0 Flash** need an adapter update before they work.
- **OpenAI narration** relies on `gpt-4o-mini-tts`, which OpenAI plans to retire on January 6, 2027. Configure another [narration provider](docs/providers.md#narration).
- **The dashboard's text model override** currently affects localization only.
- **The scheduler uses server time**, not the channel's time zone.
- **Dubbed audio tracks** are rendered as separate MP4s; adding them as extra audio tracks on YouTube is a manual step in YouTube Studio.
- **Export packs** for TikTok, Instagram, X and LinkedIn are files you post yourself; there is no direct publishing to those platforms.
- **Render deployments** persist `/app/data` only; OAuth configuration needs separate persistence.
- **Open dependency advisories** remain in `sqlite3`'s install-time tooling, `node-cron` and the Google client libraries. See [SECURITY.md](SECURITY.md#dependency-audit-status).

## Roadmap

These items come from the known limitations and the upstream priorities. They are plans, not commitments.

- [ ] Migrate the scheduler to `node-cron` 4 to clear the remaining `uuid` advisory
- [ ] Update the Kling adapter for Kling 4.0 and 4.0 Flash
- [ ] Move OpenAI narration to a supported speech model before January 2027
- [ ] Schedule in the channel's time zone rather than server time
- [ ] Faster slideshow rendering and better template content (upstream priority)
- [ ] More verified community [examples](examples/README.md)

Suggest or vote on items in [issues](https://github.com/andrew3030-hack/youtube-automation-agent/issues).

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the project structure, provider extension points and PR rules, and the [code of conduct](CODE_OF_CONDUCT.md). Run the same checks as CI before opening a PR:

```bash
npm run lint
npm test
npm run test:dashboard
```

Use `npm run docs:screenshots` to refresh the [dashboard screenshots](assets/screenshots) and `npm run docs:brand` to refresh the demo GIF and social preview, both from the isolated demo. See the [artwork, icons and typography](assets/demo/README.md) or share a verified production in [examples](examples/README.md).

## Support

- **Bugs:** open a [bug report](https://github.com/andrew3030-hack/youtube-automation-agent/issues/new/choose). Include the `🔎 Capability check:` block that `npm start` prints.
- **Questions and setup help:** see [troubleshooting](docs/troubleshooting.md), then ask in [Discussions](https://github.com/andrew3030-hack/youtube-automation-agent/discussions).
- **Security issues:** follow [SECURITY.md](SECURITY.md). Do not file them publicly.

## Credits

YouTube Automation Agent was created by [@darkzOGx](https://github.com/darkzOGx) ([X](https://x.com/darkzOGx), [laderalabs.io](https://laderalabs.io)) and the [upstream contributors](https://github.com/darkzOGx/youtube-automation-agent/graphs/contributors). If the project saves you time, consider starring the [original repository](https://github.com/darkzOGx/youtube-automation-agent) too.

More from the original author: [darkzloop](https://github.com/darkzOGx/darkzloop) · [darkzBOX](https://github.com/darkzOGx/darkzBOX) · [open-sales-researcher](https://github.com/darkzOGx/open-sales-researcher) · [darkzseo](https://github.com/darkzOGx/darkzseo)

## License

MIT. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md). The original copyright notice is kept unchanged. Model and API acknowledgments are in the [providers guide](docs/providers.md#acknowledgments).

> This tool is for legitimate content creation. Comply with [YouTube's Terms of Service](https://www.youtube.com/t/terms) and Community Guidelines, and disclose synthetic media where YouTube requires it.
