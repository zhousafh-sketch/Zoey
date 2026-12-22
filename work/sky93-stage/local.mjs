import {startServer} from './server.mjs'
import {join} from 'node:path'
import {createShare} from './lib/share.mjs'
const dir=join(process.env.LOCALAPPDATA,'SkyIslesRemote')
process.umask(0o077)
const server=await startServer({host:'127.0.0.1',port:17856,adminPort:17857,dataDir:dir,publicOrigin:'',share:createShare({dir})})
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
