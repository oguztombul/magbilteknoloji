// Wi-Fi, fiber, firewall, sunucu, bilgi işlem, santral
import {R,T,N,L,M,P,A,W,K,D,wide,svg,cable,plug,text,table,line} from './draw.mjs'
import {man,sit,desk,ap,ipPhone} from './figures.mjs'
import {sw48,fw1u,patch,srv,ups,rack} from './devices.mjs'
import {head,cta,who,changes,deliver,gap,label,at} from './parts.mjs'

// üstten görünen otel katı
export const wifi=(c,n)=>{const s=c.solutions[n],x0=16,y0=160,rw=178/6,rh=43,ch=15,y1=y0+rh,y2=y1+ch
 const room=(x,y,up)=>{const b=up?y+3:y+rh-3-17;return R(x+9,b,14,17,M)+R(x+10,up?b+1:b+12.5,5.5,3.5,W)+R(x+16.5,up?b+1:b+12.5,5.5,3.5,W)+R(x+9,up?b+6.5:b,14,10.5,A)+R(x+1,up?y+rh-13:y+1,11,12,L)+R(x+3,up?y+rh-10:y+4,4,5.5,W)}
 let g=R(-3,146,216,154,L)+R(x0,y0,178,2*rh+ch,W)+R(x0,y1,178,ch,P)
 const aps=[[0,0],[2,0],[3,0],[5,0],[0,1],[2,1],[3,1],[4.5,1]].map(([i,b])=>[x0+rw*(i+.5),b?y2+rh/2+3:y0+rh/2+3])
 for(let i=0;i<6;i++)g+=room(x0+i*rw,y0,1)
 for(let i=0;i<4;i++)g+=room(x0+i*rw,y2,0)
 const lx=x0+4*rw;g+=R(lx+8,y2+25,18,6,N)+R(lx+8,y2+19,5,6,N)+R(lx+34,y2+25,18,6,N)+R(lx+47,y2+19,5,6,N)+R(lx+16,y2+6,28,4,M)
 g+=`<clipPath id="kat"><rect x="${x0}" y="${y0}" width="178" height="${2*rh+ch}"/></clipPath><g clip-path="url(#kat)">${aps.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="39" fill="${A}" fill-opacity=".08" stroke="${A}" stroke-width=".35"/>`).join('')}</g>`
 for(let i=1;i<6;i++){g+=R(x0+i*rw-.5,y0,1,rh,N);if(i<5)g+=R(x0+i*rw-.5,y2,1,rh,N)}
 for(let i=0;i<6;i++){g+=R(x0+i*rw,y1-.5,rw-9,1,N);if(i<4)g+=R(x0+i*rw,y2-.5,rw-9,1,N)}
 g+=`<rect x="${x0}" y="${y0}" width="178" height="${2*rh+ch}" fill="none" stroke="${N}" stroke-width="2"/>`
 const ty=y1+ch/2;aps.forEach(([x,y])=>{g+=cable(`M${x} ${y}V${ty}`)});g+=cable(`M${x0+7} ${ty}H${aps[3][0]}`)
 g+=R(x0+2,ty-4,9,8,N)+[0,1,2].map(i=>R(x0+3.2,ty-2.9+i*2.2,6.6,1.2,i==1?A:M)).join('')
 aps.forEach(([x,y])=>{g+=`<rect x="${x-3.2}" y="${y-3.2}" width="6.4" height="6.4" rx="1.2" fill="${W}" stroke="${N}" stroke-width=".8"/><circle cx="${x}" cy="${y}" r=".9" fill="${A}"/>`})
 g+=T(16,155,'Örnek otel katı: odalar, koridor ve lobi',4.6,N,wide)+T(194,155,'Daireler kapsama alanını gösterir',3.5,K,'text-anchor="end"')+T(lx+8,y2+16,'Lobi',4.2,N,wide)
 return svg(g)+head(s,1,12,3)+text(1,5,10,`<p>${s.problem}</p>${who(s)}${changes(s)}`)+text(7,6,10,table(s.tech,'tight')+deliver(s))+cta(c,s.cta,n)}

// iki bina, aralarında yer altından fiber
export const fiber=(c,n)=>{const s=c.solutions[n],top=30,fh=24,gr=top+3*fh,bw=70,B=[16,124]
 let g=R(-3,-3,216,127,L)+R(-3,gr,216,22,M)
 B.forEach((x,b)=>{
  g+=R(x,top,bw,3*fh,W)+[0,1,2,3].map(i=>R(x-1.5,top+i*fh-1,bw+3,2,N)).join('')+R(x-1.5,top,2,3*fh,N)+R(x+bw-.5,top,2,3*fh,N)
  const rx=b?x+4:x+bw-24,ry=gr-19,px=rx+10,end=b?x+40:x+51
  // kat dağıtımı: kabinden her kata bir hat
  g+=[0,1].map(i=>{const cy=top+i*fh+5,k=px+(b?1:-1)*i*3;return cable(`M${k} ${ry}V${cy}H${end}`,A,.9)+ap(end,cy)}).join('')
  g+=rack(rx,ry,20,16)+patch(rx,ry+.3,20)+sw48(rx,ry+2.6,20)+srv(rx,ry+5.4,20,4.6)+srv(rx,ry+10.6,20,4.6)
  const f=i=>top+(i+1)*fh-1
  g+=b?R(x+28,f(0)-7,30,1.6,N)+[30,42,54].map(q=>R(x+q,f(0)-5.4,1.2,5.4,N)).join('')+[31,41,50].map(q=>R(x+q,f(0)-12,6,5,A)).join('')+man(x+64,f(0),{hat:1})+[0,1].map(j=>[0,1,2,3].map(k=>R(x+22+k*9,f(1)-5-j*5.5,8,4.6,(j+k)%2?A:M)).join('')).join('')+man(x+62,f(1),{hat:1})+man(x+38,f(2),{hat:1})+R(x+46,f(2)-9,14,9,M)
     :sit(x+10,f(0))+desk(x+13,f(0))+sit(x+32,f(0),A)+desk(x+35,f(0))+man(x+12,f(1))+sit(x+24,f(1))+desk(x+27,f(1))+man(x+14,f(2),{bag:1})+desk(x+24,f(2))})
 // fiber: iki kabin arası
 const a=B[0]+bw-14,b=B[1]+14;g+=cable(`M${a} ${gr-2}V${gr+9}a2 2 0 0 0 2 2H${b-2}a2 2 0 0 0 2-2V${gr-2}`,A,2)
 g+=T(16,22,'Yönetim binası',4.6,N,wide)+T(B[1],22,'Üretim binası',4.6,N,wide)+label(105,gr+8,'Fiber hat')
 return svg(g)+head(s,1,12,27)+text(1,5,33.5,`<p>${s.problem}</p>${who(s)}${changes(s)}`)+text(7,6,33.5,table(s.tech)+deliver(s))+cta(c,s.cta,n)}

export const firewall=(c,n)=>{const s=c.solutions[n],fy=138,p=f=>16+178*f
 const g=R(-3,120,216,104,L)+T(16,131,'Firewall',4.6,N,wide)+T(194,131,'Bölümler arası trafik buradan geçer',3.5,K,'text-anchor="end"')
 +R(16,172,56,34,W)+R(77,172,56,34,W)+R(138,172,56,34,N)+fw1u(16,fy,178)
 +[[.368,44],[.536,105],[.761,166]].map(([q,X])=>{const a=p(q),d=X>a?1:-1;return plug(a,fy+12.8)+cable(`M${a} ${fy+16}V163a2 2 0 0 ${d>0?0:1} ${2*d} 2H${X-2*d}a2 2 0 0 ${d>0?1:0} ${2*d} 2V172`)}).join('')
 +man(34,205,{phone:1})+man(52,205,{bag:1})+R(16,204.3,56,1.7,N)+sit(92,205)+desk(95,205)+sit(114,205,A)+desk(116,205,13)+R(77,204.3,56,1.7,N)
 +[0,1,2].map(i=>R(146+i*14,183,12,21,'#4A4A44')+[0,1,2,3,4,5].map(j=>R(147.2+i*14,184.7+j*3.1,9.6,2,(i+j)%3==1?A:M)).join('')).join('')
 +[['Misafir','Yalnızca internete çıkar',16],['Çalışan','Yazıcı, dosya, uygulama',77],['Kritik sistemler','Muhasebe, sunucu, kamera',138]].map(([t,d,x])=>T(x,213.5,t,4.6,N,wide)+T(x,218.7,d,3.4,K)).join('')
 return svg(g)+head(s,1,12,3)+text(1,5,10,`<p>${s.problem}</p>${who(s)}`)+text(7,6,10,changes(s)+deliver(s))+text(1,8,46.5,table(s.tech,'tight'))+text(9,4,46.5,`<h3>KVKK notu</h3><p class="small">${s.kvkk}</p>`)+cta(c,s.cta,n)}

// 42U kabin gerçek oranlarda: 19 inç = 54 mm, 1U = 5 mm
export const server=(c,n)=>{const s=c.solutions[n],x=128,w=54,U=5,y0=36,at=u=>y0+u*U
 let g=R(116,-3,97,303,L)+R(x-5,y0-6,w+10,42*U+12,D)+R(x-1.5,y0-1,w+3,42*U+2,'#4A4A44')+R(x-2,at(42)+6,6,4,D)+R(x+w-4,at(42)+6,6,4,D)
 const blank=(u,k=1)=>Array.from({length:k},(_,i)=>R(x,at(u+i)+.2,w,U-.4,'#5C5C54')).join('')
 g+=blank(0)+patch(x,at(1)+.2,w)+blank(2)+sw48(x,at(3)-.2,w)+patch(x,at(5)+.2,w)+blank(6)+sw48(x,at(7)-.2,w)+blank(8,2)+fw1u(x,at(10)-.2,w)+blank(11,3)
 for(let i=0;i<4;i++)g+=srv(x,at(14+i*2)+.3,w,2*U-.6)
 g+=blank(22,2);for(let i=0;i<3;i++)g+=srv(x,at(24+i*3)+.3,w,3*U-.6)
 g+=blank(33,3)+ups(x,at(36)+1,w)+ups(x,at(39)+1,w)
 const sp=.0325*w,sc=w/174;for(const u of [1,5])for(const [i,b,k] of [[0,0,0],[1,0,1],[2,0,2],[3,0,3],[6,1,0],[7,1,1],[8,1,2],[12,2,0],[13,2,1],[14,2,2],[18,3,0],[19,3,1]]){const a=x+(4+i*6.8+Math.floor(i/6)*2.5+2.7)*sc,q=x+w*.025+b*(sp*6+w*.013)+k*sp+sp*.48;g+=cable(`M${a} ${at(u)+3}C${a} ${at(u)+7.5} ${q} ${at(u)+6.5} ${q} ${at(u+2)+1.8}`,A,.75)}
 const lab=(u,...t)=>`<path d="M${x+w+5} ${at(u)}H${x+w+8}" stroke="${N}" stroke-width=".35"/>`+t.map((q,i)=>T(x+w+9,at(u)+1.2+i*4,q,3.5,N,'font-weight="700"')).join('')
 g+=lab(1.5,'Patch','panel')+lab(7.5,'Switch')+lab(10.5,'Firewall')+lab(18,'Sunucu')+lab(28.5,'Yedek')+lab(39,'UPS')+T(x-5,y0-10,'42U kabin, önden görünüş',4.2,N,wide)
 return svg(g)+head(s,1,6,3)+text(1,6,13,`<p>${s.problem}</p>${who(s)}${changes(s)}${deliver(s)}`)+text(1,6,36,table(s.tech))+cta(c,s.cta,n)}

// bir destek talebinin yolu
export const support=(c,n)=>{const s=c.solutions[n],st=[34,71,108,145,179],f=113
 let g=cable(`M-4 74H${st[4]}`)
 st.forEach(x=>{g+=cable(`M${x} 74V79`)+`<circle cx="${x}" cy="74" r="2.3" fill="${W}" stroke="${A}" stroke-width="1.15"/>`})
 g+=at(33,f,1.7,man(0,0,{phone:1}))+cable('M34 79V84')
 g+=sit(62,f)+desk(65,f,14)+cable('M71 79V84')+R(62,84,18,11,N)+R(63,85,16,9,W)+[0,1,2].map(i=>R(65,87+i*2.2,[11,8,10][i],1,i==0?A:M)).join('')
 g+=cable('M108 79V85')+R(96,85,24,16,N)+R(97.2,86.2,21.6,13.6,W)+[0,1,2,3].map(i=>R(99,88.5+i*2.6,[13,9,16,6][i],1.1,i==3?A:M)).join('')+R(106.5,101,3,3,N)+R(94,104,28,1.2,N)+R(96,105,1.2,8,N)+R(118.8,105,1.2,8,N)
 // açık bilgisayar kasası, değişen parça mavi
 g+=cable('M145 79V88')+at(135,f,1.35,man(0,0,{hat:1}))+R(143,f-6,22,1.4,N)+R(145,f-4.6,1.2,4.6,N)+R(162,f-4.6,1.2,4.6,N)+R(144,88,17,19,N)+R(145.4,89.4,14.2,16.2,W)+R(147,91,6,5,M)+R(147,98,11,2.4,A)+R(147,102,11,2,M)+`<circle cx="156.500" cy="93.500" r="2" fill="${N}"/>`
 g+=cable('M179 79V88')+R(169,88,20,14,N)+R(170.4,89.4,17.2,11.2,W)+`<path d="M175.500 95l2.800 2.800 5-5.300" fill="none" stroke="${A}" stroke-width="1.6"/>`+R(166.5,102,25,1.8,N)+R(168,f-6,22,1.4,N)+R(170,f-4.6,1.2,4.6,N)+R(186.8,f-4.6,1.2,4.6,N)+R(178.300,103.8,1.4,3.2,N)
 g+=R(-3,f,216,1.6,N)+['Talep','İnceleme','Uzaktan destek','Yerinde servis','Test ve teslim'].map((t,i)=>label(st[i],122.5,t,3.5)).join('')
 return svg(R(-3,-3,216,68,N)+R(-3,65,216,76,L)+at(0,6,1,g))+head(s,1,12,3,'on-dark')+text(1,9,7,`<p class="lead">${s.problem}</p>`,'on-dark')+text(1,5,32,`${who(s)}${deliver(s)}`)+text(7,6,32,changes(s)+gap(table(s.tech)))+cta(c,s.cta,n)}

// tek dış hat, doğru dahili
export const pbx=(c,n)=>{const s=c.solutions[n],X=[33,69,105,141,177],from=[89,97,105,113,121],lv=[98,92,0,92,98]
 let g=R(-3,44,216,108,L)+cable('M-4 70H80')+T(16,66.5,'Dış hat',4,N,wide)+R(80,56,50,28,N)+label(105,69,'Santral',7,W)+[0,1,2].map(i=>R(90,73.5+i*3,[30,22,26][i],1.3,i==1?A:M)).join('')
 X.forEach((x,i)=>{const a=from[i],d=x>a?1:-1;g+=i==2?cable(`M${x} 84V110`):cable(`M${a} 84V${lv[i]-1.5}a1.500 1.500 0 0 ${d>0?0:1} ${1.5*d} 1.500H${x-1.5*d}a1.500 1.500 0 0 ${d>0?1:0} ${1.5*d} 1.500V110`)
  g+=i==4?R(x-5,110,10,18,N,1.3)+R(x-3.8,112.5,7.6,12.5,M):at(x,110,1.3,ipPhone(0,0))
  g+=label(x,136,['Resepsiyon','Muhasebe','Satış','Teknik servis','Mesai dışı'][i],4)+T(x,141.5,i==4?'Cep telefonu':`Dahili ${101+i}`,3.4,K,'text-anchor="middle"')})
 return svg(g)+head(s,1,12,3)+text(1,5,33,`<p>${s.problem}</p>${who(s)}${changes(s)}`)+text(7,6,33,table(s.tech)+deliver(s))+cta(c,s.cta,n)}
