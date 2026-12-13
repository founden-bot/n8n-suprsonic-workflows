import suprsonic from "../../suprsonic.app.mjs";

export default {
  key: "suprsonic-web-search",
  name: "Web Search & Google Maps",
  description: "Run Suprsonic `search` capability on one API key. [Docs](https://suprsonic.ai/docs/api)",
  version: "0.0.1",
  type: "action",
  props: {
    suprsonic,
    ...{
    "query": {
        "type": "string",
        "label": "Query"
    },
    "mode": {
        "type": "string",
        "label": "Mode",
        "default": "serp",
        "options": [
            "serp",
            "ai",
            "deep"
        ]
    },
    "vertical": {
        "type": "string",
        "label": "Vertical",
        "default": "web",
        "options": [
            "web",
            "news",
            "scholar",
            "shopping",
            "maps"
        ]
    }
}
  },
  async run({ $ }) {
    const { suprsonic: app, ...params } = this;
    const response = await app.runCapability({ $, capability: "search", params });
    $.export("$summary", "Suprsonic search completed");
    return response;
  },
};
