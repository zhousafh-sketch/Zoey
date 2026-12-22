import {familySite} from './lib/family-site.mjs'
import {startServer} from './server.mjs'
const {PUBLIC_ORIGIN,SKY_BINDING,PORT}=process.env
if(!PUBLIC_ORIGIN||!SKY_BINDING)throw Error('请在内测托管环境中配置家庭站点和配对信息。')
const service=await startServer({publicOrigin:PUBLIC_ORIGIN,port:PORT||8080,host:'0.0.0.0',site:familySite(SKY_BINDING)})
for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>service.close())
