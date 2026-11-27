#!/bin/bash
# uso: qa.sh 03
SK=/root/.claude/skills/synced/ab211425-aae4-4090-9617-b0af9e84c573_2f9c8581-8e15-4526-8f47-5e3eb719f2a1/pptx
cd /home/claude/aulas/out
f=$(ls Aula$1_*.pptx)
python3 $SK/scripts/office/validate.py "$f" | tail -1
timeout 240 python3 $SK/scripts/office/soffice.py --headless --convert-to pdf "$f" >/dev/null 2>&1
rm -rf r$1 && mkdir r$1 && pdftoppm -jpeg -r 40 "${f%.pptx}.pdf" r$1/p
cd r$1 && python3 -c "
from PIL import Image;import glob
fs=sorted(glob.glob('p-*.jpg'))
for k in range(0,len(fs),9):
  ims=[Image.open(f) for f in fs[k:k+9]];w,h=ims[0].size;g=Image.new('RGB',(w*3,h*3),'white')
  for i,im in enumerate(ims):g.paste(im,((i%3)*w,(i//3)*h))
  g.save(f'g{k//9}.jpg')
print(len(fs),'paginas')"
