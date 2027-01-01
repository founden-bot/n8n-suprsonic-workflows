# n8n Suprsonic Workflows

Production-ready, importable **n8n JSON workflow templates** powered by a single `SUPRSONIC_API_KEY` (and compatible with the approved **n8n Verified Community Node** [`n8n-nodes-suprsonic`](https://www.npmjs.com/package/n8n-nodes-suprsonic) (n8n Cloud + self-hosted) or standard n8n HTTP Request nodes).

## Export existing captions in a batch

Paste TikTok post links and YouTube video links to download a ZIP of timed SRT files. Each recording gets a row in `index.json`. Check it for the original language, whether the captions were automatic, the filename or the reason a file is missing. This workflow reads the available caption track without downloading the audio or starting transcription.

**[Download the workflow JSON](https://raw.githubusercontent.com/founden-bot/n8n-suprsonic-workflows/main/workflows/batch-video-subtitles.json)** or copy its address into **Import from URL** in n8n.

1. An instance owner or admin can [install the verified Suprsonic node](https://docs.n8n.io/integrations/community-nodes/installation-and-management/install-verified-community-nodes). Tested on self-hosted n8n 2.50.23 with `n8n-nodes-suprsonic` 0.3.4.
2. In **Read existing captions**, create a Suprsonic API credential with [your key](https://suprsonic.ai/get-api-key?utm_source=n8n&utm_medium=workflow&utm_campaign=caption_zip). Keep the key in n8n credentials.
3. In **Paste recording links**, enter public recordings you have permission to use, one per line or separated by commas. Use full TikTok post links. For YouTube, use a watch, youtu.be, Shorts, live or embed link. The workflow rejects unsupported links and batches over `credit_limit` before making requests. The example limit is 10 credits per run.
4. Execute manually and download the binary file from **Download subtitle ZIP**. Review the words, especially on automatic tracks. If a platform withheld a track or another request failed, inspect the caption node and rerun just the URLs in `retry.txt`. The file appears only when requests fail. A recording without captions or with invalid timing or text is listed in the index.

**Example run.** Four links included one duplicate. Two available tracks produced 43 and 6 subtitle cues. The third recording had no captions. The whole batch used two Suprsonic credits. Allow up to one credit per distinct recording per run. Repeating a successful lookup can use credits again.

[View the workflow in the n8n editor](workflows/batch-video-subtitles.png)

## Included Workflows (Import Directly in n8n)
1. `workflows/01_maps_lead_enrichment_verify.json` - Google Maps discovery -> fast site scrape -> Site-Intel tech stack -> Email verification.
2. `workflows/02_competitor_serp_monitor.json` - Scheduled Google SERP tracking + markdown page extraction + structured diff webhook.
3. `workflows/03_voice_caller_enrichment.json` - Inbound webhook caller domain lookup -> company enrichment -> TTS spoken briefing.
4. `workflows/04_ai_agent_mcp_tools.json` - n8n AI Agent node wired to Suprsonic remote MCP (`https://suprsonic.ai/v1/mcp`, Streamable HTTP). Attach your chat model to the agent.
5. `workflows/05_video_download_transcribe_subtitles.json` - YouTube/TikTok/Facebook video audio extraction (`/v1/video/download`, waits for long videos) -> timed SRT subtitles (`/v1/subtitles/generate`).
6. `workflows/06_video_ad_creative_breakdown.json` - Competitor TikTok/Instagram Reels/YouTube/Facebook video ad URL -> structured hook, script, CTA, pacing & scene-by-scene storyboard (`n8n-nodes-suprsonic` 0.3.4 `Break Down Video Ad`).
7. `workflows/07_video_clip_cutter_and_subtitles.json` - Frame-accurate MP4 video clip cutting (`start_seconds`/`end_seconds`, up to 180s) + timed SRT subtitles in parallel (`n8n-nodes-suprsonic` 0.3.4).
8. `workflows/08_invoice_pdf_ocr_to_sheet.json` - Parse PDF/image invoices into structured line items.
9. `workflows/09_background_removal_ecommerce_batch.json` - Batch product background removal.
10. `workflows/10_b2b_people_and_company_enrichment_crm.json` - B2B people and company enrichment into CRM.
11. `workflows/11_deep_research_digest_slack.json` - Deep web research digest to Slack.
12. `workflows/12_domain_availability_brand_monitor.json` - Domain availability and brand monitor.
13. `workflows/13_q1_voice_podcast_narrator_tts_and_captions.json` - YouTube/podcast URL -> Whisper transcription with speaker diarization + 15-second highlight clip + Voice TTS narration on one Suprsonic API key (`n8n-nodes-suprsonic` v0.3.4).
14. `workflows/14_q1_serpapi_tavily_firecrawl_unified_research.json` - Unified Tavily search ($3/1k) + Firecrawl Markdown scrape ($1.50/1k) drop-in pipeline on one Suprsonic API key (pairs with Python `suprsonic==0.3.27`).
15. `workflows/youtube-tiktok-video-to-s3-clip-pipeline.json` - Direct YouTube/TikTok download and clip pipeline to S3/R2 without filling n8n worker disk.

With the [`n8n-nodes-suprsonic`](https://www.npmjs.com/package/n8n-nodes-suprsonic) node from version 0.2.0 on, one step downloads the video and puts the file on the item: [save a video to Google Drive](https://github.com/founden-bot/n8n-nodes-suprsonic/blob/main/examples/video-to-google-drive.json), or [every new video of a YouTube channel](https://github.com/founden-bot/n8n-nodes-suprsonic/blob/main/examples/new-channel-videos-to-google-drive.json).

## A YouTube video in n8n, four ways
Each workflow in [`youtube/`](youtube) runs in today's n8n in [our test](.github/workflows/youtube.yml). What arrived on a cloud server, and when to take which: [yt-dlp in n8n: Download a YouTube Video](https://suprsonic.ai/articles/n8n-yt-dlp-download-youtube-video).

- `youtube/with-the-suprsonic-node.json`: one step, on n8n Cloud and self-hosted.
- `youtube/with-an-api.json`: the same with n8n's own HTTP Request nodes.
- `youtube/with-yt-dlp-beside-n8n.json` and `youtube/compose.yaml`: yt-dlp in a container beside your n8n.
- `youtube/with-yt-dlp-inside-n8n.json` and `youtube/Dockerfile`: yt-dlp inside your own n8n, for an n8n at home.

## Quick Start
1. Create an API key (25 free credits on email verification, no card required; then [$9 Starter Pack for 500 credits valid for 12 months](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=n8n&utm_medium=workflows&utm_campaign=readme)) at [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key?utm_source=n8n&utm_medium=workflows&utm_campaign=readme).
2. For HTTP Request workflows, create a Header Auth credential (`Authorization: Bearer YOUR_SUPRSONIC_API_KEY`).
3. Import any JSON file from `workflows/` via **Workflows -> Import from File**.

## Cost Comparison: 1 Suprsonic Key vs 7 Separate Vendors

| Capability | Suprsonic Rate | Typical Separate Vendor | Savings |
|---|---|---|---|
| Fast HTML Scrape (`/v1/scrape`, `mode: "fast"`) | **$1.00 / 1,000** | Separate scraping API | No monthly minimum |
| Headless JS Scrape (`/v1/scrape`, `mode: "js"`) | **$5.00 / 1,000** | Separate scraping API | No monthly minimum |
| Google SERP (`/v1/search`, `mode: "serp"`) | **$3.00 / 1,000** | SerpAPI ($15.00 / 1,000 on its Developer plan, 5,000 a month) | **80% less at that volume** |
| Google Maps (`/v1/search`, `vertical: "maps"`) | **$6.00 / 1,000** | Separate maps data API | Same key and balance |
| Site Tech-Stack Intel (`/v1/sites/intel`) | **$2.00 / 1,000** | BuiltWith ($14.90 / 1,000 on API Starter, 10,000 a month) | **86.6% less at that volume** |
| Email Verification (`/v1/emails/verify`) | **$6.00 / 1,000** | Separate email verifier | Failed checks cost $0 |
| Company Enrichment (`/v1/companies/find`) | **$10.00 / 1,000** | People Data Labs ($100.00 / 1,000 on its Pro plan, 1,000 a month) | **90% less at that volume** |

Prices compared are each vendor's own published price on the plan named, at the monthly volume that plan includes (read 8 Dec 2026); their larger plans cost less per 1,000. Suprsonic is not affiliated with or endorsed by the vendors named here; their names are trademarks of their owners.

### Prepaid Credit Packs (No Recurring Seat Fees, Valid for 12 Months)
- **Free to start:** 25 free credits on signup at [suprsonic.ai/app/api](https://suprsonic.ai/app/api) (no card required)
- **Pro Pack ($99 one-time):** 9,000 credits (+10% bonus) at [suprsonic.ai/plans?buy_pack=pro_99](https://suprsonic.ai/plans?buy_pack=pro_99)
- **Growth Pack ($250 one-time):** 23,000 credits (+15% bonus) at [suprsonic.ai/plans?buy_pack=volume_250](https://suprsonic.ai/plans?buy_pack=volume_250)
- **OpenAPI 3.1 Spec:** [suprsonic.ai/v1/openapi.json](https://suprsonic.ai/v1/openapi.json) | **Remote MCP:** `https://suprsonic.ai/v1/mcp` | **llms.txt:** [suprsonic.ai/llms.txt](https://suprsonic.ai/llms.txt)



## Cross-Platform Automation Connectors & Blueprints

- **n8n Multimodal Templates:** [`multimodal-workflows/`](multimodal-workflows/) (transcription, TTS, AI images, deep research)
- **Official Make.com App & 5 Scenario Blueprints:** [`make-blueprints/`](make-blueprints/) (official approved Make app live in every Make zone, including `03_video_download_srt_subtitles.json` and `04_google_maps_leads_company_enrichment.json`; 1-click downloads at [suprsonic.ai/integrations/make](https://suprsonic.ai/integrations/make))
- **Keyless Pay-Per-Call (x402 USDC & Stripe MPP):** [suprsonic.ai/pay-per-call](https://suprsonic.ai/pay-per-call) (28 live endpoints from $0.01 to $0.18/call with no account or API key)
- **11 Official Agent Skills (Claude Code, Cursor & Codex):** [`founden-bot/suprsonic-skills`](https://github.com/founden-bot/suprsonic-skills)
- **New n8n Blueprints:** [`08_invoice_pdf_ocr_to_sheet.json`](workflows/08_invoice_pdf_ocr_to_sheet.json) and [`09_background_removal_ecommerce_batch.json`](workflows/09_background_removal_ecommerce_batch.json)
| `workflows/10_b2b_people_and_company_enrichment_crm.json` | Chain People Enrichment + Company Enrichment + Work Email Finder into CRM | [suprsonic.ai/people-enrichment](https://suprsonic.ai/people-enrichment) |
| `workflows/11_deep_research_digest_slack.json` | Run cited multi-source Deep Research reports on demand | [suprsonic.ai/deep-research](https://suprsonic.ai/deep-research) |
| `workflows/12_domain_availability_brand_monitor.json` | Bulk domain availability & live pricing check for up to 50 domains | [suprsonic.ai/domain-checker](https://suprsonic.ai/domain-checker) |
- **Free Interactive Data, Media & OCR Tools:** [Email Verifier](https://suprsonic.ai/email-verifier), [Work Email Finder](https://suprsonic.ai/email-finder), [Phone Validator](https://suprsonic.ai/phone-validator), [Google Maps Scraper](https://suprsonic.ai/google-maps-scraper), [Company Enrichment](https://suprsonic.ai/company-enrichment), [Invoice OCR Parser](https://suprsonic.ai/invoice-parser), [Background Remover](https://suprsonic.ai/background-remover), [File Converter](https://suprsonic.ai/file-converter), [JSON Extractor](https://suprsonic.ai/json-extractor), [Website Screenshot](https://suprsonic.ai/website-screenshot), [Audio Transcriber](https://suprsonic.ai/audio-transcriber), [TikTok Downloader](https://suprsonic.ai/tiktok-video-downloader)
- **Free Interactive Video Tools:** [Video Clipper](https://suprsonic.ai/video-clipper), [SRT/VTT Subtitle Generator](https://suprsonic.ai/subtitle-generator), [Video to Frames](https://suprsonic.ai/video-to-frames), [Ad Creative Breakdown](https://suprsonic.ai/ad-breakdown), [Facebook Video Downloader](https://suprsonic.ai/facebook-video-downloader)
- **Zapier Blueprints:** [`zapier-blueprints/`](zapier-blueprints/) (wired to [Zapier app `251096`](https://zapier.com/developer/public-invite/251096/1f7e6e2cc71cabf687160da20aff544d/))
- **Pipedream Components:** [`pipedream-components/`](pipedream-components/) (`suprsonic.app.mjs` + 6 actions)
- **Activepieces Community Piece:** [`activepieces-suprsonic/`](activepieces-suprsonic/) (`@suprsonic/piece-suprsonic`, 7 actions)
- **FlowiseAI Custom Tools:** [`flowise-tools/`](flowise-tools/) (6 importable JSON tools)
- **Kestra YAML Flows:** [`kestra-flows/`](kestra-flows/) (research+TTS & B2B enrichment)
- **Windmill Scripts:** [`windmill-scripts/`](windmill-scripts/) (Python runnable toolkit)

## Suprsonic API Key & Prepaid Stripe Credit Packs

Start with **25 free credits (no card required)** at [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key?utm_source=github&utm_medium=automation_hub&utm_campaign=integration).
Failed calls bill **$0**, and prepaid one-time Stripe credit packs are **valid for 12 months** (automatic invoice PDF included):

- [**Pro Pack ($99)** -- 9,000 credits (+10% bonus)](https://suprsonic.ai/get-api-key?buy_pack=pro_99&utm_source=github&utm_medium=automation_hub&utm_campaign=integration)
- [**Growth Pack ($250)** -- 23,000 credits (+15% bonus)](https://suprsonic.ai/get-api-key?buy_pack=volume_250&utm_source=github&utm_medium=automation_hub&utm_campaign=integration)
- [**Scale Pack ($1,000)** -- 96,000 credits (+20% bonus)](https://suprsonic.ai/get-api-key?buy_pack=volume_1000&utm_source=github&utm_medium=automation_hub&utm_campaign=integration)
- [**Builder Pack ($25)** -- 2,000 credits](https://suprsonic.ai/get-api-key?buy_pack=builder_2000&utm_source=github&utm_medium=automation_hub&utm_campaign=integration) | [**$50 Pack** -- 4,500 credits (+5% bonus)](https://suprsonic.ai/get-api-key?buy_pack=pro_50&utm_source=github&utm_medium=automation_hub&utm_campaign=integration)
- [Prepaid $25-$2,500 dollar balances & all plans](https://suprsonic.ai/plans?utm_source=github&utm_medium=automation_hub&utm_campaign=integration) | [Hosted Remote MCP (`https://suprsonic.ai/v1/mcp`)](https://suprsonic.ai/mcp?utm_source=github&utm_medium=automation_hub&utm_campaign=integration)

## Keyless Pay-Per-Call for Autonomous Agents (x402 & Stripe MPP)

Prefer zero signup and zero API keys for autonomous agents? All 26 Suprsonic capabilities (Google Search & Maps, JS web scrape, screenshots, B2B email/company enrichment, PDF/invoice extraction, TTS, transcription, images, background removal, and code execution) also accept instant per-call USDC payments at `$0.01-$0.09/call` over **x402 v2 (Base USDC, Coinbase CDP Bazaar)** and **Stripe MPP (Tempo USDC.e)** with settle-after-call protection (failed upstream calls are never settled):

```bash
npx mppx https://suprsonic.ai/api/pay/search -X POST -H "Content-Type: application/json" \
  -d '{"query": "latest AI agent frameworks", "mode": "serp"}'
```

Docs & machine discovery: [suprsonic.ai/pay-per-call](https://suprsonic.ai/pay-per-call) | [OpenAPI](https://suprsonic.ai/openapi.json) | [.well-known/x402](https://suprsonic.ai/.well-known/x402) | [llms.txt](https://suprsonic.ai/llms.txt)

New media pay-per-call routes live alongside search/scrape: `POST https://suprsonic.ai/api/pay/video-download` ($0.08), `POST https://suprsonic.ai/api/pay/subtitle` ($0.04), and `POST https://suprsonic.ai/api/pay/stt` ($0.03): wait-free via x402 (Base USDC) or Stripe MPP (Tempo USDC.e).

## Official Make.com App, A2A v0.3 & Starter Pack

- **Official Make.com App (Approved & Live):** Connect Suprsonic directly inside Make (6 native modules including universal API call across all 26 `/v1/*` routes). Setup guide: https://suprsonic.ai/integrations/make
- **A2A v0.3 Agent Card & JSON-RPC Endpoint:** Machine-readable agent card at `https://suprsonic.ai/.well-known/agent-card.json` and live A2A JSON-RPC endpoint at `https://suprsonic.ai/a2a` (Grade A conformance).
- **Quickstart Pricing:** Start free with 25 credits at https://suprsonic.ai/get-api-key, grab a $9 Starter Pack (500 credits, valid for 12 months) at https://suprsonic.ai/app/api?buy_pack=starter_500, or call all 26 endpoints keyless over x402 / Stripe MPP at https://suprsonic.ai/pay-per-call.

- **Remote MCP Server**: `https://suprsonic.ai/v1/mcp` (OAuth 2.1 / API key; Official MCP Registry: `ai.suprsonic/mcp`).
- **Keyless x402 / MPP MCP Server**: `POST https://suprsonic.ai/api/pay/mcp` (no signup or API key; `initialize` & `tools/list` free, unpaid `tools/call` returns HTTP 402 Base USDC / Tempo USDC.e).

## Independent 2026 API Benchmarks (Live Production Telemetry)

First-hand latency, completion rate, and cost-per-1,000 comparisons of Suprsonic alongside specialist APIs (updated December 2026):

- [Best Video Download APIs in 2026: YouTube, TikTok, X](https://suprsonic.ai/articles/best-video-download-apis-2026) ([API page](https://suprsonic.ai/apis/video-download))
- [How to Download YouTube, TikTok, Instagram, and Facebook Videos with an API (2026 Guide)](https://suprsonic.ai/articles/how-to-download-youtube-tiktok-facebook-videos-api-2026)
- [How to Scrape JavaScript & Anti-Bot Websites to Markdown (2026 Guide)](https://suprsonic.ai/articles/how-to-scrape-javascript-websites-to-markdown-api-2026)
- [How to Verify Emails in Real Time & Bulk with a Pay-As-You-Go API (2026 Guide)](https://suprsonic.ai/articles/how-to-verify-emails-with-pay-as-you-go-api-2026)
- [How to Search Google SERPs, News & Maps Places with a Pay-As-You-Go API (2026 Guide)](https://suprsonic.ai/articles/how-to-search-google-serps-and-maps-with-api-2026)
- [Best Pay-As-You-Go Email Verification APIs (2026)](https://suprsonic.ai/articles/best-pay-as-you-go-email-verification-apis-2026) (99.0% completion across 24,402 calls, $6/1K prepaid, [API page](https://suprsonic.ai/apis/email-verify))
- [Top 10 Screenshot APIs for AI Agents (2026)](https://suprsonic.ai/articles/top-10-screenshot-apis-for-ai-agents-2026) (96.8% completion, p50 4.9 s stealth failover, [API page](https://suprsonic.ai/apis/screenshot))
- [Best Unified APIs for AI Agents in 2026 (One Key)](https://suprsonic.ai/articles/best-unified-apis-for-ai-agents-in-2026-one-key) (26 APIs + Hosted MCP + keyless x402)
- [Best Web Search APIs for AI Agents (2026)](https://suprsonic.ai/articles/best-web-search-apis-for-ai-agents-2026) ($3/1K Google SERP, 99.7% completion, [API page](https://suprsonic.ai/apis/search))
- [Top 10 Scraping APIs for AI Agents (2026)](https://suprsonic.ai/articles/top-10-scraping-apis-for-ai-agents-2026) ($1/1K Fast, $5/1K Standard JS, [API page](https://suprsonic.ai/apis/scrape))

## Try Live (Zero Login), Hosted MCP & Pricing

- **Zero-login browser playground:** [suprsonic.ai/playground](https://suprsonic.ai/playground?utm_source=github&utm_medium=n8n-suprsonic-workflows)
- **Hosted Streamable HTTP MCP (all 29 tools):** `https://suprsonic.ai/v1/mcp` or focused servers `/v1/mcp/web`, `/v1/mcp/enrich`, `/v1/mcp/voice`, `/v1/mcp/video`
- **9-Framework AI Agent Starter Cookbook:** [github.com/founden-bot/suprsonic-mcp-cookbook](https://github.com/founden-bot/suprsonic-mcp-cookbook)
- **Pricing ($0 on failed calls):** 25 free credits on email confirmation (no card) at [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key?utm_source=github&utm_medium=n8n-suprsonic-workflows), prepaid packs (valid for 12 months) from [$9 Starter Pack (500 credits)](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=github&utm_medium=n8n-suprsonic-workflows), Pro $29/mo (7-day / 300-credit free trial) at [suprsonic.ai/plans](https://suprsonic.ai/plans), or [$290 Pro Annual Pass (24,000 credits)](https://suprsonic.ai/get-api-key?buy_pack=annual_pro_290&utm_source=github&utm_medium=n8n-suprsonic-workflows).

## Video Download, Frame-Accurate Clipping (50 Clips / 3 Credits) & Direct S3/R2 Upload

Import [`workflows/youtube-tiktok-video-to-s3-clip-pipeline.json`](workflows/youtube-tiktok-video-to-s3-clip-pipeline.json) into n8n Cloud or self-hosted n8n to download public YouTube, TikTok, Instagram Reels, Facebook, or X videos as MP4/MP3/M4A without cloud IP bot blocks:

- Pass optional `start_seconds` and `end_seconds` (up to 180s) for frame-accurate clips (**up to 50 clips from one video in 24h cost 3 credits once**).
- Pass optional `upload_url` (any S3, Cloudflare R2, GCS, or Backblaze B2 presigned PUT URL) so finished media lands straight in your bucket with zero n8n disk or egress.
- Start with **25 free credits** (no card): [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key?utm_source=n8n&utm_medium=github&utm_campaign=video-s3-clip). Prepaid packs (valid 12 months): [$9 Starter Pack (500 cr)](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=n8n&utm_medium=github&utm_campaign=video-s3-clip), [$25 Builder Pack (2,000 cr)](https://suprsonic.ai/get-api-key?buy_pack=builder_2000&utm_source=n8n&utm_medium=github&utm_campaign=video-s3-clip), or [Pro $29/mo (2,000 cr/mo, 7-day trial)](https://suprsonic.ai/plans?plan=pro&utm_source=n8n&utm_medium=github&utm_campaign=video-s3-clip).
