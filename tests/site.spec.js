// Responsive layout and navigation / Адаптивність та навігація
const {test,expect}=require('@playwright/test');
const pages=['/','/pages/news.html','/pages/about.html','/pages/live.html','/pages/music.html','/pages/media.html','/pages/contact.html','/pages/repertoire.html','/pages/shop.html','/pages/legal.html','/pages/privacy.html'];
for(const width of [320,375,390,430,768,1024,1280,1440,1920,2560]){
 test('Layout '+width+'px',async({page})=>{
 await page.setViewportSize({width,height:900});
 for(const path of pages){
 const errors=[];const listener=e=>errors.push(e.message);page.on('pageerror',listener);
 const response=await page.goto(path);expect(response.ok(),path).toBeTruthy();
 await expect(page.locator('main')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path).toBeTruthy();
 expect(errors,path).toEqual([]);page.off('pageerror',listener);
 }
 });
}
// Interactive components / Інтерактивні компоненти
test('Mobile menu',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/');await page.locator('.menu').click();await expect(page.locator('#nav')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#nav')).toBeHidden();});
test('Carousel',async({page})=>{await page.goto('/');await page.locator('[data-step="1"]').click();await expect(page.locator('#slide-count')).toHaveText('02 / 05');await page.locator('[data-step="-1"]').click();await expect(page.locator('#slide-count')).toHaveText('01 / 05');});
test('Gallery filter and viewer',async({page})=>{await page.goto('/pages/media.html');await page.locator('[data-filter="stage"]').click();await expect(page.locator('.gallery figure:visible')).toHaveCount(2);await page.locator('.gallery figure:visible a').first().click();await expect(page.locator('#lightbox')).toBeVisible();await page.keyboard.press('ArrowRight');await expect(page.locator('#viewer-count')).toHaveText('2 / 2');await page.keyboard.press('Escape');await expect(page.locator('#lightbox')).toBeHidden();});
test('Music catalogue',async({page})=>{await page.goto('/pages/music.html');await expect(page.locator('.album-card')).toHaveCount(3);await page.locator('#catalog-filter').selectOption('classical');await expect(page.locator('.album-card')).toHaveCount(1);});
test('Concert search',async({page})=>{await page.goto('/pages/live.html');await expect(page.locator('.event-row')).toHaveCount(3);await page.locator('#catalog-search').fill('Lviv');await expect(page.locator('.event-row')).toHaveCount(1);});
test('Internal links',async({page,request})=>{for(const path of pages){await page.goto(path);const links=await page.locator('a[href]').evaluateAll(as=>as.map(a=>a.href).filter(h=>h.startsWith(location.origin)&&!h.includes('#')));for(const link of new Set(links)){expect((await request.get(link)).ok(),link).toBeTruthy();}}});