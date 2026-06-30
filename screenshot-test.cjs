const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const pages = [
    { url: 'http://localhost:4173/', name: '01-首页' },
    { url: 'http://localhost:4173/products/luowensai', name: '02-螺纹塞产品页' },
    { url: 'http://localhost:4173/products/luowengai', name: '03-螺纹盖产品页' },
    { url: 'http://localhost:4173/products/tuirusai', name: '04-推入塞产品页' },
    { url: 'http://localhost:4173/products/tuirugai', name: '05-推入盖产品页' },
    { url: 'http://localhost:4173/products/falanbaohugai', name: '06-法兰保护盖产品页' },
    { url: 'http://localhost:4173/products/guijiaogaihesai', name: '07-硅胶盖和塞产品页' },
    { url: 'http://localhost:4173/factory', name: '08-工厂介绍' },
    { url: 'http://localhost:4173/customization', name: '09-定制服务' },
    { url: 'http://localhost:4173/contact', name: '10-联系我们' },
    { url: 'http://localhost:4173/xxx', name: '11-404页面' },
  ];
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  for (const p of pages) {
    try {
      await page.goto(p.url, { waitUntil: 'networkidle2', timeout: 15000 });
      await new Promise(r => setTimeout(r, 1500));
      await page.screenshot({ 
        path: `/Users/wang/Desktop/Code/gwtestnb/screenshots/${p.name}-desktop.png`, 
        fullPage: true 
      });
      console.log(`✅ ${p.name}`);
    } catch (e) {
      console.log(`❌ ${p.name}: ${e.message}`);
    }
  }
  
  await page.setViewport({ width: 375, height: 812 });
  for (const p of pages.slice(0, 4)) {
    try {
      await page.goto(p.url, { waitUntil: 'networkidle2', timeout: 15000 });
      await new Promise(r => setTimeout(r, 1500));
      await page.screenshot({ 
        path: `/Users/wang/Desktop/Code/gwtestnb/screenshots/${p.name}-mobile.png`, 
        fullPage: true 
      });
      console.log(`✅ ${p.name} (mobile)`);
    } catch (e) {
      console.log(`❌ ${p.name} (mobile): ${e.message}`);
    }
  }
  
  await browser.close();
  console.log('\n所有截图完成！');
})();
