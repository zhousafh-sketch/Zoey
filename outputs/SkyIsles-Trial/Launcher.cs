using System;
using System.IO;
using System.Net;
using System.Drawing;
using System.Windows.Forms;
using System.Diagnostics;
using System.Threading;
using System.Text;
using System.Collections.Generic;
using System.Linq;

public class SkyDesk : Form {
    static string root=AppDomain.CurrentDomain.BaseDirectory;
    static string dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"SkyIslesTrial");
    static string url="http://127.0.0.1:17846/", admin="http://127.0.0.1:17847/";
    static string Caption="星屿飞行社 · 内测工作台";
    static Color ink=Color.FromArgb(19,51,84), blue=Color.FromArgb(27,94,190), green=Color.FromArgb(9,112,101);
    static Process service;
    Label status;
    string keyCopy;
    System.Windows.Forms.Timer erase = new System.Windows.Forms.Timer();
    static string FindNode(){
        var list=new List<string>();
        list.Add(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),"nodejs","node.exe"));
        string hint=Path.Combine(root,"node-path.local");
        if(File.Exists(hint)){
            string node=File.ReadAllText(hint).Trim();
            if(node.StartsWith(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),"WindowsApps","OpenAI.CodexPrimaryRuntime."),StringComparison.OrdinalIgnoreCase) && node.EndsWith(@"\dependencies\node\bin\node.exe",StringComparison.OrdinalIgnoreCase) && !node.Contains(".."))list.Add(node);
        }
        foreach(string f in list){if(File.Exists(f))return f;}
        throw new Exception("找不到 Node.js 24，请安装 Node.js 24 LTS 后重新打开。");
    }
    static bool Check(){
        try{
            var req=(HttpWebRequest)WebRequest.Create(url+"health");
            req.Proxy=null;req.Timeout=900;req.AllowAutoRedirect=false;
            using(var r=req.GetResponse())using(var sr=new StreamReader(r.GetResponseStream())){
                return sr.ReadToEnd()=="{\"ok\":true}";
            }
        }catch{return false;}
    }
    static void Launch(){
        if(Check())throw new Exception("内测端口正在使用。如已打开星屿，请使用原工作台。");
        var start=new ProcessStartInfo(FindNode(),"--no-warnings local.mjs");
        start.WorkingDirectory=root;start.CreateNoWindow=true;start.UseShellExecute=false;start.RedirectStandardInput=true;
        start.EnvironmentVariables.Remove("NODE_OPTIONS");
        start.EnvironmentVariables.Remove("NODE_PATH");
        service=Process.Start(start);
        for(int i=0;i<40;i++){
            if(service.HasExited)break;
            if(Check() && !service.HasExited && File.Exists(Path.Combine(dir,"admin-key.txt")))return;
            Thread.Sleep(170);
        }
        throw new Exception("服务未能启动。请检查 Node.js 24 与两个本机端口 17846、17847，或关闭之前打开的工作台后重试。");
    }
    static void Stop(){
        try{if(service!=null && !service.HasExited){service.StandardInput.WriteLine("stop");service.StandardInput.Close();service.WaitForExit(3500);}}catch{}
    }
    Label TextAt(string s,int x,int y,int w,int h,float size,Color color,bool bold=false){
        var el=new Label{Text=s,Left=x,Top=y,Width=w,Height=h,ForeColor=color,Font=new Font("Microsoft YaHei UI",size,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel),TextAlign=ContentAlignment.MiddleLeft,UseMnemonic=false};
        Controls.Add(el);return el;
    }
    void ActionAt(string text,int x,int y,int w,Color c,Action task){
        var b=new Button{Text=text,Left=x,Top=y,Width=w,Height=46,Font=new Font("Microsoft YaHei UI",15,FontStyle.Bold,GraphicsUnit.Pixel),BackColor=c,ForeColor=Color.White,FlatStyle=FlatStyle.Flat,Cursor=Cursors.Hand};
        b.FlatAppearance.BorderSize=0;
        b.Click+=(s,e)=>{try{task();}catch{status.Text="打开失败。请检查浏览器、剪贴板或本机文件后再试。";}};
        Controls.Add(b);
    }
    void Open(string link){
        if(service.HasExited||!Check()){status.Text="服务已中断。请关闭本窗口后重新打开。";return;}
        var edge=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),"Microsoft","Edge","Application","msedge.exe");
        if(File.Exists(edge))Process.Start(edge,link);
        else Process.Start(new ProcessStartInfo(link){UseShellExecute=true});
    }
    void Erase(){
        erase.Stop();
        try{if(keyCopy!=null && Clipboard.ContainsText() && Clipboard.GetText()==keyCopy)Clipboard.Clear();}catch{}
        keyCopy=null;
    }
    void CopyKey(){
        var k=File.ReadAllText(Path.Combine(dir,"admin-key.txt")).Trim();
        if(k.Length!=43)throw new Exception();
        Clipboard.SetText(k);keyCopy=k;erase.Stop();erase.Start();
        status.Text="已复制管理口令。仅在本机管理台粘贴，切勿发送给他人。";
    }
    SkyDesk(){
        Text=Caption;BackColor=Color.FromArgb(240,247,255);StartPosition=FormStartPosition.CenterScreen;
        AutoScaleDimensions=new SizeF(96,96);AutoScaleMode=AutoScaleMode.Dpi;
        ClientSize=new Size(630,465);FormBorderStyle=FormBorderStyle.FixedSingle;MaximizeBox=false;
        string ico=Path.Combine(root,"sky.ico");if(File.Exists(ico))Icon=new Icon(ico);
        TextAt("SKY ISLES     /     家庭内测",32,19,465,28,14,blue,true);
        TextAt("星屿飞行社",30,48,412,51,32,ink,true);
        TextAt("●  本机服务已启动",428,50,180,44,16,green,true);
        TextAt("01    创建家庭邀请码",32,118,540,28,18,ink,true);
        TextAt("复制管理口令后，打开管理台并粘贴登录。生成的家庭码只显示一次。",32,148,576,29,14,ink);
        ActionAt("复制管理口令",34,188,174,blue,CopyKey);
        ActionAt("打开管理台",220,188,174,blue,()=>Open(admin));
        TextAt("02    进入游戏",32,258,560,30,18,ink,true);
        TextAt("用家庭邀请码进入。仅本机可用，体验期间请保持本窗口打开。",32,291,576,28,14,ink);
        ActionAt("打开家庭入口",34,330,174,green,()=>Open(url));
        ActionAt("查看使用说明",220,330,174,Color.FromArgb(64,93,123),()=>Process.Start("notepad.exe","\""+Path.Combine(root,"使用说明.txt")+"\""));
        status=TextAt("口令与数据库仅供管理者使用。请勿把程序文件夹发给试用家庭。",32,395,570,50,14,green);
        erase.Interval=45000;erase.Tick+=(s,e)=>{Erase();status.Text="如需再次登录，请重新复制管理口令。";};
        FormClosing+=(s,e)=>{if(e.CloseReason==CloseReason.UserClosing && MessageBox.Show("退出将停止本机服务。请先结束正在进行的游戏。确定退出吗？",Caption,MessageBoxButtons.OKCancel,MessageBoxIcon.Question)!=DialogResult.OK)e.Cancel=true;};
        FormClosed+=(s,e)=>Erase();
    }
    [STAThread] public static int Main(string[] args){
        bool checkOnly=args.Length==1 && args[0]=="--check";
        bool first;
        using(var singleton=new Mutex(true,"Local\\SkyIslesTrialDesktop_v91",out first)){
            if(!first){if(!checkOnly)MessageBox.Show("内测工作台已经打开，请从任务栏切回星屿飞行社。",Caption);return 2;}
            try{
                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                Launch();
                using(var desk=new SkyDesk()){
                    if(checkOnly){desk.CreateControl();return Check()?0:3;}
                    Application.Run(desk);
                }
                return 0;
            }catch(Exception ex){if(!checkOnly)MessageBox.Show(ex.Message,Caption,MessageBoxButtons.OK,MessageBoxIcon.Error);return 1;}
            finally{Stop();}
        }
    }
}
