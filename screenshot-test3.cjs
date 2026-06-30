const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  
  // Use keyboard End key to scroll to bottom naturally
  await page.keyboard.press('End');
  await new Promise(r => setTimeout(r, 3000));
  
  await page.screenshot({ 
    path: '/Users/wang/Desktop/Code/gwtestnb/screenshots/01-首页-desktop-v3.png', 
    fullPage: true 
  });
  
  console.log('✅ 首页截图完成（End键滚动）');
  await browser.close();
})();
