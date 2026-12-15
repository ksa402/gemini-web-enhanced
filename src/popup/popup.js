/**
 * Gemini Clean View: toolbar popup logic.
 */

const WORDS = {
  ar: {
    title: 'Gemini بدون زوائد',
    purpose: 'يخفي ما لا تحتاجه في Gemini',
    stateAll: 'كل الزوائد مخفية',
    stateSome: 'بعض الزوائد مخفية',
    stateNone: 'كل شيء ظاهر',
    note: 'إخفاء تنبيه الأخطاء',
    rating: 'إخفاء زري الإعجاب وعدمه',
    sources: 'إخفاء أسماء المصادر',
    sourcesHint: 'لا تظهر بعد الفقرات ولا عند النسخ',
    position: 'إخفاء نص موضعك في المحادثة',
    open: 'فتح Gemini',
  },
  en: {
    title: 'Gemini Clean View',
    purpose: 'Hides what you do not need in Gemini',
    stateAll: 'All extras are hidden',
    stateSome: 'Some extras are hidden',
    stateNone: 'Everything is showing',
    note: 'Hide the mistakes notice',
    rating: 'Hide like and dislike',
    sources: 'Hide source names',
    sourcesHint: 'Not after paragraphs, not when you copy',
    position: 'Hide the label by the scrollbar',
    open: 'Open Gemini',
  },
  es: {
    title: 'Gemini sin extras',
    purpose: 'Oculta lo que no necesitas en Gemini',
    stateAll: 'Todos los extras están ocultos',
    stateSome: 'Algunos extras están ocultos',
    stateNone: 'Se muestra todo',
    note: 'Ocultar el aviso de errores',
    rating: 'Ocultar me gusta y no me gusta',
    sources: 'Ocultar los nombres de las fuentes',
    sourcesHint: 'Ni tras los párrafos ni al copiar',
    position: 'Ocultar la etiqueta de la barra de desplazamiento',
    open: 'Abrir Gemini',
  },
  pt: {
    title: 'Gemini sem extras',
    purpose: 'Oculta o que você não precisa no Gemini',
    stateAll: 'Todos os extras estão ocultos',
    stateSome: 'Alguns extras estão ocultos',
    stateNone: 'Tudo está visível',
    note: 'Ocultar o aviso de erros',
    rating: 'Ocultar gostei e não gostei',
    sources: 'Ocultar os nomes das fontes',
    sourcesHint: 'Nem após os parágrafos, nem ao copiar',
    position: 'Ocultar o rótulo da barra de rolagem',
    open: 'Abrir o Gemini',
  },
  fr: {
    title: 'Gemini épuré',
    purpose: 'Masque le superflu dans Gemini',
    stateAll: 'Tout le superflu est masqué',
    stateSome: 'Une partie est masquée',
    stateNone: 'Tout est affiché',
    note: 'Masquer l’avertissement d’erreurs',
    rating: 'Masquer j’aime et je n’aime pas',
    sources: 'Masquer les noms des sources',
    sourcesHint: 'Ni après les paragraphes, ni à la copie',
    position: 'Masquer l’étiquette de la barre de défilement',
    open: 'Ouvrir Gemini',
  },
  de: {
    title: 'Gemini aufgeräumt',
    purpose: 'Blendet aus, was du in Gemini nicht brauchst',
    stateAll: 'Alle Extras sind ausgeblendet',
    stateSome: 'Einige Extras sind ausgeblendet',
    stateNone: 'Alles wird angezeigt',
    note: 'Fehlerhinweis ausblenden',
    rating: 'Daumen hoch und runter ausblenden',
    sources: 'Quellennamen ausblenden',
    sourcesHint: 'Weder nach Absätzen noch beim Kopieren',
    position: 'Beschriftung an der Bildlaufleiste ausblenden',
    open: 'Gemini öffnen',
  },
  it: {
    title: 'Gemini essenziale',
    purpose: 'Nasconde ciò che non ti serve in Gemini',
    stateAll: 'Tutti gli extra sono nascosti',
    stateSome: 'Alcuni extra sono nascosti',
    stateNone: 'È tutto visibile',
    note: 'Nascondi l’avviso sugli errori',
    rating: 'Nascondi mi piace e non mi piace',
    sources: 'Nascondi i nomi delle fonti',
    sourcesHint: 'Né dopo i paragrafi né quando copi',
    position: 'Nascondi l’etichetta della barra di scorrimento',
    open: 'Apri Gemini',
  },
  tr: {
    title: 'Sade Gemini',
    purpose: 'Gemini’de gereksiz olanları gizler',
    stateAll: 'Tüm fazlalıklar gizli',
    stateSome: 'Bazı fazlalıklar gizli',
    stateNone: 'Her şey görünüyor',
    note: 'Hata uyarısını gizle',
    rating: 'Beğen ve beğenme düğmelerini gizle',
    sources: 'Kaynak adlarını gizle',
    sourcesHint: 'Paragraf sonunda da kopyalarken de çıkmaz',
    position: 'Kaydırma çubuğundaki etiketi gizle',
    open: 'Gemini’yi aç',
  },
  id: {
    title: 'Gemini Ringkas',
    purpose: 'Menyembunyikan yang tidak perlu di Gemini',
    stateAll: 'Semua tambahan disembunyikan',
    stateSome: 'Sebagian tambahan disembunyikan',
    stateNone: 'Semuanya ditampilkan',
    note: 'Sembunyikan peringatan kesalahan',
    rating: 'Sembunyikan suka dan tidak suka',
    sources: 'Sembunyikan nama sumber',
    sourcesHint: 'Tidak muncul setelah paragraf atau saat menyalin',
    position: 'Sembunyikan label di bilah gulir',
    open: 'Buka Gemini',
  },
  fil: {
    title: 'Malinis na Gemini',
    purpose: 'Itinatago ang hindi mo kailangan sa Gemini',
    stateAll: 'Nakatago ang lahat ng extra',
    stateSome: 'Nakatago ang ilang extra',
    stateNone: 'Nakikita ang lahat',
    note: 'Itago ang paalala sa mali',
    rating: 'Itago ang like at dislike',
    sources: 'Itago ang pangalan ng source',
    sourcesHint: 'Wala pagkatapos ng talata o kapag kumopya',
    position: 'Itago ang label sa scrollbar',
    open: 'Buksan ang Gemini',
  },
  ru: {
    title: 'Gemini без лишнего',
    purpose: 'Скрывает лишнее в Gemini',
    stateAll: 'Всё лишнее скрыто',
    stateSome: 'Часть лишнего скрыта',
    stateNone: 'Показано всё',
    note: 'Скрыть предупреждение об ошибках',
    rating: 'Скрыть оценки ответа',
    sources: 'Скрыть названия источников',
    sourcesHint: 'Ни после абзацев, ни при копировании',
    position: 'Скрыть подпись у полосы прокрутки',
    open: 'Открыть Gemini',
  },
  zh: {
    title: 'Gemini 简洁视图',
    purpose: '隐藏 Gemini 中不需要的内容',
    stateAll: '所有多余内容已隐藏',
    stateSome: '部分多余内容已隐藏',
    stateNone: '全部显示',
    note: '隐藏出错提示',
    rating: '隐藏赞和踩按钮',
    sources: '隐藏来源名称',
    sourcesHint: '段落后和复制时都不出现',
    position: '隐藏滚动条旁的标签',
    open: '打开 Gemini',
  },
  ja: {
    title: 'Gemini すっきり表示',
    purpose: 'Gemini の不要な表示を隠します',
    stateAll: '不要な表示をすべて非表示中',
    stateSome: '一部を非表示中',
    stateNone: 'すべて表示中',
    note: '誤りに関する注意書きを隠す',
    rating: '高評価と低評価を隠す',
    sources: 'ソース名を隠す',
    sourcesHint: '段落の後にもコピー時にも出ません',
    position: 'スクロールバー横のラベルを隠す',
    open: 'Gemini を開く',
  },
  ko: {
    title: 'Gemini 깔끔하게 보기',
    purpose: 'Gemini에서 필요 없는 것을 숨깁니다',
    stateAll: '모두 숨김',
    stateSome: '일부 숨김',
    stateNone: '모두 표시 중',
    note: '오류 안내문 숨기기',
    rating: '좋아요·싫어요 숨기기',
    sources: '출처 이름 숨기기',
    sourcesHint: '단락 뒤에도 복사할 때도 나오지 않음',
    position: '스크롤바 옆 라벨 숨기기',
    open: 'Gemini 열기',
  },
  fa: {
    title: 'Gemini بدون اضافات',
    purpose: 'آنچه را در Gemini لازم ندارید پنهان می‌کند',
    stateAll: 'همهٔ اضافات پنهان است',
    stateSome: 'بعضی از اضافات پنهان است',
    stateNone: 'همه چیز نمایان است',
    note: 'پنهان کردن هشدار خطا',
    rating: 'پنهان کردن پسندیدن و نپسندیدن',
    sources: 'پنهان کردن نام منابع',
    sourcesHint: 'نه پس از پاراگراف‌ها و نه هنگام کپی',
    position: 'پنهان کردن برچسب کنار نوار پیمایش',
    open: 'باز کردن Gemini',
  },
  hi: {
    title: 'साफ़ Gemini',
    purpose: 'Gemini में गैर-ज़रूरी चीज़ें छिपाता है',
    stateAll: 'सभी अतिरिक्त चीज़ें छिपी हैं',
    stateSome: 'कुछ अतिरिक्त चीज़ें छिपी हैं',
    stateNone: 'सब कुछ दिख रहा है',
    note: 'गलतियों की सूचना छिपाएँ',
    rating: 'पसंद और नापसंद छिपाएँ',
    sources: 'स्रोतों के नाम छिपाएँ',
    sourcesHint: 'न पैराग्राफ़ के बाद, न कॉपी करते समय',
    position: 'स्क्रॉलबार के पास का लेबल छिपाएँ',
    open: 'Gemini खोलें',
  },
  bn: {
    title: 'পরিচ্ছন্ন Gemini',
    purpose: 'Gemini-তে অপ্রয়োজনীয় জিনিস লুকায়',
    stateAll: 'সব বাড়তি জিনিস লুকানো',
    stateSome: 'কিছু বাড়তি জিনিস লুকানো',
    stateNone: 'সবকিছু দেখা যাচ্ছে',
    note: 'ভুলের সতর্কবার্তা লুকান',
    rating: 'লাইক ও ডিসলাইক লুকান',
    sources: 'উৎসের নাম লুকান',
    sourcesHint: 'অনুচ্ছেদের পরে বা কপি করার সময় আসে না',
    position: 'স্ক্রলবারের পাশের লেবেল লুকান',
    open: 'Gemini খুলুন',
  },
  ur: {
    title: 'صاف Gemini',
    purpose: 'Gemini میں غیر ضروری چیزیں چھپاتا ہے',
    stateAll: 'تمام اضافی چیزیں چھپی ہیں',
    stateSome: 'کچھ اضافی چیزیں چھپی ہیں',
    stateNone: 'سب کچھ نظر آ رہا ہے',
    note: 'غلطیوں کا نوٹس چھپائیں',
    rating: 'لائک اور ڈس لائک چھپائیں',
    sources: 'ماخذ کے نام چھپائیں',
    sourcesHint: 'نہ پیراگراف کے بعد، نہ کاپی کرتے وقت',
    position: 'اسکرول بار کے پاس کا لیبل چھپائیں',
    open: 'Gemini کھولیں',
  },
};

const GEMINI = 'https://gemini.google.com/';
const PARTS = { note: true, rating: true, sources: true, position: true };

document.addEventListener('DOMContentLoaded', async () => {
  const $ = (id) => document.getElementById(id);
  const hidden = await chrome.storage.local.get(PARTS);
  const parts = Object.keys(PARTS);

  function render() {
    const count = parts.filter((part) => hidden[part]).length;
    const state = count === parts.length ? 'stateAll' : count ? 'stateSome' : 'stateNone';
    $('state-text').textContent = UI.t(state);
    $('state').dataset.state = count === parts.length ? 'on' : count ? 'warn' : 'idle';
  }

  // an open Gemini page follows the switches at once, without a reload
  for (const part of parts) {
    $(part).checked = hidden[part];
    $(part).addEventListener('change', (e) => {
      hidden[part] = e.target.checked;
      chrome.storage.local.set({ [part]: e.target.checked });
      render();
    });
  }

  $('open').addEventListener('click', () => {
    chrome.tabs.create({ url: `${GEMINI}app` });
    window.close();
  });

  UI.start(WORDS, render);
});
