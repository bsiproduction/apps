const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
all('.gallery').forEach(g=>{
 const btns=[...g.querySelectorAll('button')], figs=[...g.querySelectorAll('figure')]
 btns.forEach((b,i)=>b.onclick=()=>{
 btns.forEach(x=>x.setAttribute('aria-pressed',x===b))
 figs.forEach((f,j)=>f.hidden=i!==j)
 if(!reduced)figs[i].animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320})
 })
})
function intro(selector,fn){
 const ob=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){fn();ob.disconnect()}},{threshold:.38})
 ob.observe($(selector))
}
function replay(el,c){el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
$('#connect').onclick=()=>replay($('.grid'),'draw')
intro('.grid',$('#connect').onclick)
let typing
function type(){
 if(reduced)return
 let i=0
 const q=$('#query'),r=$('.results')
 r.style.opacity=0;q.textContent=''
 typing=setInterval(()=>{q.textContent='2 hdl30'.slice(0,++i)
 if(i===7){clearInterval(typing);r.style.opacity=1;r.animate([{opacity:0},{opacity:1}],{duration:350})}},105)
}
intro('.order',type)
let added=false
$('#add').onclick=()=>{
 clearInterval(typing);$('.results').style.opacity=1;$('#query').textContent='2 hdl30'
 added=!added
 $('#add').textContent=added?'↻ Start over':'+ Add 2 modules'
 $('#added').textContent=added?'✓ 2 added to order':''
 $('.results div:nth-child(2) small').textContent=added?'7 free':'9 free'
}
let packFrame
function finishPack(){
 cancelAnimationFrame(packFrame)
 all('.slice').forEach(el=>el.remove())
 $('.bay').classList.remove('loading')
 $('#count').textContent='63'
}
function pack(){
 finishPack()
 if(reduced)return
 const bay=$('.bay')
 bay.classList.add('loading')
 const edges=[7.45,14.6,21.65,28.7,36.9,45,51.6,60.1,67.65,74.7,80,87.3]
 const amounts=[0,4,6,8,14,22,29,37,41,53,59,63]
 edges.slice(1).forEach((x,i)=>{
 const tile=$('.above').cloneNode()
 tile.className='slice';tile.alt=''
 tile.style.clipPath='inset(17.2% '+(100-x)+'% 16.7% '+edges[i]+'%)'
 tile.style.setProperty('--t',i*.18+'s')
 bay.append(tile)
 })
 const start=performance.now()
 function count(t){
 const elapsed=t-start
 $('#count').textContent=amounts[Math.min(11,Math.max(0,1+Math.floor((elapsed-520)/180)))]
 if(elapsed<2920)packFrame=requestAnimationFrame(count)
 else {finishPack();bay.animate([{opacity:.35},{opacity:1}],{duration:400})}
 }
 packFrame=requestAnimationFrame(count)
}
function syncAngle(){$('#angle').textContent=$('.bay').classList.contains('topview')?'3D view':'Top view'}
$('#angle').onclick=()=>{finishPack();$('.bay').classList.toggle('topview');syncAngle()}
$('#pack').onclick=pack
if(!reduced)intro('.bay',pack);else $('#pack').hidden=true
const cues=[['Guest 2 and Guest 3 set',1471,'Audio · Lighting'],['Blackout, headliner intro video',45,'Video · Lighting · Audio'],['Headliner walk-on',30,'Lighting · Audio'],['Headliner set',3600,'All departments']]
let index=0,interval
const pad=n=>String(n).padStart(2,'0')
function show(i,run){
 clearInterval(interval);index=i
 const [title,duration]=cues[i],next=cues[i+1]
 $('#current').textContent=title;$('#num').textContent=pad(6+i)
 $('#nextnum').textContent=next?pad(7+i):'End'
 $('#next').textContent=next?next[0]:'End of demo'
 $('#dept').textContent=next?next[2]:'Reset to run the cues again.'
 $('#go').textContent=next?'GO →':'Replay'
 const start=Date.now()
 function tick(){const n=Math.max(0,duration-Math.floor((Date.now()-start)/1000))
 $('#timer').textContent=pad(Math.floor(n/60))+':'+pad(n%60);if(!n)clearInterval(interval)}
 tick();if(run)interval=setInterval(tick,500)
 if(!reduced)$('.live').animate([{background:'#575229',transform:'translateY(6px)'},{background:'#133124',transform:'none'}],{duration:450})
}
$('#go').onclick=()=>index===3?show(0,false):show(index+1,true)
$('#reset').onclick=()=>show(0,false)
const links=all('.links a')
addEventListener('scroll',()=>{
 const active=links.filter(l=>$(l.hash).getBoundingClientRect().top<180).pop()
 links.forEach(l=>l.classList.toggle('on',l===active))
},{passive:true})
