import suprsonic from "../../suprsonic.app.mjs";

export default {
  key: "suprsonic-text-to-speech",
  name: "Convert Text to Speech",
  description: "Run Suprsonic `tts` capability on one API key. [Docs](https://suprsonic.ai/docs/api)",
  version: "0.0.1",
  type: "action",
  props: {
    suprsonic,
    ...{
    "text": {
        "type": "string",
        "label": "Text"
    },
    "encoding": {
        "type": "string",
        "label": "Encoding",
        "default": "mp3"
    }
}
  },
  async run({ $ }) {
    const { suprsonic: app, ...params } = this;
    const response = await app.runCapability({ $, capability: "tts", params });
    $.export("$summary", "Suprsonic tts completed");
    return response;
  },
};
