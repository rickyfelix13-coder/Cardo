import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pathToFileURL } from "url";
import { resolve } from "path";

function localApi() {
  async function handle(req, res, next) {
    if (!req.url?.startsWith("/api/")) return next();

    const url = new URL(req.url, "http://localhost");
    const name = url.pathname.replace(/^\/api\//, "").replace(/\/$/, "");
    if (!name || name.includes("..") || name.startsWith("_")) {
      res.statusCode = 404;
      res.end("Not found");
      return;
    }

    try {
      const mod = await import(pathToFileURL(resolve("api", `${name}.js`)).href + `?t=${Date.now()}`);
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const raw = Buffer.concat(chunks);
      req.query = Object.fromEntries(url.searchParams.entries());
      req.headers.origin = req.headers.origin || "http://localhost:5173";

      if (name === "webhook") {
        req.body = raw;
      } else if (raw.length) {
        req.body = JSON.parse(raw.toString("utf8") || "{}");
      } else {
        req.body = {};
      }

      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (payload) => {
        if (!res.headersSent) res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(payload));
      };

      await mod.default(req, res);
    } catch (err) {
      console.error(err);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Local API error" }));
      }
    }
  }

  return {
    name: "local-api",
    configureServer(server) {
      server.middlewares.use(handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle);
    },
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
  build: {
    outDir: "dist",
  },
});
