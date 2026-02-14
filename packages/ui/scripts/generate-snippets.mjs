import { readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const examplesDir = resolve(process.cwd(), "packages/ui/src/examples");
const outputFile = resolve(process.cwd(), "packages/ui/src/generated/snippets.generated.ts");

async function run() {
  const files = (await readdir(examplesDir)).filter((file) => file.endsWith(".tsx"));

  const entries = await Promise.all(
    files.map(async (file) => {
      const source = await readFile(resolve(examplesDir, file), "utf8");
      const key = file.replace(".tsx", "");
      return `  ${JSON.stringify(key)}: ${JSON.stringify(source)}`;
    })
  );

  const content = `/* eslint-disable */\nexport const snippetRegistry = {\n${entries.join(",\n")}\n} as const;\n`;

  await writeFile(outputFile, content, "utf8");
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
