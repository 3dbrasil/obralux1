const http = require("http");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

function fetchHtmlWithRetry(url, retries = 30, delay = 500) {
  return new Promise((resolve, reject) => {
    let attempt = 0;
    const tryFetch = () => {
      attempt++;
      const req = http.get(url, (res) => {
        if (res.statusCode !== 200) {
          if (attempt < retries) {
            setTimeout(tryFetch, delay);
          } else {
            reject(new Error(`Server returned HTTP ${res.statusCode}`));
          }
          return;
        }
        let html = "";
        res.on("data", (chunk) => (html += chunk));
        res.on("end", () => resolve(html));
      });
      req.on("error", (err) => {
        if (attempt < retries) {
          setTimeout(tryFetch, delay);
        } else {
          reject(err);
        }
      });
    };
    tryFetch();
  });
}

async function main() {
  const env = Object.assign({}, process.env, {
    PORT: "3000",
    HOST: "127.0.0.1",
  });
  const server = spawn("node", [".output/server/index.mjs"], { env });

  server.stdout.on("data", (data) => console.log("[Nitro]", data.toString().trim()));
  server.stderr.on("data", (data) => console.error("[Nitro Error]", data.toString().trim()));

  try {
    const html = await fetchHtmlWithRetry("http://127.0.0.1:3000/");
    server.kill();

    const assetsDir = path.join(process.cwd(), ".output", "public", "assets");
    const files = fs.readdirSync(assetsDir);
    const cssFile = files.find((f) => f.startsWith("styles-") && f.endsWith(".css"));
    const entryJsFile = files.find(
      (f) =>
        f.endsWith(".js") &&
        (fs.readFileSync(path.join(assetsDir, f), "utf8").includes("hydrateRoot") ||
          fs.readFileSync(path.join(assetsDir, f), "utf8").includes("createRoot")),
    );

    console.log("Detected CSS:", cssFile);
    console.log("Detected Entry JS:", entryJsFile);

    let finalHtml = html;

    // Clean up dev style references
    finalHtml = finalHtml.replace(/<link [^>]*href="\/src\/styles\.css"[^>]*>/gi, "");
    finalHtml = finalHtml.replace(
      /<link [^>]*href="\/@tanstack-start\/styles\.css[^"]*"[^>]*>/gi,
      "",
    );
    finalHtml = finalHtml.replace(
      /\/@tanstack-start\/styles\.css[^\s'"]*/g,
      cssFile ? `./assets/${cssFile}` : "",
    );

    if (cssFile) {
      finalHtml = finalHtml.replace(
        "</head>",
        `<link rel="stylesheet" href="./assets/${cssFile}" /></head>`,
      );
    }

    // Replace all references to the virtual dev entry with the production client JS entry bundle
    finalHtml = finalHtml.replace(
      /<script [^>]*src="\/@id\/virtual:tanstack-start-dev-client-entry"[^>]*><\/script>/gi,
      "",
    );
    finalHtml = finalHtml.replace(
      /<link [^>]*href="\/@id\/virtual:tanstack-start-dev-client-entry"[^>]*>/gi,
      "",
    );

    if (entryJsFile) {
      finalHtml = finalHtml.replace(
        /\/@id\/virtual:tanstack-start-dev-client-entry/g,
        `./assets/${entryJsFile}`,
      );
      finalHtml = finalHtml.replace(
        "</body>",
        `<script type="module" src="./assets/${entryJsFile}"></script></body>`,
      );
    }

    const outPath = path.join(process.cwd(), ".output", "public", "index.html");
    fs.writeFileSync(outPath, finalHtml);
    console.log(
      "Successfully generated .output/public/index.html (size: " + finalHtml.length + " bytes)",
    );
  } catch (err) {
    server.kill();
    throw err;
  }
}

main().catch((err) => {
  console.error("Error generating APK index.html:", err);
  process.exit(1);
});
