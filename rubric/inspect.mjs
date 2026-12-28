// Inspect rendered content and measure SVG coordinates. Independent of the page's data model.
export function inspect(){
 const all=s=>Array.from(document.querySelectorAll(s))
 const text=id=>document.getElementById(id).textContent
 const box=s=>document.querySelector(s).getBoundingClientRect()
 const paths=all('#plot [data-point]')
 const axes=all('#plot > text.axis').map(t=>[+t.textContent,+t.getAttribute('y')-4])
 const labels=paths.map(el=>el.querySelectorAll('text'))
 function score(y){
   if(!axes.length)return null
   if(axes.length===1)return axes[0][0]
   const [a,b]=axes[0],[c,d]=axes.at(-1)
   return +(a+(y-b)*(c-a)/(d-b)).toFixed(6)
 }
 const points=paths.map(g=>g.transform.baseVal.getItem(0).matrix)
 const d=document.querySelector('#stairs')?.getAttribute('d')??''
 const nums=(d.match(/\d+(?:\.\d+)?/g)||[]).map(Number)
 const stairs=[]
 for(let n=1;n<nums.length-1;n+=2)stairs.push(score(nums[n]))
 const issues=[]
 for(const [l,r] of [['h1','.intro .actions'],['.chart-head h2','.legend'],['#next','#progress'],['.score>div','.medal'],['.detail h2','#status'],['#period','#id'],['.ledger h2','#instruction'],['#count','#summary']]){
   const a=box(l),b=box(r)
   if(a.width*b.width&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.2&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>.2)issues.push(l+' '+r)
 }
 for(const n of all('main button,.legend,.where,.metrics>div,td,th,#status,#stat,.score,.detail,#progress')){
   const b=n.getBoundingClientRect()
   if(b.x<-.01||b.right>innerWidth+.01||n.scrollWidth>n.clientWidth+1)issues.push(n.tagName+' '+n.textContent)
 }
 for(const g of all('#plot [data-flag],#plot text')){
   const b=g.getBoundingClientRect(),a=box('#plot')
   if(b.x<a.x-.1||b.right>a.right+.1||b.y<a.y-.1||b.bottom>a.bottom+.1)issues.push('SVG '+g.textContent)
 }
 const focus=document.activeElement,ring=focus?.querySelector('.target')
 return {
   count:text('count'),unit:document.querySelector('.number span').textContent,
   id:text('id'),period:text('period'),status:text('status'),current:text('current'),prior:text('prior'),gain:text('gain'),
   summary:text('summary'),stat:text('stat'),detail:text('detail'),progress:text('progress'),play:text('play'),
   table:all('#table tbody tr').map(tr=>[tr.dataset.id,...Array.from(tr.cells,t=>t.textContent)]),
   selected:all('tr[aria-selected=true]').map(tr=>tr.dataset.id),
   plotted:paths.map((el,i)=>[el.dataset.point,+labels[i][1].textContent,+labels[i][0].textContent]),
   filters:all('[data-filter][aria-pressed=true]').map(x=>x.dataset.filter),
   flags:all('[data-flag]').map(x=>x.dataset.flag),
   geometry:{scores:points.map(m=>score(m.f)),stairs,trace:d,ordered:points.every((p,i)=>!i||points[i-1].e<p.e)},
   empty:!document.querySelector('#empty').hidden,disabled:document.querySelector('#csv').disabled,
   hover:document.querySelector('#hover').hidden?'':text('hover'),
   focus:focus?.dataset.point,ring:ring?getComputedStyle(ring).stroke:'none',
   layout:{issues,overflow:document.documentElement.scrollWidth-innerWidth,columns:getComputedStyle(document.querySelector('.layout')).display}
 }
}
