using System;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Windows.Forms;
using System.Runtime.CompilerServices;

[assembly: AssemblyTitle("星屿飞行社 V9.0 桌面版")]
[assembly: AssemblyProduct("星屿飞行社")]
[assembly: AssemblyDescription("家庭视觉游戏 · 本地桌面版")]
[assembly: AssemblyVersion("9.0.0.0")]
[assembly: AssemblyFileVersion("9.0.0.0")]

internal static class Boot {
    public const string Caption="星屿飞行社  ·  V9.0 桌面版";
#if TEST
    internal static readonly string Data=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"Sandbox");
#else
    internal static readonly string Data=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"SkyIsles","Desktop9");
#endif
    internal static readonly string Lib=Path.Combine(Data,"Runtime","1.0.4402.50");
    internal static byte[] Resource(string name){
        using(Stream stream=Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
        using(var data=new MemoryStream()){
            using(var gz=new GZipStream(stream,CompressionMode.Decompress))gz.CopyTo(data);
            return data.ToArray();
        }
    }
    static void EnsureFile(string name,string asset){
        byte[] data=Resource(asset);
        string file=Path.Combine(Lib,name);
        if(File.Exists(file)&&File.ReadAllBytes(file).SequenceEqual(data))return;
        File.WriteAllBytes(file,data);
        if(!File.ReadAllBytes(file).SequenceEqual(data))throw new IOException("组件校验失败");
    }
    static Assembly Embedded(object sender, ResolveEventArgs args){
        string id=new AssemblyName(args.Name).Name;
        if(id=="Microsoft.Web.WebView2.Core")return Assembly.Load(Resource("core"));
        if(id=="Microsoft.Web.WebView2.WinForms")return Assembly.Load(Resource("forms"));
        return null;
    }
    [MethodImpl(MethodImplOptions.NoInlining)]
    static void MainWindow(EventWaitHandle focus){
        using(var game=new Desktop(focus))Application.Run(game);
    }
    internal static void Error(Exception ex){
        Exception cause=ex.GetBaseException();
#if TEST
        File.AppendAllText(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"test.log"),cause.ToString()+Environment.NewLine);
        Environment.ExitCode=2;
#else
        string reason=cause is UnauthorizedAccessException?"无法写入本机应用目录，请检查当前 Windows 用户的文件权限。":
            "请确认 Microsoft Edge WebView2 运行时可用，关闭本窗口后重试。";
        MessageBox.Show(Caption+" 未能启动或运行。\n"+reason+"\n错误类型 "+cause.GetType().Name+"  ("+cause.HResult.ToString("X8")+")",Caption,MessageBoxButtons.OK,MessageBoxIcon.Warning);
#endif
    }
    [STAThread] static void Main(){
        try{
            AppDomain.CurrentDomain.AssemblyResolve+=Embedded;
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.ThreadException+=(sender,args)=>Error(args.Exception);
            bool first;
#if TEST
            const string app=@"Local\SkyIsles90QA";
#else
            const string app=@"Local\SkyIsles90Desktop";
#endif
            using(var focus=new EventWaitHandle(false,EventResetMode.AutoReset,app+".Focus"))
            using(var singleton=new Mutex(true,app+".Main",out first)){
                if(!first){focus.Set();return;}
                Directory.CreateDirectory(Lib);
                EnsureFile("WebView2Loader.dll","native");
                EnsureFile("WebView2-LICENSE.txt","notice");
                MainWindow(focus);
            }
        }catch(Exception ex){Error(ex);}
    }
}
