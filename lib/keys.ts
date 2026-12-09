import fs from "node:fs";
import { atomicWrite, isDryRun, keysFile } from "./paths";

export type ApiKey = { name: string; token: string; suffix: string };

/**
 * Reads lines shaped like `khalid - apify_api_xxxx`, in file order.
 * Other lines (such as DRY_RUN=1) are ignored. The file is re-read each time,
 * so keys added to it are picked up on Resume without a restart.
 */
export function parseKeys(text: string): ApiKey[] {
  const keys: ApiKey[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const match = raw.trim().match(/^(?:(.+?)\s+-\s+)?(apify_api_\S+)$/);
    if (!match) continue;
    const token = match[2];
    keys.push({ name: match[1] ?? `key-${keys.length + 1}`, token, suffix: token.slice(-4) });
  }
  return keys;
}

/** Adds `name - token` as a new last line, keeping every other line and the file's line endings. */
export function addKeyToText(text: string, nameRaw: string, tokenRaw: string): string {
  const name = nameRaw.trim();
  const token = tokenRaw.trim();
  if (!name || name.length > 40 || /[\r\n]/.test(name) || name.startsWith("apify_api_")) {
    throw new Error("Enter a short name for the key (up to 40 characters, one line).");
  }
  if (!/^apify_api_\S+$/.test(token)) throw new Error("The token must start with apify_api_ and have no spaces.");
  const existing = parseKeys(text);
  if (existing.some((k) => k.token === token)) throw new Error("That key is already added.");
  const suffix = token.slice(-4);
  const clash = existing.find((k) => k.suffix === suffix);
  if (clash) throw new Error(`Its last 4 characters match "${clash.name}". Keys are told apart by them, so it can't be added.`);
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const base = text === "" || /\r?\n$/.test(text) ? text : text + eol;
  return `${base}${name} - ${token}${eol}`;
}

/** Drops the one key line whose token ends in `suffix`. Other lines stay as they were. */
export function removeKeyFromText(text: string, suffix: string): string {
  const lines = text.split(/(?<=\n)/);
  const hit = lines.filter((l) => parseKeys(l).some((k) => k.suffix === suffix));
  if (hit.length !== 1) throw new Error("Key not found.");
  return lines.filter((l) => l !== hit[0]).join("");
}

/** atomicWrite makes a new file, so put the owner-only mode back on the secrets file. */
function writeKeysFile(file: string, text: string) {
  atomicWrite(file, text);
  try {
    fs.chmodSync(file, 0o600);
  } catch {
    // Windows has no such mode; ignore.
  }
}

const readKeysFile = (file: string) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "");

export function addKey(name: string, token: string) {
  const file = keysFile();
  writeKeysFile(file, addKeyToText(readKeysFile(file), name, token));
}

export function removeKey(suffix: string) {
  const file = keysFile();
  writeKeysFile(file, removeKeyFromText(readKeysFile(file), suffix));
}

const FAKE_KEYS = [
  "dry-a - apify_api_fakekey0aaaa",
  "dry-b - apify_api_fakekey0bbbb",
  "dry-c - apify_api_fakekey0cccc",
  "",
].join("\n");

export function loadKeys(): ApiKey[] {
  const file = keysFile();
  if (isDryRun() && !fs.existsSync(file)) atomicWrite(file, FAKE_KEYS);
  if (!fs.existsSync(file)) return [];
  return parseKeys(fs.readFileSync(file, "utf8"));
}

export const isKeyError = (status: number | undefined, message: string) =>
  status === 401 ||
  status === 402 ||
  status === 403 ||
  /insufficient|not enough usage|monthly usage|usage limit|platform[- ]feature|feature.*disabled/i.test(message);
