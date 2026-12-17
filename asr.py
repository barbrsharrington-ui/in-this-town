import os
from faster_whisper import WhisperModel
import soundfile as sf,numpy as np
from scipy.signal import resample_poly
from math import gcd
W=WhisperModel(os.path.join(os.path.dirname(os.path.abspath(__file__)),'dl/wh'),device='cpu',compute_type='int8',cpu_threads=2,local_files_only=True)
def words(f,a=0,b=None,**k):
    x,sr=sf.read(f);x=x if x.ndim==1 else x.mean(1);x=x[int(a*sr):int(b*sr) if b else None];g=gcd(sr,16000)
    s,_=W.transcribe(resample_poly(x,16000//g,sr//g).astype(np.float32),language='en',word_timestamps=True,beam_size=3,**k);return [(w.word.strip(),w.start,w.end) for q in s for w in q.words]
