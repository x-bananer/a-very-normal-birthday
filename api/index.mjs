import { page } from "../worker/index.js";

export default function handler(_request, response) {
  response
    .status(200)
    .setHeader("content-type", "text/html; charset=utf-8")
    .setHeader("cache-control", "public, max-age=300")
    .send(page);
}
