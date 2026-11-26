import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

type StatusAddress = {
  host: 'x.com' | 'twitter.com';
  handle: string;
  statusId: string;
};

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

/** Accept shared HTTPS status links and ignore query parameters, which do not change the post identity. */
function parseStatusAddress(url: string): StatusAddress | null {
  const match = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?(?:\?[^#]*)?$/.exec(url);
  if (!match) return null;

  return { host: match[1] as StatusAddress['host'], handle: match[2], statusId: match[3] };
}

async function readPost(botDirectory: string): Promise<{ address: StatusAddress }> {
  const postPath = join(botDirectory, 'POST.json');
  let contents: string;

  try {
    contents = await readFile(postPath, 'utf8');
  } catch (error) {
    const detail = error instanceof Error && 'code' in error && error.code === 'ENOENT'
      ? 'file is missing'
      : `could not be read${error instanceof Error ? ` (${error.message})` : ''}`;
    fail(`Invalid POST.json at ${postPath}: ${detail}.`);
  }

  let post: unknown;
  try {
    post = JSON.parse(contents);
  } catch {
    fail(`Invalid POST.json at ${postPath}: content is not valid JSON.`);
  }

  if (typeof post !== 'object' || post === null || !('url' in post) || typeof post.url !== 'string' || post.url.length === 0) {
    fail(`Invalid POST.json at ${postPath}: the "url" field is missing or is not a non-empty string.`);
  }

  // A share link identifies the same post across either HTTPS host and with an optional final slash.
  // Queries are allowed as sharing/tracking metadata; fragments and HTTP are not accepted.
  const address = parseStatusAddress(post.url);
  if (!address) {
    fail(`Invalid POST.json at ${postPath}: "url" is not an HTTPS X/Twitter status address (expected https://x.com/<handle>/status/<digits> or twitter.com equivalent, optionally followed by a trailing slash or query string, and no fragment).`);
  }

  return { address };
}

async function main(): Promise<void> {
  const botDirectory = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
  const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  const post = await readPost(botDirectory);
  const source = join(botDirectory, 'POST.json');
  const destination = join(outputDirectory, 'POST.json');

  await mkdir(outputDirectory, { recursive: true });
  await copyFile(source, destination);
  const canonicalUrl = `https://x.com/${post.address.handle}/status/${post.address.statusId}`;
  console.log(`Copied ${source} to ${destination}; canonical post URL: ${canonicalUrl}`);
}

main().catch((error: unknown) => {
  fail(`Could not prepare bounty entry: ${error instanceof Error ? error.message : String(error)}`);
});
