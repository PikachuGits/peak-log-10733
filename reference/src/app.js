'use strict'
;(()=>{
 const $=id=>document.getElementById(id)
 const source=JSON.parse($('source').textContent)
 const pad=n=>String(n).padStart(2,'0')
 const order=(a,b)=>a.时段号-b.时段号
 const byTime=source.slice().sort(order)
 let values,chosen,active,rows,editing,timer=null,playing=false,paused=false
 const byId=id=>rows.find(r=>r.id===id)
 const text=(key,t)=>{$(key).textContent=t}
 // Only committed filters and saved point edits affect this projection.
 function project(){
   let best=null
   rows=byTime.filter(r=>chosen.has(r.id)).map(({id,时段号})=>{
     const prior=best,score=values.get(id),record=prior!==null&&score>prior
     const state=prior===null?'基准':record?'新高':score===prior?'持平':'未突破'
     const gain=prior===null?null:Math.max(score-prior,0)
     best=prior===null?score:Math.max(score,prior)
     return {id,slot:时段号,score,prior,best,gain,record,state}
   })
   if(!byId(active))active=rows.at(-1)?.id??null
 }
 function reset(){
   stop()
   values=new Map(source.map(r=>[r.id,r.最高点]))
   chosen=new Set(values.keys())
   active=null
   refresh()
 }
 function stop(pause=false){
   clearTimeout(timer);playing=false;paused=pause
 }
 function control(){
   const n=rows.length,idx=rows.findIndex(r=>r.id===active)
   $('play').disabled=$('next').disabled=n<2
   $('play').classList.toggle('running',playing)
   $('play').querySelector('span').textContent=playing?'暂停':paused?'继续':'播放'
   text('progress',n?(playing?'播放中':paused?'已暂停':'定位')+'　'+(idx+1)+' / '+n+' 格':'无时段')
 }
 function tick(index){
   active=rows[index].id
   if(index===rows.length-1)stop()
   drawSelection()
   if(playing)timer=setTimeout(()=>tick(index+1),920)
 }
 $('play').onclick=()=>{
   if(playing){stop(true);control();return}
   const index=paused?rows.findIndex(r=>r.id===active)+1:0
   stop();playing=true
   if(index){control();timer=setTimeout(()=>tick(index),920)}
   else tick(index)
 }
 $('next').onclick=()=>{
   stop()
   active=rows[(rows.findIndex(r=>r.id===active)+1)%rows.length].id
   drawSelection()
 }
 function select(id,focus=false){
   if(!byId(id))return
   stop()
   active=id
   drawSelection()
   if(focus)document.querySelector('[data-point="'+id+'"]').focus({preventScroll:true})
 }
 function detail(){
   const r=byId(active)
   text('period',r?'时段 '+pad(r.slot):'未选择')
   text('id',r?.id??'')
   text('status',r?.state??'无数据')
   $('status').className=r?.record?'record':''
   text('current',r?.score??'—')
   text('prior',r?.prior??'—')
   text('gain',r?.gain==null?'—':r.gain?'+'+r.gain:'0')
   let copy='选择时段后查看对应纪录。'
   if(r){
     copy=r.prior===null?'首个时段建立基准，不计入新高次数。':
       r.record?'超过先前纪录 '+r.gain+' 点，刷新前高。':
       r.prior===r.score?'与先前纪录持平，不计入新高次数。':
       '比先前纪录低 '+(r.prior-r.score)+' 点，未刷新。'
   }
   text('detail',copy)
 }
 function drawSelection(){
   for(const tr of $('table').tBodies[0].rows)tr.setAttribute('aria-selected',tr.dataset.id===active)
   detail();control();draw()
 }
 function refresh(){
   project()
   const flagged=rows.filter(r=>r.record)
   text('count',rows.length?flagged.length:'—')
   text('summary',rows.length?(flagged.length?'新高时段 '+flagged.map(r=>pad(r.slot)).join('、'):'暂无新高'):'尚无数据')
   text('stat','已选 '+chosen.size+' / '+source.length+' 条')
   for(const b of $('choices').children)b.setAttribute('aria-pressed',chosen.has(b.dataset.filter))
   $('csv').disabled=!rows.length
   $('empty').hidden=$('noRows').hidden=!!rows.length
   table()
   drawSelection()
 }
 function initFilters(){
   for(const r of byTime){
     const b=document.createElement('button')
     b.dataset.filter=r.id;b.textContent=pad(r.时段号)
     b.setAttribute('aria-label','时段 '+r.时段号)
     b.onclick=()=>{
       stop()
       if(chosen.has(r.id))chosen.delete(r.id)
       else chosen.add(r.id)
       refresh()
     }
     $('choices').append(b)
   }
   $('all').onclick=()=>{stop();chosen=new Set(values.keys());refresh()}
   $('none').onclick=()=>{stop();chosen.clear();refresh()}
   $('reset').onclick=reset
 }
 function table(){
   $('table').tBodies[0].innerHTML=rows.map(r=>
    '<tr data-id="'+r.id+'"><td><button data-inspect="'+r.id+'" aria-label="定位 '+r.id+'">'+r.id+'</button></td>'+
    '<td>'+r.slot+'</td><td><button data-edit="'+r.id+'" aria-label="修改 '+r.id+' 最高点 '+r.score+'">'+r.score+
    '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17l1-5L14 2l4 4L8 16zM11 5l4 4"/></svg></button></td>'+
    '<td>'+(r.prior??'—')+'</td><td><span class="state '+(r.record?'record':'')+'">'+r.state+'</span></td></tr>'
   ).join('')
 }
 $('table').onclick=e=>{
   const row=e.target.closest('tr[data-id]')
   if(!row)return
   const id=row.dataset.id
   if(!e.target.closest('[data-edit]')){
     select(id)
     $('scene').scrollIntoView({block:'nearest'})
     return
   }
   stop();control();draw()
   editing=id
   text('editing',id+'　·　时段 '+pad(byId(id).slot))
   $('high').value=String(values.get(id))
   text('error','');$('high').removeAttribute('aria-invalid')
   $('editor').showModal()
   $('high').select()
 }
 $('cancel').onclick=()=>$('editor').close()
 $('editor').querySelector('form').onsubmit=e=>{
   e.preventDefault()
   const raw=$('high').value.trim()
   if(!/^\d+$/.test(raw)||Number(raw)>999){
     text('error','最高点须为 0 至 999 的整数。')
     $('high').setAttribute('aria-invalid','true');$('high').focus()
     return
   }
   $('editor').close()
   values.set(editing,Number(raw))
   active=editing
   refresh()
   $('scene').scrollIntoView({block:'nearest'})
 }
 $('csv').onclick=()=>{
   if(!rows.length)return
   const lines=['编号,时段号,最高点',...rows.map(r=>[r.id,r.slot,r.score].join(','))]
   const url=URL.createObjectURL(new Blob(['\uFEFF',lines.join('\r\n'),'\r\n'],{type:'text/csv;charset=utf-8'}))
   const a=document.createElement('a');a.href=url;a.download='peak-log.csv'
   a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
 }
 function draw(){
   $('hover').hidden=true
   const svg=$('plot'),w=svg.clientWidth,h=svg.clientHeight
   if(!w||!h||!rows.length){svg.replaceChildren();return}
   const compact=w<530
   const left=compact?39:60,right=w-(compact?31:53)
   const top=compact?52:62,bottom=h-(compact?44:58)
   const min=Math.min(...rows.map(r=>r.score)),max=Math.max(...rows.map(r=>r.score))
   const range=Math.max(1,max-min)
   const pos=(r,i)=>({
     x:rows.length===1?(left+right)/2:left+(right-left)*i/(rows.length-1),
     y:max===min?(bottom+top)/2:bottom-(r.score-min)/range*(bottom-top),
     step:max===min?(bottom+top)/2:bottom-(r.best-min)/range*(bottom-top)
   })
   const xy=rows.map(pos)
   const iActive=rows.findIndex(r=>r.id===active)
   const cursor=xy[iActive].x
   const traced=playing||paused
   const last=traced?iActive:rows.length-1
   const steps=n=>xy.slice(0,n+1).map((p,i)=>i?'H'+p.x+'V'+p.step:'M'+(p.x-12)+' '+p.step).join('')+'h14'
   const baseline=h-28
   const guide=(x,y)=>'<path d="M'+x+' '+y+'V'+baseline+'" stroke="#cdc4ff" stroke-opacity=".20" stroke-dasharray="3 5"/>'
   let content='<defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#70ffd4" stop-opacity=".23"/><stop offset="1" stop-color="#70ffd4" stop-opacity="0"/></linearGradient></defs>'
   content+='<path d="M'+cursor+' 10V'+baseline+'" stroke="#f9f3ff" stroke-width="'+(compact?34:52)+'" stroke-opacity=".085"/>'
   const marks=max===min?[min]:[min,...(range>=3?[Math.round((max+min)/2)]:[]),max]
   for(const n of marks){
     const y=pos({score:n,best:n},0).y
     content+='<text class="axis" x="'+(compact?15:25)+'" y="'+(y+4)+'">'+n+'</text>'+
        '<path d="M'+(left-12)+' '+y+'H'+(right+14)+'" stroke="#d6ccff" opacity=".25" stroke-dasharray="2 5"/>'
   }
   for(const p of xy)content+=guide(p.x,9)
   if(traced)content+='<path d="'+steps(rows.length-1)+'" fill="none" stroke="#d4fff5" stroke-width="2" stroke-dasharray="4 5" opacity=".32"/>'
   content+='<path d="'+steps(last)+'V'+baseline+'H'+(xy[0].x-12)+'Z" fill="url(#sea)"/>'+
    '<path id="stairs" d="'+steps(last)+'" fill="none" stroke="#91f4c7" stroke-width="3.5" stroke-linejoin="round"/>'
   rows.forEach((r,i)=>{
     const {x,y,step}=xy[i],hit=i===iActive
     const name=r.id+' 时段 '+r.slot+' 最高点 '+r.score+' '+r.state
     content+='<g class="point" role="button" tabindex="0" aria-pressed="'+hit+'" aria-label="'+name+'" data-point="'+r.id+'" transform="translate('+x+' '+y+')" opacity="'+(last<i ? .38 : 1)+'">'
     content+='<rect fill="transparent" x="-20" y="'+(6-y)+'" width="44" height="'+(h-8)+'"/>'
     content+='<rect class="target" x="-20" y="'+(r.record?-47:-28)+'" width="44" height="'+(r.record?77:y>step?60:43)+'" rx="6"/>';
     if(y!==step)content+='<path d="M0 0V'+(step-y)+'" stroke="#f0e4ff" stroke-width="1.5" stroke-dasharray="3 3"/>'
     if(hit)content+='<circle r="13" fill="#ffe581" fill-opacity=".18" stroke="#fff1b0" stroke-width="1.5"/>'
     content+='<circle class="dot" r="6.3" fill="white" stroke="#2b205a" stroke-width="2.7"/>'
     if(r.record)content+='<g data-flag="'+r.id+'"><rect x="-6" y="-46" width="33" height="42" fill="transparent"/><path d="M0 -6V-40" stroke="#fff1b8" stroke-width="3"/><path d="M1 -40h22v4h-4v4h-4v3h4v4h4v3H1z" fill="#ffdc58"/><path d="M1 -25h18v3H1z" fill="#f4a439"/><path d="M8 -37v9m-4-5h8" stroke="#7c4b2d" stroke-width="2"/></g>'
     const dy=r.record||y>step?25:-14
     content+='<text y="'+dy+'" fill="'+(hit?'#ffea8c':'white')+'" stroke="#231849" stroke-width="3" paint-order="stroke">'+r.score+'</text>'+
       '<text class="axis" y="'+(h-y-10)+'" style="fill:'+(hit?'#ffea8c':'#d2cdec')+'">'+pad(r.slot)+'</text>'+
      '</g>'
   })
   svg.setAttribute('viewBox','0 0 '+w+' '+h)
   svg.innerHTML=content
 }
 const point=e=>e.target.closest('[data-point]')
 $('plot').onclick=e=>{const g=point(e);if(g)select(g.dataset.point)}
 $('plot').onkeydown=e=>{
   const g=point(e)
   if(!g)return
   const i=rows.findIndex(r=>r.id===g.dataset.point)
   const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:rows.length-1,Enter:i,' ':i}[e.key]
   if(next==null)return
   e.preventDefault()
   select(rows[Math.max(0,Math.min(rows.length-1,next))].id,true)
 }
 $('plot').onpointerover=e=>{
   const g=point(e)
   if(!g||e.pointerType==='touch')return
   const r=byId(g.dataset.point),card=$('hover')
   const box=g.querySelector('.dot').getBoundingClientRect(),base=$('scene').getBoundingClientRect()
   text('hover',r.id+' · '+r.score+' 点 · '+r.state)
   card.hidden=false
   card.style.top=(box.y-base.y>base.height/2?9:base.height-62)+'px'
   card.style.left=Math.max(6,Math.min(base.width-card.offsetWidth-6,box.x-base.x-card.offsetWidth/2))+'px'
 }
 $('plot').onpointerout=()=>{$('hover').hidden=true}
 initFilters();reset()
 new ResizeObserver(draw).observe($('scene'))
 document.body.dataset.ready='yes'
})()
