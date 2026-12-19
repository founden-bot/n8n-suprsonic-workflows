# Official Suprsonic Make.com Scenario Blueprints

Ready-to-import Make.com scenario blueprints built for the **Official Approved Suprsonic Make.com App** (approved across all Make EU and US zones). Search **Suprsonic** inside Make's scenario builder to run Google Search, JS-rendered scraping, company enrichment, work email finder & verifier, or call any of our 26 `/v1/*` endpoints via **Make an API call** on one API key.

## Blueprints

| Blueprint | What it automates | Endpoints |
|---|---|---|
| `03_video_download_srt_subtitles.json` | YouTube, TikTok & Reels Video Download (MP3/MP4) + Timed SRT Subtitles | `/v1/video/download`, `/v1/audio/subtitle` |
| `04_google_maps_leads_enrich_verify.json` | Google Maps Local Business Scraper + Company & Work Email Verification | `/v1/google-maps`, `/v1/companies/find`, `/v1/emails/verify` |
| `05_competitor_pricing_screenshot_monitor.json` | Scheduled Competitor Pricing Markdown + Full-Page Screenshot Monitor | `/v1/scrape`, `/v1/screenshot` |
| `google-maps-lead-enrichment.json` | Google Maps Lead Enrichment Pipeline | `/v1/google-maps`, `/v1/companies/find` |
| `competitor-pricing-monitor.json` | Competitor Pricing & Policy Change Monitor | `/v1/search`, `/v1/scrape` |
| `audio-youtube-transcription-to-crm.json` | Audio / YouTube Transcription to CRM Notes | `/v1/audio/transcribe` |
| `daily-voice-briefing-and-image.json` | Daily AI Voice Briefing (TTS) & Image Generation | `/v1/audio/tts`, `/v1/images/generate` |

## Quickstart

1. Create a free API key at [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key?utm_source=github&utm_medium=make-blueprints) (25 free credits on email confirmation, no card required).
2. In Make.com: **Scenarios > Create a new scenario > More (...) > Import Blueprint** and upload any JSON file above.
3. Add your Suprsonic connection once with your `omk_` key.
4. For recurring Make schedules, buy a one-time non-expiring credit pack with no subscription:
   - **Starter Pack ($9 once)**: 500 non-expiring credits -> [suprsonic.ai/get-api-key?buy_pack=starter_500](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=github&utm_medium=make-blueprints)
   - **Builder Pack ($25) & Pro Plan ($29/mo)**: [suprsonic.ai/plans](https://suprsonic.ai/plans?utm_source=github&utm_medium=make-blueprints)

## Full Playbooks & Ecosystems

- **Make.com 1-Click Blueprints & Docs**: [suprsonic.ai/integrations/make](https://suprsonic.ai/integrations/make)
- **Official n8n Verified Community Node (`n8n-nodes-suprsonic`)**: [suprsonic.ai/integrations/n8n](https://suprsonic.ai/integrations/n8n)
- **12 Official Apify Store Actors**: [suprsonic.ai/integrations/apify](https://suprsonic.ai/integrations/apify)
- **Hosted & Keyless x402/MPP MCP Server**: `POST https://suprsonic.ai/v1/mcp` or keyless `POST https://suprsonic.ai/api/pay/mcp` -> [suprsonic.ai/mcp](https://suprsonic.ai/mcp)
