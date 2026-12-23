// Ön paneller gerçek 1U cihaz oranlarıyla, marka göstermeden çizildi. Birim: mm.
import {R} from './draw.mjs'
export const rj=(x,y,s,o={})=>{const{f='#15171b',st='#8c949c',led='#2fae66',up=false}=o;const n=up?`M${x+s*.3} ${y+s*.12}h${s*.4}v${s*.16}h${s*.16}v${s*.56}h${-s*.72}v${-s*.56}h${s*.16}z`:`M${x+s*.14} ${y+s*.16}h${s*.72}v${s*.56}h${-s*.16}v${s*.16}h${-s*.4}v${-s*.16}h${-s*.16}z`
return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${st}"/><path d="${n}" fill="${f}"/><rect x="${x+s*.06}" y="${up?y+s*.86:y+s*.02}" width="${s*.2}" height="${s*.1}" fill="${led}"/>`}
export const sfp=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#9aa2aa"/><rect x="${x+w*.07}" y="${y+h*.12}" width="${w*.86}" height="${h*.76}" fill="#1b1e23"/><rect x="${x+w*.07}" y="${y+h*.12}" width="${w*.86}" height="${h*.16}" fill="#4a525b"/>`
// 1U units: width w, height w*44/440
export function sw48(x,y,w){const h=w*.1,s=h*.325;let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c1e22"/><rect x="${x}" y="${y+h*.1}" width="${w*.012}" height="${h*.8}" fill="#f0c419"/>`
 for(let b=0;b<4;b++)for(let c=0;c<6;c++)for(let r=0;r<2;r++)g+=rj(x+w*.025+b*(s*6+w*.013)+c*s,y+h*.19+r*s*1.04,s*.97,{up:r==0,st:'#7d858d'})
 const q=x+w*.025+4*(s*6+w*.013)
 for(let c=0;c<2;c++)for(let r=0;r<2;r++)g+=sfp(q+c*s*.98,y+h*.2+r*s*.95,s*.92,s*.85)
 g+=rj(q+s*2.2,y+h*.17,s*.95,{st:'#7d858d'})+`<rect x="${q+s*2.3}" y="${y+h*.62}" width="${s*.75}" height="${s*.4}" fill="#565e66"/>`
 return g}
export function fw1u(x,y,w){const h=w*.103,s=h*.29;const X=f=>x+w*f;let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2f3f4" stroke="#6b737b" stroke-width="${h*.018}"/><rect x="${x+h*.05}" y="${y+h*.05}" width="${w-h*.1}" height="${h*.9}" fill="none" stroke="#b9bfc5" stroke-width="${h*.012}"/>`
 const st='#8a929a'; for(let i=0;i<4;i++)g+=`<rect x="${X(.198)}" y="${y+h*(.48+i*.09)}" width="${h*.05}" height="${h*.05}" fill="#555d65"/>`
 g+=`<rect x="${X(.229)}" y="${y+h*.5}" width="${h*.1}" height="${h*.3}" fill="#2f6fb5"/>`+rj(X(.255),y+h*.5,s*1.05,{st})
 for(let r=0;r<2;r++)g+=rj(X(.306),y+h*(.23+r*.29),s,{st,up:r==0})
 for(let b=0;b<2;b++)for(let c=0;c<4;c++)for(let r=0;r<2;r++)g+=rj(X(.355+b*.168)+c*s*1.13,y+h*(.23+r*.29),s,{st,up:r==0})
 for(let c=0;c<4;c++)for(let r=0;r<8;r++)g+=r%1==0&&c<2?`<rect x="${X(.499)+c*h*.09}" y="${y+h*(.24+r*.07)}" width="${h*.05}" height="${h*.025}" fill="#444b52"/>`:''
 for(let c=0;c<2;c++)for(let r=0;r<2;r++)g+=sfp(X(.669)+c*s*1.13,y+h*(.24+r*.28),s*1.08,s*.9)
 for(let c=0;c<4;c++)for(let r=0;r<2;r++)g+=sfp(X(.748)+c*s*1.1,y+h*(.24+r*.28),s*1.05,s*.9)
 return g}
export const rack=(x,y,w,h)=>R(x-3,y-2.500,w+6,h+4,'#0E0E0D')+R(x-1.200,y-1,w+2.400,h+1,'#4A4A44')
export const patch=(x,y,w)=>{const s=w/174;let g='';g+=R(0,0,174,14.500,'#2B2E33');for(let i=0;i<24;i++){const q=4+i*6.800+Math.floor(i/6)*2.500;g+=rj(q,5,5.400,{st:'#9AA1A8',led:'#9AA1A8'})+R(q,1.800,5.400,2,'#fff')}return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`}
export const srv=(x,y,w,h=9.500)=>{let g=R(x,y,w,h,'#3A3E45');const n=8,b=(w-3)/n;for(let i=0;i<n;i++)g+=R(x+1.500+i*b,y+1.200,b-.7,h-2.400,'#1E2025')+[0,1,2,3].slice(0,Math.max(1,Math.round((h-3.3)/1.55))).map(j=>R(x+2.300+i*b,y+2.300+j*1.550,b*.5,.5,'#6B727C')).join('')+R(x+1.500+i*b+b-2,y+2.200,.8,.8,'#2fae66');return g}
export const ups=(x,y,w)=>R(x,y,w,13,'#1C1E22')+R(x+w*.4,y+3,w*.2,7,'#5B93B5')+[0,1,2,3,4,5].map(i=>R(x+4,y+2.500+i*1.500,w*.28,.6,'#4a525b')+R(x+w*.66,y+2.500+i*1.500,w*.28,.6,'#4a525b')).join('')
