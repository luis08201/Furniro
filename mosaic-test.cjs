const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({ignoreDefaultArgs:['--hide-scrollbars']});
 try {
 const p=await b.newPage();
 await p.goto(process.argv[2] || 'http://127.0.0.1:8134/');
 const gallery=p.locator('.home-ideas');
 for(const width of [1905,1440,768,375]){
 await p.setViewportSize({width,height:950});
 const data=await gallery.evaluate(async el=>{
 const box=el.lastElementChild.getBoundingClientRect();
 return Promise.all([...el.querySelectorAll('img')].map(async img=>{await img.decode();const rect=img.getBoundingClientRect();return [rect.left>=box.left-1 && rect.right<=box.right+1 && rect.bottom<=box.bottom+1,img.naturalWidth,rect.width]}))});
 assert.equal(data.length,9);data.forEach(([inside,w,d])=>assert(inside && w+1>=d));assert(data[0][1]>=274 && data[2][1]>=381 && data[6][1]>=425);console.log(width,'OK');
 if(width===1905){const png=await gallery.screenshot();require('fs').mkdirSync('qa',{recursive:true});await require('sharp')(png).resize(900).png().toFile('qa/mosaic.png')}
 }
 }finally{await b.close()}
})();