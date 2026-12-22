using System;
using System.IO;
using System.Threading.Tasks;
using Microsoft.Web.WebView2.Core;
internal sealed partial class Desktop {
  string logFile=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"test.log");
  void Log(string text){File.AppendAllText(logFile,text+Environment.NewLine);}
  async Task Snap(string id){
    await Task.Delay(200);
    using(var file=File.Create(Path.Combine(Boot.Data,id+".png")))
      await core.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
  }
  async Task AssertJS(string name,string js){
    for(int i=0;i<55;i++){
      string answer=await core.ExecuteScriptAsync("(()=>{try{return !!("+js+")}catch{return false}})()");
      if(answer=="true"){Log("PASS "+name);return;}
      await Task.Delay(90);
    }
    await Snap("failed");
    Log(await core.ExecuteScriptAsync("document.body.innerText.slice(0,250)"));
    throw new Exception("Check failed: "+name);
  }
  async Task PressButton(string selector){
    string expr="document.querySelector('"+selector+"')";
    await AssertJS(selector,expr+" && !"+expr+".disabled");
    await core.ExecuteScriptAsync(expr+".click()");
    await Task.Delay(100);
  }
  Task Act(string command){return PressButton("[data-do=\""+command+"\"]");}
  async Task Verify(){
    Log("WebView2 "+core.Environment.BrowserVersionString);
    await core.ExecuteScriptAsync("window.addEventListener('error',e=>window.lastError=e.message)");
    await AssertJS("offline secure origin","isSecureContext&&crypto.subtle&&navigator.locks&&!!localStorage&&!document.querySelector('#publisher')");
    await AssertJS("50 demos","document.querySelector('#dSelect').options.length===50");
    await Snap("tour");
    await PressButton("[data-perform=\"app\"]");
    const string P="JSON.parse(localStorage.getItem('skyisles.v9')).people[0]";
    await AssertJS("storage",P+".id");
    bool fresh=await core.ExecuteScriptAsync("!!"+P+".seen")!="true";
    if(fresh){
      await Act("setup");await PressButton("#guardian");await Act("enrol");
      await AssertJS("pin screen","document.querySelector('#repeat')");
      await core.ExecuteScriptAsync("document.querySelector('#secret').value=document.querySelector('#repeat').value='5486'");
      await PressButton("#verify");
      await AssertJS("new profile","document.querySelector('#nick')");
      await core.ExecuteScriptAsync("document.querySelector('#nick').value='飞行测试'");
      await Act("commit:0");
      await AssertJS("profile saved",P+".name==='飞行测试'");
      await Snap("home");
    }
    if(await core.ExecuteScriptAsync(P+".logs.length")=="0"){
      await Act("hub:classic");await Act("shelf9:all");await Act("entry:17");await PressButton("#eyeStart");
      await AssertJS("running","document.querySelector('#arena svg.art9')");
      await Task.Delay(1300);
      await Snap("game");
      await core.ExecuteScriptAsync("window.dispatchEvent(new Event('blur'))");
      await AssertJS("paused","document.body.innerText.includes('游戏已暂停')");
      await Act("resume");
      await Task.Delay(900);
      Log("Closing active game");
      Close();return;
    }
    await AssertJS("close saved",P+".name==='飞行测试'&&"+P+".logs.at(-1).reason==='离开页面'&&"+P+".logs.at(-1).sec>0");
    await Act("go:4");
    await AssertJS("parent gate","document.querySelector('#secret')");
    await core.ExecuteScriptAsync("document.querySelector('#secret').value='5486'");
    await PressButton("#verify");await Act("backup");
    await Task.Delay(850);
    await Act("go:3");
    await Act("csv");await Task.Delay(900);
    Log(await core.ExecuteScriptAsync("window.lastError||document.querySelector('#toast').textContent"));
    foreach(string ext in new[]{".csv",".json"}){
       var f=Path.Combine(Boot.Data,"sample"+ext);
       if(!File.Exists(f)||new FileInfo(f).Length<50)throw new Exception("Export "+ext);
       Log("PASS download "+ext);
    }
    await Act("go:4");
    string temp=Convert.ToBase64String(File.ReadAllBytes(Path.Combine(Boot.Data,"sample.json")));
    await core.ExecuteScriptAsync("(()=>{const src=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('"+temp+"'),c=>c.charCodeAt(0))));src.x.id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);src.x.name='导入测试';src.x.logs=[];const normal=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type!=='file')return normal.call(this);HTMLInputElement.prototype.click=normal;const dt=new DataTransfer();dt.items.add(new File([JSON.stringify(src)],'test.json',{type:'application/json'}));this.files=dt.files;this.dispatchEvent(new Event('change'))}})()");
    await Act("import");
    await AssertJS("import JSON","JSON.parse(localStorage.getItem('skyisles.v9')).people.at(-1).name==='导入测试'");
    Log("ALL PASS");Close();
  }
}


