const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  
  const pages = [
    { url: 'http://localhost:4173/', name: '首页' },
    { url: 'http://localhost:4173/products/luowensai', name: '螺纹塞产品页' },
    { url: 'http://localhost:4173/customization', name: '定制服务' },
  ];
  
  for (const p of pages) {
    await page.goto(p.url, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));
    await page.keyboard.press('End');
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ 
      path: `/Users/wang/Desktop/Code/gwtestnb/screenshots/${p.name}-mobile.png`, 
      fullPage: true 
    });
    console.log(`✅ ${p.name} mobile`);
  }
  
  await browser.close();
})();
