// npm run check: üretilen katalogda ölçülebilen hataları arar.
import fs from 'fs'
import {chromium} from 'playwright-core'
import {PDFDocument} from 'pdf-lib'
const errors=[],MAX_MB=10,PAGES=18,SAFE_MM=5,MIN_PT=7.5
const norm=s=>s.replace(/[’']/g,"'").replace(/\*\*/g,'').replace(/\s+/g,' ')
const content=JSON.parse(fs.readFileSync('content/katalog.json','utf8'))
const strings=o=>typeof o==='string'?[o]:Object.values(o).flatMap(strings)
for(const [name,w,h] of [['katalog-web',210,297],['katalog-baski',216,303]]){
  const bytes=fs.readFileSync(`out/${name}.pdf`),doc=await PDFDocument.load(bytes),mm=x=>x*25.4/72
  if(bytes.length>MAX_MB*1e6)errors.push(`${name}: ${MAX_MB} MB üstünde`)
  if(doc.getPageCount()!==PAGES)errors.push(`${name}: ${doc.getPageCount()} sayfa`)
  for(const p of doc.getPages()){const m=p.getMediaBox(),t=p.getTrimBox();if([mm(m.width)-w,mm(m.height)-h,mm(t.width)-210,mm(t.height)-297].some(d=>Math.abs(d)>.1))errors.push(`${name}: sayfa ölçüsü yanlış`)}
}

const browser=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch()),page=await browser.newPage({viewport:{width:900,height:1200}})
await page.goto(new URL('./out/katalog-web.html',import.meta.url).href); await page.evaluate(()=>document.fonts.ready)
const printed=norm(await page.evaluate(()=>document.body.innerHTML.replace(/<br>/g," ").replace(/<[^>]*>/g,"").replace(/&amp;/g,"&")))
for(const s of strings({...content,contact:{}}))if(!printed.includes(norm(s)))errors.push(`Basılmayan metin: ${s}`)
errors.push(...await page.evaluate(({SAFE_MM,MIN_PT})=>{
  const out=[],mm=96/25.4
  if(/EKSİK/.test(document.body.innerText))out.push('[EKSİK] kalmış')
  document.querySelectorAll('.sheet').forEach((s,i)=>{
    const o=s.getBoundingClientRect(),items=[]
    const add=(el,node,group)=>{const r=document.createRange();r.selectNodeContents(node);for(const b of r.getClientRects())if(b.width>1)items.push({x:(b.left-o.left)/mm,y:(b.top-o.top)/mm,r:(b.right-o.left)/mm,b:(b.bottom-o.top)/mm,t:node.textContent.trim().slice(0,30),group})}
    s.querySelectorAll('.box').forEach((box,g)=>{const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();)if(n.textContent.trim()){add(box,n,g);if(parseFloat(getComputedStyle(n.parentElement).fontSize)*.75<MIN_PT)out.push(`s${i+1} küçük yazı: ${n.textContent.slice(0,30)}`)}})
    s.querySelectorAll('svg text').forEach((t,g)=>{const b=t.getBoundingClientRect();if(!b.width)return;const cut=t.closest('svg svg');if(cut)return;items.push({x:(b.left-o.left)/mm,y:(b.top-o.top)/mm,r:(b.right-o.left)/mm,b:(b.bottom-o.top)/mm,t:t.textContent,group:'t'+g});if(parseFloat(t.getAttribute('font-size'))*72/25.4<MIN_PT)out.push(`s${i+1} küçük şema yazısı: ${t.textContent}`)})
    for(const a of items)if(a.x<SAFE_MM||a.y<SAFE_MM||a.r>210-SAFE_MM||a.b>297-SAFE_MM)out.push(`s${i+1} kenara yakın: ${a.t}`)
    items.forEach((a,k)=>items.slice(k+1).forEach(b=>{if(a.group!==b.group&&Math.min(a.r,b.r)-Math.max(a.x,b.x)>.3&&Math.min(a.b,b.b)-Math.max(a.y,b.y)>1.2)out.push(`s${i+1} çakışma: ${a.t} / ${b.t}`)}))
  })
  return out
},{SAFE_MM,MIN_PT}))
await browser.close()
console.log(errors.length?errors.join('\n'):'Kontrol temiz')
process.exitCode=errors.length?1:0
