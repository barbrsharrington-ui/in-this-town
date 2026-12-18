#!/bin/bash
# bash handoff.sh NNN : puts one finished video where ChatGPT picks it up (branch "handoff", always the same links): next.mp4, next.txt, next.json
# needs work/NNN/NNN.mp4 and episodes/NNN/post.json (number,title,description,tags,publish_at,when). The video before it is replaced.
set -e; cd "$(dirname "$0")"; K=$PWD; N=$1; R=barbrsharrington-ui/in-this-town; D=$(mktemp -d)
F=$(python3 -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())" 2>/dev/null || which ffmpeg)
"$F" -v error -y -i "work/$N/$N.mp4" -c:v libx264 -preset medium -crf 21 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$D/next.mp4"
python3 - "$K/episodes/$N/post.json" "$D" <<'P'
import json,sys,hashlib,os
j=json.load(open(sys.argv[1]));d=sys.argv[2];b=open(d+'/next.mp4','rb').read();j.update(bytes=len(b),sha256=hashlib.sha256(b).hexdigest(),settings={"privacy":"private, scheduled","category":"Entertainment","made_for_kids":False});json.dump(j,open(d+'/next.json','w'),indent=1)
open(d+'/next.txt','w').write(f"VIDEO NUMBER: {j['number']}\nPUBLISH AT: {j['when']} ({j['publish_at']})\nFILE SIZE: {len(b)} bytes\n\nTITLE:\n{j['title']}\n\nDESCRIPTION:\n{j['description']}\n\nTAGS: {', '.join(j['tags'])}\n\nSETTINGS: private and scheduled for the time above, category Entertainment, not made for kids\n")
P
cd "$D"; git init -q -b handoff; git add .; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "Video $N"; git push -q -f "https://github.com/$R" HEAD:refs/heads/handoff; S=$(stat -c %s next.mp4)
for i in $(seq 40); do T=$(curl -sL -m 60 https://raw.githubusercontent.com/$R/handoff/next.txt | head -1); L=$(curl -sIL -m 20 https://raw.githubusercontent.com/$R/handoff/next.mp4 | tr -d '\r' | grep -i '^content-length' | tail -1 | cut -d' ' -f2); [ "$T" = "VIDEO NUMBER: $N" ] && [ "$L" = "$S" ] && { echo "handoff ok $N $S bytes"; exit 0; }; sleep 15; done; echo "handoff links still show the old video"; exit 1
