import suprsonic from "../../suprsonic.app.mjs";

export default {
  key: "suprsonic-verify-email",
  name: "Verify Email Address",
  description: "Run Suprsonic `email-verify` capability on one API key. [Docs](https://suprsonic.ai/docs/api)",
  version: "0.0.1",
  type: "action",
  props: {
    suprsonic,
    ...{
    "email": {
        "type": "string",
        "label": "Email Address"
    }
}
  },
  async run({ $ }) {
    const { suprsonic: app, ...params } = this;
    const response = await app.runCapability({ $, capability: "email-verify", params });
    $.export("$summary", "Suprsonic email-verify completed");
    return response;
  },
};
