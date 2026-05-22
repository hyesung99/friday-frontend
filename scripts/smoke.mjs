import { chromium } from 'playwright';

const URL = process.env.URL ?? 'http://localhost:5173/';

const consoleErrors = [];
const pageErrors = [];

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext();
const page = await ctx.newPage();

page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('pageerror', (err) => {
  pageErrors.push(err.message);
});

const alerts = [];
page.on('dialog', async (dialog) => {
  alerts.push({ type: dialog.type(), message: dialog.message() });
  await dialog.dismiss();
});

console.log(`[1] navigate ${URL}`);
await page.goto(URL, { waitUntil: 'networkidle', timeout: 15000 });

console.log('[2] check headline');
const h1 = await page.locator('h1').textContent();
console.log('   headline =', h1);

console.log('[3] check 3 course radios present');
const radios = await page.locator('input[type="radio"][value]').count();
console.log('   radios =', radios);

console.log('[4] check agreement checkboxes (>= 3)');
const checks = await page.locator('input[type="checkbox"]').count();
console.log('   checkboxes =', checks);

console.log('[5] click submit with empty form → expect inline validation error');
await page.click('button[type="submit"]');
await page.waitForTimeout(300);
const courseErrorText = await page.locator('.apply-error').first().textContent();
console.log('   first error =', courseErrorText);

console.log('[6] fill course');
await page.click('input[value="react-master"]');
await page.waitForTimeout(100);

console.log('[7] check price summary updated from selected course');
const priceText = await page.locator('.apply-price-summary strong').textContent();
console.log('   priceText =', priceText);

console.log('[8] fill name + phone, check both required agreements');
await page.fill('input[placeholder*="이름"]', '김헤스');
await page.fill('input[placeholder*="휴대폰"]', '01012345678');
await page.locator('input[type="checkbox"]').nth(0).check();
await page.locator('input[type="checkbox"]').nth(1).check();

console.log('[9] submit again');
const alertsBefore = alerts.length;
await page.click('button[type="submit"]');

console.log('[10] wait for success modal (mock has 85% success — retry up to 5x if rejected)');
let modalVisible = false;
for (let i = 0; i < 5; i++) {
  try {
    await page.waitForSelector('.apply-modal', { timeout: 2500 });
    modalVisible = true;
    break;
  } catch {
    if (alerts.length > alertsBefore) {
      console.log(`   attempt ${i + 1}: mock rejected, retrying...`);
      await page.click('button[type="submit"]');
    } else {
      console.log(`   attempt ${i + 1}: no modal yet, waiting more`);
    }
  }
}
console.log('   modalVisible =', modalVisible);

console.log('[11] take screenshot');
await page.screenshot({ path: 'scripts/smoke.png', fullPage: true });

await browser.close();

const summary = {
  headline: h1,
  radios,
  checkboxes: checks,
  priceText,
  courseErrorText,
  modalVisible,
  consoleErrors,
  pageErrors,
};
console.log('\n=== SUMMARY ===');
console.log(JSON.stringify(summary, null, 2));

const ok =
  h1?.includes('수강 신청') &&
  radios === 3 &&
  checks >= 3 &&
  priceText?.includes('450,000') &&
  courseErrorText?.includes('강의') &&
  modalVisible &&
  pageErrors.length === 0;

if (!ok) {
  console.error('\n❌ SMOKE FAILED');
  process.exit(1);
}
console.log('\n✅ SMOKE OK');
