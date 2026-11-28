import http from "node:http";
import expressApplication from "./server.js";

async function init() {
  try {
    const server = http.createServer(expressApplication);
    const PORT = 8000;
    server.listen(PORT, () => {});
  } catch (error) {
    process.exit(1);
  }
}

init();
