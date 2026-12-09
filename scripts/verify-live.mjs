import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
const url='https://belugahust.github.io/us-and-days/'
const browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||undefined})
const page=await browser.newPage({viewport:{width:1440,height:1050}})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000})
await page.locator('.love-hero').waitFor({timeout:20000})
await page.evaluate(()=>document.fonts.ready)
const images=await page.locator('img').evaluateAll(async imgs=>Promise.all(imgs.map(async img=>{img.loading='eager';try{await img.decode();return {alt:img.alt,loaded:true}}catch{return {alt:img.alt,loaded:false,src:img.currentSrc}}})))
const checks=[]
for(const route of ['home','diary','album','anniversary','wishes','settings']){
  await page.goto(`${url}#${route}`)
  await page.getByRole('heading',{level:1}).waitFor()
  checks.push({route,title:await page.getByRole('heading',{level:1}).textContent(),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)})
}
await page.goto(url)
await page.locator('.love-hero').waitFor()
await mkdir('.local/screenshots',{recursive:true})
await page.screenshot({path:'.local/screenshots/live-desktop.png',fullPage:true})
await page.setViewportSize({width:390,height:844})
await page.screenshot({path:'.local/screenshots/live-mobile.png',fullPage:true})
console.log(JSON.stringify({url,status:response.status(),images,checks,errors},null,2))
await browser.close()
if(response.status()!==200||images.some(i=>!i.loaded)||checks.some(i=>i.overflow)||errors.length)process.exitCode=1
