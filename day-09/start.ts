import { createApi } from "./api.ts";
const port = Number(process.env.PORT ?? 3000);
createApi(process.env.API_KEY ?? "").listen(port, "127.0.0.1", () =>
  console.log("API listening on loopback port", port),
);
