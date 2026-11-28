from pathlib import Path
from argparse import ArgumentParser
from tempfile import TemporaryDirectory
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
import subprocess

parser = ArgumentParser(description="Prepare local scene layers from the reference MP4")
parser.add_argument("reference", type=Path)
args = parser.parse_args()
source = args.reference.resolve(strict=True)
out = Path(__file__).resolve().parents[1] / "public" / "assets"
out.mkdir(parents=True, exist_ok=True)

with TemporaryDirectory() as directory:
    temp = Path(directory)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(source),'-map','0:v:0','-fps_mode','passthrough','-q:v','2','-start_number','0',str(temp/'%03d.jpg')],check=True)
    def frame(n): return Image.open(temp / f'{n:03}.jpg')
    def mask_asset(name,n,pts):
     im=frame(n).convert('RGBA')
     alpha=Image.new('L',im.size)
     ImageDraw.Draw(alpha).polygon(pts,fill=255)
     im.putalpha(alpha.filter(ImageFilter.GaussianBlur(1)))
     im.crop(alpha.getbbox()).save(out/(name+'.png'))
    frame(0).save(out/'paper.jpg',quality=94)
    mask_asset('cup',292,[(257,508),(263,498),(269,476),(278,465),(431,465),(440,481),(442,498),(450,504),(451,513),(442,518),(412,809),(402,814),(369,818),(320,817),(295,811),(266,518)])
    mask_asset('drinks',81,[(220,641),(232,624),(231,612),(245,606),(245,592),(257,581),(277,577),(279,525),(287,525),(288,579),(300,578),(319,556),(336,544),(350,541),(350,476),(362,476),(362,540),(380,547),(391,562),(404,563),(419,576),(423,575),(423,517),(434,517),(434,579),(448,586),(463,596),(470,611),(485,619),(497,635),(495,651),(476,807),(462,814),(418,817),(413,823),(309,825),(302,811),(245,806)])
    im=np.array(frame(48).crop((44,10,260,128)).convert('L')).astype(float)
    sig=Image.new('RGBA',(216,118),(24,35,28))
    sig.putalpha(Image.fromarray(np.uint8(np.clip((165-im)/110,0,1)*255)));sig.save(out/'signature.png')
    frame(145).crop((131,364,603,1077)).save(out/'store.jpg',quality=95)
    # Track the vertical entrance, then encode only the photographic window.
    for name,start,end in [('commute',175,198),('cafe',200,236),('work',237,262)]:
     folder=temp/name;folder.mkdir(exist_ok=True)
     for i,n in enumerate(range(start,end)):
      im=frame(n); a=np.array(im).astype(float)
      color=(a.max(2)-a.min(2)>30)|(a.mean(2)<90)
      rows=np.where(color[180:1240,140:580].mean(1)>.6)[0]
      y=int(rows[0])+180 if name=='commute' else 253
      im.crop((99,y+2,621,y+774)).save(folder/f'{i:03}.jpg',quality=94)
     subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',str(folder/'%03d.jpg'),'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(out/(name+'.mp4'))],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(source),'-vn','-c:a','copy',str(out/'sound.m4a')],check=True)

    Image.open(out/'paper.jpg').filter(ImageFilter.GaussianBlur(95)).save(out/'plain.jpg', quality=90)
