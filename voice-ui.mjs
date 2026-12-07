import { createCipetpetServices, downloadVoiceModels, mergeTranscript, voiceError } from './voice-services.mjs';

const view = document.querySelector('#view');
const assetBase = new URL('./', document.baseURI);
let apiPromise;
let panel;
const FIELD_REGISTRY = {
  journal: 'textarea[name="text"], input[name^="q"]',
  course: 'textarea[data-chg="courseNotes"]'
};

function loadApi() {
  apiPromise ||= import(new URL('cipetpet/cipetpet.min.js', assetBase).href).catch(error => {
    apiPromise = null;
    throw error;
  });
  return apiPromise;
}

function createPanel(scope) {
  const registryKey = Object.keys(FIELD_REGISTRY).find(key => scope.matches(`[data-voice-scope="${key}"]`));
  if (!registryKey) return null;
  const fields = [...scope.querySelectorAll(FIELD_REGISTRY[registryKey])];
  if (!fields.length) return null;

  const container = document.createElement('section');
  container.className = 'voice-panel mt';
  container.setAttribute('aria-label', 'Sesli giriş ve okuma');
  container.innerHTML = `
    <div class="row"><label>Ses hedefi <select class="voice-target" aria-label="Ses hedefi"></select></label>
      <label>Aktarım <select class="voice-mode"><option value="append">Ekle</option><option value="replace">Üzerine yaz</option></select></label></div>
    <div class="row mt-s"><button type="button" class="btn soft sm voice-record">🎙️ Dinlemeyi başlat</button>
      <button type="button" class="btn soft sm voice-stop" disabled>■ Dinlemeyi bitir</button>
      <button type="button" class="btn soft sm voice-read">🔊 Seçili alanı oku</button>
      <button type="button" class="btn soft sm voice-silence" disabled>■ Okumayı durdur</button></div>
    <p class="tiny muted voice-status" role="status" aria-live="polite">Hazır. Ses dili tercihleri Ayarlar &gt; Ses bölümünden değiştirilebilir. Canlı ara metin desteklenmez; kayıt bitince metin düzenlenebilir.</p>`;
  const target = container.querySelector('.voice-target');
  fields.forEach((field, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = field.closest('.field')?.querySelector('label')?.textContent?.trim() || 'Ders notu';
    target.append(option);
  });
  scope.append(container);

  const services = createCipetpetServices(loadApi, assetBase);
  let state = 'idle';
  let speech = 'idle';
  let sequence = 0;
  let recognitionAbort;
  let speechAbort;
  let selectedField;
  let originalValue;
  let selectedMode;
  const recordButton = container.querySelector('.voice-record');
  const stopButton = container.querySelector('.voice-stop');
  const readButton = container.querySelector('.voice-read');
  const silenceButton = container.querySelector('.voice-silence');
  const status = container.querySelector('.voice-status');
  function update(message) {
    status.textContent = message;
    container.dataset.voiceState = state;
    container.dataset.speechState = speech;
    recordButton.disabled = state !== 'idle' && state !== 'error';
    stopButton.disabled = !['starting', 'listening', 'processing'].includes(state);
    stopButton.textContent = state === 'listening' ? '■ Dinlemeyi bitir' : '■ Sesli girişi iptal et';
    target.disabled = state === 'starting' || state === 'listening' || state === 'processing';
    container.querySelector('.voice-mode').disabled = target.disabled;
    readButton.disabled = speech === 'loading';
    silenceButton.disabled = speech === 'idle';
  }
  function cancel() {
    sequence++;
    recognitionAbort?.abort();
    speechAbort?.abort();
    services.recognizer.cancel();
    services.synthesizer.stop();
    state = 'idle';
    speech = 'idle';
  }
  recordButton.addEventListener('click', async () => {
    if (state !== 'idle' && state !== 'error') return;
    const current = ++sequence;
    state = 'starting';
    selectedField = fields[Number(target.value)];
    originalValue = selectedField.value;
    selectedMode = container.querySelector('.voice-mode').value;
    update('Mikrofon hazırlanıyor…');
    try {
      if (!services.recognizer.supported()) {
        state = 'unsupported';
        update('Bu cihazda mikrofon veya Web Audio desteklenmiyor. Klavyeyle yazmaya devam edebilirsin.');
        return;
      }
      await services.recognizer.start();
      if (current !== sequence) return;
      state = 'listening';
      update('Dinleniyor. Bitirmek için dinlemeyi bitir düğmesine bas.');
    } catch (error) {
      if (current !== sequence) return;
      state = 'error';
      update(voiceError(error));
    }
  });
  stopButton.addEventListener('click', async () => {
    if (state === 'starting' || state === 'processing') {
      sequence++;
      recognitionAbort?.abort();
      services.recognizer.cancel();
      state = 'idle';
      update('Sesli giriş iptal edildi.');
      return;
    }
    if (state !== 'listening') return;
    const current = sequence;
    state = 'processing';
    recognitionAbort = new AbortController();
    update('Kayıt işleniyor; ilk kullanımda model indirilebilir…');
    try {
      const text = await services.recognizer.stop({
        signal: recognitionAbort.signal,
        language: document.documentElement.dataset.voiceSttLanguage || 'tr'
      });
      if (current !== sequence) return;
      if (!text.trim()) {
        state = 'idle';
        update('Konuşma algılanmadı; yeniden deneyebilirsin.');
        return;
      }
      if (selectedField.value !== originalValue) {
        state = 'idle';
        update(`Alan değiştiği için metin uygulanmadı. Algılanan metin: ${text}`);
        return;
      }
      const value = mergeTranscript(originalValue, text, selectedMode);
      if (selectedField.maxLength >= 0 && value.length > selectedField.maxLength) {
        state = 'idle';
        update(`Metin alan sınırını aşıyor; uygulanmadı. Algılanan metin: ${text}`);
        return;
      }
      selectedField.value = value;
      selectedField.dispatchEvent(new Event('input', { bubbles: true }));
      state = 'idle';
      update('Metin aktarıldı; kaydetmeden önce düzenleyebilirsin.');
    } catch (error) {
      if (current !== sequence) return;
      state = 'error';
      update(voiceError(error));
    }
  });
  readButton.addEventListener('click', async () => {
    const text = fields[Number(target.value)].value.trim();
    if (!text) { update('Okunacak alana önce metin yaz.'); return; }
    speechAbort?.abort();
    services.synthesizer.stop();
    const controller = new AbortController();
    speechAbort = controller;
    speech = 'loading';
    update('Seslendirme hazırlanıyor…');
    try {
      if (!services.synthesizer.supported()) {
        speech = 'idle';
        update('Bu cihazda seslendirme desteklenmiyor.');
        return;
      }
      await services.synthesizer.speak(text, {
        signal: controller.signal,
        language: document.documentElement.dataset.voiceTtsLanguage || 'tr',
        speed: Number(document.documentElement.dataset.voiceSpeed) || 0.95,
        onSpeaking: () => { speech = 'speaking'; update('Seslendiriliyor…'); }
      });
      if (controller.signal.aborted) return;
      speech = 'idle';
      update('Seslendirme tamamlandı.');
    } catch (error) {
      if (controller.signal.aborted) return;
      speech = 'idle';
      update(voiceError(error));
    }
  });
  silenceButton.addEventListener('click', () => {
    speechAbort?.abort();
    services.synthesizer.stop();
    speech = 'idle';
    update('Seslendirme durduruldu.');
  });
  return { scope, cancel };
}

function syncPanel() {
  if (panel && !panel.scope.isConnected) {
    panel.cancel();
    panel = null;
  }
  const scope = view.querySelector('[data-voice-scope]');
  if (scope && !panel) panel = createPanel(scope);
}

if (view) {
  view.addEventListener('click', async event => {
    const button = event.target instanceof Element ? event.target.closest('[data-voice-download]') : null;
    if (!button || button.disabled) return;
    const status = view.querySelector('#voiceModelStatus');
    const progress = view.querySelector('#voiceModelProgress');
    button.disabled = true;
    progress.value = 0;
    status.textContent = 'Ses modelleri hazırlanıyor…';
    try {
      await downloadVoiceModels({
        onProgress: ({ asset, completed, total, loadedBytes, totalBytes, cached, completedAsset }) => {
          const name = asset.split('/').pop();
          if (cached || loadedBytes === 0 || completedAsset) {
            status.textContent = cached || completedAsset
              ? `Hazır: ${name} (${completed}/${total})`
              : `İndiriliyor: ${name} (${completed + 1}/${total})`;
          }
          progress.value = totalBytes ? Math.min(100, Math.round(loadedBytes / totalBytes * 100)) : (cached || completedAsset ? 100 : 0);
        }
      });
      progress.value = 100;
      status.textContent = 'Ses modelleri indirildi; çevrimdışı kullanım için hazır.';
    } catch (error) {
      status.textContent = error.message || 'Ses modelleri indirilemedi.';
    } finally {
      button.disabled = false;
    }
  });
  new MutationObserver(syncPanel).observe(view, { childList: true, subtree: true });
  syncPanel();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && panel) {
      panel.cancel();
      panel.scope.querySelector('.voice-panel')?.remove();
      panel = null;
    } else {
      syncPanel();
    }
  });
  window.addEventListener('pagehide', () => panel?.cancel());
}
