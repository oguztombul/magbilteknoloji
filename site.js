const $ = s => document.querySelector(s)
const sectors = [
  ['otel','Bir otel,','tek altyapı.',$('#intro').textContent, [['Misafir Wi-Fi',64,26,4],['IP kamera',71,45,7],['Geçiş kontrolü',73,74,10]]],
  ['ofis','Ofisiniz,','bağlantıda.','Ekibiniz için güvenli ağ, IP telefon ve yerinde bilgi işlem desteği sağlıyoruz.',[['IP kamera',87,23,7],['IP telefon',63,53,6],['BT desteği',72,65,1]]],
  ['fabrika','Üretim için','sağlam ağ.','Üretim hattı ve yönetim binası arasında fiber bağlantı kuruyor, saha erişimini düzenliyoruz.',[['Fiber ağ',61,29,5],['Geçiş kontrolü',72,61,10],['Ağ güvenliği',57,70,3]]],
  ['villa','Eviniz sizin','kontrolünüzde.','Aydınlatma, iklimlendirme ve güvenlik sistemlerini yaşam alanınıza uyarlıyoruz.',[['Akıllı ev',74,30,11],['Alarm',68,50,8],['Wi-Fi',81,68,4]]]
]
const tabs = [...document.querySelectorAll('#tabs button')]
const articles = [...document.querySelectorAll('article')]
const modal = $('dialog')
let current = 0
function whatsapp(topic) {
  return 'https://wa.me/905384263834?text='+encodeURIComponent('Merhaba Magbil Teknoloji, '+topic+' hakkında bilgi almak istiyorum.')
}
articles.forEach(article=>{
  const a=document.createElement('a')
  a.href=whatsapp(article.querySelector('h3').textContent)
  a.textContent='WhatsApp ile sor ↗'
  article.append(a)
})
function show(i) {
  current=(i+4)%4
  const [file,line,end,desc,pins]=sectors[current]
  $('#photo').src='assets/'+file+'.webp'
  $('#photo').alt=tabs[current].textContent+' için teknoloji çözümleri'
  $('h1').replaceChildren(line,document.createElement('br'),end)
  $('#intro').textContent=desc
  $('#count').textContent='0'+(current+1)+' / 04'
  tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',j===current))
  $('#pins').replaceChildren(...pins.map(([name,x,y,id])=>{
    const b=document.createElement('button')
    b.style.left=x+'%'
    b.style.top=y+'%'
    b.className=x>76?'flip':''
    b.textContent=name
    b.onclick=()=>{
      $('dialog h2').textContent=name
      $('dialog p').textContent=articles[id].querySelector('p').textContent
      $('dialog a').href=whatsapp(tabs[current].textContent+' için '+name)
      modal.showModal()
    }
    return b
  }))
  alignPins()
}
$('dialog button').onclick=()=>modal.close()
tabs.forEach((t,i)=>t.onclick=()=>show(i))
document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>show(current+(i?1:-1)))
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}
show(0)
// Match hotspot coordinates to the visible part of the cover image.
function alignPins(){
  const {width,height}=$('.scene').getBoundingClientRect()
  const scale=Math.max(width/1672,height/941)
  const mobile=innerWidth<=850
  const offset=(width-1672*scale)*(mobile?.75:.7)
  const bounds=$('#pins').getBoundingClientRect()
  document.querySelectorAll('#pins button').forEach((b,i)=>{
    const [,x,y]=sectors[current][4][i]
    const px=offset+1672*scale*x/100
    const py=(height-941*scale)/2+941*scale*y/100
    b.style.left=Math.min(bounds.width-18,Math.max(mobile?b.offsetWidth+41:0,px))+'px'
    b.style.top=Math.max(mobile?40:165,Math.min(height-(mobile?12:115),py))+'px'
    b.classList.toggle('flip',px+44+b.offsetWidth>width)
  })
}
new ResizeObserver(alignPins).observe($('.scene'))
