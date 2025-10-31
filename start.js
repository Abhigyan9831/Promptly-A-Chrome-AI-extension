
let selectedMode = 'summarization';
let selectedLanguage = 'en';
let inputLang = 'auto';
let outputLang = 'en';
window.currentImageFile = null;

// Translations object
const translations = {
    en: { title: 'Promptly', summarization: 'Summarization', translation: 'Translation', prompt: 'Prompt', writer: 'Writer', rewriter: 'Rewriter', proofreader: 'Proofreader', placeholder: 'Enter your text here...', output: 'Your result will appear here...', voiceBtn: 'Voice input', attachBtn: 'Import files', searchBtn: 'Search', emptyInput: '⚠️ Please enter some text or use voice/upload.', processing: '🔍 Processing in' },
    zh: { title: 'Promptly', summarization: '摘要', translation: '翻译', prompt: '提示', writer: '写作', rewriter: '改写', proofreader: '校对', placeholder: '在此输入您的文字...', output: '您的结果将显示在这里...', voiceBtn: '语音输入', attachBtn: '导入文件', searchBtn: '搜索', emptyInput: '⚠️ 请输入一些文字或使用语音/上传。', processing: '🔍 正在处理' },
    ja: { title: 'Promptly', summarization: '要約', translation: '翻訳', prompt: 'プロンプト', writer: 'ライター', rewriter: 'リライター', proofreader: '校正', placeholder: 'ここにテキストを入力してください...', output: '結果はここに表示されます...', voiceBtn: '音声入力', attachBtn: 'ファイルをインポート', searchBtn: '検索', emptyInput: '⚠️ テキストを入力するか、音声/アップロードを使用してください。', processing: '🔍 処理中' },
    ru: { title: 'Promptly', summarization: 'Резюме', translation: 'Перевод', prompt: 'Подсказка', writer: 'Писатель', rewriter: 'Переписчик', proofreader: 'Корректор', placeholder: 'Введите текст здесь...', output: 'Ваш результат появится здесь...', voiceBtn: 'Голосовой ввод', attachBtn: 'Импорт файлов', searchBtn: 'Поиск', emptyInput: '⚠️ Пожалуйста, введите текст или используйте голос/загрузку.', processing: '🔍 Обработка в режиме' },
    pl: { title: 'Promptly', summarization: 'Podsumowanie', translation: 'Tłumaczenie', prompt: 'Podpowiedź', writer: 'Pisarz', rewriter: 'Redaktor', proofreader: 'Korektor', placeholder: 'Wprowadź tekst tutaj...', output: 'Twój wynik pojawi się tutaj...', voiceBtn: 'Wprowadzanie głosowe', attachBtn: 'Importuj pliki', searchBtn: 'Szukaj', emptyInput: '⚠️ Proszę wprowadzić tekst lub użyć głosu/przesyłania.', processing: '🔍 Przetwarzanie w trybie' },
    es: { title: 'Promptly', summarization: 'Resumen', translation: 'Traducción', prompt: 'Indicación', writer: 'Escritor', rewriter: 'Reescritor', proofreader: 'Corrector', placeholder: 'Ingrese su texto aquí...', output: 'Su resultado aparecerá aquí...', voiceBtn: 'Entrada de voz', attachBtn: 'Importar archivos', searchBtn: 'Buscar', emptyInput: '⚠️ Por favor ingrese texto o use voz/carga.', processing: '🔍 Procesando en modo' },
    fr: { title: 'Promptly', summarization: 'Résumé', translation: 'Traduction', prompt: 'Invite', writer: 'Écrivain', rewriter: 'Réécriture', proofreader: 'Correcteur', placeholder: 'Entrez votre texte ici...', output: 'Votre résultat apparaîtra ici...', voiceBtn: 'Entrée vocale', attachBtn: 'Importer des fichiers', searchBtn: 'Rechercher', emptyInput: '⚠️ Veuillez saisir du texte ou utiliser la voix/téléchargement.', processing: '🔍 Traitement en mode' },
    de: { title: 'Promptly', summarization: 'Zusammenfassung', translation: 'Übersetzung', prompt: 'Eingabeaufforderung', writer: 'Schriftsteller', rewriter: 'Umschreiber', proofreader: 'Korrekturleser', placeholder: 'Geben Sie hier Ihren Text ein...', output: 'Ihr Ergebnis wird hier angezeigt...', voiceBtn: 'Spracheingabe', attachBtn: 'Dateien importieren', searchBtn: 'Suchen', emptyInput: '⚠️ Bitte geben Sie Text ein oder verwenden Sie Sprache/Upload.', processing: '🔍 Verarbeitung im Modus' },
    ko: { title: 'Promptly', summarization: '요약', translation: '번역', prompt: '프롬프트', writer: '작가', rewriter: '재작성자', proofreader: '교정자', placeholder: '여기에 텍스트를 입력하세요...', output: '결과가 여기에 표시됩니다...', voiceBtn: '음성 입력', attachBtn: '파일 가져오기', searchBtn: '검색', emptyInput: '⚠️ 텍스트를 입력하거나 음성/업로드를 사용하세요.', processing: '🔍 처리 중' },
    ar: { title: 'Promptly', summarization: 'ملخص', translation: 'ترجمة', prompt: 'موجه', writer: 'كاتب', rewriter: 'معيد الكتابة', proofreader: 'مدقق', placeholder: 'أدخل النص هنا...', output: 'ستظهر نتيجتك هنا...', voiceBtn: 'إدخال صوتي', attachBtn: 'استيراد الملفات', searchBtn: 'بحث', emptyInput: '⚠️ الرجاء إدخال نص أو استخدام الصوت/التحميل.', processing: '🔍 معالجة في وضع' },
    pt: { title: 'Promptly', summarization: 'Resumo', translation: 'Tradução', prompt: 'Prompt', writer: 'Escritor', rewriter: 'Reescritor', proofreader: 'Revisor', placeholder: 'Digite seu texto aqui...', output: 'Seu resultado aparecerá aqui...', voiceBtn: 'Entrada de voz', attachBtn: 'Importar arquivos', searchBtn: 'Pesquisar', emptyInput: '⚠️ Por favor, insira algum texto ou use voz/upload.', processing: '🔍 Processando no modo' }
};

// it gonna help me to translate the whole page in desired Language
function t(key) {
    const langSet = translations[selectedLanguage] || translations.en;
    return langSet[key] || translations.en[key] || key;
}

// DOM elements
const el = {
  languageSelect: document.getElementById('languageSelect'),
  inputLang: document.getElementById('inputLang'),
  outputLang: document.getElementById('outputLang'),
  modeButtons: document.querySelectorAll('.mode-btn'),
  inputText: document.getElementById('inputText'),
  output: document.getElementById('output'),
  attachBtn: document.getElementById('attachBtn'),
  fileInput: document.getElementById('fileInput'),
  searchBtn: document.querySelector('.search-btn'),
  translationOptions: document.getElementById('translationOptions')
};

// ---------- Helper functions ----------
async function typeWriterEffect(elNode, text, delay = 12) {
  elNode.textContent = '';
  for (let i = 0; i < text.length; i++) {
    elNode.textContent += text.charAt(i);
    await new Promise(r => setTimeout(r, delay));
  }
}

function setOutput(msg) { 
  el.output.textContent = msg; 
}

// Update UI language
function updateLanguage(lang) {
  const tObj = translations[lang] || translations.en;
  document.getElementById('title').textContent = tObj.title;
  el.modeButtons.forEach(btn => {
    const key = btn.dataset.translate;
    if (tObj[key]) {
      btn.textContent = tObj[key];
    }
  });
  el.inputText.placeholder = tObj.placeholder;
  el.output.textContent = tObj.output;
  if (el.searchBtn) el.searchBtn.title = tObj.searchBtn;
}

// Language selector
el.languageSelect?.addEventListener('change', (e) => {
  selectedLanguage = e.target.value;
  updateLanguage(selectedLanguage);
});

// Mode buttons
el.modeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    el.modeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedMode = btn.dataset.mode;
    
    // Show/hide translation options
    if (el.translationOptions) {
      el.translationOptions.style.display = (selectedMode === 'translation') ? 'block' : 'none';
    }
  });
});

// Translation language selectors
el.inputLang?.addEventListener('change', e => inputLang = e.target.value);
el.outputLang?.addEventListener('change', e => outputLang = e.target.value);


el.attachBtn?.addEventListener('click', () => el.fileInput.click());
el.fileInput?.addEventListener('change', async (e) => {
  const files = e.target.files;
  let content = el.inputText.value ? el.inputText.value + '\n' : '';
  
  for (const file of files) {
    if (file.type.startsWith('image/')) {
      window.currentImageFile = file;
      content += `${file.name} (image attached)\n`;
    } else if (file.type === 'text/plain') {
      const txt = await file.text();
      content += txt + '\n';
    } else {
      content += `${file.name}\n`;
    }
  }
  el.inputText.value = content.trim();
});

// ---------- Mode implementations ----------

async function runPromptMode(text) {
  if (!('LanguageModel' in self)) {
    throw new Error('Prompt API not available.');
  }
  
  // Check availability
  const availability = await LanguageModel.availability();
  if (availability === 'no') {
    throw new Error('Language model is not available on this device');
  }
  
  if (availability === 'after-download') {
    setOutput('Downloading language model... This may take a few minutes.');
  }
  
  // Check if we have an image attached for multimodal
  if (window.currentImageFile) {
    const session = await LanguageModel.create({
      systemPrompt: 'You are a helpful assistant that can analyze images and text.',
      expectedInputs: [{ type: 'image' }],
      monitor(m) {
        m.addEventListener('downloadprogress', (e) => {
          const percent = Math.round(e.loaded * 100);
          setOutput(`Please Wait Thinking...`);
        });
      }
    });
    const promptText = text || 'Describe what you see in this image in detail.';
    
    // Create multimodal prompt with text and image
    const result = await session.prompt([
      {
        role: 'user',
        content: [
          { type: 'text', value: promptText },
          { type: 'image', value: window.currentImageFile }
        ]
      }
    ]);
    
    session.destroy();
    window.currentImageFile = null;
    return result;
  }
    
     else {
    // Text-only mode
    const session = await LanguageModel.create({
      systemPrompt: 'You are a helpful assistant.',
      monitor(m) {
        m.addEventListener('downloadprogress', (e) => {
          const percent = Math.round(e.loaded * 100);
          setOutput(`Please Wait Thinking...`);
        });
      }
    });
    
    const result = await session.prompt(text || 'Hello');
    session.destroy();
    return result;
  }
}

async function runWriterMode(text) {
  if (!('Writer' in self)) {
    throw new Error('Writer API not available.');
  }
  
  const availability = await Writer.availability();
  if (availability === 'no') {
    throw new Error('Writer model is not available on this device');
  }
  
  if (availability === 'after-download') {
    setOutput('📥 Downloading writer model... This may take a few minutes.');
  }
  
  const writer = await Writer.create({
    tone: 'neutral',
    format: 'plain-text',
    length: 'medium',
    monitor(m) {
      m.addEventListener('downloadprogress', (e) => {
        const percent = Math.round(e.loaded * 100);
        setOutput(`Please Wait Thinking...`);
      });
    }
  });
  
  const result = await writer.write(text);
  writer.destroy();
  return result;
}

async function runSummarizerMode(text) {
  if (!('Summarizer' in self)) {
    throw new Error('Summarizer API not available.');
  }
  
  const availability = await Summarizer.availability();
  if (availability === 'no') {
    throw new Error('Summarizer model is not available on this device');
  }
  
  if (availability === 'after-download') {
    setOutput('📥 Downloading summarizer model... This may take a few minutes.');
  }
  
  const summarizer = await Summarizer.create({
    type: 'key-points',
    format: 'plain-text',
    length: 'medium',
    monitor(m) {
      m.addEventListener('downloadprogress', (e) => {
        const percent = Math.round(e.loaded * 100);
        setOutput(`Please Wait Thinking...`);
      });
    }
  });
  
  const result = await summarizer.summarize(text);
  summarizer.destroy();
  return result;
}

async function runTranslatorMode(text, src, tgt) {
  if (!('Translator' in self)) {
    throw new Error('Translator API not available.');
  }
  
  // For auto-detect, default to 'en' as source
  const sourceLanguage = src === 'auto' ? 'en' : src;
  
  const availability = await Translator.availability({
    sourceLanguage: sourceLanguage,
    targetLanguage: tgt
  });
  
  if (availability === 'no') {
    throw new Error('Translator model is not available for this language pair');
  }
  
  if (availability === 'after-download') {
    setOutput('📥 Downloading translation model... This may take a few minutes.');
  }
  
  const translator = await Translator.create({
    sourceLanguage: sourceLanguage,
    targetLanguage: tgt,
    monitor(m) {
      m.addEventListener('downloadprogress', (e) => {
        const percent = Math.round(e.loaded * 100);
        setOutput(`Please Wait Thinking...`);
      });
    }
  });
  
  const result = await translator.translate(text);
  translator.destroy();
  return result;
}

async function runRewriterMode(text) {
  if (!('Rewriter' in self)) {
    throw new Error('Rewriter API not available.');
  }
  
  const availability = await Rewriter.availability();
  if (availability === 'no') {
    throw new Error('Rewriter model is not available on this device');
  }
  
  if (availability === 'after-download') {
    setOutput('Downloading rewriter model... This may take a few minutes.');
  }
  
  const rewriter = await Rewriter.create({
    tone: 'as-is',
    format: 'plain-text',
    length: 'as-is',
    monitor(m) {
      m.addEventListener('downloadprogress', (e) => {
        const percent = Math.round(e.loaded * 100);
        setOutput(`Please Wait Thinking...`);
      });
    }
  });
  
  const result = await rewriter.rewrite(text);
  rewriter.destroy();
  return result;
}

async function runProofreaderMode(text) {
  // Fallback to prompt API for proofreading
  if (!('LanguageModel' in self)) {
    throw new Error('Prompt API not available for proofreading');
  }
  
  const availability = await LanguageModel.availability();
  if (availability === 'no') {
    throw new Error('Language model is not available on this device');
  }
  
  if (availability === 'after-download') {
    setOutput('Downloading language model... This may take a few minutes.');
  }
  
  const session = await LanguageModel.create({
    monitor(m) {
      m.addEventListener('downloadprogress', (e) => {
        const percent = Math.round(e.loaded * 100);
        setOutput(`Please Wait Thinking...`);
      });
    }
  });
  
  const result = await session.prompt(`Proofread and correct the following text:\n\n${text}`);
  session.destroy();
  return result;
}

// ---------- Main search function ----------
async function searchQuery() {
  const text = el.inputText.value.trim();
  
  if (!text && !window.currentImageFile) {
    el.output.textContent = t('emptyInput');
    return;
  }

  try {
    setOutput(`${t('processing')} ${selectedMode}...`);

    let result = '';

    switch (selectedMode) {
      case 'prompt':
        result = await runPromptMode(text);
        break;

      case 'writer':
        result = await runWriterMode(text);
        break;

      case 'summarization':
        result = await runSummarizerMode(text);
        break;

      case 'translation':
        result = await runTranslatorMode(text, inputLang, outputLang);
        break;

      case 'rewriter':
        result = await runRewriterMode(text);
        break;

      case 'proofreader':
        result = await runProofreaderMode(text);
        break;

      default:
        result = await runPromptMode(text);
    }

    await typeWriterEffect(el.output, result || 'No result returned.');
  } catch (err) {
    console.error(err);
    await typeWriterEffect(el.output, `Error: ${err.message}\n\nMake sure you've enabled the required Chrome flags and the model is downloaded.`);
  }
}

// Search button click handler
el.searchBtn?.addEventListener('click', searchQuery);

// Enter key to search
el.inputText?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.ctrlKey) {
    searchQuery();
  }
});

// Close popup
window.closePopup = () => { 
  document.getElementById('overlay').style.display = 'none'; 
};

// Initialize
updateLanguage(selectedLanguage);