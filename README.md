<p align="center">
  <img src="assets/banner.svg" alt="MiniMax H4 / Hailuo 4 API Starter Kit by BeatAPI" width="100%" />
</p>

# MiniMax H4 / Hailuo 4 API — Python, Node.js, TypeScript & cURL Client (by BeatAPI)

[![CI](https://github.com/BeatAPI/minimax-h4-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/minimax-h4-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/minimax-h4-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/minimax-h4-api/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/minimax-h3-api)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/minimax-h4-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** MiniMax has not announced a public Hailuo / MiniMax H4 video API yet. This repository ships ready-to-run BeatAPI integrations targeting live **MiniMax H3** (`minimax-h3`), **MiniMax H3 Normal** (`minimax-h3-normal`), **MiniMax H3 Fast** (`minimax-h3-fast`), and **MiniMax H3 Max** (`minimax-h3-max`), with `BEATAPI_MODEL` overridable on Day 0.

Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter kit plus a local USD cost estimator for calling **MiniMax H4 / Hailuo 4** (`minimax-h3`) through BeatAPI's unified REST gateway (`POST https://api.beatapi.io/v1/videos/tasks`).

- **Live Model Page & Playground:** [beatapi.io/minimax-h3-api](https://beatapi.io/minimax-h3-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Python / Node.js / TypeScript / cURL App"] --> B["BeatAPI MiniMax H4 Starter Client"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=minimax-h3"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Included Files & Examples

- [`python/client.py`](python/client.py) — Reusable zero-dependency Python 3 client (`create_task`, `wait_for_task`).
- [`examples/text_to_video.py`](examples/text_to_video.py) — Text-to-video generation + polling.
- [`examples/image_to_video.py`](examples/image_to_video.py) — Animate a first frame into video.
- [`examples/reference_to_video.py`](examples/reference_to_video.py) — Reference-guided video generation.
- [`node/quickstart.mjs`](node/quickstart.mjs) & [`node/poll.mjs`](node/poll.mjs) — Zero-dependency Node.js 20+ ESM scripts.
- [`typescript/client.ts`](typescript/client.ts) — Strictly typed zero-dependency TypeScript client for Next.js, Express, and Workers.
- [`examples/webhook_handler.mjs`](examples/webhook_handler.mjs) — Production webhook receiver for `callback_url` async delivery.
- [`curl/examples.sh`](curl/examples.sh) — Direct REST cURL commands with `Idempotency-Key`.
- [`scripts/estimate-cost.mjs`](scripts/estimate-cost.mjs) — Offline USD cost estimator (no API key needed).

## Why Use BeatAPI for MiniMax H4?

| Capability | BeatAPI (`minimax-h3`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 480p (minimax-h3): **$0.02**/s · 768p (minimax-h3): **$0.03**/s · 1080p (minimax-h3): **$0.047**/s | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Ultra-low per-second pricing starting at $0.02/s (480p) and $0.05/s (2K) with zero subscription lock-in | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks video, image, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p (minimax-h3)` | **$0.02** / second | $0.16 per 8s clip |
| `768p (minimax-h3)` | **$0.03** / second | $0.24 per 8s clip |
| `1080p (minimax-h3)` | **$0.047** / second | $0.376 per 8s clip |
| `2K (minimax-h3)` | **$0.05** / second | $0.40 per 8s clip (up to 15s) |

## Quick Start

```bash
git clone https://github.com/BeatAPI/minimax-h4-api.git
cd minimax-h4-api
cp .env.example .env
export BEATAPI_API_KEY=sk-your-beatapi-key

# 1. Estimate exact USD cost locally (zero API key needed)
node scripts/estimate-cost.mjs 10

# 2. Run zero-dependency Node.js 20+ example
node node/quickstart.mjs

# 3. Or run zero-dependency Python 3 examples
python3 examples/text_to_video.py
```

## Inline Examples

### Python 3 (Zero External Packages)

```python
from python.client import create_task, wait_for_task

task = create_task({
    "model": "minimax-h3",
    "prompt": "Golden-hour drone shot sweeping over emerald coastal cliffs, natural ocean waves.",
    "duration": 5,
    "resolution": "768p",
    "aspect_ratio": "16:9",
})
result = wait_for_task(task["id"])
print(result["output"]["url"])
```

### cURL (Create & Poll)

```bash
# Submit task
curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "minimax-h3",
    "prompt": "Tracking shot through a sunlit bamboo grove, crisp wind audio.",
    "duration": 5,
    "resolution": "768p",
    "aspect_ratio": "16:9"
  }'

# Poll result
curl -sS "https://api.beatapi.io/v1/tasks/TASK_ID" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Request Parameters & Switching Models

| Parameter | Type | Live Values / Limits | Notes |
| --- | --- | --- | --- |
| `model` | `string` | `minimax-h3`, `minimax-h3-normal`, `minimax-h3-fast`, `minimax-h3-max` | Defaults to `minimax-h3`; override via `BEATAPI_MODEL`. |
| `prompt` | `string` | 1–5,000 chars | Scene, camera motion, lighting, and sound direction. |
| `duration` | `integer` | 4–30 seconds | Whole seconds billed only on succeeded tasks. |
| `resolution` | `string` | `480p`, `768p`, `1080p`, `2K` | Controls per-second pricing tier. |
| `aspect_ratio` | `string` | `16:9`, `9:16`, `1:1`, `4:3`, `3:4`, `21:9`, `adaptive` | Optional framing override. |
| `images` | `string[]` | Up to 2 HTTPS URLs | First frame (and optional last frame) for image-to-video. |
| `reference_images` / `reference_videos` / `reference_audios` | `string[]` | Up to 9 img · 3 vid · 3 aud | Cite in prompt as `@image1, @video1, @audio1`. |

To switch models—including moving to a new release on Day 0 without touching code—override `BEATAPI_MODEL`:

```bash
BEATAPI_MODEL=minimax-h3-normal python3 examples/text_to_video.py
```

## Production Prompt & Workflow Cookbook (MiniMax H3 / H4 Watchlist)

Live `minimax-h3` is BeatAPI's **highest-margin high-volume video engine**, starting at **$0.02/sec (480p)** and scaling to native **2K ($0.05/sec)**:

### Recipe 1: Ultra-Low-Cost Social & Ad Variant Scaling
- Generate 10 distinct 8-second creative hooks at 768p (**$0.24 each / $2.40 total**):
  > *"Fast-paced tabletop commercial shot of sparkling yuzu tonic pouring over crystal ice cubes in sunlit glassware, crisp fizz and upbeat motion blur."*

### Recipe 2: Native 2K Hero Shots (15s Ceiling)
- Keep `duration <= 15` when selecting `resolution: "2K"` (**$0.05/sec**, `$0.40` per 8s clip):
  > *"Aerial twilight orbit around a glass Nordic cabin glowing warmly amidst snow-covered pines, subtle aurora shimmer overhead, 2K sharp micro-detail."*

### Recipe 3: Tiered Model Selection Across the H3 Family
- `minimax-h3-fast`: fastest turnaround for interactive apps & chatbots.
- `minimax-h3` / `minimax-h3-normal`: balanced daily production default.
- `minimax-h3-max`: highest cinematic detail for flagship brand deliverables.

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/videos/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `minimax-h3` (selectable live models: `minimax-h3`, `minimax-h3-normal`, `minimax-h3-fast`, `minimax-h3-max`)
- 480p, 768p, and 1080p support up to 30 seconds; 2K outputs support up to 15 seconds.
- Multimodal reference ceiling: up to 9 images + 3 videos + 3 audio files (`@image1`, `@video1`, `@audio1`).
- Audio references must be paired with at least one visual reference.
- Switch between `minimax-h3`, `minimax-h3-fast`, and `minimax-h3-max` via a single `model` parameter.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is MiniMax H4 / Hailuo 4 officially released yet?
No. MiniMax (Hailuo AI) has not launched a confirmed public `minimax-h4` API endpoint yet. Rather than shipping fake placeholders, this API starter kit runs today against BeatAPI’s live **`minimax-h3`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run MiniMax H4 via BeatAPI?
Live MiniMax H3 on BeatAPI: 480p $0.02/s ($0.16/8s) · 768p $0.03/s ($0.24/8s) · 1080p $0.047/s ($0.38/8s) · 2K $0.05/s ($0.40/8s). There is no monthly seat subscription—you only pay for succeeded output seconds.

### 3. How do I switch models when a new MiniMax H4 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your API starter kit). Because BeatAPI normalizes `POST /v1/videos/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support reference images, videos, audio, and watermark-free output?
Yes. Live `minimax-h3` accepts up to **9 reference images**, **3 reference videos**, and **3 audio files** (@image1, @video1, @audio1) with resolutions up to **2K** and clean watermark-free MP4 output.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Do I need to install third-party SDKs to run the Python, Node.js, or TypeScript examples?
No. The Python 3 scripts (`urllib.request`), Node.js 20+ scripts (native `fetch`), and strict TypeScript client all use zero external runtime packages, so you can clone the repo and integrate immediately.

## Running Tests

```bash
python3 -m unittest discover -s tests -v
node --test tests/test_estimator.mjs
bash -n curl/examples.sh
```

## Related BeatAPI Projects

- **MiniMax H3 API Pricing & Provider Comparison:** [beatapi.io/blog/minimax-h3-api-pricing](https://beatapi.io/blog/minimax-h3-api-pricing)
- **MiniMax H3 Multimodal Reference Tutorial:** [beatapi.io/blog/minimax-h3-multimodal-reference-tutorial](https://beatapi.io/blog/minimax-h3-multimodal-reference-tutorial)
- **MiniMax H3 Prompt Guide:** [beatapi.io/blog/minimax-h3-prompt-guide](https://beatapi.io/blog/minimax-h3-prompt-guide)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/minimax-h3-api](https://beatapi.io/minimax-h3-api)
- **MiniMax H3 Max API:** [beatapi.io/minimax-h3-max-api](https://beatapi.io/minimax-h3-max-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/minimax-h4-mcp](https://github.com/BeatAPI/minimax-h4-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/minimax-h4-comfyui](https://github.com/BeatAPI/minimax-h4-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-minimax-h4](https://github.com/BeatAPI/n8n-nodes-minimax-h4)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
