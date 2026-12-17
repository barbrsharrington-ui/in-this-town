#!/bin/bash
# bash host.sh NNN [MMM]: puts finished mp4s on the repo's "upload" branch as one fresh commit (old videos drop off, so the repo stays small) and checks the public links
set -e; cd "$(dirname "$0")"; K=$PWD; U=https://github.com/barbrsharrington-ui/in-this-town; D=$(mktemp -d)
git init -q -b upload "$D"; for e in "$@"; do cp "$K/work/$e/$e.mp4" "$D/"; done; cd "$D"; git add .; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "Videos $*"
git push -q -f "$U" HEAD:refs/heads/upload
for e in "$@"; do for i in 1 2 3 4 5 6; do c=$(curl -sIL -m 20 -o /dev/null -w '%{http_code}' https://raw.githubusercontent.com/barbrsharrington-ui/in-this-town/upload/$e.mp4); [ "$c" = 200 ] && break; sleep 10; done; echo "$e $c https://raw.githubusercontent.com/barbrsharrington-ui/in-this-town/upload/$e.mp4"; done
