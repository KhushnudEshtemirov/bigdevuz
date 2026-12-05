// Renders the share image and app icons in public/ from the HTML templates in
// scripts/brand/, using a locally installed Edge or Chrome in headless mode.
// Usage: pnpm brand   (needs internet for the Google Fonts used by the templates)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brandDir = path.join(root, 'scripts', 'brand');
const publicDir = path.join(root, 'public');

const BROWSERS = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const browser = BROWSERS.find((candidate) => existsSync(candidate));
if (!browser) {
  throw new Error('No Edge/Chrome found. Set CHROME_PATH to a Chromium-based browser.');
}

// Headless browsers enforce a minimum window width, so small images are drawn
// on a larger canvas and scaled down with the device scale factor.
const MIN_CANVAS = 512;

function shoot(template, hash, width, height, outFile) {
  const url = pathToFileURL(path.join(brandDir, template)).href + hash;
  const scale = Math.min(1, width / MIN_CANVAS);
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--force-device-scale-factor=${scale}`,
    '--default-background-color=00000000',
    '--virtual-time-budget=8000',
    `--window-size=${Math.round(width / scale)},${Math.round(height / scale)}`,
    `--screenshot=${outFile}`,
    url,
  ], { stdio: 'ignore' });
  console.log(`✓ ${path.relative(root, outFile)} (${width}×${height})`);
}

/** Wraps a PNG in an .ico container (PNG-in-ICO is supported by all current browsers). */
async function pngToIco(pngFile, icoFile, size) {
  const png = await readFile(pngFile);
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  header.writeUInt8(size >= 256 ? 0 : size, 6);
  header.writeUInt8(size >= 256 ? 0 : size, 7);
  header.writeUInt8(0, 8); // palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18); // data offset
  await writeFile(icoFile, Buffer.concat([header, png]));
  console.log(`✓ ${path.relative(root, icoFile)}`);
}

shoot('og-image.html', '', 1200, 630, path.join(publicDir, 'og-image.png'));
shoot('icon.html', '', 180, 180, path.join(publicDir, 'apple-touch-icon.png'));
shoot('icon.html', '', 192, 192, path.join(publicDir, 'icon-192.png'));
shoot('icon.html', '', 512, 512, path.join(publicDir, 'icon-512.png'));

// Very small scale factors render unreliably, so the .ico holds a 128px image;
// browsers downscale it for the tab.
const tmpFavicon = path.join(publicDir, '.favicon-128.png');
shoot('icon.html', '#round', 128, 128, tmpFavicon);
await pngToIco(tmpFavicon, path.join(publicDir, 'favicon.ico'), 128);
await rm(tmpFavicon);
