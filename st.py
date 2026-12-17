import sherpa_onnx as so,numpy as np
import os;d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'dl/m/')
c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.onnx',text_encoder=d+'text_encoder.onnx',vector_estimator=d+'vector_estimator.onnx',vocoder=d+'vocoder.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=2,provider='cpu'))
T=so.OfflineTts(c);SR=T.sample_rate
def gen(t,sid,speed=1.05,steps=12):
    g=so.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':'en'}
    a=T.generate(t,g);return np.array(a.samples,dtype=np.float32)
