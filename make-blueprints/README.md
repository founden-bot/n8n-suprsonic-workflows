# Official Suprsonic Make.com Scenario Blueprints

Ready-to-import Make.com scenario blueprints built for the **Official Approved Suprsonic Make.com App** (approved across all Make EU and US zones). Search **Suprsonic** inside Make's scenario builder to run Google Search, JS-rendered scraping, company enrichment, work email finder & verifier, or call any of our 26 `/v1/*` endpoints via **Make an API call** on one API key.

## Blueprints

| Blueprint | What it automates | Endpoints |
|---|---|---|
| `01_lead_enrichment_email_verify.json` | Company data, a work email and its deliverability for one lead | `/v1/companies/find`, `/v1/emails/find`, `/v1/emails/verify` |
| `02_search_and_scrape_markdown.json` | Google search, then the top result as clean Markdown | `/v1/search`, `/v1/scrape` |
| `03_video_download_srt_subtitles.json` | A YouTube, TikTok or Reels video as MP3 or MP4, with timed SRT subtitles | `/v1/video/download`, `/v1/subtitles/generate` |
| `04_google_maps_leads_company_enrichment.json` | Local businesses from Google Maps, and the top one's company data | `/v1/search`, `/v1/companies/find` |
| `05_competitor_pricing_screenshot_monitor.json` | A competitor's pricing page as Markdown and as a screenshot, on a schedule | `/v1/scrape`, `/v1/screenshots/capture` |

In `03`, paste your API key into the two HTTP modules (Make's own "Make an API call" step stops waiting after 40 seconds, and a longer video takes more), and pick your Suprsonic connection in the last one.

## Quickstart

1. Create a free API key at [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key?utm_source=github&utm_medium=make-blueprints) (25 free credits on email confirmation, no card required).
2. In Make.com: **Scenarios > Create a new scenario > More (...) > Import Blueprint** and upload any JSON file above.
3. Add your Suprsonic connection once with your `omk_` key.
4. For recurring Make schedules, buy a one-time prepaid credit pack with no subscription:
   - **Starter Pack ($9 once)**: 500 credits valid for 12 months -> [suprsonic.ai/get-api-key?buy_pack=starter_500](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=github&utm_medium=make-blueprints)
   - **Builder Pack ($25) & Pro Plan ($29/mo)**: [suprsonic.ai/plans](https://suprsonic.ai/plans?utm_source=github&utm_medium=make-blueprints)

## Full Playbooks & Ecosystems

- **Make.com 1-Click Blueprints & Docs**: [suprsonic.ai/integrations/make](https://suprsonic.ai/integrations/make)
- **Official n8n Verified Community Node (`n8n-nodes-suprsonic`)**: [suprsonic.ai/integrations/n8n](https://suprsonic.ai/integrations/n8n)
- **12 Official Apify Store Actors**: [suprsonic.ai/integrations/apify](https://suprsonic.ai/integrations/apify)
- **Hosted & Keyless x402/MPP MCP Server**: `POST https://suprsonic.ai/v1/mcp` or keyless `POST https://suprsonic.ai/api/pay/mcp` -> [suprsonic.ai/mcp](https://suprsonic.ai/mcp)
