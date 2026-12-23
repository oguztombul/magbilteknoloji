// Kamera, alarm ve yangın, geçiş kontrolü, akıllı ev, otel otomasyonu, yazılım
import {R,T,N,L,M,P,A,W,K,G,wide,svg,cable,box,text,table} from './draw.mjs'
import {man,sit,desk,bed,sofa,lamp,plant,cam,win} from './figures.mjs'
import {head,cta,who,changes,deliver,gap,label,step,at} from './parts.mjs'

// üstten vaziyet planı: her kameranın gördüğü alan
export const camera=(c,n)=>{const s=c.solutions[n],x0=16,y0=160,w=178,h=101
 const cone=(x,y,deg,r=62,half=40)=>{const p=a=>`${(x+r*Math.cos(a*Math.PI/180)).toFixed(2)} ${(y+r*Math.sin(a*Math.PI/180)).toFixed(2)}`;return `<path d="M${x} ${y}L${p(deg-half)}A${r} ${r} 0 0 1 ${p(deg+half)}Z" fill="${A}" fill-opacity=".16" stroke="${A}" stroke-width=".35"/>`}
 const car=(x,y,f)=>R(x,y,9,17,f,2)+R(x+1.3,y+4,6.4,3.2,W)+R(x+1.3,y+12,6.4,2.2,W)
 const cams=[[76,182,172],[76,238,188],[142,182,8],[142,238,-8]]
 let g=R(-3,146,216,125,L)+R(x0,y0,w,h,W)
 g+=[0,1,2,3,4,5].map(i=>R(20,166+i*15.5,20,.6,M)).join('')+`<g transform="rotate(90 30 174)">${car(25.5,165.5,N)}</g><g transform="rotate(90 30 205)">${car(25.5,196.5,M)}</g><g transform="rotate(90 30 220.500)">${car(25.5,212,A)}</g>`
 g+=`<clipPath id="arsa"><rect x="${x0}" y="${y0}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#arsa)">${cams.map(a=>cone(...a)).join('')}</g>`
 g+=R(76,182,66,56,P)+`<rect x="76" y="182" width="66" height="56" fill="none" stroke="${N}" stroke-width="2"/>`+R(76,212,20,1,N)+R(122,212,20,1,N)
 g+=cone(109,214,90,22,38)+cable('M109 214V206')
 g+=cams.map(([x,y])=>cable(`M${x} ${y}V${y<200?191:229}H${x<100?98:120}V${y<200?200:206}`,A,.9)).join('')
 g+=R(92,198,34,10,N)+R(94,200,14,6,M)+[0,1,2].map(i=>`<circle cx="${113+i*4}" cy="203" r="1" fill="${i==0?G:M}"/>`).join('')
 g+=[...cams.map(a=>a.slice(0,2)),[109,214]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.200" fill="${W}" stroke="${N}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="1.200" fill="${A}"/>`).join('')
 g+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="${N}" stroke-width="1.2"/>`+R(193,196,2.4,28,W)+R(188,195,8,1.6,N)+R(188,223.5,8,1.6,N)
 g+=T(16,155,'Örnek yerleşim: beş kamera, bir kayıt cihazı',4.6,N,wide)+T(194,155,'Mavi alanlar görüş açısını gösterir',3.5,K,'text-anchor="end"')+T(19.500,257.500,'Otopark',4.2,N,wide)+T(174,211.5,'Giriş',4.2,N,wide)+label(109,234,'Lobi',4.2)+label(109,195.5,'Kayıt',3.8)
 return svg(g)+head(s,1,12,3)+text(1,5,10,`<p>${s.problem}</p>${who(s)}${changes(s)}`)+text(7,6,10,table(s.tech,'tight')+deliver(s))+cta(c,s.cta,n)}

// solda alarm hattı, sağda yangın hattı, iki ayrı panel
export const alarm=(c,n)=>{const s=c.solutions[n],top=34,fh=40,F=[0,1,2].map(i=>top+(i+1)*fh),bot=top+3*fh
 const smoke=(x,y)=>R(x-3.5,y,7,1.5,N)+R(x-2.3,y+1.5,4.6,1.6,G)
 const pir=(x,y)=>R(x-1.6,y,3.2,5,W)+`<rect x="${x-1.6}" y="${y}" width="3.2" height="5" fill="none" stroke="${N}" stroke-width=".5"/>`+R(x-.8,y+1.2,1.6,1.6,A)
 let g=R(-3,-3,98,303,L)+R(8,top,76,3*fh,W)
 g+=win(30,F[0]-27,16,13)+at(28,F[0],1.3,bed(0,0))+at(68,F[0],1.3,man(0,0))
 g+=at(33,F[1],1.3,sit(0,0)+desk(3,0))+at(66,F[1],1.3,plant(0,0))
 g+=R(28,F[2]-27,15,27,N)+R(29.5,F[2]-25.5,12,25.5,M)+R(39,F[2]-14,1.2,4,N)+[0,1].map(j=>[0,1].map(k=>R(54+k*10,F[2]-9-j*9.5,9,8,(j+k)%2?A:M)).join('')).join('')
 g+=[0,1,2,3].map(i=>R(6,top+i*fh-1,80,2.2,N)).join('')+R(6,top,2,3*fh,N)+R(84,top,2,3*fh,N)
 g+=cable(`M16 ${top+14}V${bot+18}`)+cable(`M76 ${top+3}V${bot+18}`,'#B98216')
 g+=cable(`M16 ${top+14}H30`)+R(28.5,top+12.5,3,3,A)+cable(`M16 ${F[0]+13}H22`)+pir(23,F[0]+10.5)+cable(`M16 ${F[1]+11.5}H33`)+R(32,F[1]+10.6,4,1.9,A)
 g+=[0,1,2].map(i=>cable(`M76 ${top+i*fh+3}H58`,'#B98216')+smoke(57,top+i*fh+1.2)).join('')
 g+=R(8,bot+18,34,24,N)+R(12,bot+22,14,8,M)+[0,1,2].map(j=>[0,1,2].map(i=>R(30+i*3,bot+22+j*3,2,2,W)).join('')).join('')+R(50,bot+18,34,24,N)+R(54,bot+22,14,8,G)+[0,1,2].map(i=>R(72,bot+22+i*3,8,1.6,i?M:G)).join('')
 g+=label(25,bot+38,'Alarm',4.6,W)+label(67,bot+38,'Yangın',4.6,W)
 g+=cable(`M25 ${bot+42}V${bot+54}`)+R(19,bot+54,12,22,N,1.5)+R(20.4,bot+56.5,9.2,16.5,W)+R(21.8,bot+59,6.4,2,A)+R(21.8,bot+62.5,5,1.2,M)+cable(`M67 ${bot+42}V${bot+56}`,'#B98216')+`<path d="M58 ${bot+70}a9 14 0 0 1 18 0z" fill="${N}"/>`+R(56,bot+70,22,3,N)+R(63.5,bot+61,7,4,G)
 g+=label(25,bot+83,'Bildirim',4.2)+label(67,bot+83,'Siren',4.2)+T(8,26,'İki sistem, iki ayrı hat',4.6,N,wide)
 return svg(g)+head(s,7,6,3)+text(7,6,14,`<p>${s.problem}</p>${who(s)}${changes(s)}${deliver(s)}`)+text(7,6,37.5,table(s.tech,'tight'))+cta(c,s.cta,n)}

export const access=(c,n)=>{const s=c.solutions[n],f=254,k=2.3
 const reader=(x,y)=>R(x,y,5,8,N,.8)+R(x+1,y+1.2,3,3,M)+R(x+1,y+5.4,3,1.2,A)
 let g=R(-3,155,216,119,L)+cable('M52.500 178H176')
 // turnike
 g+=at(26,f,k,man(0,0,{phone:1}))+R(48,f-25,9,25,N)+reader(50,f-23)+`<path d="M57 ${f-19}l13 4M57 ${f-19}l9 10M57 ${f-19}l11-7" stroke="${N}" stroke-width="1.8"/>`+cable(`M52.500 177.425V${f-25}`)
 // kapı
 g+=R(92,f-46,26,46,N)+R(94.5,f-43.5,21,43.5,W)+R(110,f-22,2,7,N)+reader(83,f-28)+cable(`M85.500 178V${f-28}`)+at(128,f,k,man(0,0))
 // rapor ekranı
 g+=at(156,f,k,sit(0,0)+desk(3,0,14))+R(158,190,36,24,N)+R(159.5,191.5,33,21,W)+[0,1,2,3].map(i=>R(162,194.5+i*4.4,9,1.6,N)+R(174,194.5+i*4.4,[14,10,15,8][i],1.6,i==2?A:M)).join('')+cable('M176 178V190')
 // kontrol paneli
 g+=R(112,170,26,16,N)+label(125,179.8,'Kontrol',4.4,W)+R(-3,f,216,2,N)
 g+=label(52,f+9,'Turnike',4.4)+label(105,f+9,'Yetkili kapı',4.4)+label(170,f+9,'Geçiş raporu',4.4)+T(16,166,'Kart okunur, yetki denetlenir, geçiş kaydedilir',4.6,N,wide)
 return svg(g)+head(s,1,12,3)+text(1,5,8.5,`<p>${s.problem}</p>${who(s)}${deliver(s)}`)+text(7,6,8.5,changes(s)+gap(table(s.tech,'tight')))+cta(c,s.cta,n)}

// villa kesiti
export const home=(c,n)=>{const s=c.solutions[n],x=36,w=138,top=36,mid=70,gr=106
 const bulb=(q,y)=>R(q-.3,y,.6,4,N)+`<path d="M${q-3.500} ${y+7}a3.500 3.500 0 0 1 7 0z" fill="${G}"/>`
 const ac=(q,y)=>R(q,y,17,5,W)+`<rect x="${q}" y="${y}" width="17" height="5" fill="none" stroke="${N}" stroke-width=".6"/>`+R(q+2,y+3.2,13,.8,A)
 const curtain=(q,y,hh)=>R(q-1.5,y-1.5,25,1.5,N)+R(q,y,22,hh,'#C7D8E8')+R(q,y,5,hh,A)+R(q+17,y,5,hh,A)
 let g=R(-3,-3,216,122,L)+`<path d="M${x-8} ${top}L105 8L${x+w+8} ${top}Z" fill="${N}"/>`+R(x,top,w,gr-top,W)
 g+=curtain(44,44,16)+at(72,mid-1,1.25,bed(0,0))+at(110,mid-1,1.25,lamp(0,0))+R(120,44,1.4,mid-44,N)+at(134,mid-1,1.25,man(0,0))+win(146,46,20,13)
 g+=curtain(44,79,20)+at(74,gr-1,1.25,sofa(0,0))+at(110,gr-1,1.25,plant(0,0))+at(126,gr-1,1.25,man(0,0,{phone:1}))+R(144,gr-12,26,11,N)+R(143,gr-13.2,28,1.4,A)
 g+=R(x-2,top-1,w+4,2.4,N)+R(x-2,mid-1,w+4,2.4,N)+R(x-2,top,2.4,gr-top,N)+R(x+w-.4,top,2.4,gr-top,N)+R(-3,gr,216,2,N)
 // merkez hat: panelden ışık, klima ve perdeye
 g+=cable(`M118 ${gr-19}V74.500H52M118 74.500H152M118 74.500V40.500H52M118 40.500H156`,A,.9)
 g+=[[90,41],[156,41],[96,75],[152,75]].map(([q,y])=>bulb(q,y)).join('')+ac(68,44)+ac(70,78)+R(115,gr-25,6,8,N,.8)+R(116,gr-24,4,5,G)
 g+=[['Perde',55],['Klima',77],['Panel',118],['Aydınlatma',153]].map(([t,q])=>label(q,115,t,4.2)).join('')
 return svg(g)+head(s,1,12,26)+text(1,5,32.5,`<p>${s.problem}</p>${who(s)}${changes(s)}`)+text(7,6,32.5,table(s.tech)+deliver(s))+cta(c,s.cta,n)}

export const hotel=(c,n)=>{const s=c.solutions[n],y=i=>34+i*46
 const g=R(-3,-3,98,303,N)+cable(`M22 -4V${y(4)}`,G,1.6)+s.steps.map((_,i)=>step(22,y(i),i+1,W,N)).join('')
 return svg(g)+s.steps.map(([t,d],i)=>box(34,y(i)-3.7,52,`<h3 class="big" style="font-size:13pt">${t}</h3><p>${d}</p>`,'on-dark')).join('')
 +head(s,7,6,3)+text(7,6,14,`<p>${s.problem}</p>${who(s)}${changes(s)}${deliver(s)}`)+text(7,6,38.5,table(s.tech,'tight'))+cta(c,s.cta,n)}

const form=(x,y)=>R(x,y,14,11,N)+[0,1,2].map(i=>R(x+1.5,y+1.8+i*3,4,1.6,M)+R(x+7,y+1.8+i*3,5.5,1.6,W)).join('')
const doc=(x,y)=>`<path d="M${x+2} ${y-1}h7l3 3v9h-10z" fill="${N}"/>`+[0,1,2].map(i=>R(x+3.7,y+3+i*2.2,[4,6,5][i],.9,W)).join('')
// dağınık araçlar bir panelde toplanır; ofis, web sitesi ve mağaza aynı veriyi kullanır
export const software=(c,n)=>{const s=c.solutions[n],ys=[172,204,236],lb=(x,y,t)=>T(x,y,t,3.8,N,'text-anchor="middle" font-weight="700"')
 let g=R(-3,146,216,128,L)+form(20,ys[0]-6)+doc(20,ys[1]-6)+R(23.5,ys[2]-7,8,14,N,1)+R(24.7,ys[2]-5,5.6,8,M)+['Excel','Kâğıt','Telefon'].map((t,i)=>lb(27,ys[i]+12.5,t)).join('')
 g+=cable(`M36 ${ys[0]}H54a1.500 1.500 0 0 1 1.500 1.500V${ys[2]-1.5}a1.500 1.500 0 0 1-1.500 1.500H36M36 ${ys[1]}H78`)+cable(`M174 ${ys[0]}H151.500a1.500 1.500 0 0 0-1.500 1.500V${ys[2]-1.5}a1.500 1.500 0 0 0 1.500 1.500H174M128 ${ys[1]}H174`)
 g+=R(78,180,50,48,N)+R(81,186,44,39,W)+[0,1,2].map(i=>R(82+i*3,182.3,1.6,1.6,M)).join('')+R(81,186,11,39,M)+[0,1,2,3].map(i=>R(83,190+i*5,7,1.6,N)).join('')+R(96,190,25,4,A)+[0,1,2,3].map(i=>R(96,198+i*6,[25,18,22,14][i],2,N)).join('')+label(103,237,'Tek panel',4.6)
 g+=R(174,ys[0]-7,18,12,N)+R(175.2,ys[0]-5.8,15.6,9.6,W)+R(181.5,ys[0]+5,3,2,N)+R(179,ys[0]+7,8,1.2,N)
 g+=R(174,ys[1]-7,18,14,N,1)+R(175.2,ys[1]-3.6,15.6,9.4,W)+R(176.8,ys[1]-2,6,6,M)+R(184.4,ys[1]-1.6,5,1.2,A)+R(184.4,ys[1]+1,4,1,N)
 g+=`<path d="M174 ${ys[2]-6}h3l2.500 9h9l2.500-6.500h-12" fill="none" stroke="${N}" stroke-width="1.5"/><circle cx="181" cy="${ys[2]+6}" r="1.500" fill="${A}"/><circle cx="187" cy="${ys[2]+6}" r="1.500" fill="${A}"/>`
 g+=['Uygulama','Web sitesi','Mağaza'].map((t,i)=>lb(183,ys[i]+12.5,t)).join('')
 return svg(g)+head(s,1,12,3)+text(1,5,8.5,`<p>${s.problem}</p>${who(s)}${changes(s)}`)+text(7,6,8.5,table(s.tech,'tight')+deliver(s))+cta(c,s.cta,n)}
