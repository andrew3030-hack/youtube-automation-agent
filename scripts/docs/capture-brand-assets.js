#!/usr/bin/env node
// npm run docs:brand renders the README demo GIF and the GitHub social preview
// from the isolated demo sandbox. It never touches your own channel data.
// Requires Playwright Chromium (npx playwright install chromium) and FFmpeg.
'use strict';

const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');
const { withDashboard } = require('../dashboard-preview');

const root = path.join(__dirname, '../..');
const output = path.join(root, 'assets/brand');

function ffmpegPath() {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  try { return require('ffmpeg-static'); } catch { return 'ffmpeg'; }
}

// Each stop is a real dashboard view in the demo sandbox.
const STOPS = [
  { view: 'overview' },
  { view: 'pipeline' },
  { view: 'review' },
  { view: 'calendar' },
  { view: 'radar' },
  { view: 'operator' }
];

async function settle(page) {
  await page.evaluate(() => Promise.all([...document.images]
    .filter(img => img.getClientRects().length)
    .map(img => img.decode().catch(() => {}))));
  await page.waitForTimeout(400);
}

async function captureFrames(page, dir) {
  const frames = [];
  for (const [index, stop] of STOPS.entries()) {
    if (stop.view === 'review') {
      if (!await page.locator('.pipeline-item').count()) continue;
      await page.locator('.pipeline-item').first().click();
      await page.waitForSelector('#content-dialog[open]');
    } else {
      if (await page.locator('#content-dialog[open]').count()) await page.keyboard.press('Escape');
      await page.click(`[data-view="${stop.view}"]`);
    }
    await settle(page);
    const file = path.join(dir, `frame-${String(index).padStart(2, '0')}.png`);
    await page.screenshot({ path: file, animations: 'disabled' });
    frames.push(file);
  }
  if (await page.locator('#content-dialog[open]').count()) await page.keyboard.press('Escape');
  await page.click('[data-view="overview"]');
  await settle(page);
  const hero = path.join(dir, 'hero.png');
  await page.screenshot({ path: hero, animations: 'disabled' });
  return { frames, hero };
}

function buildGif(frames, dir) {
  const list = path.join(dir, 'frames.txt');
  const lines = frames.flatMap(file => [`file '${file.replace(/\\/g, '/')}'`, 'duration 2.2']);
  lines.push(`file '${frames[frames.length - 1].replace(/\\/g, '/')}'`);
  return fs.writeFile(list, lines.join('\n')).then(() => {
    const palette = path.join(dir, 'palette.png');
    const gif = path.join(output, 'demo.gif');
    const scale = 'scale=960:-1:flags=lanczos';
    const ffmpeg = ffmpegPath();
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list,
      '-vf', `${scale},palettegen=max_colors=128:stats_mode=diff`, palette]);
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list,
      '-i', palette, '-lavfi', `${scale},fps=8[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=5`, gif]);
    return gif;
  });
}

async function buildSocialPreview(page, heroFile) {
  const mark = await fs.readFile(path.join(root, 'dashboard/mark.svg'), 'utf8');
  const font = await fs.readFile(path.join(root, 'dashboard/fonts/inter-latin-wght-normal.woff2'));
  const hero = await fs.readFile(heroFile);
  const html = `<!doctype html><html><head><style>
    @font-face { font-family: Inter; src: url(data:font/woff2;base64,${font.toString('base64')}) format('woff2'); font-weight: 100 900; }
    * { box-sizing: border-box; margin: 0; }
    body { width: 1280px; height: 640px; overflow: hidden; background: #101114; color: #f2f2f3; font-family: Inter, sans-serif; position: relative; }
    .copy { position: absolute; left: 72px; top: 0; bottom: 0; width: 520px; display: flex; flex-direction: column; justify-content: center; gap: 22px; }
    .brand { display: flex; align-items: center; gap: 14px; font-size: 20px; font-weight: 600; color: #c9cacf; }
    .brand svg { width: 34px; height: 34px; }
    h1 { font-size: 52px; line-height: 1.06; letter-spacing: -0.02em; font-weight: 720; }
    h1 em { font-style: normal; color: #ff7045; }
    p { font-size: 21px; line-height: 1.45; color: #a6a8b0; }
    .tags { display: flex; gap: 10px; flex-wrap: wrap; }
    .tags span { font-size: 15px; padding: 6px 12px; border: 1px solid #2c2e35; border-radius: 999px; color: #c9cacf; }
    .shot { position: absolute; left: 640px; top: 72px; width: 860px; border-radius: 14px; border: 1px solid #2c2e35;
            box-shadow: 0 30px 80px rgba(0,0,0,.55); }
  </style></head><body>
    <div class="copy">
      <div class="brand">${mark}<span>YouTube Automation Agent</span></div>
      <h1>Topic in, <em>reviewed video</em> out.</h1>
      <p>Self-hosted dashboard that scripts, narrates, renders and schedules YouTube videos — with a human approval step.</p>
      <div class="tags"><span>Node.js</span><span>FFmpeg</span><span>Local or cloud AI</span><span>MIT</span></div>
    </div>
    <img class="shot" src="data:image/png;base64,${hero.toString('base64')}">
  </body></html>`;
  await page.setViewportSize({ width: 1280, height: 640 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const png = await page.screenshot({ type: 'png' });
  const file = path.join(output, 'social-preview.png');
  await sharp(png).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(file);
  return file;
}

withDashboard(async page => {
  await fs.mkdir(output, { recursive: true });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'yaa-brand-'));
  try {
    const { frames, hero } = await captureFrames(page, dir);
    const gif = await buildGif(frames, dir);
    const preview = await buildSocialPreview(page, hero);
    for (const file of [gif, preview]) {
      const { size } = await fs.stat(file);
      console.log(`${path.relative(root, file)} · ${Math.round(size / 1024)} KB`);
    }
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
}, { channel: process.env.PLAYWRIGHT_CHANNEL }).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
