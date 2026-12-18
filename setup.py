"""One-time setup on Windows, Mac or Linux:  python setup.py   Ends with "setup ok"."""
import os,sys,subprocess as sp,shutil,glob,tarfile,hashlib,re,json,base64
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H)
npm=shutil.which('npm.cmd' if os.name=='nt' else 'npm') or sys.exit('npm is missing: install Node.js (LTS) from nodejs.org, then run this again')
def run(a,**k):
    print('>',' '.join(os.path.basename(x) for x in a[:5]),flush=True);sp.run(a,check=True,**k)
run([npm,'i','--no-audit','--no-fund','--save-exact','three@0.187.0','playwright-core@1.66.1'])
P=['sherpa-onnx==2.0.4','faster-whisper==1.2.1','soundfile==0.14.0','scipy','numpy','pillow','imageio-ffmpeg']
a=[sys.executable,'-m','pip','install','-q',*P]
if sp.run(a).returncode:run(a+['--break-system-packages'])
os.makedirs('dl/m',exist_ok=True);os.makedirs('dl/wh',exist_ok=True)
N=['@3sln/donki-lle-voice-multi@0.1.1','@3sln/donki-lle-voice-multi-2@0.1.1','@3sln/donki-lle-voice-multi-3@0.1.1']+[f'@skillninja/shortmovie-telop-model-p{i}@1.0.0' for i in range(4)]
BIN='dl/wh/model.bin';SHA='ca732cb1379efc49417d028465f543d83a39de2c61f3027678de103dc404ce73'
def sha(f):
    h=hashlib.sha256()
    with open(f,'rb') as q:
        for c in iter(lambda:q.read(1<<20),b''):h.update(c)
    return h.hexdigest()
for n in N:run([npm,'pack',n],cwd='dl',stdout=sp.DEVNULL,stderr=sp.DEVNULL)
for f in glob.glob('dl/*.tgz'):
    d='dl/x_'+os.path.basename(f)[:-4]
    with tarfile.open(f) as t:t.extractall(d,filter='data')
R=lambda p:open(p,encoding='utf8').read()
s=R(glob.glob('dl/x_*multi-0*/package/voice.js')[0]);o=json.loads(s[s.index('export default')+14:].strip().rstrip(';'))
for n,f in o['files'].items():
    b=b''
    for p in f['parts']:
        q,c=re.match(r'@3sln/(.+?)@0\.1\.1/c/(\d+\.js)',p).groups();b+=base64.b64decode(re.search(r'"([^"]*)"',R(f'dl/x_3sln-{q}-0.1.1/package/c/{c}')).group(1))
    if len(b)!=f['size']:sys.exit('voice file is damaged, run setup again: '+n)
    open('dl/m/'+os.path.basename(n),'wb').write(b)
for f in glob.glob('dl/x_skillninja*p0*/package/*.json'):shutil.copy(f,'dl/wh/')
with open(BIN,'wb') as w:
    for i in range(4):
        for p in sorted(glob.glob(f'dl/x_skillninja*p{i}-*/package/model.bin.part*')):
            with open(p,'rb') as q:shutil.copyfileobj(q,w)
if sha(BIN)!=SHA:sys.exit('speech checker is damaged, run setup again')
for f in glob.glob('dl/*.tgz')+glob.glob('dl/x_*'):shutil.rmtree(f) if os.path.isdir(f) else os.remove(f)
print('setup ok')
