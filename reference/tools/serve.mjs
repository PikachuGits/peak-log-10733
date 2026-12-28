import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, sep, extname } from 'node:path'
import { ref } from './build.mjs'
const root=resolve(ref,'dist')
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml'}
const server=createServer(async(req,res)=>{
  try {
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    const file=resolve(root,'.'+(path==='/'?'/index.html':path))
    if(!file.startsWith(root+sep)||!types[extname(file)])throw Error()
    const body=await readFile(file)
    res.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-store'}).end(body)
  }catch{res.writeHead(404).end('Missing')}
})
server.listen(Number(process.env.PORT||0),'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/'))
