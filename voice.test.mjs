import test from 'node:test';
import assert from 'node:assert/strict';
import { createCipetpetServices, mergeTranscript, voiceError } from './voice-services.mjs';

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
    assert.ok(disposed && closed && speaking);
  } finally {
    globalThis.AudioContext = previous;
  }
});
