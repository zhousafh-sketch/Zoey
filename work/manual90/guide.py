from pathlib import Path
from io import BytesIO
import re,sys
from PIL import Image
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from pypdf import PdfReader

for name,filename in [('r','msyh.ttc'),('b','msyhbd.ttc')]:
    fm.registerFont(TTFont(name,'C:/Windows/Fonts/'+filename,subfontIndex=0))
W,H=A4; L=37; R=W-L; M=R-L
navy='#123455'; ink='#234462'; blue='#1557C6'; teal='#007266'; pale='#EAF3FF'; light='#F2F7FC'; gray='#466580'
line='#D4E2EE'; amber='#BF4A11'; white='#FFFFFF'
guide=Path('../../outputs/SkyIsles-v9-Windows/星屿飞行社-V9.0-使用说明.pdf')
c=canvas.Canvas(str(guide),pagesize=A4,pageCompression=1)
c.setTitle('星屿飞行社 V9.0 使用说明 | Windows 桌面版')
c.setAuthor('星屿飞行社');c.setSubject('家庭游戏使用指南、家长设置和本机档案备份')
dest=['安装与打开','首次建档','首页导航','玩第一局','家长设置','报告与备份','专项模式','常见问题']
icon=Image.open('../v90-desktop/sky.ico').convert('RGBA')
def rect(x,t,w,h,color,rad=0,stroke=None,sw=0.6):
    c.setFillColor(HexColor(color or white));c.setStrokeColor(HexColor(stroke or white));c.setLineWidth(sw)
    c.roundRect(x,H-t-h,w,h,rad,fill=int(bool(color)),stroke=int(bool(stroke)))
def rule(x,t,w,color=line,sw=.65):
    c.setLineWidth(sw);c.setStrokeColor(HexColor(color));c.line(x,H-t,x+w,H-t)
def width(s,sz,b=False):return fm.stringWidth(s,'b' if b else 'r',sz)
def text(x,t,s,sz=11,b=False,col=ink,end=None,align='l'):
    name='b' if b else 'r';w=width(s,sz,b)
    if align=='c':x-=w/2
    if align=='r':x-=w
    assert x>=0 and x+w<=(end or W-7)+.15,(pg,s,x+w,end)
    missing=[a for a in s if not fm.getFont(name).face.charToGlyph.get(ord(a)) and not a.isspace()]
    if missing:raise ValueError(missing)
    c.setFont(name,sz);c.setFillColor(HexColor(col));c.drawString(x,H-t-sz*.88,s)
    return w
def wrap(s,w,sz,b=False):
    lines=[]
    for sentence in s.split('\n'):
        z=''
        for word in re.findall(r'[A-Za-z0-9./%_-]+|.',sentence):
            if width(z+word,sz,b)>w and z:
                n=0
                if z.endswith(('「','（','《','“','『','【')):n=1
                elif word in '」），。；、？！】》”％：':n=1
                if n:z,word=z[:-n],z[-n:]+word
                lines.append(z.rstrip());z=word.lstrip()
            else:z+=word
        if z:lines.append(z.rstrip())
    return lines
def para(x,t,w,s,sz=11.35,lh=18,col=ink,b=False,limit=None):
    for row in wrap(s,w,sz,b):
        text(x,t,row,sz,b,col,x+w+.1);t+=lh
    if limit and t-(lh-sz)>limit:raise ValueError((pg,s,t,limit))
    return t
def image(img,x,t,w,h):
    c.drawImage(ImageReader(img),x,H-t-h,w,h,mask='auto')
def shot(key,x,t,w,cut=None,marks=None,rad=7,border=True):
    img=Image.open('shots/'+key+'.png').convert('RGB')
    if cut is not None:img=img.crop(cut)
    h=img.height*w/img.width
    p=c.beginPath();p.roundRect(x,H-t-h,w,h,rad);c.saveState();c.clipPath(p,stroke=0)
    image(img,x,t,w,h);c.restoreState()
    if border:rect(x,t,w,h,None,rad,line,.75)
    for a,b,k,l in marks or []:
        v=w/img.width
        rect(x+a*v,t+b*v,k*v,l*v,None,4,'#E26828',1.65)
    return t+h
def jump(x,t,w,h,page):
    c.linkRect('',f'p{page}',(x,H-t-h,x+w,H-t),relative=0,thickness=0)
def header(no,title='',lead=''):
    global pg
    pg=no;c.bookmarkPage('p'+str(no));c.addOutlineEntry(dest[no-1],'p'+str(no),0)
    rect(0,0,W,4.2,blue)
    image(icon,L,22,20,20)
    text(L+27,25,'星屿飞行社',11.5,True,navy)
    text(L+92,26,'V9.0   /   Windows 桌面版',9.1,False,gray)
    text(R,25,f'{no:02}    {dest[no-1]}',10.3,True,blue,align='r')
    rule(L,54,M)
    if no!=1:
        text(L,71,title,23.7,True,navy,R)
        text(L,108,lead,11.1,False,gray,R)
    rule(L,795,M)
    if no==1:
        text(L,808,'家庭使用说明    /    Windows 10 和 11（64 位）',9.1,False,gray)
    else:
        text(L,808,'返回首页',9.5,True,blue);jump(L,799,55,25,1)
        text(L+62,808,'图中为演示档案，实际界面会随设置变化。',9.1,False,gray)
    for i in range(1,len(dest)+1):
        x=R-2-22*(len(dest)-i)
        if no==i:rect(x-9.5,804,19,18,blue,5)
        text(x,807.5,str(i),9.7,True,white if no==i else gray,align='c')
        jump(x-10,800,20,25,i)
def section(y,s,x=L,col=navy):
    rect(x,y+1,3.6,14,teal,1.8)
    text(x+11,y,s,14.5,True,col,R)
def step(y,n,s,body,x=L,w=M,maxY=None):
    rect(x,y,22,22,blue,7)
    text(x+11,y+4.7,str(n),11.3,True,white,align='c')
    text(x+32,y+2,s,13,True,navy,x+w)
    return para(x+32,y+25,w-32,body,11.2,17.9,limit=maxY)
def note(t,h,title,desc,kind=0):
    bg,accent=[('#EAF3FF',blue),('#E7F6F2',teal),('#FFF1E3',amber)][kind]
    rect(L,t,M,h,bg,9)
    text(L+14,t+11,title,11.9,True,accent)
    para(L+14,t+31,M-28,desc,10.8,16.7,ink,limit=t+h-6)
def row(y,tag,body,w=97,x=L,sz=11.25,last=False,lim=None):
    text(x,y,tag,sz+.4,True,blue,x+w-5)
    t=para(x+w,y,R-(x+w),body,sz,17.7,limit=lim)
    if not last:rule(x,t+5,R-x)
    return t+17
def end():c.showPage()

header(1)
rect(L,70,M,128,'#D5F0FF',12)
img=Image.open('shots/intro.png').convert('RGB')
sky=img.crop((580,0,1786,539)).resize((1060,484),Image.Resampling.LANCZOS)
fade=Image.new('L',sky.size)
fade.putdata([min(255,int(x*255/185)) for y in range(sky.height) for x in range(sky.width)])
sky=Image.composite(sky,Image.new('RGB',sky.size,'#D5F0FF'),fade)
image(sky,R-281,70,281,128)
text(L+17,87,'星屿飞行社',24,True,navy)
text(L+17,121,'V9.0 使用说明',20,True,blue)
text(L+18,162,'离线使用   /   无需注册或邀请码',10.5,True,ink)
section(222,'从收到文件到进入游戏')
step(252,1,'在 Windows 电脑上解压','下载朋友发来的 ZIP 文件，右键选择「全部解压」，打开解压后的文件夹。',maxY=304)
step(313,2,'双击安装包','运行「星屿飞行社-9.0-x64.msi」，按提示安装。完成后双击桌面上的「星屿飞行社」。如果收到的是免安装版 EXE，确认来源后可直接双击打开。',maxY=387)
step(396,3,'在首屏右上角点「进入游戏首页」','启动后先看到「玩法示范」。这里可以看 46 个玩法和 4 张原理图，无需戴眼罩，也不会记录分数。想自己操作，请点下图橙框中的按钮。',maxY=469)
shot('tour',L,474,M,(0,0,1920,372),[(1616,10,260,93)])
note(593,76,'先核实文件来源','本版本尚未进行商业数字签名。如果 Windows 提示发布者未知，请先向发件人核实。系统阻止安装时请停止操作，勿关闭安全防护。',2)
text(L,688,'点击页码或主题，跳到需要的部分',11.2,True,gray)
for i,title in enumerate(['设置 PIN 与档案','首页导航','玩一局森林影子','时限与周计划','报告与备份','专项模式与校准','常见问题']):
    x=L+i%4*133;y=716+i//4*32
    text(x,y,'0'+str(i+2),10.6,True,teal);text(x+24,y-1,title,11.3,True,blue)
    jump(x,y-6,131,25,i+2)
end()

header(2,'第一次打开，先建一份档案','由家长操作。准备一个昵称和一个能记住的 4 位数字 PIN 即可。')
shot('intro',L,135,M,border=False)
step(315,1,'先读说明','点橙色的「请家长开始设置」。读完「家长先读」后，监护人确认同意，再点「设置 4 位家长 PIN」。',w=263,maxY=410)
step(426,2,'输入两次相同的 PIN','点「设置并继续」。这台电脑当前 Windows 用户下的档案共用同一个 PIN。查看报告、修改设置或切换档案时会用到它。',w=263,maxY=543)
step(553,3,'填写昵称，选择年龄段和搭档','点「保存并使用」进入「今日任务」。年龄段会影响推荐游戏和说明方式。建议使用昵称，不要填写真实姓名。',w=263,maxY=658)
shot('profile',L+282,314,238)
para(L+282,584,238,'示例选用昵称「小星」和 6 至 8 岁年龄段。请根据实际情况选择。',10.2,16,gray,limit=640)
section(672,'同一台电脑上有两个孩子')
para(L,701,M,'点首页右上角的头像或昵称，验证家长 PIN。选「添加飞行员」可新建档案，选已有昵称即可切换。每次开始前先核对昵称，避免把两人的记录写在一起。',11.3,17.8,limit=746)
text(L,760,'PIN 用于限制操作，无法加密档案。请不要在公共电脑上保存个人资料。',10.4,True,teal)
end()

header(3,'从首页找到想用的功能','建档后先到「今日任务」。下图是 6 至 8 岁档案的示例，其他年龄段会看到不同的推荐。')
shot('home',L,137,M,(0,0,1920,941),[(452,16,982,92),(113,610,285,112)])
section(411,'顶部五个入口')
row(445,'今日任务','点「开始任务」进入推荐游戏。想先看规则，点「直接观看」。下方进度条显示今天还能玩多久。户外打卡只作记录，不增加时长。',lim=487)
row(504,'探索中心','在「世界地图」选小岛，或从「趣味游戏」按分类找游戏。点卡片右上角的星形图标收藏，下次在「收藏」中打开。',lim=551)
row(563,'我的家园','用完成关卡得到的金币喂养星星鸟或购买装饰。已买的物品可以摆放和收起，家园商店不收取真实费用。',lim=611)
row(622,'成长报告','按当前昵称查看活动记录、导出明细和打印复查摘要。想备份可恢复的档案，请看第 6 页。',lim=666)
row(681,'家长中心','管理时限、游戏难度和本机数据。点「复查档案」可选填医院报告，也可点「准备复查清单」整理下次就诊要带的资料。',last=True,lim=735)
para(L,745,M,'在「探索中心」点「家长科普」可查阅弱视病因和家庭视觉健康专题。病因以眼科医生的诊断为准。',10.5,16.5,teal,True,limit=785)
end()

header(4,'跟着做一局「森林影子」','普通游戏无需遮盖。也可以在「今日任务」里直接点「开始任务」，玩系统推荐的项目。')
shot('list',L,138,M,(0,0,1920,598),[(656,21,203,81),(216,248,163,94),(658,468,159,88)])
para(L,315,M,'在「探索中心」点「趣味游戏」，选「动物与冒险」，找到「森林影子」。选择第 1 关，读完提示后点「准备好了」。',11.4,18,limit=362)
shot('playing',L,372,318,marks=[(1371,9,182,97)])
text(L+335,378,'找出相同的轮廓',14,True,navy)
para(L+335,407,M-335,'小猫有尖耳朵，右边哪个影子也有尖耳朵？图中选「2 号」，可以点按钮，也可以按数字键 2。',11.15,17.6,limit=491)
para(L+335,497,M-335,'看完反馈点「下一题」。最后一题点「完成并记录」，再选「返回营地」或「查看记录」。',11.15,17.6,limit=575)
section(589,'中途想休息怎么办？')
para(L,618,287,'点右上角「暂停」或按 Esc。切换到其他窗口时游戏也会暂停，暂停时长不计入游戏时间。',11.2,17.5,limit=674)
para(L,675,287,'回来后选「继续」。不想再玩就选「结束并保存」，无需为了拿奖励坚持完成。',11.2,17.5,limit=733)
shot('pause',L+310,612,M-310)
rect(L,743,M,36,'#E7F6F2',7)
text(L+11,754,'完成关卡获得的金币，可在「我的家园」里摆放装饰或喂养星星鸟。',10.9,True,teal)
end()

header(5,'设置时间、难度和画面','打开「家长中心」并验证 PIN。先核对当前昵称，完成调整后记得保存。')
shot('comfort',L,145,236)
text(L+255,149,'先设置「舒适与休息」',14,True,navy)
para(L+255,180,M-255,'单局默认 3 分钟，可设 1 至 10 分钟。每日默认 6 分钟，可设 2 至 20 分钟。先到哪个上限，游戏就在哪个时间点结束。',11.3,18.4,limit=263)
para(L+255,266,M-255,'可以加大目标、勾选「减弱动态」，或打开玩法朗读和提示音。朗读需要电脑已安装离线中文语音。',11.3,18.4,limit=333)
text(L+255,350,'调整后点「保存全部设置」。',11.4,True,blue)
note(399,75,'时长是上限，不要求玩满','例如，单局上限为 3 分钟，今天只剩 1 分钟，这一局最多再玩 1 分钟。每日额度用完后请离屏休息。医生要求少用或不用屏幕时，以医嘱为准。',1)
section(498,'按需要修改游戏安排')
row(532,'项目与难度','在「可玩项目和难度」中展开分类，勾选要开放的游戏，调整等级或使用「自动调整难度」。难度只影响玩法，最后点「保存全部设置」。',lim=585)
row(600,'今日任务','「今日任务与年龄世界」可以选择默认世界，自选 1 至 4 项任务。四格都选「自动或留空」可恢复推荐。点「保存任务与下方设置」。',lim=659)
row(670,'每周安排','在「版本与权益」中点「免费体验家庭版」，进入「编辑本档案周计划与外观」。勾选「启用此档案的每周安排」，选择常规、自选或休息，点「保存本档案设置」。',last=True,lim=753)
text(L,762,'家庭版体验仅在本机切换，不扣款。安排更多任务不会增加每日游戏额度。',10.3,True,teal,R)
end()

header(6,'查看报告，备份或迁移档案','看记录用「成长报告」。要在另一台电脑恢复档案，请用「家长中心」里的 JSON 备份。')
shot('report',L,134,M,(0,0,1920,870),[(1620,148,253,111)])
section(389,'想了解孩子玩了什么')
row(421,'看游戏记录','验证 PIN 后，查看「近七天活动」和「最近 60 局」。点「CSV 导出」保存游戏明细，可用表格软件打开。CSV 不能用来恢复档案。',lim=467)
row(478,'打印摘要','选择近 7、30 或 90 天，点「打印复查摘要」，再点「预览并打印」。摘要可能含昵称、检查记录和备注。打印或分享前请先核对内容。',last=True,lim=522)
section(539,'想换电脑，或从 V9.0 网页版迁过来')
shot('data',L,569,M,marks=[(20,183,455,104)])
para(L,678,M,'原设备上打开「家长中心」，在「本机数据」点「导出当前档案」，妥善保存 JSON 文件。新电脑完成首次设置后，点「从备份新增」，选中该文件。每个档案请分别备份。',11.25,17.5,limit=733)
para(L,739,M,'导入会新增档案，重复档案会被拒绝。PIN 和家庭版状态不会迁移，专项模式及周计划会停用，屏幕校准会重置。请重新核对后再用。',10.5,16.4,teal,True,limit=786)
end()

header(7,'专项模式仅适用于医嘱相符的家庭','一般家庭请保持「普通家庭模式」。查看玩法示范和原理图不需要戴眼罩。')
note(137,88,'先核对医嘱，再决定是否开启','仅当医生已要求孩子坚持戴镜、遮盖右眼，并允许使用屏幕时，才考虑开启。若遮盖眼别不同、医嘱不明确或医生要求避免屏幕，请勿开启。不要自行增加遮盖时间。',2)
step(248,1,'由家长核对并开启','在「家长中心」点「了解专项模式」。确认医嘱相符且同意在本机记录后，再点「由家长开启」。开启后，所有关卡都会要求检查眼罩。',maxY=317)
step(331,2,'在软件内校准屏幕','点「校准屏幕」，用标准银行卡的长边（85.6 毫米）对齐软件里的橙线。拖动滑块微调，再填实际观看距离，点「保存校准」。无需输入卡号。',w=258,maxY=461)
para(L+32,467,226,'换屏幕、改显示缩放或改变观看距离后，请重新校准。',10.65,16.8,teal,True,limit=512)
shot('cal',L+276,327,M-276)
text(L+276,508,'操作示意图，请勿对着本页校准。',9.75,True,amber)
step(548,3,'在「探索中心」选择「专业任务」','选专项卡片，点「查看本局」。核对已戴眼镜、右眼遮好且左眼可看、距离和坐姿舒适。可先看 3 道带练示范。正式练习每局 36 题，到时或不适就停。',maxY=625)
step(630,4,'眼罩松动时先暂停','抽查时如实选「掉了」会暂停并重新检查。两种回答均无奖励。遮盖计时在「今日任务」下方，结束时点「结束打卡」，再由家长确认。要退出专项，可在家长中心点「停用专项模式」再选「切回普通模式」。',maxY=724)
rect(L,728,M,54,'#E7F6F2',8)
para(L+12,737,M-24,'遮盖计时与游戏时长分开计算。专项任务未经临床验证，游戏分数和估计值不能推算视力或判断治疗效果，不能替代眼科检查和治疗。',10.7,17,teal,True,limit=779)
end()

header(8,'遇到问题，先看这里','本说明适用于 V9.0 Windows 桌面版。它可离线运行，无需邀请码，也没有 24 小时试用期限。')
def faq(y,q,s,maxy):
    text(L,y,q,13.4,True,navy,R)
    para(L,y+24,M,s,11.05,17.6,limit=maxy)
faq(147,'安装包打不开，或者提示缺少组件？','确认使用 64 位 Windows 10 或 11 电脑，并已完整解压。手机、iPad 和 Mac 无法运行此安装包。若明确提示缺少运行时，请按提示从微软官网下载对应组件。',213)
for x,label,url in [(L,'微软 WebView2 运行时','https://developer.microsoft.com/microsoft-edge/webview2/'),(L+213,'微软 .NET Framework 4.8','https://dotnet.microsoft.com/download/dotnet-framework/net48')]:
    z=text(x,214,label,10.9,True,blue);rule(x,229,z,blue,.55)
    c.linkURL(url,(x,H-234,x+z,H-208),relative=0,thickness=0)
rule(L,248,M)
faq(263,'一直在播放示范，点图案没有反应？','示范里的题目和按钮是讲解画面。点右上角「进入游戏首页」，完成建档后，去「今日任务」点「开始任务」，或在「探索中心」选游戏。',327)
rule(L,339,M)
faq(354,'为什么有的项目打不开？','先看今日剩余时间，再核对周计划是否为休息日、项目是否已关闭。专项入口还受医嘱条件限制。遇到上限请休息，无需为完成进度加时。',419)
rule(L,429,M)
faq(444,'为什么报告里没有阈值？','搜索与追随只记完成情况和时间。专项任务未校准、未完成或未满足估算条件时也可能没有数值。出现「该档在当前屏幕/距离下不可达」时，请停止该档练习。',508)
rule(L,519,M)
faq(534,'PIN 不正确，或打开后找不到旧记录？','连续输错 5 次后等 30 秒再试。请确认使用的是同一个 Windows 用户、同一版程序和同一昵称。网页版与桌面版各自存档。切勿为找回 PIN 直接删除应用数据。',601)
rule(L,612,M)
faq(627,'如何卸载？资料也会一起删掉吗？','在 Windows「设置」的「应用」中找到「星屿飞行社 V9.0」并卸载。卸载保留本机档案。如需彻底清除，请先备份，在家长中心核对要删除的范围，再删除相应资料。',697)
note(705,74,'什么时候要立即停止？','出现眼痛、头痛、视物模糊、重影或眩晕，立即停下并告知家长。症状持续或反复时请就医，突然出现重影应及时就医。游戏不能用于诊断。',2)
end()
c.save()
doc=PdfReader(guide)
assert len(doc.pages)==len(dest)
for i,p in enumerate(doc.pages,1):
    s=p.extract_text()
    assert dest[i-1] in s and '\uFFFD' not in s and len(p['/Annots'])>=7
    print('page',i,'characters',len(s),'links',len(p['/Annots']))
print(guide.resolve(),guide.stat().st_size)
