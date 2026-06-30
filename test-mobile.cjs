const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  
  // Mobile menu test
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));
  
  // Find and click hamburger menu
  const menuBtn = await page.$('nav button.lg\\:hidden');
  if (menuBtn) {
    await menuBtn.click();
    await new Promise(r => setTimeout(r, 800));
    const contactLink = await page.$('a[href="/contact"]');
    if (contactLink) {
      await contactLink.click();
      await new Promise(r => setTimeout(r, 1500));
      const body = await page.evaluate(() => document.body.innerText);
      console.log(`${body.includes('在线留言') ? '✅' : '❌'} 移动端菜单 -> 联系我们`);
    } else {
      console.log('❌ 未找到联系链接');
    }
  } else {
    console.log('❌ 未找到移动端菜单按钮');
  }
  
  // 404 page test
  await page.goto('http://localhost:4173/nonexistent', { waitUntil: 'networkidle2' });
  const body404 = await page.evaluate(() => document.body.innerText);
  console.log(`${body404.includes('404') ? '✅' : '❌'} 404页面显示`);
  
  await browser.close();
})();
