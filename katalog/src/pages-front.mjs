// Kapak, tanıtım, genel bakış
import {R,T,N,L,M,A,W,N2,wide,svg,cable,plug,box,text,logo,markOnly} from './draw.mjs'
import {man,sit,desk,bed,ap,cam,ipPhone} from './figures.mjs'
import {sw48,fw1u,srv,rack} from './devices.mjs'
import {building} from './building.mjs'
import {folio,mark} from './parts.mjs'

export const cover=c=>svg(R(-3,-3,216,303,L)+building()+logo(16,14,13,'dark'))+box(16,35,185,`<h1>${c.cover.title}</h1>`)+box(16,70,150,`<p class="lead">${c.cover.text}</p>`)+box(154,17.6,40,`<p style="text-align:right"><b>${c.cover.place}</b></p>`)

export const about=(c,n)=>{const a=c.about;return svg(R(-3,-3,216,156,N)+markOnly(104,8,150,N2))
 +text(1,11,10,`<h1>${a.title}</h1>`,'on-dark')+text(1,7,15.5,a.text.map(t=>`<p class="lead">${t}</p>`).join(''),'on-dark')
 +text(1,5,34,`<h2 class="big">${a.howTitle}</h2>${a.how.map(([t,x])=>`<h3 style="margin-top:7pt">${t}</h3><p>${x}</p>`).join('')}`)
 +text(7,6,34,`<h2 class="big">${a.tocTitle}</h2><table class="toc tight" style="margin-top:7pt">${a.toc.map(([p,t])=>`<tr><th scope="row"><a href="#s${p}">${p}</a></th><td><a href="#s${p}">${t}</a></td></tr>`).join('')}</table>`)+folio(n)}

export const overview=(c,n)=>{const o=c.overview,fx=58,fw=82,fy=88,cy=116,port=(b,k)=>fx+fw*.025+b*(.0325*fw*6+fw*.013)+k*.0325*fw+.0325*fw*.48,rx=[16,61,106,151],rw=43
 const yb=cy+4.8,yr=147,f=yr+40
 let g=cable(`M-4 ${fy+4.2}H${fx}`)+T(16,fy+1,'İnternet',4.4,N,wide)+fw1u(fx,fy,fw)
 const q=fx+.868*fw;g+=sw48(fx,cy,fw)+cable(`M${q} ${fy+5}V${cy+3}`)+plug(q,fy+4,1.8,2.6)+plug(q,cy+1.2,1.8,2.6)
 g+=T(fx,fy-3,'Firewall',4.4,N,wide)+T(fx,cy-3,'Ana switch',4.4,N,wide)
 // santral
 g+=R(146,58,48,22,W)+[156,170,184].map(x=>ipPhone(x,62)).join('')+T(146,55.5,'Santral',4.4,N,wide)+cable(`M${fx+fw} ${fy+4.2}H168.500a1.500 1.500 0 0 0 1.500-1.500V80`)
 // odalar
 rx.forEach((x,i)=>{g+=R(x,yr,rw,40,i==3?N:W)})
 g+=bed(rx[0]+4,f)+man(rx[0]+35,f,{phone:1})+sit(rx[1]+9,f)+desk(rx[1]+12,f)+man(rx[1]+35,f)
 g+=[0,1].map(j=>R(rx[2]+4,f-1-j*8.5,20,1,N)+[0,1].map(k=>R(rx[2]+5.5+k*8.5,f-6.5-j*8.5,7,5.5,(j+k)%2?A:M)).join('')).join('')+R(rx[2]+4,f-18,1,18,N)+R(rx[2]+23,f-18,1,18,N)+R(rx[2]+29,f-20,11,20,N)+R(rx[2]+30.2,f-18.8,8.6,18.8,M)+R(rx[2]+36.6,f-10,1,3,N)+R(rx[2]+25.6,f-12,2.4,4,A)
 g+=rack(rx[3]+7,yr+9,29,29)+[9.5,15.5,21.5].map(d=>srv(rx[3]+7,yr+d,29,5)).join('')+R(rx[3]+7,yr+28,29,8.5,'#1C1E22')+R(rx[3]+18,yr+30,7,4.5,'#5B93B5')
 g+=rx.slice(0,3).map(x=>R(x,f-.4,rw,1.6,N)).join('')
 const lv=[133,137,137,133],ps=[port(0,0),port(1,2),port(2,1),port(3,4)]
 rx.forEach((x,i)=>{const p=ps[i],t=i==2?x+14:x+rw/2,d=t>p?1:-1;g+=plug(p,yb-.6,1.9,2.6);if(i==1){g+=cable(`M${p} ${yb+1}V${yr+3}`)+ap(p,yr+3);return}g+=cable(`M${p} ${yb+1}V${lv[i]-1.5}a1.500 1.500 0 0 ${d>0?0:1} ${1.5*d} 1.500H${t-1.5*d}a1.500 1.500 0 0 ${d>0?1:0} ${1.5*d} 1.500V${i==3?yr+7.5:yr+3}`)+(i==0?ap(t,yr+3):i==2?cam(t,yr+3):'')})
 g+=['Oda','Ofis','Depo','Sunucu odası'].map((t,i)=>T(rx[i],f+7,t,4.4,N,wide)).join('')
 // kamera kaydı ve bilgi işlem
 const mx=154,mf=134
 g+=cable(`M48 ${cy+4}H${fx}`)+R(16,cy-10,32,24,W)+[0,1].map(j=>[0,1].map(k=>R(19+k*13.5,cy-7+j*9.5,12.5,8,N)+R(20+k*13.5,cy-6+j*9.5,10.5,6,M)).join('')).join('')+T(16,cy-12.5,'Kamera kaydı',4.4,N,wide)
 g+=cable(`M${fx+fw} ${cy+4}H${mx}`)+R(mx,cy-10,40,mf-cy+3.5,W)+sit(mx+10,mf-6.5)+desk(mx+13,mf-6.5,14)+man(mx+33,mf-6.5)
 g+=mark(fx+fw-2,cy-4,1)+mark(fx+fw-2,fy-4.5,2)+mark(rx[0]+rw-5,yr+6,3)+mark(rx[3]+rw-1,yr+1,4)+mark(192,58,5)+mark(47,cy+13,6)+mark(rx[2]+rw-5,yr+6,7)+mark(mx+39,cy-10,8)
 const row=i=>o.items.slice(...i).map(([k,t,d])=>`<tr><th scope="row" style="width:8mm">${k}</th><td><h3>${t}</h3>${d}</td></tr>`).join('')
 return svg(R(-3,54,216,160,L)+`<g transform="translate(0 12)">${g}</g>`)+text(1,11,3,`<h2>${o.title}</h2>`)+text(1,6,45,`<table>${row([0,4])}</table>`)+text(7,6,45,`<table>${row([4,8])}</table>`)+text(1,10,56.3,`<p><b>${o.note}</b></p>`)+folio(n)}
