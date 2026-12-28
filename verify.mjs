import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const cwd=fileURLToPath(new URL('./reference/',import.meta.url))
for(const [cmd,...args] of [
 ['node','-v'],['npm','-v'],['npm','ci'],['npx','playwright','install','chromium'],
 ['npm','run','build'],['node','../rubric/services.mjs'],['npm','test']
]){
 console.log('$',cmd,...args)
 const p=spawnSync(cmd,args,{cwd,stdio:'inherit',timeout:300000,shell:process.platform==='win32',env:{...process.env,npm_config_audit:'false',npm_config_fund:'false'}})
 if(p.error)throw p.error
 if(p.status!==0)process.exit(p.status||1)
}
