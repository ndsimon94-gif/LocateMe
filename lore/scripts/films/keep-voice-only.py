"""Take background music out of a film's soundtrack, keeping only the voice.

Used for Kurunmi, whose source film has a music bed that LORE could not clear.
Runs the UVR-MDX-NET-Voc_FT vocal model with numpy + onnxruntime (no torch).

  pip install onnxruntime soundfile numpy
  curl -LO https://github.com/TRvlvr/model_repo/releases/download/all_public_uvr_models/UVR-MDX-NET-Voc_FT.onnx
  ffmpeg -ss 25.0 -to 563.5 -i film.mp4 -vn -ar 44100 -ac 2 body.wav   # the story, without LORE's bumpers
  python3 keep-voice-only.py UVR-MDX-NET-Voc_FT.onnx body.wav voice.wav

Then put voice.wav back over the same span, re-encode the audio (AAC 160k, 48 kHz) and copy
the video stream unchanged.
"""
import sys
import numpy as np
import onnxruntime as ort
import soundfile as sf

model, src, dst = sys.argv[1:4]
N_FFT, HOP, DIM_F, DIM_T = 6144, 1024, 3072, 256
COMP = 1.021
chunk = HOP * (DIM_T - 1)
trim = N_FFT // 2
gen = chunk - 2 * trim
win = np.hanning(N_FFT + 1)[:-1].astype(np.float32)  # periodic hann

def stft(x):  # x: (2, chunk) -> (2, bins, DIM_T) complex, center=True reflect
    x = np.pad(x, ((0, 0), (N_FFT // 2, N_FFT // 2)), mode="reflect")
    idx = np.arange(DIM_T)[:, None] * HOP + np.arange(N_FFT)[None]
    fr = x[:, idx] * win
    return np.fft.rfft(fr, axis=-1).transpose(0, 2, 1)

def istft(S):  # (2, bins, DIM_T) -> (2, chunk)
    fr = np.fft.irfft(S.transpose(0, 2, 1), n=N_FFT, axis=-1) * win
    L = N_FFT + HOP * (DIM_T - 1)
    out = np.zeros((2, L), np.float32); wsum = np.zeros(L, np.float32)
    for t in range(DIM_T):
        out[:, t * HOP:t * HOP + N_FFT] += fr[:, t]
        wsum[t * HOP:t * HOP + N_FFT] += win ** 2
    out /= np.maximum(wsum, 1e-8)
    return out[:, N_FFT // 2:N_FFT // 2 + chunk]

sess = ort.InferenceSession(model)
audio, sr = sf.read(src, dtype="float32", always_2d=True)
assert sr == 44100
mix = audio.T
n = mix.shape[1]
pad = gen - n % gen
mixp = np.concatenate([np.zeros((2, trim), np.float32), mix, np.zeros((2, pad + trim), np.float32)], 1)
out = []
for i in range(0, n + pad, gen):
    seg = mixp[:, i:i + chunk]
    S = stft(seg)[:, :DIM_F]
    inp = np.stack([S.real, S.imag], 1).reshape(4, DIM_F, DIM_T)[None].astype(np.float32)  # c0re,c0im,c1re,c1im
    o = sess.run(None, {"input": inp})[0][0]
    o = o.reshape(2, 2, DIM_F, DIM_T); Sc = o[:, 0] + 1j * o[:, 1]
    Sc = np.concatenate([Sc, np.zeros((2, N_FFT // 2 + 1 - DIM_F, DIM_T))], 1)
    out.append(istft(Sc)[:, trim:-trim])
voc = np.concatenate(out, 1)[:, :n] * COMP
sf.write(dst, voc.T, sr, subtype="PCM_24")
print("done", n / sr)
