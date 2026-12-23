// Sayfaların ortak parçaları: başlık, alt bant, metin blokları
import {R,T,N,L,W,A,wide,svg,box,text,list} from './draw.mjs'
export const mid='text-anchor="middle"'
export const head=(s,c,n,ln,cl='')=>text(c,n,ln,`<p class="topic">${s.name}</p><h2>${s.question}</h2>`,cl)
export const phone=c=>`<span class="tel"><a href="tel:${c.contact.tel}">${c.contact.phone}</a></span>`
export const cta=(c,t,n)=>svg(R(-3,271,216,29,N))+box(16,279,155,`<p class="cta">${t} ${phone(c)}</p>`)+box(174,280,20,`<p>${n}</p>`,'on-dark folio')
export const folio=n=>box(174,282,20,`<p>${n}</p>`,'folio')
export const who=s=>`<h3>Kime göre?</h3><p>${s.who}</p>`
export const changes=s=>`<h3>Ne değişir?</h3>${list(s.changes)}`
export const deliver=s=>`<h3>Ne teslim ederiz?</h3><p>${s.deliver}</p>`
export const gap=html=>`<div style="margin-top:14pt">${html}</div>`
export const label=(x,y,t,size=4.2,color=N)=>T(x,y,t,size,color,`${mid} ${wide}`)
export const mark=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="3.9" fill="${N}" stroke="${W}" stroke-width=".7"/>`+label(x,y+1.75,n,5,W)
export const step=(x,y,n,fill,color)=>`<circle cx="${x}" cy="${y}" r="6" fill="${fill}"/>`+label(x,y+2.4,n,6.5,color)
export const at=(x,y,scale,body)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`
