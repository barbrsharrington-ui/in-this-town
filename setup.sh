#!/bin/bash
# one-time setup in a fresh workspace: node + python packages, the stock-voice model and the speech checker (all from npm/pip)
set -e; cd "$(dirname "$0")"; R=$PWD
npm i --no-audit --no-fund three playwright-core >/dev/null
pip install --break-system-packages -q sherpa-onnx faster-whisper soundfile scipy numpy pillow imageio-ffmpeg 2>&1 | grep -v WARN || true
mkdir -p dl && cd dl
npm pack @3sln/donki-lle-voice-multi@0.1.1 @3sln/donki-lle-voice-multi-2@0.1.1 @3sln/donki-lle-voice-multi-3@0.1.1 >/dev/null 2>&1
for i in 0 1 2 3; do npm pack @skillninja/shortmovie-telop-model-p$i@1.0.0 >/dev/null 2>&1; done
for f in *.tgz; do d=x_${f%.tgz}; mkdir -p $d; tar xzf $f -C $d; done
python3 -I "$R/un.py" && mkdir -p wh && cp x_skillninja*p0*/package/*.json wh/ && cat x_skillninja*p{0,1,2,3}-*/package/model.bin.part* > wh/model.bin
[ "$(sha256sum wh/model.bin | cut -d' ' -f1)" = "ca732cb1379efc49417d028465f543d83a39de2c61f3027678de103dc404ce73" ] && echo setup ok
