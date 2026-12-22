using System;
using System.IO;
using System.Drawing;
using System.Threading;
using System.Threading.Tasks;
using System.Diagnostics;
using System.Windows.Forms;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Web.WebView2.Core;

internal sealed partial class Desktop : Form {
    const string Home="https://skyisles-v9.invalid/";
    readonly WebView2 view=new WebView2();
    readonly byte[] page=Boot.Resource("isles");
    readonly System.Windows.Forms.Timer bringForward=new System.Windows.Forms.Timer();
    bool ready=false,leaving=false,allowClose=false;
    CoreWebView2 core;
    readonly Label loading=new Label();
    internal Desktop(EventWaitHandle focus){
        Text=Boot.Caption;
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        StartPosition=FormStartPosition.CenterScreen;
        var area=Screen.FromPoint(Cursor.Position).WorkingArea;
        double scale;
        using(var g=Graphics.FromHwnd(IntPtr.Zero))scale=g.DpiX/96.0;
        Size=new Size(Math.Min((int)(1390*scale),area.Width-36),Math.Min((int)(930*scale),area.Height-36));
        MinimumSize=new Size(380,420);
        if(area.Width/scale<1460||area.Height/scale<925)WindowState=FormWindowState.Maximized;
        BackColor=Color.FromArgb(242,247,252);
        view.DefaultBackgroundColor=BackColor;
        view.Dock=DockStyle.Fill;
        view.AllowExternalDrop=false;
        loading.Dock=DockStyle.Fill;loading.BackColor=BackColor;loading.TextAlign=ContentAlignment.MiddleCenter;
        loading.ForeColor=Color.FromArgb(26,75,131);loading.Font=new Font("Microsoft YaHei UI",17,FontStyle.Bold);
        loading.Text="星屿飞行社\n正在准备本机游戏…";
        Controls.Add(view);Controls.Add(loading);loading.BringToFront();
        bringForward.Interval=350;
        bringForward.Tick+=(s,e)=>{
            if(!focus.WaitOne(0))return;
            if(WindowState==FormWindowState.Minimized)WindowState=FormWindowState.Normal;
            Activate();BringToFront();if(ready)view.Focus();
        };
        Shown+=async (s,e)=>{bringForward.Start();await StartGame();};
        FormClosing+=ClosingGame;
        FormClosed+=(s,e)=>{bringForward.Dispose();};
    }
    async Task StartGame(){
        try{
            CoreWebView2Environment.SetLoaderDllFolderPath(Boot.Lib);
            var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(Boot.Data,"Profile"));
            if(IsDisposed)return;
            await view.EnsureCoreWebView2Async(env);
            if(IsDisposed)return;
            core=view.CoreWebView2;
            var settings=core.Settings;
            settings.IsStatusBarEnabled=false;
            settings.AreDefaultContextMenusEnabled=false;
            settings.AreDevToolsEnabled=false;
            settings.AreBrowserAcceleratorKeysEnabled=false;
            settings.IsPinchZoomEnabled=false;
            settings.IsZoomControlEnabled=false;
            settings.IsSwipeNavigationEnabled=false;
            settings.IsGeneralAutofillEnabled=false;
            settings.IsPasswordAutosaveEnabled=false;
            settings.AreHostObjectsAllowed=false;
            settings.IsWebMessageEnabled=true;
            core.PermissionRequested+=(s,e)=>e.State=CoreWebView2PermissionState.Deny;
            core.LaunchingExternalUriScheme+=(s,e)=>e.Cancel=true;
            core.NavigationStarting+=(s,e)=>{if(e.Uri!=Home)e.Cancel=true;};
            core.NewWindowRequested+=(s,e)=>{
                e.Handled=true;
                Uri address;
                if(!e.IsUserInitiated||!Uri.TryCreate(e.Uri,UriKind.Absolute,out address)||address.Scheme!="https"||
                   address.UserInfo!=""||!address.IsDefaultPort||address.Query!=""||address.Fragment!="")return;
                if(address.Host!="pubmed.ncbi.nlm.nih.gov"&&address.Host!="pmc.ncbi.nlm.nih.gov"&&address.Host!="aapos.org")return;
                BeginInvoke((Action)(()=>{
                    if(MessageBox.Show(this,"即将在默认浏览器中打开 "+address.Host+" 的参考资料，需要联网。是否继续？",Boot.Caption,
                        MessageBoxButtons.OKCancel,MessageBoxIcon.Information,MessageBoxDefaultButton.Button2)==DialogResult.OK){
                        try{Process.Start(new ProcessStartInfo(address.AbsoluteUri){UseShellExecute=true});}
                        catch{MessageBox.Show(this,"无法打开默认浏览器。",Boot.Caption);}
                    }
                }));
            };
            core.DownloadStarting+=(s,e)=>e.Cancel=true;
            core.WebMessageReceived+=SaveExport;
            core.AddWebResourceRequestedFilter("*",CoreWebView2WebResourceContext.All,CoreWebView2WebResourceRequestSourceKinds.All);
            core.WebResourceRequested+=(s,e)=>{
                if(e.Request.Uri==Home&&e.Request.Method=="GET"&&e.ResourceContext==CoreWebView2WebResourceContext.Document){
                    e.Response=env.CreateWebResourceResponse(new MemoryStream(page,false),200,"OK",
                        "Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store\r\nReferrer-Policy: no-referrer\r\n"+
                        "Content-Security-Policy: default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; media-src blob:; connect-src 'none'; font-src data:; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'\r\n");
                }else if(e.Request.Uri.StartsWith("https:",StringComparison.OrdinalIgnoreCase)||e.Request.Uri.StartsWith("http:",StringComparison.OrdinalIgnoreCase)){
                    e.Response=env.CreateWebResourceResponse(new MemoryStream(),404,"Not Found","Cache-Control: no-store\r\n");
                }
            };
            core.NavigationCompleted+=async (s,e)=>{
                try{
                    if(leaving)return;
                    if(!e.IsSuccess){
                        if(e.WebErrorStatus==CoreWebView2WebErrorStatus.OperationCanceled)return;
                        throw new InvalidOperationException("无法加载本机资源");
                    }
                    if(await core.ExecuteScriptAsync("!!(document.querySelector('#dTitle')||document.querySelector('#app header'))")!="true")throw new InvalidOperationException("页面加载失败");
                    ready=true;loading.Visible=false;view.Focus();
#if TEST
                    await Verify();
#endif
                }catch(Exception ex){if(!leaving){Boot.Error(ex);allowClose=true;Close();}}
            };
            core.ProcessFailed+=(s,e)=>{
                if(leaving||IsDisposed)return;
                if(e.ProcessFailedKind==CoreWebView2ProcessFailedKind.BrowserProcessExited||e.ProcessFailedKind==CoreWebView2ProcessFailedKind.RenderProcessExited){
                    ready=false;loading.Text="游戏显示组件已停止，请关闭后重新打开。";loading.Visible=true;loading.BringToFront();
                }
            };
            core.Navigate(Home);
        }catch(WebView2RuntimeNotFoundException ex){
#if TEST
            Boot.Error(ex);
#else
            Debug.WriteLine(ex.GetType().Name);
            if(MessageBox.Show(this,"这台电脑缺少 Microsoft Edge WebView2 运行时。\n是否在浏览器中打开微软官方下载页？",Boot.Caption,MessageBoxButtons.YesNo,MessageBoxIcon.Information)==DialogResult.Yes)
                Process.Start(new ProcessStartInfo("https://developer.microsoft.com/microsoft-edge/webview2/"){UseShellExecute=true});
#endif
            allowClose=true;Close();
        }catch(Exception ex){Boot.Error(ex);allowClose=true;Close();}
    }
    bool saving=false;
    void SaveExport(object sender,CoreWebView2WebMessageReceivedEventArgs args){
        if(saving||leaving||!ready||args.Source!=Home)return;
        string message;
        try{message=args.TryGetWebMessageAsString();}catch{return;}
        int cut=message.IndexOf('\n');
        if(cut<1||cut>160)return;
        string file=message.Substring(0,cut),content=message.Substring(cut+1);
        if(!System.Text.RegularExpressions.Regex.IsMatch(file,@"^SkyIsles-[a-zA-Z0-9_.-]+\.(json|csv)$"))return;
        string ext=Path.GetExtension(file);
        saving=true;
        BeginInvoke((Action)(()=>{
            try{
                string path;
#if TEST
                path=Path.Combine(Boot.Data,"sample"+ext);
                Log("Export "+ext);
#else
                using(var save=new SaveFileDialog()){
                    save.Title=ext==".json"?"保存星屿档案备份":"保存星屿记录";
                    save.FileName=file;
                    save.Filter=ext==".json"?"档案备份 (*.json)|*.json":"表格文件 (*.csv)|*.csv";
                    save.OverwritePrompt=true;save.DefaultExt=ext.Substring(1);save.AddExtension=true;save.RestoreDirectory=true;
                    if(save.ShowDialog(this)!=DialogResult.OK)return;
                    if(!save.FileName.EndsWith(ext,StringComparison.OrdinalIgnoreCase)){
                        MessageBox.Show(this,"文件名应以 "+ext+" 结尾。请再次导出。",Boot.Caption);
                        return;
                    }
                    path=save.FileName;
                }
#endif
                File.WriteAllText(path,content,new System.Text.UTF8Encoding(false));
            }catch{
                MessageBox.Show(this,"保存未完成，请检查文件夹权限和可用空间后重新导出。",Boot.Caption);
            }finally{saving=false;}
        }));
    }
    async void ClosingGame(object sender,FormClosingEventArgs e){
        if(allowClose||!ready||e.CloseReason==CloseReason.WindowsShutDown)return;
        e.Cancel=true;
        if(leaving)return;
        leaving=true;
        try{
            await Task.WhenAny(core.ExecuteScriptAsync("window.dispatchEvent(new Event('skyClosing'));"),Task.Delay(1800));
            await Task.Delay(300);
        }catch{}
        allowClose=true;
        if(!IsDisposed)Close();
    }
}
