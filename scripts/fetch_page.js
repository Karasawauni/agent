// JavaScriptで描画するページ（Meta・Instagramのヘルプなど）の本文を、ヘッドレスブラウザで取得する。
// 使い方: node scripts/fetch_page.js <URL> [<URL> ...]
//   環境変数 S / E で、出力する文字の範囲を指定できる（既定は 0〜4000）。
// WebFetch で読めないページに使う。ネットワーク許可にないホストは読めない。
const { chromium } = require('playwright');
(async () => {
  const start = +process.env.S || 0, end = +process.env.E || 4000;
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy } } : {});
  const page = await browser.newPage({ locale: 'en-US' });
  for (const url of process.argv.slice(2)) {
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
      const text = (await page.innerText('body')).replace(/\s+/g, ' ');
      console.log(`=== ${url} (${text.length} chars)\n${text.slice(start, end)}\n`);
    } catch (e) {
      console.log(`=== ${url} FAIL ${e.message.split('\n')[0]}`);
    }
  }
  await browser.close();
})();
