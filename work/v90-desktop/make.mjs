import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const original=fs.readFileSync('../../outputs/SkyIsles-v9/SkyIsles-v9.html','utf8')
assert.equal(createHash('sha256').update(original).digest('hex'),'ee06626851bd1469a7abf8ea0b9936a2fa3ca6d89b4341f93418b735af6d55bb')
let html=original.slice(0,original.indexOf('</script><script>'))+'</script>\n</body></html>'
html=html.replace(/<style>\.playing #publisher[\s\S]*?<\/style>/,'')
  .replace(/<aside id="publisher">[\s\S]*?<\/aside>/,'')
  .replace(/function download\(name,s,type\)\{[\s\S]*?\n\}/,String.raw`function download(name,s,type){
 if(!adultOK||live)return;
 if(typeof s!=='string'||!/^SkyIsles-[\w.-]+\.(csv|json)$/.test(name))return toast('文件名不正确');
 window.chrome.webview.postMessage(name+'\n'+s);
}`)
  .replace(/function installSite\(\)\{[\s\S]*?if\(typeof location!==[^\n]+installSite\(\);/,
  "window.addEventListener('skyClosing',()=>{if(live)finish('离开页面');else lockParent();pauseShow()});")
  .replace('网页部署后，访问站点会向托管服务请求静态文件。托管方可能记录 IP 地址和访问时间。外部研究链接只有点击后才会访问。','游戏内置在桌面程序中，使用时无需连接服务器。外部文献需确认后在默认浏览器中打开。')
  .replace('当前浏览器中。移动文件、无痕模式或清理浏览器数据可能造成记录丢失。','这台电脑的当前 Windows 用户下。清除应用数据或更换电脑可能造成记录丢失。')
  .replace('换浏览器、清理站点数据或移动本地文件可能导致档案丢失。','换电脑或清理应用数据可能导致档案丢失。')
  .replace('浏览器缩放保持不变。','请保持系统显示缩放不变。')
  .replace('设备像素比是浏览器报告值','设备像素比为系统报告值')
  .replace('同一浏览器中的档案','本软件中的档案')
  .replace('本机浏览器','本机应用内')
  .replaceAll('当前浏览器','本机应用')
  .replace('此浏览器保存','本机保存')
  .replace('将从浏览器中永久删除','将从本机应用中永久删除')
  .replaceAll('清除浏览器数据','清除应用数据')
  .replace('清除本应用的站点数据','清除本应用的数据')
  .replace('同一时间只打开一个页面。','旧网页版的 JSON 备份可通过「从备份新增」导入。')
  .replaceAll('请换用新版浏览器','请更新 Microsoft Edge WebView2')
  .replace('浏览器独占锁','窗口独占锁')
  .replace('浏览器不允许本地保存','当前环境不允许本地保存')
  .replace('浏览器拒绝保存','应用无法保存')
  .replace('请使用 HTTPS 或新版 Edge、Chrome 的本地文件模式。','请更新 Microsoft Edge WebView2 运行时。')
  .replace('家长验证需要支持 Web Crypto 的安全浏览器，建议使用新版 Edge','家长验证不可用，请更新 Microsoft Edge WebView2')
assert(!/saveWeb9|siteZip|installSite\(|serviceWorker|createSiteArchive/.test(html))
for(const key of ['skyClosing','navigator.locks','crypto.subtle','function restore(','function print9(','function finish(reason)','function openShow(','Holmes','webview.postMessage'])assert(html.includes(key))
const assets={
  'isles':Buffer.from(html),
  'core':fs.readFileSync('sdk/lib/net462/Microsoft.Web.WebView2.Core.dll'),
  'forms':fs.readFileSync('sdk/lib/net462/Microsoft.Web.WebView2.WinForms.dll'),
  'native':fs.readFileSync('sdk/runtimes/win-x64/native/WebView2Loader.dll'),
  'notice':Buffer.concat([fs.readFileSync('sdk/LICENSE.txt'),Buffer.from('\r\n\r\n'),fs.readFileSync('sdk/NOTICE.txt')])
}
for(const [name,bytes] of Object.entries(assets))fs.writeFileSync(name+'.gz',gzipSync(bytes,{level:9}))
fs.copyFileSync('../../outputs/SkyIsles-Trial/sky.ico','sky.ico')
console.log('Web app packaged, %d bytes. Source SHA256 verified.',assets.isles.length)
