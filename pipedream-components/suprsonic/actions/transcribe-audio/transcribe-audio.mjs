import suprsonic from "../../suprsonic.app.mjs";

export default {
  key: "suprsonic-transcribe-audio",
  name: "Transcribe Audio or YouTube URL",
  description: "Run Suprsonic `transcribe` capability on one API key. [Docs](https://suprsonic.ai/docs/api)",
  version: "0.0.1",
  type: "action",
  props: {
    suprsonic,
    ...{
    "audio_url": {
        "type": "string",
        "label": "Audio / Video / YouTube URL"
    },
    "language": {
        "type": "string",
        "label": "Language",
        "default": "en"
    }
}
  },
  async run({ $ }) {
    const { suprsonic: app, ...params } = this;
    const response = await app.runCapability({ $, capability: "transcribe", params });
    $.export("$summary", "Suprsonic transcribe completed");
    return response;
  },
};
