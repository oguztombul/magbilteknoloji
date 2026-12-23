// Sektörler, süreç, arka kapak
import QRCode from 'qrcode'
import {R,N,L,M,A,W,G,svg,crop,cable,plug,box,text,col,span,logo} from './draw.mjs'
import {man,sit,desk,ap} from './figures.mjs'
import {sw48,fw1u,patch,srv,rack} from './devices.mjs'
import {rooms,F} from './building.mjs'
import {folio,phone,step,at} from './parts.mjs'

const roomCable=i=>{const y=F[i]-22.9,x=[92,155,144,132][i];return cable(`M60 ${y}H222`)+ap(x,y)}
export const sectors=(c,n)=>{const s=c.sectors,h=54,y0=52,view=[[70.2,F[0]],[120.2,F[1]],[120.2,F[2]],[121,F[3]]]
 const g=s.rows.map((_,i)=>{const y=y0+i*h;return crop(-3,y,95,h-2,[view[i][0],view[i][1]-27,48.4,26.5],rooms()+roomCable(i))+R(-3,y+h-2.6,95,1.6,N)+R(-3,y-.6,95,1.6,N)}).join('')
 return svg(g+R(-3,271,216,29,N))+text(1,11,4,`<h2>${s.title}</h2>`)
 +s.rows.map((r,i)=>box(col(7),y0+i*h-1,span(6),`<h3 class="big">${r[0]}</h3><h3 style="margin-top:3.5pt">${s.needTitle}</h3><p>${r[1]}</p><h3 style="margin-top:3.5pt">${s.fitTitle}</h3><p>${r[2]}</p>`)).join('')
 +box(16,279,150,`<p><b>${s.note} ${phone(c)}</b></p>`,'on-dark')+box(174,280,20,`<p>${n}</p>`,'on-dark folio')}

const qr=(url,x,y,S,ec)=>{const q=QRCode.create(url,{errorCorrectionLevel:ec}).modules,k=q.size,m=S/k;let d='';for(let r=0;r<k;r++)for(let a=0;a<k;a++)if(q.get(r,a))d+=`M${(x+a*m).toFixed(3)} ${(y+r*m).toFixed(3)}h${m.toFixed(3)}v${m.toFixed(3)}h-${m.toFixed(3)}z`;return `<path d="${d}" fill="#000" shape-rendering="crispEdges"/>`}

// her adım bir satır, kablo sayfayı boydan boya iner
export const process=(c,n)=>{const s=c.process,Y=i=>52+i*57,X=112,FL=i=>Y(i)+47
 const pics=[
  f=>at(134,f,2,man(0,0))+at(166,f,2,man(0,0,{hat:1}))+R(172,f-27,13,17,W)+`<rect x="172" y="${f-27}" width="13" height="17" fill="none" stroke="${N}" stroke-width=".8"/>`+[0,1,2,3].map(i=>R(174.5,f-24+i*3.2,[8,5,7,4][i],1.1,i==1?A:N)).join(''),
  f=>R(128,f-42,60,32,W)+`<rect x="128" y="${f-42}" width="60" height="32" fill="none" stroke="${N}" stroke-width="1.2"/>`+R(150,f-38,16,5,N)+[134,152,170].map(x=>R(x,f-20,12,5,M)).join('')+cable(`M158 ${f-33}V${f-26.5}M140 ${f-20}V${f-26.5}H176V${f-20}M158 ${f-26.5}V${f-20}`)+R(124,f-9,68,1.8,N)+R(128,f-7.2,1.8,7.2,N)+R(186,f-7.2,1.8,7.2,N),
  f=>rack(148,f-38,38,34)+patch(148,f-37,38)+sw48(148,f-32,38)+fw1u(148,f-26.5,38)+srv(148,f-21,38,8)+srv(148,f-12,38,7)+at(130,f,2,man(0,0,{hat:1}))+R(137,f-7,8,7,A)+cable(`M155 ${f-35}C155 ${f-31} 160 ${f-34} 160 ${f-30}`,A,.8),
  f=>R(124,f-42,26,16,N)+R(125.5,f-40.5,23,13,W)+`<path d="M131.500 ${f-34.5}l4 4 7.500-7.500" fill="none" stroke="${A}" stroke-width="2"/>`+R(156,f-42,26,16,N)+R(157.5,f-40.5,23,13,M)+[0,1,2].map(i=>R(160,f-38+i*3.5,[17,11,14][i],1.5,N)).join('')+at(136,f,1.7,sit(0,0)+desk(3,0,15))+at(178,f,1.35,man(0,0,{hat:1}))]
 const g=cable(`M22 -4V${Y(3)+6}`,A,1.6)+s.steps.map((_,i)=>step(22,Y(i)+6,i+1,N,W)+R(X,Y(i),104,49,L)+pics[i](FL(i))+R(X,FL(i),104,2,N)).join('')
 return svg(g)+box(34,4*14*25.4/72,150,`<h2>${s.title}</h2>`)
 +s.steps.map(([t,d,o],i)=>box(34,Y(i)+2.3,70,`<h3 class="big">${t}</h3><p style="margin-top:3.5pt">${d}.</p><h3 style="margin-top:7pt">${s.getTitle}</h3><p>${o}</p>`)).join('')+folio(n)}

export const back=c=>{const b=c.back,k=c.contact,S=50,qx=132,qy=150
 const g=R(-3,-3,216,303,N)+logo(16,16,16,'light')+R(qx-12,qy-12,S+24,S+31,W)+qr(k.whatsapp,qx,qy,S,'M')+cable(`M-4 240H${qx+S/2-2}a2 2 0 0 0 2-2V${qy+S+24}`,G,1.6)+plug(qx+S/2,qy+S+17,5,8).replace(A,G)
 return svg(g)+text(1,11,12,`<h1>${b.title}</h1>`,'on-dark')+text(1,7,16.5,`<p class="lead">${b.text}</p>`,'on-dark')
 +text(1,6,27,`<p>${b.phoneTitle}</p><h2><a href="${k.whatsapp}">${k.phone}</a></h2><p class="label">${b.mailTitle}</p><p class="lead"><b><a href="mailto:${k.email}">${k.email}</a></b></p><p class="label">${b.webTitle}</p><p class="lead"><b><a href="https://${k.web}">${k.web}</a></b></p><p class="label">${b.addressTitle}</p><p class="lead"><a href="${k.map.replace(/&/g,'&amp;')}">${b.address.join('<br>')}</a></p>`,'on-dark contact')
 +box(qx-12,qy+S+8,S+24,`<p style="text-align:center"><a href="${k.whatsapp}"><b>${b.scan}</b></a></p>`,'folio')+text(1,12,56,`<p class="legal">${b.legal}</p>`,'on-dark')}
