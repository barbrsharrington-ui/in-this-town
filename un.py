import re,json,base64,glob,os
s=open(glob.glob('x_*multi-0*/package/voice.js')[0]).read();o=json.loads(s[s.index('export default')+14:].strip().rstrip(';'))
os.makedirs('m',exist_ok=True)
for n,f in o['files'].items():
    b=b''
    for p in f['parts']:
        a,c=re.match(r'@3sln/(.+?)@0\.1\.1/c/(\d+\.js)',p).groups();t=open(f'x_3sln-{a}-0.1.1/package/c/{c}').read();b+=base64.b64decode(re.search(r'"([^"]*)"',t).group(1))
    assert len(b)==f['size'],(n,len(b));open('m/'+os.path.basename(n),'wb').write(b)
print('ok')
