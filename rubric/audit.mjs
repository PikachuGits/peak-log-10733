import {readFile,readdir,access} from 'node:fs/promises'
import {resolve,relative,sep} from 'node:path'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../',import.meta.url))
const read=rel=>readFile(resolve(root,rel))
const index=JSON.parse(await read('rubric/inventory.json'))
const names=Object.keys(index),listed=new Set()
const sources=String(await read('SOURCES.md'))
const excluded=['node_modules','reference/node_modules','reference/.checks','.git']
async function list(dir){
 for(const entry of await readdir(dir,{withFileTypes:true})){
   const file=resolve(dir,entry.name)
   const path=relative(root,file).split(sep).join('/')
   if(excluded.includes(path)||entry.name==='.DS_Store')continue
   if(entry.isDirectory())await list(file)
   else if(entry.isFile())listed.add(path)
   else throw Error('未知文件类型 '+path)
 }
}
await list(root)
for(const name of names){
 if(!listed.has(name))throw Error('缺失材料 '+name)
 if(!sources.includes(name))throw Error('缺失来源 '+name)
 const buf=await read(name)
 if(index[name]&&createHash('sha256').update(buf).digest('hex')!==index[name])throw Error('内容变更 '+name)
}
for(const name of listed)if(!names.includes(name))throw Error('清单外文件 '+name)
let dep='reference/node_modules/'
try{await access(resolve(root,dep+'playwright/package.json'))}catch{dep='node_modules/'}
for(const [k,v] of Object.entries(JSON.parse(await read('reference/package-lock.json')).packages)){
 if(!k)continue
 const file=dep+k.replace(/^node_modules\//,'')+'/package.json'
 if(JSON.parse(await read(file)).version!==v.version||!v.integrity||!v.resolved.startsWith('https://registry.npmjs.org/'))throw Error('依赖不符 '+k)
}
for(const name of names.filter(s=>s.startsWith('licenses/'))){
 if(!(await read(name)).equals(await read(name.replace('licenses/',dep))))throw Error('许可原文不符 '+name)
}
for(const [suite,count] of [['test',627],['core',132],['stale',0]]){
 const folder='rubric/evidence/'+suite+'/'
 const rows=JSON.parse(await read(folder+'actual.json'))
 for(const r of rows)if(!names.includes(folder+r.evidence))throw Error('缺证 '+r.evidence)
 if(count&&(rows.length!==count||rows.some(r=>!r.pass)))throw Error('正例失败或缺少记录 '+suite)
 if(!count&&(rows.at(-1)?.pass!==false||rows.at(-1).action!=='CSV R02 最高点'))throw Error('旧下载未命中')
}
for(const [key,s] of [['bad','第3行 最高点 缺失'],['stale','CSV R02 最高点'],['services','HTTP 200'],['missing','缺失材料 rubric/evidence/test/operations/390-flag.png']]){
 if(!String(await read('rubric/evidence/'+key+'.log')).includes(s))throw Error('缺少诊断 '+key)
}
console.log('PASS 材料',names.length,'项，归档、截图、下载、许可和反例均完整')
