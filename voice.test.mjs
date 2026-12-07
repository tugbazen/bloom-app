import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createCipetpetServices, downloadVoiceModels, mergeTranscript, voiceError } from './voice-services.mjs';

test('transcript modes preserve existing text and ignore empty results', () => {
  assert.equal(mergeTranscript('Merhaba', ' dünya ', 'append'), 'Merhaba dünya');
  assert.equal(mergeTranscript('Merhaba\n', 'dünya', 'append'), 'Merhaba\ndünya');
  assert.equal(mergeTranscript('eski', ' yeni ', 'replace'), 'yeni');
  assert.equal(mergeTranscript('eski', '  ', 'replace'), 'eski');
  assert.match(voiceError({ name: 'NotAllowedError' }), /izni/);
});

test('a late microphone permission result is cancelled', async () => {
  let resolveStart;
  let cancelled = false;
  const api = { MicRecorder: { start: () => new Promise(resolve => { resolveStart = resolve; }) } };
  const { recognizer } = createCipetpetServices(async () => api, 'https://example.test/app/');
  const pending = recognizer.start();
  await Promise.resolve();
  recognizer.cancel();
  resolveStart({ cancel() { cancelled = true; } });
  await assert.rejects(pending, { name: 'AbortError' });
  assert.equal(cancelled, true);
});

test('recorded samples are transcribed with the requested language and model disposed', async () => {
  const calls = [];
  const api = {
    MicRecorder: { start: async () => ({ stop: async () => new Float32Array([0.1]) }) },
    createDuyuWorker: async (url, options) => {
      calls.push(url, options.wasmPaths);
      return {
        transcribe: async (audio, options) => { calls.push(audio.length, options.lang); return { text: 'not' }; },
        dispose: async () => calls.push('disposed')
      };
    }
  };
  const { recognizer } = createCipetpetServices(async () => api, 'https://example.test/app/');
  await recognizer.start();
  assert.equal(await recognizer.stop({ signal: new AbortController().signal, language: 'tr' }), 'not');
  assert.deepEqual(calls, ['https://example.test/app/cipetpet/duyu-small-int8.cpet',
    'https://example.test/app/cipetpet/ort/', 1, 'tr', 'disposed']);
});

test('synthesis plays with a gesture-created context and disposes resources', async () => {
  const previous = globalThis.AudioContext;
  let closed = false;
  globalThis.AudioContext = class {
    state = 'running';
    async close() { this.state = 'closed'; closed = true; }
  };
  try {
    let disposed = false;
    let speaking = false;
    const api = {
      createAntaliaWorker: async () => ({
        synthesize: async () => ({ audio: new Float32Array([0.1]), sampleRate: 16000 }),
        dispose: async () => { disposed = true; }
      }),
      playAudio: (audio, rate, context) => {
        assert.ok(context instanceof globalThis.AudioContext);
        return { ended: Promise.resolve(), stop() {} };
      }
    };
    const { synthesizer } = createCipetpetServices(async () => api, 'https://example.test/app/');
    await synthesizer.speak('Merhaba', {
      signal: new AbortController().signal, speed: 0.95, onSpeaking: () => { speaking = true; }
    });

    test('model download reports cache progress and resolves on completion', async () => {
      const listeners = new Set();
      const messages = [];
      const serviceWorker = {
        ready: Promise.resolve({
          active: {
            postMessage({ requestId }) {
              queueMicrotask(() => {
                for (const listener of listeners) {
                  const progress = { type: 'BLOOM_VOICE_CACHE_PROGRESS', requestId, completed: 1, total: 6, asset: 'cipetpet/model.cpet' };
                  listener({ data: progress });
                  messages.push(progress);
                  listener({ data: { type: 'BLOOM_VOICE_CACHE_COMPLETE', requestId, completed: 6, total: 6 } });
                }
              });
            }
          }
        }),
        addEventListener(type, listener) { if (type === 'message') listeners.add(listener); },
        removeEventListener(type, listener) { if (type === 'message') listeners.delete(listener); }
      };
      const result = await downloadVoiceModels({ serviceWorker, onProgress: progress => messages.push(progress) });
      assert.equal(result.completed, 6);
      assert.equal(messages.length, 2);
      assert.equal(listeners.size, 0);
    });

    test('TTS rejects a language unsupported by the Turkish model', async () => {
      const previous = globalThis.AudioContext;
      globalThis.AudioContext = class { state = 'running'; };
      try {
        const { synthesizer } = createCipetpetServices(async () => ({}), 'https://example.test/app/');
        await assert.rejects(
          synthesizer.speak('Hello', { signal: new AbortController().signal, language: 'en' }),
          /yalnızca Türkçe/
        );
      } finally {
        globalThis.AudioContext = previous;
      }
    });

    test('service worker streams and caches the allowlisted voice assets', async () => {
      const handlers = {};
      const cacheEntries = new Map();
      const messages = [];
      let fetchCount = 0;
      const cache = {
        async match(url) { return cacheEntries.get(String(url))?.clone(); },
        async put(url, response) {
          cacheEntries.set(String(url), new Response(await response.arrayBuffer(), { headers: response.headers }));
        }
      };
      const context = {
        self: {
          registration: { scope: 'https://example.test/bloom-app/' },
          addEventListener(type, handler) { handlers[type] = handler; },
          skipWaiting() {}
        },
        caches: {
          async open() { return cache; },
          async keys() { return ['bloom-voice-assets-v1']; },
          async delete() {}
        },
        fetch: async () => {
          fetchCount++;
          return new Response(new Uint8Array([1, 2, 3]), { headers: { 'Content-Length': '3' } });
        },
        URL,
        Response,
        ReadableStream,
        Promise,
        console
      };
      vm.runInNewContext(readFileSync(new URL('./sw.js', import.meta.url), 'utf8'), context);
      let operation;
      handlers.message({
        data: { type: 'CACHE_VOICE_MODELS', requestId: 'test-download' },
        source: { postMessage: message => messages.push(message) },
        waitUntil: promise => { operation = promise; }
      });
      await operation;
      assert.equal(fetchCount, 6);
      assert.equal(cacheEntries.size, 6);
      assert.equal(messages.at(-1).type, 'BLOOM_VOICE_CACHE_COMPLETE');
      assert.equal(messages.at(-1).completed, 6);
    });
    assert.ok(disposed && closed && speaking);
  } finally {
    globalThis.AudioContext = previous;
  }
});
