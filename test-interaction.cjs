const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  const testNav = async (from, selector, expectedText, desc) => {
    await page.goto(from, { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1000));
    await page.click(selector);
    await new Promise(r => setTimeout(r, 1500));
    const body = await page.evaluate(() => document.body.innerText);
    const pass = body.includes(expectedText);
    console.log(`${pass ? '✅' : '❌'} ${desc}`);
    return pass;
  };
  
  // Test 1: Home -> Product
  await testNav('http://localhost:4173/', 'a[href="/products/luowensai"]', '螺纹塞 M6', '首页 -> 螺纹塞产品页');
  
  // Test 2: Home -> Factory
  await testNav('http://localhost:4173/', 'a[href="/factory"]', '生产能力概览', '首页 -> 工厂介绍');
  
  // Test 3: Home -> Customization
  await testNav('http://localhost:4173/', 'a[href="/customization"]', '定制需求表单', '首页 -> 定制服务');
  
  // Test 4: Home -> Contact
  await testNav('http://localhost:4173/', 'a[href="/contact"]', '在线留言', '首页 -> 联系我们');
  
  // Test 5: Product sidebar navigation
  await page.goto('http://localhost:4173/products/luowensai', { waitUntil: 'networkidle2' });
  await page.click('a[href="/products/luowengai"]');
  await new Promise(r => setTimeout(r, 1500));
  const body5 = await page.evaluate(() => document.body.innerText);
  console.log(`${body5.includes('螺纹盖') ? '✅' : '❌'} 产品页侧边栏 -> 螺纹盖`);
  
  // Test 6: Form submission
  await page.goto('http://localhost:4173/customization', { waitUntil: 'networkidle2' });
  await page.type('input[placeholder="请输入您的称呼"]', '测试用户');
  await page.type('input[placeholder="手机或微信"]', '13800138000');
  await page.select('select', '螺纹塞');
  await page.type('input[placeholder="材质、尺寸、颜色等"]', '尼龙 M8 黑色');
  await page.type('input[placeholder="例如：10000个"]', '5000');
  
  let dialogMsg = '';
  page.once('dialog', async dialog => {
    dialogMsg = dialog.message();
    await dialog.accept();
  });
  
  await page.click('button[type="submit"]');
  await new Promise(r => setTimeout(r, 1500));
  console.log(`${dialogMsg.includes('感谢') ? '✅' : '❌'} 定制表单提交: ${dialogMsg}`);
  
  // Test 7: Mobile menu
  await page.setViewport({ width: 375, height: 812 });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await page.click('button[class*="lg:hidden"]');
  await new Promise(r => setTimeout(r, 500));
  await page.click('a[href="/contact"]');
  await new Promise(r => setTimeout(r, 1500));
  const body7 = await page.evaluate(() => document.body.innerText);
  console.log(`${body7.includes('在线留言') ? '✅' : '❌'} 移动端菜单 -> 联系我们`);
  
  // Test 8: 404 page
  await page.goto('http://localhost:4173/nonexistent', { waitUntil: 'networkidle2' });
  const body8 = await page.evaluate(() => document.body.innerText);
  console.log(`${body8.includes('404') ? '✅' : '❌'} 404页面显示`);
  
  await browser.close();
  console.log('\n所有交互测试完成！');
})();
