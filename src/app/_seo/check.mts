import { readFileSync, realpathSync } from "node:fs";
import { hash } from "node:crypto";
import { createRequire } from "node:module";
import { resolve, sep } from "node:path";
import { office } from "../../content/office";
import { projects } from "../../content/projects";
import { validateContent } from "../../content/validate";
import { isProvisionalSiteUrl, parsePublicEnv } from "../../lib/env/public-env-schema";

// Leitor de dimensões já distribuído com o Next. Somente na verificação pré-publicação.
const require = createRequire(import.meta.url);
const { imageSize } = require("next/dist/compiled/image-size") as {
  imageSize: (bytes: Buffer) => { width: number; height: number };
};
const errors = validateContent(office, projects, (src) => {
  try {
    const file = realpathSync("public" + src);
    if (!file.startsWith(resolve("public/images") + sep)) return;
    const bytes = readFileSync(file);
    return { ...imageSize(bytes), bytes: bytes.length, digest: hash("sha256", bytes) };
  } catch {
    return;
  }
});
if (isProvisionalSiteUrl(parsePublicEnv(process.env).siteUrl)) errors.push("Domínio provisório");
for (const error of errors) console.error(error);
if (errors.length) process.exitCode = 1;
