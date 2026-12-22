import {startServer} from './server.mjs'
import {join} from 'node:path'
const dir=join(process.env.LOCALAPPDATA,'SkyIslesTrial')
process.umask(0o077)
const server=await startServer({host:'127.0.0.1',port:17846,adminPort:17847,dataDir:dir,publicOrigin:''})
let done=false
async function stop(){
 if(done)return
 done=true
 process.stdin.pause()
 await server.close()
}
process.stdin.on('end',stop)
process.stdin.on('data',b=>{if(String(b).trim()==='stop')stop()})
process.once('SIGINT',stop)
process.once('SIGTERM',stop)
