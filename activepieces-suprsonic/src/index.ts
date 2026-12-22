import { createPiece, PieceAuth, createAction, Property } from "@activepieces/pieces-framework";
import { httpClient, HttpMethod } from "@activepieces/pieces-common";

export const suprsonicAuth = PieceAuth.SecretText({
  displayName: "Suprsonic API Key",
  description: "Get a free key (25 credits, no card) at https://suprsonic.ai/get-api-key?utm_source=activepieces",
  required: true,
});

// Each capability's own path, as suprsonic.ai/v1/openapi.json lists it.
const PATHS: Record<string, string> = {
  "companies": "/v1/companies/find",
  "email-verify": "/v1/emails/verify",
  "images": "/v1/images/generate",
  "scrape": "/v1/scrape",
  "search": "/v1/search",
  "transcribe": "/v1/audio/transcribe",
  "tts": "/v1/speech/synthesize",
};

async function runSuprsonic(apiKey: string, capability: string, body: Record<string, unknown>) {
  const res = await httpClient.sendRequest({
    method: HttpMethod.POST,
    url: `https://suprsonic.ai${PATHS[capability]}`,
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "User-Agent": "activepieces-suprsonic/0.1.0" },
    body,
  });
  return res.body;
}

const searchAction = createAction({
  auth: suprsonicAuth,
  name: "search",
  displayName: "Web Search & Google Maps",
  description: "Search Google Web, News, Scholar, Shopping, or Maps via Suprsonic.",
  props: {
    query: Property.ShortText({ displayName: "Query", required: true }),
    mode: Property.StaticDropdown({ displayName: "Mode", required: false, defaultValue: "serp", options: { options: [{ label: "SERP", value: "serp" }, { label: "AI", value: "ai" }, { label: "Deep", value: "deep" }] } }),
    vertical: Property.StaticDropdown({ displayName: "Vertical", required: false, defaultValue: "web", options: { options: [{ label: "Web", value: "web" }, { label: "News", value: "news" }, { label: "Maps", value: "maps" }, { label: "Scholar", value: "scholar" }, { label: "Shopping", value: "shopping" }] } }),
  },
  async run({ auth, propsValue }) {
    return runSuprsonic(auth, "search", propsValue);
  },
});

const scrapeAction = createAction({
  auth: suprsonicAuth,
  name: "scrape",
  displayName: "Scrape Webpage to Markdown",
  description: "Extract clean LLM-ready Markdown from any URL (fast, JS-rendered, or anti-bot).",
  props: {
    url: Property.ShortText({ displayName: "URL", required: true }),
    mode: Property.ShortText({ displayName: "Mode (fast|standard|thorough)", required: false, defaultValue: "fast" }),
  },
  async run({ auth, propsValue }) {
    return runSuprsonic(auth, "scrape", { ...propsValue, output: "markdown" });
  },
});

const enrichAction = createAction({
  auth: suprsonicAuth,
  name: "enrich_company",
  displayName: "Enrich Company",
  description: "Enrich company headcount, industry, headquarters, and socials by domain.",
  props: { domain: Property.ShortText({ displayName: "Domain", required: true }) },
  async run({ auth, propsValue }) {
    return runSuprsonic(auth, "companies", propsValue);
  },
});

const verifyEmailAction = createAction({
  auth: suprsonicAuth,
  name: "verify_email",
  displayName: "Verify Email",
  description: "Verify email deliverability, MX records, and disposable status.",
  props: { email: Property.ShortText({ displayName: "Email", required: true }) },
  async run({ auth, propsValue }) {
    return runSuprsonic(auth, "email-verify", propsValue);
  },
});

const transcribeAction = createAction({
  auth: suprsonicAuth,
  name: "transcribe",
  displayName: "Transcribe Audio or YouTube",
  description: "Transcribe audio, video, or YouTube URLs with speaker labels.",
  props: { audio_url: Property.ShortText({ displayName: "Audio/Video URL", required: true }) },
  async run({ auth, propsValue }) {
    return runSuprsonic(auth, "transcribe", { ...propsValue, speaker_labels: true });
  },
});

const ttsAction = createAction({
  auth: suprsonicAuth,
  name: "tts",
  displayName: "Text to Speech",
  description: "Convert text to natural speech audio.",
  props: { text: Property.LongText({ displayName: "Text", required: true }) },
  async run({ auth, propsValue }) {
    return runSuprsonic(auth, "tts", { ...propsValue, encoding: "mp3" });
  },
});

const imageAction = createAction({
  auth: suprsonicAuth,
  name: "generate_image",
  displayName: "Generate AI Image",
  description: "Generate an AI image from a text prompt.",
  props: { prompt: Property.LongText({ displayName: "Prompt", required: true }) },
  async run({ auth, propsValue }) {
    return runSuprsonic(auth, "images", { ...propsValue, aspect_ratio: "1:1" });
  },
});

export const suprsonic = createPiece({
  displayName: "Suprsonic",
  auth: suprsonicAuth,
  minimumSupportedRelease: "0.30.0",
  logoUrl: "https://suprsonic.ai/images/suprsonic_icon_blue.png",
  authors: ["suprsonic"],
  actions: [searchAction, scrapeAction, enrichAction, verifyEmailAction, transcribeAction, ttsAction, imageAction],
  triggers: [],
});
