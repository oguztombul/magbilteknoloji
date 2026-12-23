// npm run build -> out/ içindeki PDF'ler ve sitedeki /katalog sayfası
import fs from 'fs'
import path from 'path'
import {fileURLToPath,pathToFileURL} from 'url'
import {chromium} from 'playwright-core'
import {PDFDocument} from 'pdf-lib'
import {cover,about,overview} from './src/pages-front.mjs'
import {wifi,fiber,firewall,server,support,pbx} from './src/pages-it.mjs'
import {camera,alarm,access,home,hotel,software} from './src/pages-security.mjs'
import {sectors,process,back} from './src/pages-end.mjs'

const root=path.dirname(fileURLToPath(import.meta.url)),out=path.join(root,'out')
const PAGES=[cover,about,overview,wifi,fiber,firewall,server,support,pbx,camera,alarm,access,home,hotel,software,sectors,process,back]
const MM=72/25.4,BLEED=3,TITLE='Magbil Teknoloji Katalog'
const content=JSON.parse(fs.readFileSync(path.join(root,'content/katalog.json'),'utf8'))
const read=p=>fs.readFileSync(path.join(root,p),'utf8')
const url=p=>pathToFileURL(path.join(root,p)).href

// Her sayfa sabit yerleşimlidir; sayfalamayı Chromium yapar, taşma payı sayfanın içinde çizilir.
const fonts=read('fonts/fonts.css').replace(/url\(\.\//g,`url(${url('fonts')}/`)
const theme=read('src/theme.css')
const SITE_PDF='magbil-teknoloji-katalog.pdf'

const sheets=()=>PAGES.map((p,i)=>`<section class="sheet" id="s${i+1}"><div class="trim">${p(content,i+1)}</div></section>`).join('')

function html(print){
  const w=210+(print?2*BLEED:0),h=297+(print?2*BLEED:0)
  const pages=sheets()
  const body=print?pages.replace(/<a href="[^"]*">(.*?)<\/a>/g,'$1'):pages
  return `<!doctype html><html lang="tr" class="${print?'print':'web'}"><head><meta charset="utf-8"><title>${TITLE}</title>
<style>${fonts}${theme}</style>
<style>@page{size:${w}mm ${h}mm;margin:0}</style></head><body>${body}</body></html>`
}

// /katalog: PDF ile aynı sayfalar. Dar ekranda A4 genişliği ekrana sığdırılır.
function sitePage(){
  const fit=`const pages=document.querySelector('.pages'),fit=()=>{pages.style.zoom=Math.min(1,document.documentElement.clientWidth/(210*96/25.4))};fit();addEventListener('resize',fit)`
  return `<!doctype html><html lang="tr" class="web"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Katalog | Magbil Teknoloji</title><meta name="description" content="${content.cover.text}">
<link rel="canonical" href="https://oguztombul.github.io/magbilteknoloji/katalog/"><link rel="icon" href="../assets/a.svg">
<style>${read('fonts/fonts.css').replace(/url\(\.\//g,'url(fonts/')}${theme}${read('src/site.css')}</style><style>@page{size:210mm 297mm;margin:0}</style></head><body>
<header class="bar"><a href="../"><img src="../assets/magbil-light.svg" width="130" height="28" alt="MAGBİL ana sayfa"></a><a class="pdf" href="${SITE_PDF}" download>PDF indir</a></header>
<main class="pages">${sheets()}</main><script>${fit}</script></body></html>`
}

async function finish(file,print){
  const doc=await PDFDocument.load(fs.readFileSync(file))
  doc.setTitle(TITLE,{showInWindowTitleBar:true}); doc.setAuthor('Magbil Teknoloji'); doc.setLanguage('tr-TR')
  for(const p of doc.getPages()){
    const off=print?BLEED*MM:0,W=210*MM+2*off,H=297*MM+2*off,top=p.getHeight()
    p.setMediaBox(0,top-H,W,H); p.setCropBox(0,top-H,W,H); p.setBleedBox(0,top-H,W,H); p.setTrimBox(off,top-H+off,210*MM,297*MM)
  }
  fs.writeFileSync(file,await doc.save())
}

async function render(browser,print){
  const name=print?'katalog-baski':'katalog-web',page=await browser.newPage(),htmlFile=path.join(out,`${name}.html`)
  fs.writeFileSync(htmlFile,html(print))
  page.on('pageerror',e=>{throw e})
  await page.goto(pathToFileURL(htmlFile).href)
  await page.evaluate(()=>document.fonts.ready)
  const file=path.join(out,`${name}.pdf`)
  await page.pdf({path:file,preferCSSPageSize:true,printBackground:true,tagged:true,outline:!print})
  await page.close(); await finish(file,print)
  console.log(name,(fs.statSync(file).size/1e6).toFixed(2)+' MB')
}

fs.mkdirSync(out,{recursive:true})
const browser=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch())
try{await Promise.all([render(browser,false),render(browser,true)])}finally{await browser.close()}
fs.copyFileSync(path.join(out,'katalog-web.pdf'),path.join(root,SITE_PDF))
fs.writeFileSync(path.join(root,'index.html'),sitePage())
