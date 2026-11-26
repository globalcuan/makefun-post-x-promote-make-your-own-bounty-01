import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

async function readPost(botDirectory: string): Promise<{ url: string }> {
  const postPath = join(botDirectory, 'POST.json');
  let contents: string;

  try {
    contents = await readFile(postPath, 'utf8');
  } catch (error) {
    fail(`Could not read ${postPath}: ${error instanceof Error ? error.message : String(error)}`);
  }

  let post: unknown;
  try {
    post = JSON.parse(contents);
  } catch {
    fail(`${postPath} is not valid JSON.`);
  }

  if (typeof post !== 'object' || post === null || !('url' in post) || typeof post.url !== 'string') {
    fail(`${postPath} must contain a string "url" field.`);
  }

  // Match only canonical status links so a profile or unrelated URL cannot pass as an entry.
  const statusUrl = /^https:\/\/(?:x\.com|twitter\.com)\/[^/?#]+\/status\/\d+\/?$/;
  if (!statusUrl.test(post.url)) {
    fail(`${postPath} has an invalid X/Twitter status URL: ${post.url}`);
  }

  return { url: post.url };
}

async function main(): Promise<void> {
  const botDirectory = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
  const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  const post = await readPost(botDirectory);
  const source = join(botDirectory, 'POST.json');
  const destination = join(outputDirectory, 'POST.json');

  await mkdir(outputDirectory, { recursive: true });
  await copyFile(source, destination);
  console.log(`Copied ${source} to ${destination}; URL: ${post.url}`);
}

main().catch((error: unknown) => {
  fail(`Could not prepare bounty entry: ${error instanceof Error ? error.message : String(error)}`);
});
