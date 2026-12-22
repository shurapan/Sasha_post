import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css','/cover.png':'cover.png'}
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',png:'image/png'}
createServer(async(req,res)=>{
 const key=req.url.split('?')[0]
 if(!Object.hasOwn(files,key)) return res.writeHead(404).end()
 const file=files[key]
 try{
  const body=await readFile(new URL('./public/'+file, import.meta.url))
  res.writeHead(200,{'Content-Type':types[file.split('.')[1]],'Cache-Control':'no-store'}).end(body)
 }catch{res.writeHead(404).end()}
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
