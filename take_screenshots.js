const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function main() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const executablePath = fs.existsSync(chromePath) ? chromePath : edgePath;
  console.log('Using browser:', executablePath);

  const outDir = path.join(__dirname, 'assets', 'screenshots');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  // スマホ画面サイズ (iPhone 14 Pro 相当)
  await page.setViewport({ width: 393, height: 852, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

  console.log('Navigating to http://localhost:8088/index.html ...');
  await page.goto('http://localhost:8088/index.html', { waitUntil: 'networkidle0' });
  await page.evaluate(() => new Promise(r => setTimeout(r, 1000)));

  // 1. ヒーロー画面
  console.log('Taking shot_hero.png ...');
  await page.screenshot({ path: path.join(outDir, 'shot_hero.png') });

  // 2. ローソク足クリエイター（#simulator）
  console.log('Taking shot_simulator.png ...');
  await page.evaluate(() => {
    const el = document.getElementById('simulator');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
  await page.screenshot({ path: path.join(outDir, 'shot_simulator.png') });

  // 3. 最強パターン6選（#step2）
  console.log('Taking shot_pattern.png ...');
  await page.evaluate(() => {
    const el = document.getElementById('step2');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
  await page.screenshot({ path: path.join(outDir, 'shot_pattern.png') });

  // 4. 板読み×歩み値ラボ（#orderbook-lab）
  console.log('Taking shot_orderbook.png ...');
  await page.evaluate(() => {
    const el = document.getElementById('orderbook-lab');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
  await page.screenshot({ path: path.join(outDir, 'shot_orderbook.png') });

  // 5. トレード実践道場（#dojo）
  console.log('Taking shot_dojo.png ...');
  await page.evaluate(() => {
    const el = document.getElementById('dojo');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
  await page.screenshot({ path: path.join(outDir, 'shot_dojo.png') });

  // 6. 相場出撃チートシート（虎の巻モーダル）
  console.log('Taking shot_cheatsheet.png ...');
  await page.evaluate(() => {
    if (typeof openCheatSheetModal === 'function') openCheatSheetModal();
  });
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
  await page.screenshot({ path: path.join(outDir, 'shot_cheatsheet.png') });
  await page.evaluate(() => {
    if (typeof closeCheatSheetModal === 'function') closeCheatSheetModal();
  });

  // 7. 探検隊トロフィールーム（実績モーダル）
  console.log('Taking shot_badges.png ...');
  await page.evaluate(() => {
    if (typeof openBadgeModal === 'function') openBadgeModal();
  });
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
  await page.screenshot({ path: path.join(outDir, 'shot_badges.png') });
  await page.evaluate(() => {
    if (typeof closeBadgeModal === 'function') closeBadgeModal();
  });

  // 8. モバイル目次ドロワー＆固定ボトムバー
  console.log('Taking shot_mobile_menu.png ...');
  await page.evaluate(() => {
    if (typeof toggleMobileDrawer === 'function') toggleMobileDrawer(true);
  });
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
  await page.screenshot({ path: path.join(outDir, 'shot_mobile_menu.png') });

  await browser.close();
  console.log('All 8 real screenshots captured successfully!');
}

main().catch(err => {
  console.error('Error taking screenshots:', err);
  process.exit(1);
});
