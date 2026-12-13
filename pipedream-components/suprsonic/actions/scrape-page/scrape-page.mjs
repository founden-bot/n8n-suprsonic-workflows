import suprsonic from "../../suprsonic.app.mjs";

export default {
  key: "suprsonic-scrape-page",
  name: "Scrape Webpage to Markdown",
  description: "Run Suprsonic `scrape` capability on one API key. [Docs](https://suprsonic.ai/docs/api)",
  version: "0.0.1",
  type: "action",
  props: {
    suprsonic,
    ...{
    "url": {
        "type": "string",
        "label": "URL"
    },
    "mode": {
        "type": "string",
        "label": "Mode",
        "default": "fast",
        "options": [
            "fast",
            "standard",
            "thorough"
        ]
    },
    "output": {
        "type": "string",
        "label": "Output",
        "default": "markdown"
    }
}
  },
  async run({ $ }) {
    const { suprsonic: app, ...params } = this;
    const response = await app.runCapability({ $, capability: "scrape", params });
    $.export("$summary", "Suprsonic scrape completed");
    return response;
  },
};
