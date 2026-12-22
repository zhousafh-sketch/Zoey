from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
S=3
logo=Image.open('../v90-desktop/sky.ico').convert('RGBA')
def icon(img,x,y,size):
    im=logo.resize((S*size,S*size),Image.Resampling.LANCZOS)
    img.paste(im,(x*S,y*S),im)
canvas=Image.new('RGB',(493*S,312*S),'white')
d=ImageDraw.Draw(canvas)
def rect(x,y,w,h,color):
    d.rectangle((x*S,y*S,(x+w)*S-1,(y+h)*S-1),fill=color)
for y in range(312*S):
    a=y/(312*S)
    color=tuple(round(f*(1-a)+g*a) for f,g in zip((226,246,255),(127,202,255)))
    d.line((0,y,158*S-1,y),fill=color)
def cloud(x,y,c):
    rect(x,y,44,6,c);rect(x+7,y-6,30,6,c);rect(x+14,y-12,15,6,c)
cloud(-6,157,'#fff');cloud(110,133,'#edfbff');cloud(95,253,'#cdf1ff');cloud(5,284,'#def6ff')
for x,y in [(42,121),(76,146),(116,170),(21,242),(109,94),(134,275)]:
    rect(x-1,y-4,2,8,'white');rect(x-4,y-1,8,2,'white')
for i,(x,w) in enumerate([(25,110),(29,102),(37,86),(45,70),(53,54),(61,38),(65,29),(73,13)]):
    rect(x,197+i*6,w,6,['#38bf88','#248564','#98674e','#b67b50','#955e42','#97634b','#765346','#543e38'][i])
rect(41,174,7,23,'#805338')
for i,(x,w) in enumerate([(30,29),(33,23),(37,15),(40,9)]):rect(x,177-i*6,w,6,'#147a67')
rect(76,174,43,23,'#fff3d8');rect(102,174,17,23,'#edd3ad');rect(85,182,10,15,'#7f4942');rect(106,180,8,8,'#4694c0')
for i in range(5):rect(69+4*i,172-i*4,55-8*i,4,'#fa815b')
icon(canvas,54,28,50)
for txt,y,sz in [('星屿飞行社',86,17),('V 9 . 0',112,10)]:
    d.text((79*S,y*S),txt,fill='#174a84',font=ImageFont.truetype(r'C:\Windows\Fonts\msyhbd.ttc',sz*S),anchor='mt')
canvas.resize((493,312),Image.Resampling.LANCZOS).save('dialog.bmp')
b=Image.new('RGB',(493*S,58*S),'white')
icon(b,440,9,39)
b.resize((493,58),Image.Resampling.LANCZOS).save('banner.bmp')
text=Path('给朋友的说明.txt')
text.write_text(text.read_text(encoding='utf-8-sig'),encoding='utf-8-sig')
