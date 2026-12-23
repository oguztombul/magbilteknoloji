// Kapaktaki tesis kesiti. rooms() sektör sayfasında da kullanılır.
import {R,T,N,L,M,P,A,W,wide} from './draw.mjs'
import {man,sit,desk,bed,win,lamp,plant,ap,sofa,cam} from './figures.mjs'
import {rack,patch,srv,ups,sw48,fw1u} from './devices.mjs'
const x=42,g0=208,fh=27.5,top=g0-4*fh,r2=119,r3=168
export const F=[1,2,3,4].map(i=>top+i*fh)
const AP=[[92,150.5,180],[112,155,192],[113,155,181.5],[94,132,172.5]]
export function rooms(){let g='',f
 F.forEach((f,i)=>{g+=R(x,f-fh,180,fh,i%2?P:W)}); g+=R(x,top,27,4*fh,L)
 // back windows
 for(const [wx,i] of [[76,0],[134,0],[186,0],[78,1],[94,1],[176,1],[197,1],[76,2],[134,2],[205,2]])g+=win(wx,F[i]-21.500)
 // hotel
 f=F[0]-1;g+=bed(72,f)+lamp(97,f)+man(107,f,{bag:1})+bed(122,f)+lamp(147,f)+man(158,f,{phone:1})+bed(173,f)+lamp(198,f)
 f=F[1]-1;g+=sit(77,f)+desk(80,f)+sit(99,f,A)+desk(102,f)+R(133,f-21,17,10,N)+R(134,f-20,15,8,M)+R(126,f-7,31,1.200,N)+R(131,f-6,1,6,N)+R(151,f-6,1,6,N)+man(128,f)+sit(140,f,A)+man(163,f)+sit(176,f)+desk(179,f)+plant(200,f)
 f=F[2]-1;g+=bed(72,f)+lamp(97,f)+man(107,f)+sofa(126,f)+lamp(153,f)+man(161,f,{phone:1})+R(172,f-8,17,8,N)+R(171,f-9,19,1.200,A)+R(176,f-13,4,4,M)+R(192,f-17,8,17,M)+R(198,f-12,.8,4,N)+plant(211,f)
 f=F[3]-1;g+=R(74,f-7.500,72,1.800,N)+[76,92,108,124,142].map(q=>R(q,f-5.700,1.200,5.700,N)).join('')+[79,95,111,127].map(q=>R(q,f-14,8,6.500,M)+R(q+3.300,f-14,1.400,6.500,W)).join('')+`<path d="M148 ${f}h14v-3h-4.500v-8.500l-13-7-1 2.100 11.300 6.400v7h-6.800z" fill="${A}"/>`+R(142.500,f-17,1.200,3,N)+man(165.5,f,{hat:1})+R(178,f-22,1.200,22,N)+R(206,f-22,1.200,22,N)+[0,1,2].map(j=>R(178,f-1-j*7.300,30,1,N)+[180.500,188.500,197].map((q,k)=>(j+k)%3==2?'':R(q,f-6.200-j*7.300,6.500,5.200,k%2?A:M)).join('')).join('')
 return g}
export function building(){let g=''
 // roof plant
 g+=R(76,top-9,16,6.500,N)+[0,1,2,3].map(i=>R(78+i*3.300,top-7.500,2,3.500,M)).join('')+R(98,top-6.500,10,4,N)
 g+=rooms()
 // slabs + walls
 g+=R(x-2,top-2.500,184,3,N)+F.map(q=>R(x-2,q-1,184,2.300,N)).join('')+R(x-2,top-2.500,2.200,4*fh+3,N)+[69,r2].concat(r3).map(q=>F.map((q2,i)=>i==3&&q!=69?'':R(q,q2-fh,1.200,fh,N)).join('')).join('')
 ;['Otel','Ofis','Konut','Fabrika'].forEach((t,i)=>g+=T(x-6,F[i]-9,t,5.300,N,`text-anchor="end" ${wide}`))
 // underground
 g+=R(-3,g0,219,95,N)+R(x,g0+5,112,80,L)+R(160,g0+5,60,45,L)
 const rx=50,rw=92,ry=226;g+=rack(rx,ry,rw,64)
 g+=sw48(rx,ry,rw)+patch(rx,ry+10.200,rw)+fw1u(rx,ry+19,rw)+srv(rx,ry+29.500,rw)+srv(rx,ry+40,rw)+ups(rx,ry+50.500,rw)
 // cables: one switch port per floor
 const s=.0325*rw;F.forEach((q,i)=>{const px=rx+rw*.025+i*s+s*.48,cy=q-fh+4.600;g+=`<path d="M${px} ${ry+2.600}V${cy+1.500}a1.500 1.500 0 0 1 1.500-1.500H${AP[i][2]}" fill="none" stroke="${A}" stroke-width="1.150"/>`+R(px-.9,ry+.9,1.800,2.600,A);AP[i].forEach((a,k)=>{g+=k===2?cam(a,cy):ap(a,cy)})})
 {const q=rx+.868*rw;g+=`<path d="M${q} ${ry+6.5}V${ry+23.5}" stroke="${A}" stroke-width="1.15"/>`+R(q-.9,ry+5.6,1.8,2.4,A)+R(q-.9,ry+22.3,1.8,2.4,A)}
 // internet/cloud line from firewall
 g+=`<path d="M-4 ${ry+23.700}H${rx-1}" stroke="${W}" stroke-width="1.150"/>`+T(8,ry+20,'İnternet',4.300,W,wide)
 // monitoring room
 const nf=g0+50;g+=R(166,nf-28,18,11,N)+R(167,nf-27,16,9,M)+R(186,nf-28,18,11,N)+R(187,nf-27,16,9,M)+`<path d="M169 ${nf-20.500}l3-2.500 3 1.500 3-3 3 1" fill="none" stroke="${N}" stroke-width=".6"/>`+[0,1,2].map(i=>R(189,nf-25.500+i*2.500,i==1?7:11,1.100,N)).join('')+sit(176,nf)+desk(180,nf,16)+T(160,nf+7.500,'Kamera kaydı',4.300,W,wide)
 g+=`<path d="M${x+112} ${ry+5}H160" stroke="${A}" stroke-width="1.150"/><path d="M${rx+rw+3} ${ry+5}H${x+112}" stroke="${A}" stroke-width="1.150"/>`
 return g}
