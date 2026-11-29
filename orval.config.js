const path = require("path");

const input ="http://10.39.107.98:3001/api/schema/?format.json"// path.join(__dirname, "server", "openapi", "openapi.json");
const output = path.resolve(__dirname, "client2", "src", "sdk");

module.exports = {
  sdk: {
    output: {
      baseUrl :"http://10.39.107.98:3001/",
      clean: true,
      prettier: true,
      mode: "tags-split",
      target: path.join(output, "api"),
      schemas: path.join(output, "schemas"),
      client: "swr",
      // ... more opts
    },
    input: {
      target: input,
    },
  },
};