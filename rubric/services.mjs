import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {createRequire} from 'node:module'
import {ref} from '../reference/tools/build.mjs'
const {chromium}=createRequire(new URL('../reference/package.json',import.meta.url))('playwright')
const win=process.platform==='win32'
const proc=spawn(win?process.execPath:'npm',win?['tools/serve.mjs']:['run','preview'],{cwd:ref,detached:!win,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']})
const done=once(proc,'exit')
let timer,browser
try{
 const url=await new Promise((ok,bad)=>{
   timer=setTimeout(()=>bad(Error('启动超时')),15000)
   proc.on('exit',()=>bad(Error('预览意外关闭')))
   let text=''
   proc.stdout.on('data',b=>{text+=b;const found=text.match(/http:\/\/127\.0\.0\.1:\d+\//);if(found)ok(found[0])})
 })
 browser=await chromium.launch()
 const p=await browser.newPage({viewport:{width:1280,height:900}})
 const res=await p.goto(url)
 await p.waitForSelector('[data-ready=yes]')
 if(!res.ok()||await p.textContent('#count')!=='2')throw Error('初始状态错误')
 await p.click('[data-flag="R02"]')
 const id=await p.textContent('#id')
 if(id!=='R02'||await p.textContent('#prior')!=='40')throw Error('未定位')
 console.log('预览服务',url,'HTTP',res.status(),'Chromium',browser.version(),'初始次数 2，定位',id,'先前纪录 40')
}finally{
 clearTimeout(timer)
 await browser?.close()
 if(proc.pid&&proc.exitCode===null){
   if(win)proc.kill();else process.kill(-proc.pid,'SIGTERM')
   await done
 }
}
