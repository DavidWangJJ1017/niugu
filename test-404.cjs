const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  await page.goto('http://localhost:4173/nonexistent', { waitUntil: 'networkidle2' });
  const body = await page.evaluate(() => document.body.innerText);
  console.log(`${body.includes('404') ? '✅' : '❌'} 404页面显示`);
  console.log(`${body.includes('返回首页') ? '✅' : '❌'} 404页面有返回首页按钮`);
  
  await page.screenshot({ path: '/Users/wang/Desktop/Code/gwtestnb/screenshots/11-404页面-desktop.png', fullPage: true });
  console.log('✅ 404页面截图已保存');
  
  await browser.close();
})();
