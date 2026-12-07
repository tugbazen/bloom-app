/**
 * Speech ports used by the UI:
 * recognizer.start(), recognizer.stop({signal, language}), recognizer.cancel();
 * synthesizer.speak(text, {signal, speed, onSpeaking}), synthesizer.stop().
 * Implementations must reject failures and honor cancellation.
 */
export function createCipetpetServices(loadApi, baseUrl) {
  const asset = name => new URL(`cipetpet/${name}`, baseUrl).href;
  const options = signal => ({
    worker: asset('worker.js'),
    wasmPaths: asset('ort/'),
    signal
  });
  let recorder = null;
  let recorderGeneration = 0;
  let playback = null;

  return {
    recognizer: {
      supported: () => !!(globalThis.navigator?.mediaDevices?.getUserMedia &&
        (globalThis.AudioContext || globalThis.webkitAudioContext) && globalThis.Worker),
      async start() {
        const generation = ++recorderGeneration;
        const api = await loadApi();
        if (generation !== recorderGeneration) throw new DOMException('İşlem iptal edildi', 'AbortError');
        const started = await api.MicRecorder.start();
        if (generation !== recorderGeneration) {
          started.cancel();
          throw new DOMException('İşlem iptal edildi', 'AbortError');
        }
        recorder = started;
      },
      async stop({ signal, language }) {
        if (!recorder) throw new Error('Mikrofon kaydı başlamadı.');
        const current = recorder;
        recorder = null;
        const audio = await current.stop();
        if (signal.aborted) throw new DOMException('İşlem iptal edildi', 'AbortError');
        if (!audio.length) return '';
        const api = await loadApi();
        const model = await api.createDuyuWorker(asset('duyu-small-int8.cpet'), options(signal));
        try {
          const result = await model.transcribe(audio, { lang: language, signal });
          return result.text;
        } finally {
          await model.dispose();
        }
      },
      cancel() {
        recorderGeneration++;
        if (recorder) recorder.cancel();
        recorder = null;
      }
    },
    synthesizer: {
      supported: () => !!((globalThis.AudioContext || globalThis.webkitAudioContext) && globalThis.Worker),
      async speak(text, { signal, speed, language = 'tr', onSpeaking }) {
        if (language !== 'tr') throw new Error('Mevcut seslendirme modeli yalnızca Türkçe destekliyor.');
        const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
        const context = new Context();
        const ready = context.state === 'suspended' ? context.resume() : Promise.resolve();
        let currentPlayback;
        const close = () => {
          currentPlayback?.stop();
          if (context.state !== 'closed') context.close().catch(error => console.error('Ses kapatılamadı:', error));
        };
        signal.addEventListener('abort', close, { once: true });
        try {
          await ready;
          const api = await loadApi();
          if (signal.aborted) throw new DOMException('İşlem iptal edildi', 'AbortError');
          const model = await api.createAntaliaWorker(asset('antalia-mini-int8.cpet'), options(signal));
          try {
            const result = await model.synthesize(text, { speed, signal });
            if (signal.aborted) throw new DOMException('İşlem iptal edildi', 'AbortError');
            playback = api.playAudio(result.audio, result.sampleRate, context);
            const current = playback;
            currentPlayback = current;
            onSpeaking?.();
            const stop = () => current.stop();
            signal.addEventListener('abort', stop, { once: true });
            try {
              await current.ended;
            } finally {
              signal.removeEventListener('abort', stop);
              if (playback === current) playback = null;
              currentPlayback = null;
            }
          } finally {
            await model.dispose();
          }
        } finally {
          signal.removeEventListener('abort', close);
          close();
        }
      },
      stop() {
        if (playback) playback.stop();
        playback = null;
      }
    }
  };
}

export function mergeTranscript(existing, transcript, mode) {
  const text = transcript.trim();
  if (!text) return existing;
  if (mode === 'replace') return text;
  return existing ? `${existing}${/\s$/.test(existing) ? '' : ' '}${text}` : text;
}

export async function downloadVoiceModels({ serviceWorker = globalThis.navigator?.serviceWorker, onProgress = () => {} } = {}) {
  if (!serviceWorker) throw new Error('Bu tarayıcı ses modellerini çevrimdışı saklamayı desteklemiyor.');
  let readyTimeout;
  const registration = await Promise.race([
    serviceWorker.ready,
    new Promise((resolve, reject) => {
      readyTimeout = setTimeout(() => reject(new Error('Çevrimdışı bileşen hazır değil. Sayfayı yenileyip tekrar dene.')), 15000);
    })
  ]).finally(() => clearTimeout(readyTimeout));
  const worker = registration.active || serviceWorker.controller;
  if (!worker) throw new Error('Uygulama çevrimdışı bileşeni henüz hazır değil. Sayfayı yenileyip tekrar dene.');

  const requestId = `voice-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => finish(new Error('Model indirme zaman aşımına uğradı. Bağlantını kontrol edip yeniden dene.')), 15 * 60 * 1000);
    const finish = (error, result) => {
      clearTimeout(timeout);
      serviceWorker.removeEventListener('message', handleMessage);
      if (error) reject(error);
      else resolve(result);
    };
    const handleMessage = event => {
      const message = event.data || {};
      if (message.requestId !== requestId) return;
      if (message.type === 'BLOOM_VOICE_CACHE_PROGRESS') onProgress(message);
      if (message.type === 'BLOOM_VOICE_CACHE_COMPLETE') finish(null, message);
      if (message.type === 'BLOOM_VOICE_CACHE_ERROR') {
        finish(new Error(`${message.asset || 'Ses modeli'} indirilemedi: ${message.error || 'Bilinmeyen hata'}`));
      }
    };
    serviceWorker.addEventListener('message', handleMessage);
    try {
      worker.postMessage({ type: 'CACHE_VOICE_MODELS', requestId });
    } catch (error) {
      finish(error);
    }
  });
}

export function voiceError(error) {
  if (error?.name === 'NotAllowedError' || error?.name === 'PermissionDeniedError') {
    return 'Mikrofon izni verilmedi. Tarayıcı ayarlarından izni açabilirsin.';
  }
  if (error?.name === 'NotFoundError') return 'Mikrofon bulunamadı.';
  return 'Ses işlemi başarısız oldu. Bağlantını, model dosyalarını ve cihaz desteğini kontrol et.';
}
