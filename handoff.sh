#!/bin/bash
# bash handoff.sh NNN SLOT   (SLOT: noon 3pm 6pm)  puts a finished video where ChatGPT picks it up, on branch "handoff":
#   SLOT.mp4 SLOT.json, and today.txt, the list of every waiting video with its link. The old video of the same slot is replaced, other slots stay.
# needs work/NNN/NNN.mp4 and episodes/NNN/post.json (number,title,description,tags,publish_at,when)
set -e; cd "$(dirname "$0")"; K=$PWD; N=$1; SL=$2; R=barbrsharrington-ui/in-this-town; U=https://github.com/$R; D=$(mktemp -d)
case "$SL" in noon|3pm|6pm) ;; *) echo "say the slot: noon, 3pm or 6pm"; exit 1;; esac
F=$(python3 -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())" 2>/dev/null || which ffmpeg)
"$F" -v error -y -i "work/$N/$N.mp4" -c:v libx264 -preset medium -crf 21 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$D/new.mp4"; S=$(stat -c %s "$D/new.mp4")
ok=; for try in 1 2 3 4 5; do rm -rf "$D/r"; git init -q "$D/r"; cd "$D/r"; git remote add origin "$U"; OLD=
 if git fetch -q --depth 1 origin handoff 2>/dev/null; then OLD=$(git rev-parse FETCH_HEAD); git checkout -q FETCH_HEAD; fi
 git checkout -q --orphan new; cp "$D/new.mp4" "$SL.mp4"
 python3 - "$K/episodes/$N/post.json" "$SL" "$R" <<'P'
import json,sys,os,hashlib
p,sl,R=sys.argv[1:];j=json.load(open(p));b=open(sl+'.mp4','rb').read();j.update(slot=sl,bytes=len(b),sha256=hashlib.sha256(b).hexdigest());json.dump(j,open(sl+'.json','w'),indent=1)
Q=sorted((json.load(open(s+'.json')) for s in('noon','3pm','6pm') if os.path.exists(s+'.json')),key=lambda q:q['publish_at']);L='https://raw.githubusercontent.com/'+R+'/handoff/'
t=f"VIDEOS WAITING FOR UPLOAD TO HUXVILLE: {len(Q)}\nSettings for all: private and scheduled for the time given, category Entertainment, not made for kids.\nSkip a video if its publish time has passed or its title is already on the channel.\n"
for i,q in enumerate(Q,1):t+=f"\n========== VIDEO {i} ==========\nNUMBER: {q['number']}\nFILE: {L}{q['slot']}.mp4\nFILE SIZE: {q['bytes']} bytes\nPUBLISH AT: {q['when']} ({q['publish_at']})\nTITLE: {q['title']}\nTAGS: {', '.join(q['tags'])}\nDESCRIPTION:\n{q['description']}\n"
open('today.txt','w').write(t)
# older links keep working: next.* is the 3pm video
if sl=='3pm':
    import shutil;shutil.copy('3pm.mp4','next.mp4');json.dump(j,open('next.json','w'),indent=1);open('next.txt','w').write(f"VIDEO NUMBER: {j['number']}\nPUBLISH AT: {j['when']} ({j['publish_at']})\nFILE SIZE: {len(b)} bytes\n\nTITLE:\n{j['title']}\n\nDESCRIPTION:\n{j['description']}\n\nTAGS: {', '.join(j['tags'])}\n\nSETTINGS: private and scheduled for the time above, category Entertainment, not made for kids\n")
P
 git add -A; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "Video $N for $SL"
 git push -q --force-with-lease=refs/heads/handoff:$OLD "$U" HEAD:refs/heads/handoff 2>/dev/null && { ok=1; break; }; sleep $((try*7)); done
[ "$ok" ] || { echo "could not push"; exit 1; }
B=https://raw.githubusercontent.com/$R/handoff
for i in $(seq 40); do L=$(curl -sIL -m 20 $B/$SL.mp4 | tr -d '\r' | grep -i '^content-length' | tail -1 | cut -d' ' -f2); curl -sL -m 30 $B/today.txt | grep -q "^NUMBER: $N$" && [ "$L" = "$S" ] && { echo "handoff ok $N $SL $S bytes"; exit 0; }; sleep 15; done; echo "handoff links still show the old video"; exit 1
