using System;
using System.IO;
using System.Net;
using System.Drawing;
using System.Windows.Forms;
using System.Diagnostics;
using System.Threading;
using System.Text;
using System.Runtime.InteropServices;
using System.Text.RegularExpressions;
using System.Reflection;

[assembly: AssemblyTitle("星屿邀请工作台")]
[assembly: AssemblyProduct("星屿飞行社")]
[assembly: AssemblyVersion("9.3.0.0")]
[assembly: AssemblyFileVersion("9.3.0.0")]

public class SkyDesk : Form {
    static readonly string root=AppDomain.CurrentDomain.BaseDirectory;
    static readonly string dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"SkyIslesRemote");
    static readonly string programs=Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
    const string health="http://127.0.0.1:17856/health", admin="http://127.0.0.1:17857/";
    const string Caption="星屿邀请工作台  ·  V9.3";
    static readonly Color ink=Color.FromArgb(19,51,84), blue=Color.FromArgb(27,94,190), green=Color.FromArgb(9,112,101);
    static Process service;
    static IntPtr job;
    Label status, indicator;
    string keyCopy;
    System.Windows.Forms.Timer erase = new System.Windows.Forms.Timer();
    System.Windows.Forms.Timer watch = new System.Windows.Forms.Timer();

    // Keep this window's service and its descendants in one private, non-inheritable job.
    // A forced close must not leave a detached remote sharing process running.
    [StructLayout(LayoutKind.Sequential)]
    struct BasicLimits {
        public long perProcessTime,perJobTime;
        public uint flags;
        public UIntPtr minWorkingSet,maxWorkingSet;
        public uint activeProcesses;
        public UIntPtr affinity;
        public uint priority,scheduling;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct JobLimits {
        public BasicLimits basic;
        public ulong readCount,writeCount,otherCount,readBytes,writeBytes,otherBytes;
        public UIntPtr processMemory,jobMemory,peakProcessMemory,peakJobMemory;
    }
    [DllImport("kernel32.dll",CharSet=CharSet.Unicode)] static extern IntPtr CreateJobObject(IntPtr attributes,string name);
    [DllImport("kernel32.dll")] static extern bool SetInformationJobObject(IntPtr h,int type,ref JobLimits info,int size);
    [DllImport("kernel32.dll")] static extern bool AssignProcessToJobObject(IntPtr h,IntPtr process);
    [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);

    static bool Compatible(string path){
        try{return File.Exists(path) && FileVersionInfo.GetVersionInfo(path).FileMajorPart>=24;}
        catch{return false;}
    }
    static bool CompatibleAppx(string path){
        if(String.IsNullOrWhiteSpace(path))return false;
        string prefix=Path.Combine(programs,"WindowsApps","OpenAI.CodexPrimaryRuntime.");
        const string suffix=@"\dependencies\node\bin\node.exe";
        if(!path.StartsWith(prefix,StringComparison.OrdinalIgnoreCase) || !path.EndsWith(suffix,StringComparison.OrdinalIgnoreCase) ||
           path.Length<=prefix.Length+suffix.Length || path.Contains(".."))return false;
        string pkg=path.Substring(prefix.Length,path.Length-prefix.Length-suffix.Length);
        return Regex.IsMatch(pkg,@"^[a-zA-Z0-9_.-]+$") && Compatible(path);
    }
    static string FindNode(){
        string regular=Path.Combine(programs,"nodejs","node.exe");
        if(Compatible(regular))return regular;
        try{
            string hint=Path.Combine(root,"node-path.local");
            if(File.Exists(hint)){
                string node=File.ReadAllText(hint).Trim();
                if(CompatibleAppx(node))return node;
            }
        }catch{}
        // App updates can replace the WindowsApps folder. Discover the current registered package.
        try{
            var ps=Path.Combine(Environment.SystemDirectory,"WindowsPowerShell","v1.0","powershell.exe");
            const string cmd="Get-AppxPackage -Name 'OpenAI.CodexPrimaryRuntime*' -ErrorAction SilentlyContinue | Sort-Object Version -Descending | ForEach-Object {Join-Path $_.InstallLocation 'dependencies\\node\\bin\\node.exe'}";
            var options=new ProcessStartInfo(ps,"-NoLogo -NoProfile -NonInteractive -Command \""+cmd+"\""){
                UseShellExecute=false,CreateNoWindow=true,WindowStyle=ProcessWindowStyle.Hidden,
                RedirectStandardOutput=true, WorkingDirectory=Environment.SystemDirectory
            };
            using(var lookup=Process.Start(options)){
                if(lookup.WaitForExit(12000)){
                    string s;
                    while((s=lookup.StandardOutput.ReadLine())!=null)if(CompatibleAppx(s.Trim()))return s.Trim();
                }else lookup.Kill();
            }
        }catch{}
        throw new Exception("找不到 Node.js 24 或更高版本。请安装 Node.js 24 LTS 后重新打开。");
    }
    static bool Check(){
        try{
            foreach(string link in new[]{health,admin}){
                var req=(HttpWebRequest)WebRequest.Create(link);
                req.Proxy=null;req.Timeout=1100;req.ReadWriteTimeout=1100;req.AllowAutoRedirect=false;req.KeepAlive=false;
                using(var r=(HttpWebResponse)req.GetResponse()){
                    if(r.StatusCode!=HttpStatusCode.OK)return false;
                    if(link==health)using(var sr=new StreamReader(r.GetResponseStream())){
                        if(sr.ReadToEnd()!="{\"ok\":true}")return false;
                    }
                }
            }
            return true;
        }catch{return false;}
    }
    static void Launch(){
        if(!File.Exists(Path.Combine(root,"local.mjs")))throw new Exception("缺少启动文件。请在完整的星屿远程邀请工作台文件夹中运行。");
        if(Check())throw new Exception("17856、17857 端口已在使用。请先关闭之前的远程邀请工作台再重试。");
        var start=new ProcessStartInfo(FindNode(),"--no-warnings local.mjs");
        start.WorkingDirectory=root;start.CreateNoWindow=true;start.UseShellExecute=false;start.RedirectStandardInput=true;
        start.EnvironmentVariables.Remove("NODE_OPTIONS");
        start.EnvironmentVariables.Remove("NODE_PATH");
        job=CreateJobObject(IntPtr.Zero,null);
        var limits=new JobLimits();
        limits.basic.flags=0x2000; // JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
        const string guard="Windows 无法为分享服务创建独立进程组。请在普通桌面会话中重新打开。";
        if(job==IntPtr.Zero || !SetInformationJobObject(job,9,ref limits,Marshal.SizeOf(typeof(JobLimits))))throw new Exception(guard);
        service=Process.Start(start);
        if(!AssignProcessToJobObject(job,service.Handle))throw new Exception(guard);
        for(int i=0;i<45;i++){
            if(service.HasExited)break;
            if(Check() && !service.HasExited && File.Exists(Path.Combine(dir,"admin-key.txt")))return;
            Thread.Sleep(160);
        }
        throw new Exception("远程邀请工作台未能启动。请检查 Node.js 24、程序文件及本机端口 17856 和 17857，再重新打开。");
    }
    static void Stop(){
        try{
            if(service!=null && !service.HasExited){
                service.StandardInput.WriteLine("stop");
                service.StandardInput.Close();
                service.WaitForExit(7500);
            }
        }catch{}
        finally{
            if(job!=IntPtr.Zero){CloseHandle(job);job=IntPtr.Zero;}
            if(service!=null){service.Dispose();service=null;}
        }
    }
    Label TextAt(string s,int x,int y,int w,int h,float size,Color color,bool bold=false){
        var el=new Label{Text=s,Left=x,Top=y,Width=w,Height=h,ForeColor=color,Font=new Font("Microsoft YaHei UI",size,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel),TextAlign=ContentAlignment.MiddleLeft,UseMnemonic=false};
        Controls.Add(el);return el;
    }
    void ActionAt(string text,int x,int y,int w,Color c,Action task){
        var b=new Button{Text=text,Left=x,Top=y,Width=w,Height=46,Font=new Font("Microsoft YaHei UI",15,FontStyle.Bold,GraphicsUnit.Pixel),BackColor=c,ForeColor=Color.White,FlatStyle=FlatStyle.Flat,Cursor=Cursors.Hand};
        b.FlatAppearance.BorderSize=0;
        b.Click+=(s,e)=>{try{task();}catch{status.Text="操作失败。请检查浏览器、剪贴板或本机文件后再试。";}};
        Controls.Add(b);
    }
    bool Stopped(){return service==null||service.HasExited;}
    void RetryLocal(){
        if(!Stopped()&&Check()){
            status.ForeColor=green;status.Text="本机管理台和家庭入口可用。可在管理台点击「一键邀请 1 家」。";return;
        }
        if(!Stopped()){
            status.ForeColor=Color.Firebrick;status.Text="服务响应较慢。请稍后重试，或退出本窗口再打开。";return;
        }
        watch.Stop();UseWaitCursor=true;
        try{
            Stop();Launch();
            indicator.Text="●  本机管理服务已启动";indicator.ForeColor=green;
            status.ForeColor=green;status.Text="已恢复本机服务。请重新登录管理台，原邀请记录仍保留。";
        }catch(Exception ex){Stop();MessageBox.Show(ex.Message,Caption,MessageBoxButtons.OK,MessageBoxIcon.Warning);}
        finally{watch.Start();UseWaitCursor=false;}
    }
    void OpenAdmin(bool copy){
        if(Stopped()||!Check()||Stopped()){status.Text="本机连接中断。请点「重试连接」。";return;}
        if(copy){
            string k=File.ReadAllText(Path.Combine(dir,"admin-key.txt")).Trim();
            if(!Regex.IsMatch(k,@"^[A-Za-z0-9_-]{43}$"))throw new Exception();
            var data=new DataObject();
            data.SetText(k,TextDataFormat.UnicodeText);
            data.SetData("CanIncludeInClipboardHistory",false,new MemoryStream(new byte[4]));
            data.SetData("CanUploadToCloudClipboard",false,new MemoryStream(new byte[4]));
            data.SetData("ExcludeClipboardContentFromMonitorProcessing",false,new MemoryStream(new byte[4]));
            Clipboard.SetDataObject(data,true,4,80);
            keyCopy=k;erase.Stop();erase.Start();
            status.Text="已复制管理口令，仅在本机管理台粘贴。45 秒后自动清除该口令。";
        }
        var edge=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),"Microsoft","Edge","Application","msedge.exe");
        if(File.Exists(edge))Process.Start(edge,admin);
        else Process.Start(new ProcessStartInfo(admin){UseShellExecute=true});
    }
    void Erase(){
        erase.Stop();
        try{if(keyCopy!=null && Clipboard.ContainsText() && Clipboard.GetText()==keyCopy)Clipboard.Clear();}catch{}
        keyCopy=null;
    }
    SkyDesk(EventWaitHandle reopen){
        Text=Caption;BackColor=Color.FromArgb(240,247,255);StartPosition=FormStartPosition.CenterScreen;
        AutoScaleDimensions=new SizeF(96,96);AutoScaleMode=AutoScaleMode.Dpi;
        ClientSize=new Size(648,456);FormBorderStyle=FormBorderStyle.FixedSingle;MaximizeBox=false;
        string ico=Path.Combine(root,"sky.ico");if(File.Exists(ico))Icon=new Icon(ico);
        TextAt("SKY ISLES     /     星屿飞行社     ·     V9.3",32,19,465,28,14,blue,true);
        TextAt("邀请工作台",30,47,400,51,31,ink,true);
        indicator=TextAt("●  本机管理服务已启动",429,49,206,44,15,green,true);
        TextAt("01    登录本机管理台",32,114,570,28,18,ink,true);
        TextAt("首次登录请点左侧按钮，再在浏览器里粘贴口令。请勿将管理口令发给他人。",32,146,597,28,14,ink);
        ActionAt("复制口令并打开管理台",34,186,214,blue,()=>OpenAdmin(true));
        ActionAt("仅打开管理台",259,186,157,green,()=>OpenAdmin(false));
        ActionAt("查看使用说明",428,186,157,Color.FromArgb(64,93,123),()=>Process.Start(Path.Combine(Environment.SystemDirectory,"notepad.exe"),"\""+Path.Combine(root,"使用说明.txt")+"\""));
        TextAt("02    点击「一键邀请 1 家」，再点「本机预演」",32,260,590,30,18,ink,true);
        TextAt("预演会自动填入测试码。确认兑换后开始 24 小时体验，请勿再转发此码。",32,295,597,28,14,ink);
        TextAt("当前电脑的地址不能发给朋友。只有管理台显示已连接和分享网址时才可远程用。",32,327,597,28,14,ink);
        status=TextAt("请保持本窗口打开，可最小化。连接中断时点右侧按钮。",32,376,435,60,14,green);
        ActionAt("重试连接",470,383,115,Color.FromArgb(64,93,123),RetryLocal);
        erase.Interval=45000;erase.Tick+=(s,e)=>{Erase();if(!Stopped())status.Text="如需再次登录，请重新复制管理口令。";};
        watch.Interval=400;watch.Tick+=(s,e)=>{
            bool again=reopen.WaitOne(0);
            if(again){if(WindowState==FormWindowState.Minimized)WindowState=FormWindowState.Normal;Activate();}
            if(Stopped()){
                indicator.ForeColor=Color.Firebrick;
                indicator.Text="●  本机服务已停止";
                status.ForeColor=Color.Firebrick;
                status.Text="服务已中断，请点「重试连接」恢复本机工作台。";
            }else if(again){
                try{OpenAdmin(false);}catch{status.Text="浏览器未能打开。请在本机访问 "+admin;}
            }
        };
        Shown+=(s,e)=>watch.Start();
        FormClosing+=(s,e)=>{
            if(!Stopped() && e.CloseReason==CloseReason.UserClosing && MessageBox.Show("关闭后本机服务和已开启的分享都会停止。确定退出吗？",Caption,MessageBoxButtons.OKCancel,MessageBoxIcon.Question)!=DialogResult.OK)e.Cancel=true;
        };
        FormClosed+=(s,e)=>{watch.Stop();Erase();watch.Dispose();erase.Dispose();};
    }
    [STAThread] public static int Main(string[] args){
        bool checkOnly=args.Length==1 && args[0]=="--check";
        bool first;
        using(var reopen=new EventWaitHandle(false,EventResetMode.AutoReset,@"Local\SkyIslesRemoteReopen_v93"))
        using(var singleton=new Mutex(true,@"Local\SkyIslesRemoteDesktop_v93",out first)){
            if(!first){
                if(checkOnly)return Check()?0:2;
                reopen.Set();
                return 0;
            }
            try{
                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                while(true){
                    try{Launch();break;}
                    catch(Exception ex){Stop();if(checkOnly)return 1;if(MessageBox.Show(ex.Message,Caption,MessageBoxButtons.RetryCancel,MessageBoxIcon.Warning)!=DialogResult.Retry)return 1;}
                }
                using(var desk=new SkyDesk(reopen)){
                    if(checkOnly){desk.CreateControl();return Check()?0:3;}
                    Application.Run(desk);
                }
                return 0;
            }catch(Exception ex){if(!checkOnly)MessageBox.Show(ex.Message,Caption,MessageBoxButtons.OK,MessageBoxIcon.Error);return 1;}
            finally{Stop();}
        }
    }
}
