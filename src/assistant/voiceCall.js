import { assistantUrl } from './config';

const OUTPUT_RATE = 24000;

function toBase64(buffer) {
  let binary = '';
  for (const byte of new Uint8Array(buffer)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(data) {
  const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
  return new Int16Array(bytes.buffer, 0, bytes.length >> 1);
}

/**
 * Starts a live voice call. Must be called from a click, so the browser allows audio.
 * onState: 'listening' | 'speaking'. onTranscript(role, text): text is the next fragment.
 * onEnd(reason) fires once: 'ended' | 'mic' | 'limit' | 'unavailable'.
 */
export function startVoiceCall({ history, onState, onTranscript, onEnd }) {
  const audio = new AudioContext();
  const analyser = audio.createAnalyser();
  analyser.fftSize = 256;
  const levels = new Uint8Array(analyser.fftSize);
  const playing = new Set();
  let playAt = 0;
  let mic = null;
  let session = null;
  let timer = null;
  let over = false;

  const stop = (reason = 'ended') => {
    if (over) return;
    over = true;
    clearTimeout(timer);
    mic?.getTracks().forEach((track) => track.stop());
    session?.close();
    audio.close();
    onEnd(reason);
  };

  const silence = () => {
    playing.forEach((source) => { source.onended = null; source.stop(); });
    playing.clear();
    playAt = 0;
    onState('listening');
  };

  const play = (data) => {
    const pcm = fromBase64(data);
    if (!pcm.length) return;
    const buffer = audio.createBuffer(1, pcm.length, OUTPUT_RATE);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < pcm.length; i += 1) channel[i] = pcm[i] / 32768;

    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.connect(analyser);
    source.connect(audio.destination);
    playAt = Math.max(playAt, audio.currentTime + 0.05);
    source.start(playAt);
    playAt += buffer.duration;
    playing.add(source);
    onState('speaking');
    source.onended = () => {
      playing.delete(source);
      if (!playing.size && !over) onState('listening');
    };
  };

  const onMessage = ({ serverContent }) => {
    if (over || !serverContent) return;
    // The visitor started talking over the assistant
    if (serverContent.interrupted) silence();
    if (serverContent.inputTranscription?.text) onTranscript('user', serverContent.inputTranscription.text);
    if (serverContent.outputTranscription?.text) onTranscript('assistant', serverContent.outputTranscription.text);
    for (const part of serverContent.modelTurn?.parts || []) {
      if (part.inlineData?.data) play(part.inlineData.data);
    }
  };

  const connect = async () => {
    const sdk = import('@google/genai');
    sdk.catch(() => {});
    try {
      mic = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
    } catch {
      return stop('mic');
    }
    if (over) return mic.getTracks().forEach((track) => track.stop());

    const response = await fetch(`${assistantUrl}/api/assistant/voice`, { method: 'POST' });
    if (!response.ok) return stop(response.status === 429 ? 'limit' : 'unavailable');
    const { token, model, maxMs } = await response.json();
    const { GoogleGenAI, Modality } = await sdk;
    await audio.audioWorklet.addModule('/mic-worklet.js');
    if (over) return undefined;

    const ai = new GoogleGenAI({ apiKey: token, httpOptions: { apiVersion: 'v1beta' } });
    const live = await ai.live.connect({
      model,
      config: { responseModalities: [Modality.AUDIO] },
      callbacks: { onmessage: onMessage, onerror: () => stop('unavailable'), onclose: () => stop('ended') }
    });
    if (over) return live.close();
    session = live;
    timer = setTimeout(() => stop('ended'), maxMs - 5000);

    const soFar = history.map((m) => `${m.role}: ${m.text}`).join('\n');
    session.sendRealtimeInput({
      text: soFar
        ? `The visitor moved from text chat to a voice call. Chat so far:\n${soFar}\n\nContinue naturally in the same language with one short spoken sentence.`
        : 'The visitor just started a voice call. Greet them in one short sentence and ask what they would like to build or automate.'
    });

    const worklet = new AudioWorkletNode(audio, 'mic-processor');
    worklet.port.onmessage = ({ data }) => {
      if (!over) session.sendRealtimeInput({ audio: { data: toBase64(data), mimeType: 'audio/pcm;rate=16000' } });
    };
    const input = audio.createMediaStreamSource(mic);
    input.connect(worklet);
    input.connect(analyser);
    onState('listening');
    return undefined;
  };

  connect().catch((error) => {
    console.error('Voice call failed', error);
    stop('unavailable');
  });

  return {
    stop,
    getLevel() {
      analyser.getByteTimeDomainData(levels);
      let peak = 0;
      for (const value of levels) peak = Math.max(peak, Math.abs(value - 128));
      return Math.min(1, peak / 64);
    }
  };
}
