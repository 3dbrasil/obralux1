const http = require("http");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

async function main() {
  const env = Object.assign({}, process.env, {
    PORT: "3000",
    HOST: "127.0.0.1",
  });
  const server = spawn("node", [".output/server/index.mjs"], { env });

  server.stdout.on("data", (data) => console.log("[Nitro]", data.toString().trim()));
  server.stderr.on("data", (data) => console.error("[Nitro Error]", data.toString().trim()));

  // Wait 3s for server to start
  await new Promise((res) => setTimeout(res, 3000));

  return new Promise((resolve, reject) => {
    http
      .get("http://127.0.0.1:3000/", (res) => {
        let html = "";
        res.on("data", (chunk) => (html += chunk));
        res.on("end", () => {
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
          finalHtml = finalHtml.replace(/<link [^>]*href="\/src\/styles\.css"[^>]*>/gi, "");
          finalHtml = finalHtml.replace(
            /<link [^>]*href="\/@tanstack-start\/styles\.css[^"]*"[^>]*>/gi,
            "",
          );

          if (cssFile) {
            finalHtml = finalHtml.replace(
              "</head>",
              `<link rel="stylesheet" href="./assets/${cssFile}" /></head>`,
            );
          }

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
              "</body>",
              `<script type="module" src="./assets/${entryJsFile}"></script></body>`,
            );
          }

          const outPath = path.join(process.cwd(), ".output", "public", "index.html");
          fs.writeFileSync(outPath, finalHtml);
          console.log(
            "Successfully generated .output/public/index.html (size: " +
              finalHtml.length +
              " bytes)",
          );
          resolve();
        });
      })
      .on("error", (err) => {
        server.kill();
        reject(err);
      });
  });
}

main().catch((err) => {
  console.error("Error generating APK index.html:", err);
  process.exit(1);
});
