import suprsonic from "../../suprsonic.app.mjs";

export default {
  key: "suprsonic-enrich-company",
  name: "Enrich Company by Domain",
  description: "Run Suprsonic `companies` capability on one API key. [Docs](https://suprsonic.ai/docs/api)",
  version: "0.0.1",
  type: "action",
  props: {
    suprsonic,
    ...{
    "domain": {
        "type": "string",
        "label": "Company Domain"
    }
}
  },
  async run({ $ }) {
    const { suprsonic: app, ...params } = this;
    const response = await app.runCapability({ $, capability: "companies", params });
    $.export("$summary", "Suprsonic companies completed");
    return response;
  },
};
