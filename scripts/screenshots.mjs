import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
await mkdir('.local/screenshots',{recursive:true})
const browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL || undefined})
const page=await browser.newPage({viewport:{width:1440,height:1100},deviceScaleFactor:1})
await page.goto('http://127.0.0.1:5173')
await page.locator('.love-hero').waitFor()
await page.evaluate(()=>document.fonts.ready)
await page.screenshot({path:'.local/screenshots/home-desktop.png',fullPage:true})
for(const route of ['diary','album','anniversary','wishes','settings']) {
  await page.goto(`http://127.0.0.1:5173/#${route}`)
  await page.getByRole('heading',{level:1}).waitFor()
  await page.screenshot({path:`.local/screenshots/${route}-desktop.png`,fullPage:true})
}
await page.setViewportSize({width:390,height:844})
await page.goto('http://127.0.0.1:5173/#home')
await page.locator('.love-hero').waitFor()
await page.screenshot({path:'.local/screenshots/home-mobile.png',fullPage:true})
await browser.close()
console.log('Desktop and mobile screenshots saved in .local/screenshots')
