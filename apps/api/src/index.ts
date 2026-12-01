import http from "node:http";
import { app, port } from "./server.js";

const server = http.createServer(app);
server.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});
