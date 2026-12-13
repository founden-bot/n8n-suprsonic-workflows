import { axios } from "@pipedream/platform";

export default {
  type: "app",
  app: "suprsonic",
  propDefinitions: {},
  methods: {
    _baseUrl() {
      return "https://suprsonic.ai/v1";
    },
    _headers() {
      return {
        Authorization: `Bearer ${this.$auth.api_key}`,
        "Content-Type": "application/json",
        "User-Agent": "pipedream-suprsonic/0.1.0",
      };
    },
    async _makeRequest({ $ = this, path, method = "POST", data, ...opts }) {
      return axios($, {
        url: `${this._baseUrl()}${path}`,
        method,
        headers: this._headers(),
        data,
        ...opts,
      });
    },
    runCapability({ $, capability, params }) {
      return this._makeRequest({ $, path: `/run/${capability}`, method: "POST", data: params });
    },
  },
};
