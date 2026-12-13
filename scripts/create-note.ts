#!/usr/bin/env node
import * as readline from "node:readline/promises";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const NOTES_DIR = resolve(__dirname, "../src/content/notes");
const extension = process.argv.includes("--mdx") ? "mdx" : "md";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

/**
 * YAML-native date format (YYYY-MM-DD)
 * Parses correctly into a Date object by Astro
 */
function formatPubDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function main(): Promise<void> {
  const title = (await rl.question("Enter note title: ")).trim();

  const slug = title
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, "-");

  if (!title || !slug) {
    console.error(
      "Title is required and must contain at least one letter or number.",
    );
    process.exitCode = 1;
    rl.close();
    return;
  }

  const pubDate = formatPubDate(new Date());

  const content = `---
title: ${JSON.stringify(title)}
pubDate: ${pubDate}
---
`;

  try {
    const filename = `${slug}.${extension}`;
    const filepath = `${NOTES_DIR}/${filename}`;

    if (existsSync(filepath)) {
      console.error(`Note already exists: ${filename}`);
      process.exitCode = 1;
      return;
    }

    mkdirSync(NOTES_DIR, { recursive: true });
    writeFileSync(filepath, content);
    console.log(`\nCreated note: ${filename}`);
  } catch (err) {
    console.error("Error creating note:", (err as Error).message);
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
