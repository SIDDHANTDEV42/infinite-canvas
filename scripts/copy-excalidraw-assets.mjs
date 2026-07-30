import { cp, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const sourceDir = path.join(
  projectRoot,
  "node_modules",
  "@excalidraw",
  "excalidraw",
  "dist",
  "prod",
  "fonts",
);
const destinationDir = path.join(projectRoot, "public", "excalidraw-assets");

async function assertDirectory(directory) {
  try {
    const info = await stat(directory);
    if (!info.isDirectory()) {
      throw new Error(`${directory} is not a directory`);
    }
  } catch (error) {
    throw new Error(
      `Excalidraw font assets were not found at ${directory}. Run npm install and verify @excalidraw/excalidraw is installed before copying assets.`,
      { cause: error },
    );
  }
}

try {
  await assertDirectory(sourceDir);
  await rm(destinationDir, { recursive: true, force: true });
  await cp(sourceDir, destinationDir, { recursive: true });
  console.log(`Copied Excalidraw font assets to ${destinationDir}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
