import {readFile,mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
export const ref=fileURLToPath(new URL('../',import.meta.url))
const root=resolve(ref,'..')
const read=rel=>readFile(resolve(root,rel),'utf8')
function validate(rows){
 if(!Array.isArray(rows)||rows.length!==5)throw Error('rows.json 需要 5 条记录')
 const ids=new Set(),periods=new Set()
 for(const [i,r] of rows.entries()){
   const fail=(k,msg)=>{throw Error('rows.json 第'+(i+1)+'行 '+k+' '+msg)}
   for(const key of ['id','时段号','最高点']){
     if(!r||!Object.hasOwn(r,key))fail(key,'缺失')
   }
   for(const key of Object.keys(r))if(!['id','时段号','最高点'].includes(key))fail(key,'额外列')
   if(!/^R[0-9]{2}$/.test(r.id)||typeof r.id!=='string')fail('id','格式错误')
   if(ids.has(r.id))fail('id','编号重复')
   if(!Number.isSafeInteger(r.时段号)||r.时段号<1||r.时段号>99)fail('时段号','须为 1 至 99 的整数')
   if(periods.has(r.时段号))fail('时段号','同一时段重复')
   if(!Number.isFinite(r.最高点))fail('最高点','须为有限数值')
   if(!Number.isInteger(r.最高点)||r.最高点<0||r.最高点>999)fail('最高点','须为 0 至 999 的整数')
   ids.add(r.id);periods.add(r.时段号)
 }
}
export async function build(input=resolve(root,'inputs/rows.json'),folder=resolve(ref,'dist')){
 const rows=JSON.parse(await readFile(input,'utf8'))
 validate(rows)
 const page=await read('reference/src/index.html')
 const values={ROWS:JSON.stringify(rows),STYLE:await read('reference/src/style.css'),SCRIPT:await read('reference/src/app.js')}
 for(const id of ['mark','medal','scenery'])values[id.toUpperCase()]=await read('inputs/'+id+'.svg')
 const out=page.replace(/@@(\w+)@@/g,(_,key)=>values[key])
 if(out.includes('undefined@@'))throw Error('模板不完整')
 await mkdir(folder,{recursive:true})
 const dest=resolve(folder,'index.html')
 await writeFile(dest,out)
 return dest
}
if(pathToFileURL(process.argv[1]).href===import.meta.url){
 await build(process.argv[2],process.argv[3])
 console.log('reference/dist/index.html 已构建，可直接打开')
}
