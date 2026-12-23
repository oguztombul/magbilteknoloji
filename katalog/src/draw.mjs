import fs from 'fs'
// Logo tek kaynaktan gelir: sitenin assets klasörü.
const inner=f=>fs.readFileSync(new URL(`../../assets/${f}.svg`,import.meta.url),'utf8').replace(/^<svg[^>]*>|<\/svg>\s*$/g,'')
const LOGO={dark:inner('magbil'),light:inner('magbil-light')},LOGO_H=116
export const logo=(x,y,h,tone)=>`<g transform="translate(${x} ${y}) scale(${h/LOGO_H})" fill="${tone==='light'?'#fff':'#111318'}">${LOGO[tone]}</g>`
// logodaki A harfi, büyük zemin deseni
const markA=inner('a').match(/ d="([^"]+)"/)[1]
export const markOnly=(x,y,w,c)=>`<path transform="translate(${x} ${y}) scale(${w/119}) translate(-134 -7)" d="${markA}" fill="${c}"/>`

export const N='#1B1B19',L='#EDEAE1',M='#C9C3B3',P='#F7F5EF',A='#0756BD',W='#fff',K='#262622',D='#0E0E0D',G='#FFCF67',N2='#2B2B28'
export const wide='style="font-stretch:112%" font-weight="700"'
export const R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r?` rx="${r}"`:''}/>`
export const T=(x,y,t,sz,c,o='')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" ${o}>${t}</text>`
export const cable=(d,c=A,w=1.15)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
export const plug=(x,y,w=3.6,h=5)=>R(x-w/2,y,w,h,A)
export const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" aria-hidden="true">${b}</svg>`
// a cropped window of a larger drawing
export const crop=(x,y,w,h,[vx,vy,vw,vh],b)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid slice" style="overflow:hidden">${b}</svg>`

// layout: 12 columns, 14 pt baseline
const LINE=14*25.4/72
export const line=n=>n*LINE
export const col=n=>16+15.25*(n-1)
export const span=n=>15.25*n-5
export const box=(x,y,w,html,cl='')=>`<div class="box ${cl}" style="left:${x}mm;top:${y}mm;width:${w}mm">${html}</div>`
export const text=(c,n,ln,html,cl='')=>box(col(c),line(ln),span(n),html,cl)
export const table=(r,cl='')=>`<table class="${cl}">${r.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table>`
export const list=b=>`<ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul>`
