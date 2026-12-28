import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {spawnSync} from 'node:child_process'
import {createRequire} from 'node:module'
import {inspect} from './inspect.mjs'
const base=fileURLToPath(new URL('../',import.meta.url)),ref=resolve(base,'reference')
const {chromium}=createRequire(resolve(ref,'package.json'))('playwright')
const mode=process.argv[2]||'test'
if(!['test','core','stale','bad'].includes(mode))throw Error('suite')
const out=resolve(ref,'.checks',mode)
await mkdir(out,{recursive:true})
const read=async file=>JSON.parse(await readFile(resolve(base,file)))
const source=await read('inputs/rows.json'),expected=await read('rubric/expected.json'),filters=await read('inputs/filters.json')
const altered=structuredClone(source);altered[1].最高点=46
const rows=source.slice().sort((a,b)=>a.时段号-b.时段号)
const widths=[[1280,900],[390,844]]
const records=[]
let width=0,height=0,browser,dir,shot
const stringify=x=>JSON.stringify(x)
function check(key,action,want,actual,pass=stringify(want)===stringify(actual)){
  const row={key,action,width,expected:want,actual,pass,result:pass?'是':'否',evidence:shot}
  records.push(row)
  if(!pass)throw Error(key+' '+action+' 期望 '+stringify(want)+' 实际 '+stringify(actual))
}
async function folder(name){
  dir=resolve(out,name)
  await mkdir(dir,{recursive:true})
}
async function build(name,data,issue=false){
  await folder(name)
  const input=resolve(dir,'rows.json'),dest=resolve(dir,'dist')
  await writeFile(input,typeof data==='string'?data:stringify(data))
  const res=spawnSync(process.execPath,['tools/build.mjs',input,dest],{cwd:ref,encoding:'utf8',timeout:20000})
  if(issue)return res
  if(res.status!==0)throw Error(res.stderr)
  return resolve(dest,'index.html')
}
async function page(file,task){
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,locale:'zh-CN',acceptDownloads:true,reducedMotion:'reduce',offline:true})
  try{
    const p=await ctx.newPage()
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
    await p.clock.install({time:new Date('2026-01-04T12:00:00Z')})
    await p.clock.pauseAt(new Date('2026-01-04T12:01:00Z'))
    p.setDefaultTimeout(6000)
    await p.goto(pathToFileURL(file).href)
    await p.waitForSelector('body[data-ready=yes]')
    await task(p)
    if(errors.length)throw Error(errors.join(','))
  }finally{await ctx.close()}
}
async function snap(p,name,allowHover=false){
  if(!allowHover)await p.mouse.move(1,1)
  const filename=width+'-'+name+'.png'
  const buf=await p.screenshot({path:resolve(dir,filename),fullPage:true,animations:'disabled'})
  if(buf.length<5000||buf.readUInt32BE(16)!==width)throw Error('截图缺失或尺寸错误 '+filename)
  shot=dir.slice(out.length+1)+'/'+filename
  const s=await p.evaluate(inspect)
  check('V1',name+' 视口与内容', {issues:[],overflow:0,columns:width<801?'flex':'grid'},s.layout)
  return s
}
function verify(s,list,name,fixed=null){
  const clean=list.slice().sort((a,b)=>a.时段号-b.时段号)
  const prior=clean.map((r,i)=>i?Math.max(...clean.slice(0,i).map(a=>a.最高点)):null)
  const flags=clean.filter((r,i)=>i>0&&prior[i]<r.最高点).map(r=>r.id)
  const stairs=clean.map((r,i)=>Math.max(...clean.slice(0,i+1).map(a=>a.最高点)))
  const count=clean.length?flags.length:null
  if(fixed)check('Q1',name+' 独立答案表',fixed,{count,flags,stairs,prior})
  check('Q2',name+' 次数、单位与旗标',[count===null?'—':String(count),'次',flags],[s.count,s.unit,s.flags])
  const table=clean.map(({id,时段号:t,最高点:v},i)=>[id,id,String(t),String(v),String(prior[i]??'—'),!i?'基准':prior[i]<v?'新高':prior[i]===v?'持平':'未突破'])
  check('F1',name+' 表格、筛选与编号',[table,clean.map(a=>a.id)],[s.table,s.filters])
  check('Q3',name+' 实际 SVG 坐标和标值',[clean.map(r=>[r.id,r.时段号,r.最高点]),clean.map(r=>r.最高点),stairs,true],[s.plotted,s.geometry.scores,s.geometry.stairs,s.geometry.ordered])
  check('F2',name+' 数据与空态',[!clean.length,!clean.length],[s.empty,s.disabled])
}
async function csv(p,list,key,stale=false){
  const pending=p.waitForEvent('download')
  await p.click('#csv')
  const download=await pending
  const filename=width+'-'+key+'.csv',target=resolve(dir,filename)
  await download.saveAs(stale?resolve(dir,'incoming.csv'):target)
  const raw=await readFile(target,'utf8'),lines=raw.slice(1,-2).split('\r\n')
  const expectedRows=list.slice().sort((a,b)=>a.时段号-b.时段号)
  check('F3',key+' 下载格式与条数',['peak-log.csv','编号,时段号,最高点',true,expectedRows.length],
    [download.suggestedFilename(),lines.shift(),raw.startsWith('\uFEFF')&&raw.endsWith('\r\n'),lines.length])
  for(const [i,r] of expectedRows.entries()){
    const item=lines[i].split(',')
    for(const [j,k] of ['id','时段号','最高点'].entries())check('F3','CSV '+r.id+' '+k,String(r[k]),item[j])
    if(item.length!==3)throw Error('CSV 列数错误 '+r.id)
  }
  if(key==='sample')check('F3','与发题样本逐字节相同',true,raw===await readFile(resolve(base,'inputs/filtered.csv'),'utf8'))
}
async function core(){
  const cases=[['original',source],['edited',altered],['original',source]]
  for(const [j,[k,data]] of cases.entries()){
    const step=j+1
    const file=await build('replay-'+step,data)
    await page(file,async p=>{
      const s=await snap(p,'rebuild')
      verify(s,data,'独立重建 '+step,expected[k])
      console.log(width,'离线重建',step,'R02',data[1].最高点,'刷新前高次数',s.count,'旗标',s.flags.join('/'))
      if(mode==='stale'&&step===2){
        await writeFile(resolve(dir,width+'-rows.csv'),await readFile(resolve(out,'replay-1',width+'-rows.csv')))
        await csv(p,data,'rows',true)
        throw Error('旧 CSV 未检出')
      }
      await csv(p,data,'rows')
    })
  }
}
async function flow(p){
 const click=s=>p.click(s)
 const see=(k,h)=>snap(p,k,h)
 const edit=async v=>{await p.fill('#high',String(v));await click('#apply')}
 const s=await see('base');verify(s,source,'初始',expected.original)
 await csv(p,source,'base')
 await p.hover('[data-flag="R02"]')
 const hover=await see('hover',true)
 check('F4','悬浮预览未提交',['R05','R02 · 42 点 · 新高',s.filters],[hover.id,hover.hover,hover.filters])
 await click('[data-flag="R02"]')
 const flag=await see('flag')
 check('F5','点击新高旗标定位原始行',['R02','40','42','+2',['R02']],[flag.id,flag.prior,flag.current,flag.gain,flag.selected])
 await p.focus('[data-point="R02"]')
 await p.keyboard.press('ArrowRight')
 const k=await see('keyboard')
 check('V2','键盘焦点可见且持平不计刷新',['R03','持平','0','R03',true],[k.id,k.status,k.gain,k.focus,k.ring!=='none'])
 await p.keyboard.press('End')
 const last=await see('last')
 check('F5','末旗标先前纪录和超出点数',['R05','42','+3','新高'],[last.id,last.prior,last.gain,last.status])
 await click('[data-inspect="R04"]')
 const miss=await see('miss')
 check('F5','表格回查未突破',['R04','未突破','41','42','0'],[miss.id,miss.status,miss.current,miss.prior,miss.gain])
 await click('#play')
 for(let j=0;j<5;j++){
   if(j)await p.clock.fastForward(940)
   const f=await see('frame'+(j+1))
   check('F6','播放进度 '+(j+1),[rows[j].id,expected.original.stairs.slice(0,j+1),'2'],[f.id,f.geometry.stairs,f.count])
   if(j===1){
     await click('#play');await p.clock.fastForward(2700)
     const paused=await see('paused')
     check('F6','暂停没有过期帧',['R02','继续'],[paused.id,paused.play])
     await click('#play')
   }
 }
 await click('#next')
 const first=await see('single')
 check('F6','单步回到首格',['R01','基准','—','—'],[first.id,first.status,first.prior,first.gain])
 await click('#play');await click('#reset');await p.clock.fastForward(6000)
 const reset=await see('stop')
 check('F6','播放中重置取消旧帧',['R05','播放','2'],[reset.id,reset.play,reset.count])
 for(const [j,{action,ids}] of filters.entries()){
   await click(action.startsWith('toggle')?'[data-filter="'+action.slice(7)+'"]':'#'+action)
   const v=await see('filter'+j)
   const list=rows.filter(r=>ids.includes(r.id))
   verify(v,list,'筛选 '+action)
   check('F7','按脚本重算 '+action,[ids,String(expected.filterCounts[j]??'—')],[v.filters,v.count])
   if(list.length)await csv(p,list,j===1?'sample':'filter'+j)
 }
 await click('[data-edit="R02"]')
 await edit('')
 const rejected=await see('invalid')
 check('F8','空输入明确提示，保留已有纪录',['2','最高点须为 0 至 999 的整数。'],[rejected.count,await p.textContent('#error')])
 await click('#cancel')
 await click('[data-edit="R02"]')
 await edit(46)
 const changed=await see('edit')
 verify(changed,altered,'改为 46',expected.edited)
 await csv(p,altered,'edit')
 await click('[data-inspect="R05"]')
 const old=await see('old')
 check('F8','第五段不再刷新',['46','45','未突破','0'],[old.prior,old.current,old.status,old.gain])
 await click('#reset')
 const reverted=await see('reset')
 verify(reverted,source,'恢复 42',expected.original)
 await csv(p,source,'reset')
 await click('#reset')
 verify(await see('reset2'),source,'两次复原',expected.original)
}
async function invalid(){
 const wrong=structuredClone(source);delete wrong[2].最高点
 if(mode==='bad'){
   const r=await build('missing',wrong,true)
   if(!r.status)throw Error('缺列未检出')
   console.error(r.stderr)
   process.exitCode=1
   return
 }
 const duplicate=structuredClone(source);duplicate[3].id='R02'
 const collision=structuredClone(source);collision[4].时段号=1
 const badType=structuredClone(source);badType[0].时段号='1'
 for(const [key,data,error] of [
   ['missing',wrong,'第3行 最高点 缺失'],['duplicate',duplicate,'第4行 id 编号重复'],
   ['period',collision,'第5行 时段号 同一时段重复'],['type',badType,'第1行 时段号 须为'],
   ['infinite',stringify(source).replace(':40}',':1e999}'),'第1行 最高点 须为有限数值']
 ]){
   const res=await build(key,data,true)
   shot=key+'/rows.json'
   check('F9','构建拒绝 '+key,[1,error],[res.status,res.stderr.match(/Error: (rows\.json [^\n]+)/)?.[1]],res.status===1&&res.stderr.includes(error))
   console.log('构建拦截',error)
 }
}
try{
 if(mode==='bad')await invalid()
 else {
   browser=await chromium.launch()
   console.log(mode,'Chromium',browser.version(),'DPR 1 · file:// · offline')
   for([width,height] of widths){
     if(mode==='test'){
       await folder('operations')
       await page(resolve(ref,'dist/index.html'),flow)
       for(const [key,list] of [['reverse',source.toReversed()],['ties',source.map(r=>({...r,最高点:42}))]]){
         const dest=await build(key,list)
         await page(dest,async p=>{
           verify(await snap(p,key),list,key,expected[key]);await csv(p,list,key)
         })
       }
     }
     await core()
   }
   if(mode==='test'){width=0;await invalid()}
   console.log('PASS',records.length,'条断言；',new Set(records.map(r=>r.evidence).filter(s=>s.endsWith('.png'))).size,'张截图')
 }
}catch(e){console.error(e.stack);process.exitCode=1}
finally{await browser?.close();await writeFile(resolve(out,'actual.json'),JSON.stringify(records,null,2)+'\n')}
