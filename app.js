// Elevator inspection checklist — application logic (pure JS; pdfmake from vendor/ is loaded only to build the PDF act).
// Data comes from data.js: APP_CONFIG + CHECKLISTS (two departments: dastlabki / davriy).

(function () {
  'use strict';

  // ===================== TEXTS (Uzbek, Cyrillic) =====================
  const TXT_UZ = {
    appTitle: 'чек-лист',
    elevatorInfo: 'Лифт ҳақида маълумот',
    search: 'Матн, банд ёки норматив бўйича қидириш...',
    all: 'Ҳаммаси',
    unchecked: 'Текширилмаган',
    noncompliant: 'Мос келмайди',
    compliant: 'Мос келади',
    na: 'Татбиқ этилмайди',
    compliantShort: 'Мос',
    noncompliantShort: 'Мос эмас',
    naShort: 'Қўлл. эмас',
    uncheckedShort: 'Текш. йўқ',
    markRest: 'Қолганини «мос»',
    clearAll: 'Тозалаш',
    comment: 'Изоҳ (нима аниқланди)',
    details: 'Батафсил',
    print: 'Чоп этиш',
    history: 'Тарих',
    save: 'Сақлаш',
    newInspection: 'Янги текширув',
    historyTitle: 'Текширувлар тарихи',
    load: 'Очиш',
    delete: 'Ўчириш',
    emptyHistory: 'Текширувлар тарихи бўш',
    confirmNew: 'Янги текширувни бошлайсизми? Жорий маълумотлар тарихга сақланади.',
    confirmDelete: 'Бу текширувни тарихдан ўчирасизми?',
    yes: 'Ҳа',
    no: 'Йўқ',
    cancel: 'Бекор қилиш',
    saved: 'Текширув сақланди',
    loaded: 'Текширув очилди',
    deleted: 'Текширув ўчирилди',
    readonlyMode: 'Кўриш режими (тарихдаги ёзув)',
    exitReadonly: 'Жорийга қайтиш',
    passRate: 'Мувофиқлик',
    noResults: 'Ҳеч нарса топилмади',
    stage: 'Босқич',
    object: 'объект',
    printTitle: 'Лифтни техник кўрикдан ўтказиш далолатномаси',
    printSummary: 'Натижалар хулосаси',
    totalItems: 'Жами бандлар',
    enterName: 'Сақлаш учун номни киритинг',
    inspectionName: 'Текширув номи',
    ok: 'OK',
    hintsToggle: '? Майдонлар изоҳи',
    hintAria: 'Изоҳ',
    band: 'Банд',
    src: 'Талаб манбаи',
    norm: 'Ўзбекистонда амалдаги норматив ҳужжат банди',
    method: 'Текшириш усули',
    tools: 'Ўлчаш воситалари',
    notes: 'Изоҳлар',
    toTop: 'Юқорига',
    showHeader: 'Менюни очиш (пастга тортинг)',
    workList: 'Ишлар рўйхати (текширилиши лозим бўлган талаб)',
    printSign: 'Инспектор: ______________ /__________/            ИО раҳбари: ______________ /__________/',
    legend: 'Нуқсон тоифаси:',
    sevBlue: 'енгил нуқсон',
    sevYellow: 'нуқсон',
    sevRed: 'хавфли',
    sevBlueFull: 'Кўк — енгил нуқсон (ВМҚ №431, 83-банд: кўк ёрлиқ «қисман носоз»)',
    sevYellowFull: 'Сариқ — нуқсон (ВМҚ №431, 78-банд: сариқ ёрлиқ «носоз», 30 кун ичида бартараф этилади)',
    sevRedFull: 'Қизил — хавфли нуқсон (ВМҚ №431, 75-банд: қизил ёрлиқ «хавфли», фойдаланиш тақиқланади)',
    sevNone: 'Рангсиз — банд FR.004 да йўқ',
    sendTitle: 'Офисга юбориш',
    sendToOffice: 'Офисга юбориш',
    share: 'Улашиш / PDF',
    close: 'Ёпиш',
    pdfPreparing: 'PDF тайёрланмоқда...',
    pdfReady: 'PDF тайёр',
    pdfError: 'PDF яратиб бўлмади',
    sending: 'Офисга юборилмоқда...',
    sentOk: 'Офисга юборилди',
    queued: 'Интернет йўқ — алоқа пайдо бўлиши билан ўзи юборилади',
    sendFailed: 'Юбориб бўлмади, кейинроқ яна уриниб кўрилади',
    sentMark: 'юборилган',
    outbox: 'Юборилмаганлар',
    shareHint: 'Telegram, почта, AirDrop ёки AirPrint (принтер) орқали юбориш.',
    noSendCfg: 'Офис сервери манзили киритилмаган (⚙ Сервер).',
    needSetup: 'Офис сервери пароли керак — ⚙ Сервер. PDF навбатда, пароль киритилгач юборилади.',
    serverSetup: 'Офис сервери',
    serverAddress: 'Сервер манзили',
    serverKey: 'Пароль',
    saveCheck: 'Сақлаш ва текшириш',
    checking: 'Текширилмоқда...',
    connOk: 'Сервер билан алоқа бор',
    wrongKey: 'Пароль нотўғри',
    connFail: 'Серверга уланиб бўлмади (компьютер ўчиқми ёки интернет йўқми?)',
    badAddress: 'Манзил https:// билан бошланиши керак',
    createdAt: 'Яратилди',
    inspectorRequired: 'Инспектор (Ф.И.Ш.)',
    photos: 'Расмлар',
    takePhoto: 'Расмга олиш',
    noPhotos: 'Ҳали расм йўқ. Камчиликни расмга олинг — расм далолатномага қўшилади.',
    photoError: 'Расмни сақлаб бўлмади',
    photosPdf: 'Расмлар',
    otherPhotos: 'Бошқа бандлар бўйича расмлар',
    photosSkipped: 'Ҳажм катта бўлгани учун баъзи расмлар қўшилмади:',
    inspectorHint: 'Планшет исмингизни эслаб қолади. Ҳар бир далолатнома шу ном билан офисга боради.',
    summaryBox: 'Натижа',
    ncList: 'Мос келмайдиган бандлар',
    allOk: 'Барча текширилган бандлар мос келади',
    page: 'бет'
  };
  const TXT_RU = {
    appTitle: 'чек-лист',
    elevatorInfo: 'Информация о лифте',
    search: 'Поиск по тексту, пункту или нормативу...',
    all: 'Все',
    unchecked: 'Не проверено',
    noncompliant: 'Не соответствует',
    compliant: 'Соответствует',
    na: 'Не применимо',
    compliantShort: 'Соотв.',
    noncompliantShort: 'Не соотв.',
    naShort: 'Не прим.',
    uncheckedShort: 'Не пров.',
    markRest: 'Остальные «соотв.»',
    clearAll: 'Сбросить',
    comment: 'Примечание (что выявлено)',
    details: 'Подробнее',
    print: 'Печать',
    history: 'История',
    save: 'Сохранить',
    newInspection: 'Новая проверка',
    historyTitle: 'История проверок',
    load: 'Открыть',
    delete: 'Удалить',
    emptyHistory: 'История проверок пуста',
    confirmNew: 'Начать новую проверку? Текущие данные будут сохранены в историю.',
    confirmDelete: 'Удалить эту проверку из истории?',
    yes: 'Да',
    no: 'Нет',
    cancel: 'Отмена',
    saved: 'Проверка сохранена',
    loaded: 'Проверка открыта',
    deleted: 'Проверка удалена',
    readonlyMode: 'Режим просмотра (запись из истории)',
    exitReadonly: 'Вернуться к текущей',
    passRate: 'Соответствие',
    noResults: 'Ничего не найдено',
    stage: 'Этап',
    object: 'объект',
    printTitle: 'Акт технического осмотра лифта',
    printSummary: 'Сводка результатов',
    totalItems: 'Всего пунктов',
    enterName: 'Введите название для сохранения',
    inspectionName: 'Название проверки',
    ok: 'OK',
    hintsToggle: '? Пояснения к полям',
    hintAria: 'Пояснение',
    band: 'Пункт',
    src: 'Источник требования',
    norm: 'Пункт нормативного документа, действующего в Узбекистане',
    method: 'Метод проверки',
    tools: 'Средства измерений',
    notes: 'Примечания',
    toTop: 'Наверх',
    showHeader: 'Показать меню (потяните вниз)',
    workList: 'Перечень работ (требование, подлежащее проверке)',
    printSign: 'Инспектор: ______________ /__________/            Руководитель ОИ: ______________ /__________/',
    legend: 'Категория дефекта:',
    sevBlue: 'лёгкий дефект',
    sevYellow: 'дефект',
    sevRed: 'опасный',
    sevBlueFull: 'Синий — лёгкий дефект (ПКМ №431, п. 83: синяя бирка «частично неисправен»)',
    sevYellowFull: 'Жёлтый — дефект (ПКМ №431, п. 78: жёлтая бирка «неисправен», устранить в течение 30 дней)',
    sevRedFull: 'Красный — опасный дефект (ПКМ №431, п. 75: красная бирка «опасно», эксплуатация запрещена)',
    sevNone: 'Без цвета — пункта нет в FR.004',
    sendTitle: 'Отправка в офис',
    sendToOffice: 'Отправить в офис',
    share: 'Поделиться / PDF',
    close: 'Закрыть',
    pdfPreparing: 'Готовлю PDF...',
    pdfReady: 'PDF готов',
    pdfError: 'Не удалось создать PDF',
    sending: 'Отправляю в офис...',
    sentOk: 'Отправлено в офис',
    queued: 'Нет интернета — отправится сам, как только появится связь',
    sendFailed: 'Не удалось отправить, попробую ещё раз позже',
    sentMark: 'отправлено',
    outbox: 'Не отправлено',
    shareHint: 'Отправить через Telegram, почту, AirDrop или сразу на принтер (AirPrint).',
    noSendCfg: 'Адрес офисного сервера не указан (⚙ Сервер).',
    needSetup: 'Нужен пароль офисного сервера — ⚙ Сервер. PDF в очереди, уйдёт после ввода пароля.',
    serverSetup: 'Офисный сервер',
    serverAddress: 'Адрес сервера',
    serverKey: 'Пароль',
    saveCheck: 'Сохранить и проверить',
    checking: 'Проверяю...',
    connOk: 'Связь с сервером есть',
    wrongKey: 'Неверный пароль',
    connFail: 'Не удалось подключиться к серверу (компьютер выключен или нет интернета?)',
    badAddress: 'Адрес должен начинаться с https://',
    createdAt: 'Создано',
    inspectorRequired: 'Инспектор (ФИО)',
    photos: 'Фото',
    takePhoto: 'Сделать фото',
    noPhotos: 'Фото пока нет. Сфотографируйте дефект — снимок попадёт в акт.',
    photoError: 'Не удалось сохранить фото',
    photosPdf: 'Фото',
    otherPhotos: 'Фото к другим пунктам',
    photosSkipped: 'Из-за большого размера не вошло фото:',
    inspectorHint: 'Планшет запомнит имя. Каждый акт уходит в офис с этим именем.',
    summaryBox: 'Итог',
    ncList: 'Несоответствующие пункты',
    allOk: 'Все проверенные пункты соответствуют',
    page: 'стр.'
  };
  function t(k) { var d = state.lang === 'ru' ? TXT_RU : TXT_UZ; return d[k] || TXT_UZ[k] || k; }
  // Localised field of a data object: Russian lives in obj.ru, Uzbek is the base.
  function L(obj, f) { return (state.lang === 'ru' && obj.ru && obj.ru[f]) || obj[f]; }
  function stageLabel(num, upper) {
    var s = state.lang === 'ru' ? 'Этап ' + num : num + '-босқич';
    return upper ? s.toUpperCase() : s;
  }
  function liftName() { return state.lang === 'ru' ? (CFG.liftNameRu || CFG.liftName) : CFG.liftName; }
  function applyLang() { document.documentElement.lang = state.lang === 'ru' ? 'ru' : 'uz'; }

  const CFG = (typeof APP_CONFIG !== 'undefined') ? APP_CONFIG : { liftName: 'Лифт', storagePrefix: 'checklist' };
  const STORAGE_KEY = CFG.storagePrefix + '_state';
  const HISTORY_KEY = CFG.storagePrefix + '_history';
  const UI_KEY = CFG.storagePrefix + '_ui';

  // ===================== STATE =====================
  let state = {
    lang: 'uz',
    activeChecklist: CHECKLISTS[0].id,
    filter: 'all',
    searchQuery: '',
    scrollPosition: 0,
    readonlyMode: false,
    elevatorInfo: {},
    itemStatuses: {},
    itemComments: {},
    commentVisible: {},
    detailsVisible: {},
    collapsedSections: {},
    collapsedSubsections: {},
    elevatorInfoCollapsed: true,
    showHints: false
  };
  let confirmCallback = null;
  let headerCompact = false;

  // ===================== ACTIVE CHECKLIST =====================
  let ACTIVE = null;        // current checklist object
  let CHECKLIST_DATA = [];  // its stages

  function findChecklist(id) {
    for (var i = 0; i < CHECKLISTS.length; i++) if (CHECKLISTS[i].id === id) return CHECKLISTS[i];
    return null;
  }

  // Give every stage/object/item a key namespaced by checklist, so both departments keep separate progress.
  CHECKLISTS.forEach(function (cl) {
    cl.data.forEach(function (sec) {
      sec.key = cl.id + ':' + sec.num;
      sec.subsections.forEach(function (ss) {
        ss.key = sec.key + ':' + ss.num;
        ss.items.forEach(function (it) { it.key = cl.id + ':' + it.num; });
      });
    });
  });

  function setActiveChecklist(id) {
    ACTIVE = findChecklist(id) || CHECKLISTS[0];
    state.activeChecklist = ACTIVE.id;
    CHECKLIST_DATA = ACTIVE.data;
    _allItems = null;
    CHECKLIST_DATA.forEach(function (section) {
      section.subsections.forEach(function (sub) {
        if (state.collapsedSubsections[sub.key] === undefined) state.collapsedSubsections[sub.key] = true;
      });
    });
  }

  // ===================== HELPERS =====================
  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function nl2br(s) { return escapeHtml(s).replace(/\n/g, '<br>'); }

  function highlightText(text, query) {
    if (!query) return escapeHtml(text);
    const escaped = escapeHtml(text);
    const q = escapeHtml(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return escaped.replace(new RegExp('(' + q + ')', 'gi'), '<mark>$1</mark>');
  }

  // ===================== PERSISTENCE =====================
  let saveTimer = null;
  function saveState() {
    if (state.readonlyMode) return;
    state.scrollPosition = window.scrollY;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* quota */ }
  }
  function scheduleSave() { clearTimeout(saveTimer); saveTimer = setTimeout(saveState, 1500); }
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) { state = Object.assign(state, JSON.parse(saved)); state.readonlyMode = false; }
    } catch (e) { /* corrupt */ }
    ['elevatorInfo', 'itemStatuses', 'itemComments', 'commentVisible', 'detailsVisible', 'collapsedSections', 'collapsedSubsections']
      .forEach(function (k) { if (!state[k] || typeof state[k] !== 'object') state[k] = {}; });
  }
  // The inspector's name is remembered on the device and filled into every new inspection.
  var INSPECTOR_KEY = CFG.storagePrefix + '_inspector';
  function rememberedInspector() { try { return localStorage.getItem(INSPECTOR_KEY) || ''; } catch (e) { return ''; } }
  function rememberInspector(n) { try { if (n && n.trim()) localStorage.setItem(INSPECTOR_KEY, n.trim()); } catch (e) { /* */ } }
  function getHistory() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch (e) { return []; } }
  function setHistory(h) { try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h)); } catch (e) { /* */ } }

  // ===================== STATS =====================
  function getStats(items, statuses) {
    statuses = statuses || state.itemStatuses;
    let c = 0, nc = 0, na = 0;
    for (let i = 0; i < items.length; i++) {
      const s = statuses[items[i].key];
      if (s === 'compliant') c++; else if (s === 'noncompliant') nc++; else if (s === 'na') na++;
    }
    const applicable = items.length - na;
    return { compliant: c, noncompliant: nc, na: na, unchecked: items.length - c - nc - na, total: items.length,
      done: c + nc + na, pct: applicable > 0 ? Math.round(c / applicable * 100) : 0 };
  }
  function itemsOf(cl) {
    var out = [];
    cl.data.forEach(function (s) { s.subsections.forEach(function (ss) { for (var i = 0; i < ss.items.length; i++) out.push(ss.items[i]); }); });
    return out;
  }
  function sectionItems(sec) { var out = []; sec.subsections.forEach(function (ss) { out = out.concat(ss.items); }); return out; }
  let _allItems = null;
  function getAllItems() { if (!_allItems) _allItems = itemsOf(ACTIVE); return _allItems; }
  function getOverallStats() { return getStats(getAllItems()); }

  // ===================== FILTERING =====================
  function itemVisible(item) {
    var s = state.itemStatuses[item.key];
    if (state.filter === 'unchecked' && s) return false;
    if (state.filter === 'noncompliant' && s !== 'noncompliant') return false;
    if (state.filter === 'red' && item.color !== 'red') return false;
    if (state.searchQuery) {
      var q = state.searchQuery.toLowerCase();
      var hay = (L(item, 'text') + ' ' + item.num + ' ' + item.band + ' ' + L(item, 'norm') + ' ' + L(item, 'src')).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  // ===================== TOAST =====================
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('visible');
    setTimeout(function () { el.classList.remove('visible'); }, 2500);
  }

  // ===================== BUILD HTML =====================
  function buildDeptSwitchHtml() {
    var h = '';
    CHECKLISTS.forEach(function (cl) {
      var st = getStats(itemsOf(cl));
      h += '<button class="dept-btn' + (cl.id === state.activeChecklist ? ' active' : '') + '" data-checklist="' + cl.id + '">' +
        '<span class="dept-name">' + escapeHtml(L(cl, 'name')) + '</span>' +
        '<span class="dept-sub">' + escapeHtml(L(cl, 'sub')) + ' · ' + st.done + '/' + st.total + '</span></button>';
    });
    return '<div class="dept-switch" role="tablist">' + h + '</div>';
  }

  function progressStatsHtml(stats) {
    return '<span class="stat-compliant">' + stats.compliant + ' ' + t('compliantShort') + '</span>' +
      '<span class="stat-noncompliant">' + stats.noncompliant + ' ' + t('noncompliantShort') + '</span>' +
      '<span class="stat-na">' + stats.na + ' ' + t('naShort') + '</span>' +
      '<span class="stat-unchecked">' + stats.unchecked + ' ' + t('uncheckedShort') + '</span>' +
      '<span class="stat-total">' + stats.done + '/' + stats.total + '</span>';
  }

  function filterButtonsHtml(stats) {
    var redCount = getAllItems().filter(function (i) { return i.color === 'red'; }).length;
    function b(f, label) { return '<button class="filter-btn' + (state.filter === f ? ' active' : '') + '" data-filter="' + f + '">' + label + '</button>'; }
    return b('all', t('all') + ' (' + stats.total + ')') +
      b('unchecked', t('unchecked') + ' (' + stats.unchecked + ')') +
      b('noncompliant', t('noncompliant') + ' (' + stats.noncompliant + ')') +
      b('red', '<span class="sev-dot red"></span>' + t('sevRed') + ' (' + redCount + ')');
  }

  function buildHeaderHtml() {
    var stats = getOverallStats();
    var donePct = stats.total ? Math.round(stats.done / stats.total * 100) : 0;
    var tabsHtml = '';
    CHECKLIST_DATA.forEach(function (section) {
      var ss = getStats(sectionItems(section));
      tabsHtml += '<button class="section-tab" data-section="' + section.num + '">' +
        '<span>' + stageLabel(section.num) + '</span>' +
        '<span class="tab-progress">' + ss.done + '/' + ss.total + '</span></button>';
    });

    return '<header id="app-header"' + (headerCompact ? ' class="compact"' : '') + '>' +
      '<div class="header-top">' +
        '<div class="app-title">' + escapeHtml(liftName()) + ' — ' + t('appTitle') + '</div>' +
        '<div class="header-actions">' +
          '<div class="lang-switch" role="group" aria-label="Til / Язык">' +
            '<button type="button" data-lang="uz" class="' + (state.lang !== 'ru' ? 'on' : '') + '">UZ</button>' +
            '<button type="button" data-lang="ru" class="' + (state.lang === 'ru' ? 'on' : '') + '">RU</button>' +
          '</div>' +
          '<button id="btn-save" class="btn-success">' + t('save') + '</button>' +
          '<button id="btn-history">' + t('history') + '</button>' +
          '<button id="btn-new">' + t('newInspection') + '</button>' +
          '<button id="btn-print">' + t('print') + '</button>' +
          '<button id="btn-outbox" class="btn-outbox" style="display:none"></button>' +
        '</div>' +
      '</div>' +
      buildDeptSwitchHtml() +
      '<div class="progress-bar-container">' +
        '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + donePct + '%"></div></div>' +
        '<div class="progress-stats">' + progressStatsHtml(stats) + '</div>' +
      '</div>' +
      '<div class="search-filter-bar">' +
        '<div class="search-box"><input type="text" id="search-input" placeholder="' + t('search') + '" value="' + escapeHtml(state.searchQuery) + '"></div>' +
        '<div class="filter-buttons">' + filterButtonsHtml(stats) + '</div>' +
      '</div>' +
      '<div class="section-nav">' + tabsHtml + '</div>' +
      '<div class="header-handle" title="' + t('showHeader') + '"><span></span></div>' +
    '</header><div id="header-spacer"></div>';
  }

  function legendHtml() {
    return '<div class="legend"><span class="legend-title">' + t('legend') + '</span>' +
      '<span class="legend-item" title="' + escapeHtml(t('sevBlueFull')) + '"><span class="sev-dot blue"></span>' + t('sevBlue') + '</span>' +
      '<span class="legend-item" title="' + escapeHtml(t('sevYellowFull')) + '"><span class="sev-dot yellow"></span>' + t('sevYellow') + '</span>' +
      '<span class="legend-item" title="' + escapeHtml(t('sevRedFull')) + '"><span class="sev-dot red"></span>' + t('sevRed') + '</span>' +
      '</div>';
  }

  function statusLabel(s) {
    return s === 'compliant' ? t('compliantShort') : s === 'noncompliant' ? t('noncompliantShort') : s === 'na' ? t('naShort') : '';
  }

  function buildItemHtml(item) {
    var key = item.key;
    var status = state.itemStatuses[key] || '';
    var comment = state.itemComments[key] || '';
    var commentVis = state.commentVisible[key];
    var detVis = state.detailsVisible[key];
    var sc = status ? ' status-' + status : '';
    var q = state.searchQuery;
    var ro = state.readonlyMode;
    var sevTitle = item.color === 'blue' ? t('sevBlueFull') : item.color === 'yellow' ? t('sevYellowFull') : item.color === 'red' ? t('sevRedFull') : t('sevNone');

    var meta = '';
    if (item.method) meta += '<span class="meta-chip">' + escapeHtml(L(item, 'method')) + '</span>';
    if (item.tools) meta += '<span class="meta-chip tools">&#128208; ' + escapeHtml(L(item, 'tools')) + '</span>';

    var html = '<div class="check-item sev-' + (item.color || 'none') + sc + '" data-item="' + key + '">' +
      '<span class="item-num" title="' + escapeHtml(sevTitle) + '"><span class="sev-dot ' + (item.color || 'none') + '"></span>' + item.num +
        (item.band ? '<span class="item-band">' + highlightText(item.band, q) + '</span>' : '') + '</span>' +
      '<span class="item-text">' + highlightText(L(item, 'text'), q) +
        (meta ? '<span class="item-meta">' + meta + '</span>' : '') +
        '<span class="item-status-print">' + (status ? '[ ' + statusLabel(status) + ' ]' : '') + '</span>' +
      '</span>' +
      '<div class="item-actions">';
    if (!ro) {
      html += '<button class="status-btn btn-compliant' + (status === 'compliant' ? ' active' : '') + '" data-status-btn="' + key + '" data-val="compliant" title="' + t('compliant') + '">&#10003;</button>' +
        '<button class="status-btn btn-noncompliant' + (status === 'noncompliant' ? ' active' : '') + '" data-status-btn="' + key + '" data-val="noncompliant" title="' + t('noncompliant') + '">&#10007;</button>' +
        '<button class="status-btn btn-na' + (status === 'na' ? ' active' : '') + '" data-status-btn="' + key + '" data-val="na" title="' + t('na') + '">—</button>';
    }
    html += '<button class="btn-comment' + (comment ? ' has-comment' : '') + '" data-comment-toggle="' + key + '" title="' + t('comment') + '">&#9998;</button>' +
      photoButtonHtml(key, status) +
      '<button class="btn-details' + (detVis ? ' on' : '') + '" data-details-toggle="' + key + '" title="' + t('details') + '">i</button>';
    html += '</div></div>';

    html += '<div class="item-details' + (detVis ? ' visible' : '') + '" data-details-area="' + key + '">' +
      (item.norm ? '<div class="det-row"><div class="det-label">' + t('norm') + '</div><div class="det-val">' + nl2br(L(item, 'norm')) + '</div></div>' : '') +
      (item.src ? '<div class="det-row"><div class="det-label">' + t('src') + '</div><div class="det-val">' + nl2br(L(item, 'src')) + '</div></div>' : '') +
      '<div class="det-row"><div class="det-label">' + escapeHtml(sevTitle.split(' (')[0]) + '</div></div>' +
      '</div>';

    html += '<div class="item-comment' + ((commentVis || comment) ? ' visible' : '') + '" data-comment-area="' + key + '">' +
      '<textarea placeholder="' + t('comment') + '" data-comment-input="' + key + '"' + (ro ? ' readonly' : '') + '>' + escapeHtml(comment) + '</textarea>' +
      '<span class="print-comment">' + escapeHtml(comment) + '</span></div>';
    return html;
  }

  function bulkButton(items, attr, keyVal) {
    if (state.readonlyMode) return '';
    var allC = items.length > 0 && items.every(function (it) { return state.itemStatuses[it.key] === 'compliant'; });
    var anyUnchecked = items.some(function (it) { return !state.itemStatuses[it.key]; });
    if (!allC && !anyUnchecked) return '';
    var lbl = allC ? t('clearAll') : t('markRest');
    return '<button class="btn-select-all" ' + attr + '="' + keyVal + '" title="' + escapeHtml(lbl) + '"><span class="bs-ico">' + (allC ? '&#8634;' : '&#10003;&#10003;') + '</span><span class="bs-lbl">' + lbl + '</span></button>';
  }

  function buildSubsectionHtml(sub, forceOpen) {
    var isCollapsed = !forceOpen && state.collapsedSubsections[sub.key];
    var stats = getStats(sub.items);
    var isFiltering = state.searchQuery || state.filter !== 'all';
    var visItems = sub.items.filter(itemVisible);
    if (visItems.length === 0 && isFiltering) return '';
    var hasRed = sub.items.some(function (i) { return i.color === 'red'; });

    var html = '<div class="subsection-block' + (isCollapsed ? ' collapsed' : '') + '" id="sub-' + sub.key.replace(/[^a-z0-9]/gi, '_') + '">' +
      '<div class="subsection-header" data-subsection-toggle="' + sub.key + '">' +
        '<div class="subsection-header-left">' +
          '<span class="subsection-num">' + sub.num + '</span>' +
          '<span class="subsection-title">' + escapeHtml(L(sub, 'title')) + (hasRed ? ' <span class="sev-dot red small" title="' + escapeHtml(t('sevRedFull')) + '"></span>' : '') + '</span>' +
        '</div>' +
        '<div class="subsection-header-right">' +
          '<span class="subsection-progress' + (stats.noncompliant ? ' has-nc' : '') + '">' + stats.done + '/' + stats.total + '</span>' +
          bulkButton(sub.items, 'data-select-all', sub.key) +
          '<span class="subsection-chevron">&#9660;</span>' +
        '</div>' +
      '</div><div class="subsection-items">';
    if (!isCollapsed) for (var j = 0; j < visItems.length; j++) html += buildItemHtml(visItems[j]);
    html += '</div></div>';
    return html;
  }

  function buildSectionHtml(section) {
    var isCollapsed = state.collapsedSections[section.key];
    var items = sectionItems(section);
    var stats = getStats(items);
    var isFiltering = state.searchQuery || state.filter !== 'all';
    if (isFiltering && !items.some(itemVisible)) return '';

    var html = '<div class="section-block' + (isCollapsed ? ' collapsed' : '') + '" id="section-' + section.num + '">' +
      '<div class="section-header" data-section-toggle="' + section.key + '">' +
        '<h2 title="' + escapeHtml(L(section, 'title')) + '"><span class="section-num">' + section.num + '</span><span class="section-title-text"><b>' + stageLabel(section.num, true) + '.</b> ' + escapeHtml(L(section, 'title')) + '</span></h2>' +
        '<div class="section-header-right">' +
          '<span class="section-progress">' + stats.done + '/' + stats.total + ' | ' + stats.noncompliant + ' ' + t('noncompliantShort') + '</span>' +
          bulkButton(items, 'data-select-all-section', section.key) +
          '<span class="section-chevron">&#9660;</span>' +
        '</div>' +
      '</div>' +
      '<div class="section-body">' +
      '<div class="stage-title">' + escapeHtml(L(section, 'title')) + '</div>' +
      (L(section, 'note') ? '<div class="stage-note">&#9888;&#65039; ' + escapeHtml(L(section, 'note')) + '</div>' : '');
    for (var i = 0; i < section.subsections.length; i++) html += buildSubsectionHtml(section.subsections[i], isFiltering);
    html += '</div></div>';
    return html;
  }

  function buildMainContentHtml() {
    var html = '';
    for (var i = 0; i < CHECKLIST_DATA.length; i++) html += buildSectionHtml(CHECKLIST_DATA[i]);
    if (!html) html = '<div class="no-results">' + t('noResults') + '</div>';
    if (L(ACTIVE, 'footer') && L(ACTIVE, 'footer').length && !state.searchQuery && state.filter === 'all') {
      html += '<div class="footer-notes"><h3>' + t('notes') + '</h3>' +
        L(ACTIVE, 'footer').map(function (n) { return '<p>' + nl2br(n) + '</p>'; }).join('') + '</div>';
    }
    return '<div class="main-content" id="main-content">' + html + '</div>';
  }

  // ===================== REPORT HEADER FORM =====================
  var INFO_GROUPS = [
    { title: 'ЛИФТНИ ТЕХНИК КЎРИКДАН ЎТКАЗИШ ҲИСОБОТИ', fields: [
      { k: 'responsibleBody', label: 'Масъул орган номи', hint: 'Лифт учун масъул орган. Рўйхатдан ўтказиш ҳужжатларида кўрсатилгандек ёзинг.' },
      { k: 'liftId', label: 'Лифтнинг идентификация рақами', hint: 'Лифтнинг идентификация рақами (ҳужжатлардан ёки табличкадан).' },
      { k: 'reportNo', label: '№ ҳисобот / такрорий ҳисобот №', hint: 'Ушбу ҳисоботнинг рақами. Кўрик такрорий бўлса, такрорий ҳисобот рақамини кўрсатинг.' },
      { k: 'inspectionDate', label: 'Техник кўрик санаси', type: 'date', hint: 'Кўрик ўтказилаётган сана. Одатда бугунги сана қўйилади.' },
      { k: 'inspectorName', label: 'Инспектор', hint: 'Кўрикни ўтказаётган шахснинг Ф.И.Ш.' }
    ]},
    { title: 'ЛИФТ ҲАҚИДА МАЪЛУМОТ', fields: [
      { k: 'regNumber', label: 'Рўйхатдан ўтказиш рақами', hint: 'Лифтнинг рўйхатдан ўтказиш ҳужжатларидаги рақами.' },
      { k: 'regDate', label: 'Рўйхатдан ўтказилган сана', type: 'date', hint: 'Лифт рўйхатдан ўтказилган сана.' },
      { k: 'conformityMark', label: 'Миллий мувофиқлик белгиси', hint: 'Ҳужжатларда кўрсатилган лифтнинг мувофиқлик белгиси.' },
      { k: 'standards', label: 'Стандарт / стандартлар', hint: 'Лифт ишлаб чиқарилган ва текширилаётган стандарт ёки стандартлар.' },
      { k: 'machineRoom', label: 'Машина хонаси', type: 'choice', options: ['Машина хонали', 'Машина хонасиз'], hint: 'Лифт машина хонали ёки машина хонасиз эканини танланг. Қайта босилса, танлов бекор бўлади.' },
      { k: 'serialNumber', label: 'Лифт серия рақами', hint: 'Лифт табличкасидаги заводда берилган (серия) рақами.' },
      { k: 'capacity', label: 'Номинал юк кўтарувчанлиги (кг)', mode: 'decimal', hint: 'Табличкадаги номинал юк кўтарувчанлик, килограммда.' },
      { k: 'speed', label: 'Лифтнинг номинал ҳаракат тезлиги (м/с)', mode: 'decimal', hint: 'Табличкадаги номинал тезлик, секундига метрда.' },
      { k: 'address', label: 'Объект манзили', wide: true, hint: 'Лифт ўрнатилган бино ёки иншоотнинг манзили.' }
    ]},
    { title: 'БИНО (ИНШООТ) ЭГАСИ ҲАҚИДА МАЪЛУМОТ', fields: [
      { k: 'ownerAddress', label: 'Манзил', wide: true, hint: 'Бино (иншоот) эгасининг манзили.' },
      { k: 'ownerPhone', label: 'Телефон рақами', type: 'tel', hint: 'Бино эгасининг алоқа телефони.' }
    ]},
    { title: 'ТЕХНИК ХИЗМАТ КЎРСАТУВЧИ ТАШКИЛОТ ҲАҚИДА МАЪЛУМОТ', fields: [
      { k: 'orgAddress', label: 'Манзил', wide: true, hint: 'Лифтга хизмат кўрсатувчи ташкилотнинг манзили.' },
      { k: 'orgPhone', label: 'Телефон рақами', type: 'tel', hint: 'Хизмат кўрсатувчи ташкилотнинг алоқа телефони.' },
      { k: 'orgStaff', label: 'Ташкилот ходимлари', wide: true, hint: 'Ушбу лифтга хизмат кўрсатувчи ходимларнинг Ф.И.Ш. ва лавозимлари.' },
      { k: 'orgFunction', label: 'Бажариладиган вазифа', wide: true, hint: 'Ташкилот айнан нима қилади: техник хизмат кўрсатиш, таъмирлаш ва ҳ.к.' }
    ]},
    { title: 'ТАЪМИНОТЧИ ВА ТЕХНИК ХИЗМАТ БИЛАН БОҒЛИҚ ҲУЖЖАТЛАР', fields: [
      { k: 'declaration', label: 'Декларация', hint: 'Лифтга берилган (мувофиқлик) декларациясининг рақами ва санаси.' },
      { k: 'contract', label: 'Шартнома санаси ва амал қилиш муддати', hint: 'Техник хизмат кўрсатиш шартномаси қачон тузилган ва қайси санагача амал қилади.' },
      { k: 'conformityMarkNo', label: 'Мувофиқлик белгиси рақами', hint: 'Ҳужжатлардаги мувофиқлик белгисининг рақами.' }
    ]}
  ];

  // Russian captions for the report form (values are language-independent).
  var INFO_RU = {
    groups: ['ОТЧЁТ О ТЕХНИЧЕСКОМ ОСМОТРЕ ЛИФТА', 'ИНФОРМАЦИЯ О ЛИФТЕ', 'ИНФОРМАЦИЯ О ВЛАДЕЛЬЦЕ ЗДАНИЯ (СООРУЖЕНИЯ)',
      'ИНФОРМАЦИЯ ОБ ОРГАНИЗАЦИИ, ОСУЩЕСТВЛЯЮЩЕЙ ТЕХНИЧЕСКОЕ ОБСЛУЖИВАНИЕ', 'ДОКУМЕНТЫ, СВЯЗАННЫЕ С ПОСТАВЩИКОМ И ТЕХНИЧЕСКИМ ОБСЛУЖИВАНИЕМ'],
    fields: {
      responsibleBody: ['Наименование ответственного органа', 'Орган, ответственный за лифт. Пишите так, как указано в регистрационных документах.'],
      liftId: ['Идентификационный номер лифта', 'Идентификационный номер лифта из его документов или с таблички.'],
      reportNo: ['№ отчёта / № повторного отчёта', 'Номер этого отчёта. Если осмотр повторный, укажите номер повторного отчёта.'],
      inspectionDate: ['Дата технического осмотра', 'Дата, когда проводится осмотр. По умолчанию подставляется сегодняшняя.'],
      inspectorName: ['Инспектор', 'ФИО того, кто проводит осмотр.'],
      regNumber: ['Регистрационный номер', 'Регистрационный номер лифта из регистрационных документов.'],
      regDate: ['Дата регистрации', 'Дата, когда лифт был зарегистрирован.'],
      conformityMark: ['Национальный знак соответствия', 'Знак соответствия лифта, как он указан в документах.'],
      standards: ['Стандарт / стандарты', 'Стандарт или стандарты, по которым лифт изготовлен и проверяется.'],
      machineRoom: ['Машинное помещение', 'Выберите: лифт с машинным помещением или без него. Повторное нажатие снимает выбор.'],
      serialNumber: ['Серийный номер лифта', 'Заводской (серийный) номер лифта с таблички.'],
      capacity: ['Номинальная грузоподъёмность (кг)', 'Номинальная грузоподъёмность по табличке, в килограммах.'],
      speed: ['Номинальная скорость движения лифта (м/с)', 'Номинальная скорость по табличке, в метрах в секунду.'],
      address: ['Адрес объекта', 'Адрес здания или сооружения, где установлен лифт.'],
      ownerAddress: ['Адрес', 'Адрес владельца здания (сооружения).'],
      ownerPhone: ['Номер телефона', 'Контактный телефон владельца.'],
      orgAddress: ['Адрес', 'Адрес организации, которая обслуживает лифт.'],
      orgPhone: ['Номер телефона', 'Контактный телефон обслуживающей организации.'],
      orgStaff: ['Сотрудники организации', 'ФИО и должности сотрудников, которые обслуживают этот лифт.'],
      orgFunction: ['Выполняемая функция', 'Что именно делает организация: техническое обслуживание, ремонт и т. п.'],
      declaration: ['Декларация', 'Номер и дата декларации (о соответствии) на лифт.'],
      contract: ['Дата и срок действия договора', 'Когда заключён договор на техническое обслуживание и до какого числа действует.'],
      conformityMarkNo: ['Номер знака соответствия', 'Номер знака соответствия из документов.']
    },
    options: { machineRoom: ['С машинным помещением', 'Без машинного помещения'] }
  };
  INFO_GROUPS.forEach(function (g, gi) {
    g.ru = { title: INFO_RU.groups[gi] };
    g.fields.forEach(function (f) {
      var r = INFO_RU.fields[f.k];
      if (r) f.ru = { label: r[0], hint: r[1], options: INFO_RU.options[f.k] };
    });
  });

  function infoVal(k) { return (state.elevatorInfo && state.elevatorInfo[k]) || ''; }
  function infoFilledCount() {
    var filled = 0, total = 0;
    INFO_GROUPS.forEach(function (g) { g.fields.forEach(function (f) { total++; if (String(infoVal(f.k)).trim()) filled++; }); });
    return filled + '/' + total;
  }

  function buildInfoField(f, ro) {
    var v = infoVal(f.k), id = 'info-' + f.k, ctl;
    if (f.type === 'choice') {
      ctl = '<div class="seg" role="group">' + f.options.map(function (o) {
        return '<button type="button" class="seg-btn' + (v === o ? ' on' : '') + '" data-info-choice="' + f.k + '" data-value="' + escapeHtml(o) + '"' + (state.readonlyMode ? ' disabled' : '') + '>' + escapeHtml((state.lang === 'ru' && f.ru && f.ru.options && f.ru.options[f.options.indexOf(o)]) || o) + '</button>';
      }).join('') + '</div>';
    } else {
      var type = f.type === 'date' ? 'date' : (f.type === 'tel' ? 'tel' : 'text');
      var mode = f.mode ? ' inputmode="' + f.mode + '"' : '';
      ctl = '<input type="' + type + '"' + mode + ' id="' + id + '" data-info="' + f.k + '" value="' + escapeHtml(v) + '" autocomplete="off"' + ro + '>';
    }
    return '<div class="field-group' + (f.wide ? ' wide' : '') + '">' +
      '<div class="field-label"><label for="' + id + '">' + L(f, 'label') + '</label>' +
      '<button type="button" class="hint-btn" data-info-hint aria-label="' + t('hintAria') + '">?</button></div>' +
      ctl + '<div class="field-hint">' + L(f, 'hint') + '</div></div>';
  }

  function buildElevatorInfoHtml() {
    var ro = state.readonlyMode ? ' readonly' : '';
    var groups = INFO_GROUPS.map(function (g) {
      return '<div class="info-group"><div class="info-group-title">' + L(g, 'title') + '</div>' +
        '<div class="info-grid">' + g.fields.map(function (f) { return buildInfoField(f, ro); }).join('') + '</div></div>';
    }).join('');
    return '<div class="elevator-info' + (state.elevatorInfoCollapsed ? ' collapsed' : '') + (state.showHints ? ' show-hints' : '') + '" id="elevator-info">' +
      '<div class="elevator-info-header" id="elevator-info-toggle">' +
        '<h2>' + t('elevatorInfo') + '</h2><span class="info-count" id="info-count">' + infoFilledCount() + '</span><span class="elevator-info-toggle">&#9660;</span>' +
      '</div>' +
      '<div class="elevator-info-fields">' +
        '<div class="info-tools"><button type="button" id="info-hints-toggle" class="info-hints-btn' + (state.showHints ? ' on' : '') + '">' + t('hintsToggle') + '</button></div>' +
        groups +
      '</div></div>';
  }

  function buildPrintFormHtml() {
    var cols = INFO_GROUPS[0].fields.length;
    var h = '<table class="print-form">';
    INFO_GROUPS.forEach(function (g, gi) {
      if (gi === 0) {
        h += '<tr class="pf-title"><td colspan="' + cols + '">' + L(g, 'title') + '</td></tr><tr class="pf-lab">';
        g.fields.forEach(function (f) { h += '<td>' + L(f, 'label') + '</td>'; });
        h += '</tr><tr class="pf-val">';
        g.fields.forEach(function (f) { h += '<td>' + (escapeHtml(infoVal(f.k)) || '&nbsp;') + '</td>'; });
        h += '</tr>';
      } else {
        h += '<tr class="pf-title"><td colspan="' + cols + '">' + L(g, 'title') + '</td></tr>';
        g.fields.forEach(function (f) {
          h += '<tr><td class="pf-l" colspan="2">' + L(f, 'label') + '</td><td colspan="' + (cols - 2) + '">' + (escapeHtml(infoVal(f.k)) || '&nbsp;') + '</td></tr>';
        });
      }
    });
    return h + '</table>';
  }
  window.addEventListener('beforeprint', function () { if (!printing) render(); });
  var printing = false;

  // Printed act lists every non-compliant item with the inspector's note.
  function buildPrintFindingsHtml() {
    var rows = '';
    CHECKLIST_DATA.forEach(function (sec) {
      sec.subsections.forEach(function (ss) {
        ss.items.forEach(function (it) {
          if (state.itemStatuses[it.key] !== 'noncompliant') return;
          rows += '<tr><td>' + escapeHtml(it.num) + '</td><td>' + escapeHtml(it.band) + '</td>' +
            '<td class="pf-sev ' + (it.color || 'none') + '"></td>' +
            '<td class="pf-text">' + escapeHtml(L(it, 'text')) + '<div class="pf-sub">' + stageLabel(sec.num) + ' / ' + ss.num + '. ' + escapeHtml(L(ss, 'title')) + '</div></td>' +
            '<td>' + escapeHtml(state.itemComments[it.key] || '') + '</td></tr>';
        });
      });
    });
    if (!rows) return '';
    return '<h3 class="pf-find-title">' + t('noncompliant') + '</h3><table class="print-findings"><thead><tr><th>№</th><th>' + t('band') +
      '</th><th></th><th>' + t('workList') + '</th><th>' + t('comment') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function buildPrintAndBannerHtml() {
    var rows = '';
    CHECKLIST_DATA.forEach(function (sec) {
      var st = getStats(sectionItems(sec));
      rows += '<tr><td class="ps-name">' + sec.num + '. ' + escapeHtml(L(sec, 'title')) + '</td><td>' + st.total + '</td>' +
        '<td class="ps-c">' + st.compliant + '</td><td class="ps-nc">' + st.noncompliant + '</td><td>' + st.na + '</td>' +
        '<td>' + st.unchecked + '</td><td>' + st.pct + '%</td></tr>';
    });
    var o = getOverallStats();
    return '<div class="readonly-banner' + (state.readonlyMode ? ' visible' : '') + '" id="readonly-banner">' +
        '<span>' + t('readonlyMode') + '</span><button id="btn-exit-readonly">' + t('exitReadonly') + '</button></div>' +
      '<div class="print-header"><h1>' + t('printTitle') + '</h1>' +
        '<div class="print-checklist-name">' + nl2br(L(ACTIVE, 'title')) + '</div>' +
        '<div class="print-info">' + buildPrintFormHtml() + '</div></div>' +
      '<div class="print-summary"><h3>' + t('printSummary') + '</h3>' +
        '<p class="print-summary-line">' + t('totalItems') + ': ' + o.total + ' | ' + t('compliant') + ': ' + o.compliant +
          ' | ' + t('noncompliant') + ': ' + o.noncompliant + ' | ' + t('na') + ': ' + o.na + ' | ' + t('unchecked') + ': ' + o.unchecked +
          ' | ' + t('passRate') + ': ' + o.pct + '%</p>' +
        '<table class="print-section-stats"><thead><tr><th>' + t('stage') + '</th><th>' + t('totalItems') + '</th><th>' + t('compliantShort') +
          '</th><th>' + t('noncompliantShort') + '</th><th>' + t('naShort') + '</th><th>' + t('uncheckedShort') + '</th><th>%</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        buildPrintFindingsHtml() +
        '<div class="print-sign">' + t('printSign') + '</div>' +
      '</div>';
  }

  function renderModals() {
    document.getElementById('modals').innerHTML =
      '<div class="modal-overlay" id="history-modal"><div class="modal">' +
        '<div class="modal-header"><h2>' + t('historyTitle') + '</h2><button class="modal-close" data-close-modal="history-modal">&#10005;</button></div>' +
        '<div class="modal-body" id="history-list-container"></div></div></div>' +
      '<div class="modal-overlay" id="confirm-modal"><div class="modal" style="max-width:450px"><div class="modal-body">' +
        '<div class="confirm-dialog"><p id="confirm-message"></p><div class="btn-group">' +
        '<button id="confirm-yes" class="btn-primary">' + t('yes') + '</button>' +
        '<button id="confirm-no">' + t('no') + '</button></div></div></div></div></div>' +
      '<div class="modal-overlay" id="save-modal"><div class="modal" style="max-width:450px">' +
        '<div class="modal-header"><h2>' + t('save') + '</h2><button class="modal-close" data-close-modal="save-modal">&#10005;</button></div>' +
        '<div class="modal-body"><div class="field-group"><label>' + t('inspectorRequired') + ' *</label>' +
        '<input type="text" id="save-inspector-input" autocomplete="name" autocapitalize="words">' +
        '<div class="save-hint">' + t('inspectorHint') + '</div></div>' +
        '<div class="field-group"><label>' + t('inspectionName') + '</label>' +
        '<input type="text" id="save-name-input" placeholder="' + t('enterName') + '"></div></div>' +
        '<div class="modal-footer"><button data-close-modal="save-modal">' + t('cancel') + '</button>' +
        '<button id="save-confirm-btn" class="btn-primary">' + t('ok') + '</button></div></div></div>' +
      '<div class="modal-overlay" id="photo-modal"><div class="modal" style="max-width:560px">' +
        '<div class="modal-header"><h2>' + t('photos') + '</h2><button class="modal-close" data-close-modal="photo-modal">&#10005;</button></div>' +
        '<div class="modal-body"><div class="photo-item" id="photo-item"></div><div class="photo-grid" id="photo-grid"></div>' +
        '<div class="photo-busy" id="photo-busy" style="display:none">' + t('pdfPreparing').replace('PDF', '') + '</div></div>' +
        '<div class="modal-footer"><button data-close-modal="photo-modal">' + t('close') + '</button>' +
        '<label class="btn-primary photo-add" id="photo-add">' + CAM_SVG + ' ' + t('takePhoto') +
        '<input type="file" id="photo-input" accept="image/*" capture="environment" multiple hidden></label></div></div></div>' +
      '<div class="modal-overlay" id="send-modal"><div class="modal" style="max-width:480px">' +
        '<div class="modal-header"><h2>' + t('sendTitle') + '</h2><button class="modal-close" data-close-modal="send-modal">&#10005;</button></div>' +
        '<div class="modal-body"><div class="send-entry" id="send-entry-name"></div>' +
        '<div class="send-status" id="send-status"></div><div class="send-hint" id="send-hint"></div>' +
        '<button type="button" class="send-setup-toggle" id="send-setup-toggle">&#9881; ' + t('serverSetup') + '</button>' +
        '<div class="send-setup" id="send-setup">' +
          '<label>' + t('serverAddress') + '<input type="url" id="send-ep-input" placeholder="https://office-pc.xxxx.ts.net" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
          '<label>' + t('serverKey') + '<input type="password" id="send-key-input" autocomplete="off"></label>' +
          '<button type="button" id="send-setup-save" class="btn-primary">' + t('saveCheck') + '</button>' +
          '<div class="send-setup-result" id="send-setup-result"></div></div></div>' +
        '<div class="modal-footer send-footer"><button data-close-modal="send-modal">' + t('close') + '</button>' +
        '<button id="send-share-btn" disabled>' + t('share') + '</button>' +
        '<button id="send-office-btn" class="btn-primary" disabled>' + t('sendToOffice') + '</button></div></div></div>';
  }

  // ===================== RENDER =====================
  function render() {
    document.getElementById('app').innerHTML = buildHeaderHtml() + legendHtml() + buildElevatorInfoHtml() +
      buildPrintAndBannerHtml() + buildMainContentHtml();
    document.title = liftName() + ' — ' + L(ACTIVE, 'name');
    updateStickyTop();
    observeHeader();
    updateOutboxBadge();
    var modalsEl = document.getElementById('modals');
    if (!modalsEl.querySelector('.modal-overlay.active')) renderModals();
  }

  // Re-render a single object block in place (fast, keeps scroll position).
  function rerenderSub(sub) {
    var el = document.getElementById('sub-' + sub.key.replace(/[^a-z0-9]/gi, '_'));
    var isFiltering = state.searchQuery || state.filter !== 'all';
    if (el) el.outerHTML = buildSubsectionHtml(sub, isFiltering) || '';
    refreshCounters();
  }
  function refreshCounters() {
    var stats = getOverallStats();
    var fill = document.querySelector('.progress-bar-fill');
    if (fill) fill.style.width = (stats.total ? Math.round(stats.done / stats.total * 100) : 0) + '%';
    var ps = document.querySelector('.progress-stats'); if (ps) ps.innerHTML = progressStatsHtml(stats);
    var fb = document.querySelector('.filter-buttons'); if (fb) fb.innerHTML = filterButtonsHtml(stats);
    var ds = document.querySelector('.dept-switch'); if (ds) ds.outerHTML = buildDeptSwitchHtml();
    var tabs = document.querySelectorAll('.section-tab');
    CHECKLIST_DATA.forEach(function (sec, i) {
      var st = getStats(sectionItems(sec));
      if (tabs[i]) tabs[i].querySelector('.tab-progress').textContent = st.done + '/' + st.total;
      var sh = document.querySelector('#section-' + sec.num + ' .section-progress');
      if (sh) sh.textContent = st.done + '/' + st.total + ' | ' + st.noncompliant + ' ' + t('noncompliantShort');
      var sb = document.querySelector('#section-' + sec.num + ' > .section-header [data-select-all-section]');
      var nb = bulkButton(sectionItems(sec), 'data-select-all-section', sec.key);
      if (sb) { if (nb) sb.outerHTML = nb; else sb.remove(); }
    });
  }

  function findSubsection(key) {
    for (var i = 0; i < CHECKLIST_DATA.length; i++)
      for (var j = 0; j < CHECKLIST_DATA[i].subsections.length; j++)
        if (CHECKLIST_DATA[i].subsections[j].key === key) return CHECKLIST_DATA[i].subsections[j];
    return null;
  }
  function findSubByItem(itemKey) {
    for (var i = 0; i < CHECKLIST_DATA.length; i++)
      for (var j = 0; j < CHECKLIST_DATA[i].subsections.length; j++) {
        var ss = CHECKLIST_DATA[i].subsections[j];
        for (var k = 0; k < ss.items.length; k++) if (ss.items[k].key === itemKey) return ss;
      }
    return null;
  }

  function bulkApply(items) {
    var allC = items.length > 0 && items.every(function (it) { return state.itemStatuses[it.key] === 'compliant'; });
    items.forEach(function (it) {
      if (allC) delete state.itemStatuses[it.key];
      else if (!state.itemStatuses[it.key]) state.itemStatuses[it.key] = 'compliant';
    });
  }

  // ===================== EVENTS =====================
  function setupEventDelegation() {
    var app = document.getElementById('app');
    var searchTimeout = null;

    app.addEventListener('click', function (e) {
      var target = e.target;

      var langBtn = target.closest('[data-lang]');
      if (langBtn) {
        var lg = langBtn.getAttribute('data-lang') === 'ru' ? 'ru' : 'uz';
        if (lg !== state.lang) {
          state.lang = lg;
          applyLang();
          saveState();
          var y = window.scrollY;
          render();
          renderModals();
          refreshUiPanel();
          window.scrollTo(0, y);
        }
        return;
      }

      var clBtn = target.closest('[data-checklist]');
      if (clBtn) {
        var clId = clBtn.getAttribute('data-checklist');
        if (clId !== state.activeChecklist) {
          setActiveChecklist(clId);
          state.searchQuery = '';
          state.filter = 'all';
          scheduleSave();
          render();
          window.scrollTo(0, 0);
        }
        return;
      }

      var statusBtn = target.closest('[data-status-btn]');
      if (statusBtn && !state.readonlyMode) {
        var k = statusBtn.getAttribute('data-status-btn'), val = statusBtn.getAttribute('data-val');
        if (state.itemStatuses[k] === val) delete state.itemStatuses[k]; else state.itemStatuses[k] = val;
        saveState();
        var sub = findSubByItem(k);
        if (sub) rerenderSub(sub); else render();
        return;
      }

      var selAll = target.closest('[data-select-all]');
      if (selAll && !state.readonlyMode) {
        e.stopPropagation();
        var s1 = findSubsection(selAll.getAttribute('data-select-all'));
        if (s1) { bulkApply(s1.items); saveState(); rerenderSub(s1); }
        return;
      }

      var selAllSec = target.closest('[data-select-all-section]');
      if (selAllSec && !state.readonlyMode) {
        e.stopPropagation();
        var skey = selAllSec.getAttribute('data-select-all-section');
        CHECKLIST_DATA.forEach(function (sec) { if (sec.key === skey) bulkApply(sectionItems(sec)); });
        saveState(); render();
        return;
      }

      var cmtBtn = target.closest('[data-comment-toggle]');
      if (cmtBtn) {
        var cnum = cmtBtn.getAttribute('data-comment-toggle');
        state.commentVisible[cnum] = !state.commentVisible[cnum];
        var area = document.querySelector('[data-comment-area="' + cnum + '"]');
        if (area) { area.classList.toggle('visible'); if (area.classList.contains('visible')) { var ta = area.querySelector('textarea'); if (ta) ta.focus(); } }
        return;
      }

      var phBtn = target.closest('[data-photo-btn]');
      if (phBtn) { openPhotoModal(phBtn.getAttribute('data-photo-btn')); return; }

      var detBtn = target.closest('[data-details-toggle]');
      if (detBtn) {
        var dk = detBtn.getAttribute('data-details-toggle');
        state.detailsVisible[dk] = !state.detailsVisible[dk];
        var darea = document.querySelector('[data-details-area="' + dk + '"]');
        if (darea) darea.classList.toggle('visible', !!state.detailsVisible[dk]);
        detBtn.classList.toggle('on', !!state.detailsVisible[dk]);
        scheduleSave();
        return;
      }

      var secToggle = target.closest('[data-section-toggle]');
      if (secToggle) {
        var sn = secToggle.getAttribute('data-section-toggle');
        state.collapsedSections[sn] = !state.collapsedSections[sn];
        var block = secToggle.closest('.section-block');
        if (block) block.classList.toggle('collapsed');
        scheduleSave();
        return;
      }

      var subToggle = target.closest('[data-subsection-toggle]');
      if (subToggle) {
        var ssk = subToggle.getAttribute('data-subsection-toggle');
        state.collapsedSubsections[ssk] = !state.collapsedSubsections[ssk];
        var s2 = findSubsection(ssk);
        if (s2) rerenderSub(s2);
        scheduleSave();
        return;
      }

      var tab = target.closest('.section-tab');
      if (tab) {
        var sNum = tab.getAttribute('data-section');
        state.collapsedSections[state.activeChecklist + ':' + sNum] = false;
        render();
        setTimeout(function () { var el = document.getElementById('section-' + sNum); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
        return;
      }

      var filterBtn = target.closest('.filter-btn');
      if (filterBtn) { state.filter = filterBtn.getAttribute('data-filter'); scheduleSave(); render(); return; }

      var hintBtn = target.closest('[data-info-hint]');
      if (hintBtn) { var fg = hintBtn.closest('.field-group'); if (fg) fg.classList.toggle('hint-open'); return; }
      if (target.closest('#info-hints-toggle')) {
        state.showHints = !state.showHints;
        var eix = document.getElementById('elevator-info'); if (eix) eix.classList.toggle('show-hints', !!state.showHints);
        target.closest('#info-hints-toggle').classList.toggle('on', !!state.showHints);
        scheduleSave();
        return;
      }
      var segBtn = target.closest('[data-info-choice]');
      if (segBtn) {
        if (state.readonlyMode) return;
        var ck = segBtn.getAttribute('data-info-choice'), cv = segBtn.getAttribute('data-value');
        state.elevatorInfo[ck] = (state.elevatorInfo[ck] === cv) ? '' : cv;
        [].forEach.call(segBtn.parentNode.querySelectorAll('.seg-btn'), function (b) { b.classList.toggle('on', b.getAttribute('data-value') === state.elevatorInfo[ck]); });
        var ic2 = document.getElementById('info-count'); if (ic2) ic2.textContent = infoFilledCount();
        scheduleSave();
        return;
      }

      if (target.closest('#elevator-info-toggle')) {
        state.elevatorInfoCollapsed = !state.elevatorInfoCollapsed;
        var ei = document.getElementById('elevator-info'); if (ei) ei.classList.toggle('collapsed');
        scheduleSave();
        return;
      }

      if (target.closest('#btn-outbox')) { flushOutbox(); showToast(t('sending')); return; }
      if (target.closest('#btn-print')) { render(); printing = true; window.print(); printing = false; return; }
      if (target.closest('#btn-save')) { openSaveModal(); return; }
      if (target.closest('#btn-history')) { renderHistoryList(); document.getElementById('history-modal').classList.add('active'); return; }
      if (target.closest('#btn-new')) {
        showConfirm(t('confirmNew'), function () { autoSaveToHistory(); resetState(); render(); showToast(t('newInspection')); });
        return;
      }
      if (target.closest('#btn-exit-readonly')) {
        state.readonlyMode = false; loadState(); setActiveChecklist(state.activeChecklist); photoMap = {}; render();
        loadPhotoMap('current').then(function () { if (!state.readonlyMode) render(); });
        return;
      }
    });

    var modals = document.getElementById('modals');
    modals.addEventListener('click', function (e) {
      var target = e.target;
      var closeModal = target.closest('[data-close-modal]');
      if (closeModal) { document.getElementById(closeModal.getAttribute('data-close-modal')).classList.remove('active'); return; }
      if (target.classList.contains('modal-overlay')) { target.classList.remove('active'); return; }
      if (target.closest('#confirm-yes')) {
        document.getElementById('confirm-modal').classList.remove('active');
        if (confirmCallback) confirmCallback();
        confirmCallback = null;
        return;
      }
      if (target.closest('#confirm-no')) { document.getElementById('confirm-modal').classList.remove('active'); confirmCallback = null; return; }
      if (target.closest('#save-confirm-btn')) {
        var insInput = document.getElementById('save-inspector-input');
        var insName = insInput ? insInput.value.trim() : '';
        if (!insName) { insInput.classList.add('invalid'); insInput.focus(); return; }
        if (insName !== state.elevatorInfo.inspectorName) {
          state.elevatorInfo.inspectorName = insName;
          var infoIns = document.getElementById('info-inspectorName'); if (infoIns) infoIns.value = insName;
        }
        rememberInspector(insName); saveState();
        var nameInput = document.getElementById('save-name-input');
        var name = nameInput ? nameInput.value.trim() : '';
        if (!name) { nameInput.focus(); return; }
        saveCurrentToHistory(name);
        document.getElementById('save-modal').classList.remove('active');
        showToast(t('saved'));
        openSendModal(getHistory()[0], true);
        return;
      }
      if (target.closest('#send-office-btn')) { sendFromModal(sendCtx); return; }
      var pDel = target.closest('[data-photo-del]');
      if (pDel && photoModalKey && !state.readonlyMode) { removePhoto(photoModalKey, parseInt(pDel.getAttribute('data-photo-del'), 10)); return; }
      if (target.closest('#send-setup-toggle')) { toggleSendSetup(); return; }
      if (target.closest('#send-setup-save')) { checkSendSetup(); return; }
      if (target.closest('#send-share-btn')) { shareFromModal(sendCtx); return; }
      var sendBtn = target.closest('[data-send-history]');
      if (sendBtn) {
        var se = getHistory()[parseInt(sendBtn.getAttribute('data-send-history'), 10)];
        if (se) { document.getElementById('history-modal').classList.remove('active'); openSendModal(se, false); }
        return;
      }
      var loadBtn = target.closest('[data-load-history]');
      if (loadBtn) { loadHistoryEntry(parseInt(loadBtn.getAttribute('data-load-history'), 10)); return; }
      var delBtn = target.closest('[data-delete-history]');
      if (delBtn) {
        var idx = parseInt(delBtn.getAttribute('data-delete-history'), 10);
        showConfirm(t('confirmDelete'), function () { deleteHistoryEntry(idx); });
      }
    });

    modals.addEventListener('change', function (e) {
      if (e.target && e.target.id === 'photo-input' && photoModalKey && !state.readonlyMode) {
        var files = e.target.files;
        addPhotos(photoModalKey, files).then(function () { e.target.value = ''; });
      }
    });

    app.addEventListener('input', function (e) {
      var target = e.target;
      if (target.id === 'search-input') {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(function () {
          state.searchQuery = target.value.trim();
          scheduleSave();
          var mainEl = document.getElementById('main-content');
          if (mainEl) mainEl.outerHTML = buildMainContentHtml();
          refreshCounters();
        }, 300);
        return;
      }
      if (target.hasAttribute('data-comment-input') && !state.readonlyMode) {
        var cnum = target.getAttribute('data-comment-input');
        state.itemComments[cnum] = target.value;
        var pc = target.parentNode.querySelector('.print-comment'); if (pc) pc.textContent = target.value;
        var cbtn = document.querySelector('[data-comment-toggle="' + cnum + '"]');
        if (cbtn) cbtn.classList.toggle('has-comment', !!target.value);
        scheduleSave();
        return;
      }
      if (target.dataset && target.dataset.info) {
        state.elevatorInfo[target.dataset.info] = target.value;
        if (target.dataset.info === 'inspectorName') rememberInspector(target.value);
        var ic = document.getElementById('info-count'); if (ic) ic.textContent = infoFilledCount();
        scheduleSave();
      }
    });
  }

  function showConfirm(msg, cb) {
    confirmCallback = cb;
    document.getElementById('confirm-message').textContent = msg;
    document.getElementById('confirm-modal').classList.add('active');
  }

  // ===================== SAVE / HISTORY =====================
  function defaultName() {
    var info = state.elevatorInfo;
    var date = info.inspectionDate || new Date().toISOString().split('T')[0];
    return [L(ACTIVE, 'name'), info.address, info.serialNumber || info.regNumber, date].filter(Boolean).join(' - ');
  }
  function openSaveModal() {
    document.getElementById('save-modal').classList.add('active');
    var ni = document.getElementById('save-name-input');
    ni.value = defaultName();
    var ii = document.getElementById('save-inspector-input');
    ii.value = state.elevatorInfo.inspectorName || rememberedInspector();
    ii.classList.remove('invalid');
    setTimeout(function () { (ii.value ? ni : ii).focus(); }, 100);
  }
  // A history entry keeps only the active department's answers.
  function saveCurrentToHistory(name) {
    var keys = {};
    getAllItems().forEach(function (it) { keys[it.key] = 1; });
    function pick(obj) { var o = {}; Object.keys(obj).forEach(function (k) { if (keys[k] && obj[k]) o[k] = obj[k]; }); return o; }
    var history = getHistory(), hid = Date.now();
    copyPhotos('current', 'h:' + hid, keys);
    history.unshift({
      id: hid,
      name: name,
      checklist: state.activeChecklist,
      date: new Date().toISOString().split('T')[0],
      elevatorInfo: JSON.parse(JSON.stringify(state.elevatorInfo)),
      itemStatuses: pick(state.itemStatuses),
      itemComments: pick(state.itemComments)
    });
    setHistory(history);
  }
  function autoSaveToHistory() {
    CHECKLISTS.forEach(function (cl) {
      if (itemsOf(cl).some(function (i) { return state.itemStatuses[i.key] || state.itemComments[i.key]; })) {
        var prev = state.activeChecklist;
        setActiveChecklist(cl.id);
        saveCurrentToHistory(defaultName());
        setActiveChecklist(prev);
      }
    });
  }
  function loadHistoryEntry(idx) {
    var history = getHistory();
    if (idx >= history.length) return;
    var entry = history[idx];
    saveState();
    state.readonlyMode = true;
    state.itemStatuses = entry.itemStatuses || {};
    state.itemComments = entry.itemComments || {};
    state.elevatorInfo = entry.elevatorInfo || {};
    state.commentVisible = {};
    state.collapsedSections = {};
    state.collapsedSubsections = {};
    setActiveChecklist(entry.checklist || CHECKLISTS[0].id);
    document.getElementById('history-modal').classList.remove('active');
    photoMap = {};
    render();
    loadPhotoMap('h:' + entry.id).then(function () { if (state.readonlyMode) render(); });
    window.scrollTo(0, 0);
    showToast(t('loaded'));
  }
  function deleteHistoryEntry(idx) {
    var history = getHistory();
    if (history[idx] && history[idx].id) deletePhotos('h:' + history[idx].id);
    history.splice(idx, 1);
    setHistory(history);
    renderHistoryList();
    showToast(t('deleted'));
  }
  function renderHistoryList() {
    var container = document.getElementById('history-list-container');
    var history = getHistory();
    if (!history.length) { container.innerHTML = '<div class="empty-history">' + t('emptyHistory') + '</div>'; return; }
    var html = '<div class="history-list">';
    history.forEach(function (entry, idx) {
      var cl = findChecklist(entry.checklist) || CHECKLISTS[0];
      var st = getStats(itemsOf(cl), entry.itemStatuses || {});
      html += '<div class="history-item"><div class="history-info">' +
        '<h3>' + escapeHtml(entry.name || '') + '</h3>' +
        '<p><span class="hist-dept">' + escapeHtml(L(cl, 'name')) + '</span> ' + (entry.date || '') + ' | ' +
          st.compliant + ' ' + t('compliantShort') + ', ' + st.noncompliant + ' ' + t('noncompliantShort') + ', ' + st.na + ' ' + t('naShort') +
          ' | ' + st.done + '/' + st.total + (entry.sentAt ? ' | <span class="hist-sent">&#10003; ' + t('sentMark') + '</span>' : '') + '</p>' +
        '</div><div class="history-actions">' +
        '<button class="btn-load" data-load-history="' + idx + '">' + t('load') + '</button>' +
        '<button class="btn-send" data-send-history="' + idx + '">PDF</button>' +
        '<button class="btn-delete" data-delete-history="' + idx + '">' + t('delete') + '</button>' +
        '</div></div>';
    });
    container.innerHTML = html + '</div>';
  }
  function resetState() {
    state.itemStatuses = {};
    state.itemComments = {};
    state.commentVisible = {};
    state.detailsVisible = {};
    state.elevatorInfo = { inspectionDate: new Date().toISOString().split('T')[0], inspectorName: rememberedInspector() };
    deletePhotos('current'); photoMap = {};
    state.collapsedSections = {};
    state.collapsedSubsections = {};
    state.filter = 'all';
    state.searchQuery = '';
    state.readonlyMode = false;
    state.scrollPosition = 0;
    setActiveChecklist(state.activeChecklist);
    saveState();
  }

  // ===================== PDF ACT + SEND TO OFFICE =====================
  // The act is built as a real PDF (pdfmake, loaded on first use from vendor/, cached for offline).
  // The office server (server/office-server.js on the office PC) receives every saved inspection right after
  // saving: POST <server>/upload, header X-Office-Key, multipart file/filename/caption/app/uid.
  // Without internet the PDF waits in an IndexedDB outbox and goes out by itself when the connection is back.
  // Server address: config.js (SEND_CONFIG.endpoint) or entered on the tablet; the password is entered on the
  // tablet only and kept in its localStorage (never in the repo). The share sheet stays as a manual fallback.
  var SEND_DEFAULTS = (typeof SEND_CONFIG !== 'undefined' && SEND_CONFIG) || {};
  var SEND_KEY = CFG.storagePrefix + '_send';
  function sendSettings() {
    var o = {}; try { o = JSON.parse(localStorage.getItem(SEND_KEY)) || {}; } catch (e) { /* */ }
    return { endpoint: String(o.endpoint || SEND_DEFAULTS.endpoint || '').trim().replace(/\/+$/, ''), key: String(o.key || '') };
  }
  function saveSendSettings(endpoint, key) {
    try { localStorage.setItem(SEND_KEY, JSON.stringify({ endpoint: String(endpoint || '').trim().replace(/\/+$/, ''), key: String(key || '') })); } catch (e) { /* */ }
  }
  function validEndpoint(u) { return /^(https:\/\/[^\s\/]+|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)(\/[^\s]*)?$/.test(u); }
  function sendEnabled() { return validEndpoint(sendSettings().endpoint); }
  function sendReady() { var c = sendSettings(); return validEndpoint(c.endpoint) && !!c.key; }
  function newUid() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10); }

  var pdfLibPromise = null;
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = function () { s.remove(); rej(new Error('load ' + src)); };
      document.head.appendChild(s);
    });
  }
  function loadPdfLib() {
    if (window.pdfMake && window.pdfMake.vfs && window.pdfMake.vfs['Roboto-Regular.ttf']) return Promise.resolve(window.pdfMake);
    if (!pdfLibPromise) {
      pdfLibPromise = loadScript('vendor/pdfmake.min.js')
        .then(function () { return loadScript('vendor/vfs_fonts.js'); })
        .then(function () { return window.pdfMake; })
        .catch(function (e) { pdfLibPromise = null; throw e; });
    }
    return pdfLibPromise;
  }

  // Roboto has no arrows / ballot boxes; keep the text printable.
  function pdfText(v) { return String(v == null ? '' : v).replace(/→/g, '->').replace(/☐/g, '[ ]'); }
  function fmtDate(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v); return m ? m[3] + '.' + m[2] + '.' + m[1] : v; }
  function fmtStamp(d) {
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  var SEV_FILL = { blue: '#2f6fd6', yellow: '#f2c200', red: '#d62f2f' };

  function entryInfoVal(info, f) {
    var v = info[f.k]; v = v == null ? '' : String(v).trim();
    if (f.type === 'choice' && state.lang === 'ru' && f.ru && f.ru.options) {
      var i = f.options.indexOf(v); if (i >= 0 && f.ru.options[i]) v = f.ru.options[i];
    }
    return pdfText(fmtDate(v));
  }

  // entry: { name, checklist, elevatorInfo, itemStatuses, itemComments } — a history entry or a snapshot.
  function buildActDoc(entry, photos) {
    photos = photos || {};
    var cl = findChecklist(entry.checklist) || CHECKLISTS[0];
    var st = entry.itemStatuses || {}, cm = entry.itemComments || {}, info = entry.elevatorInfo || {};
    var content = [];
    content.push({ text: t('printTitle'), style: 'h1' });
    content.push({ text: pdfText(L(cl, 'title')), style: 'clTitle' });

    // Result at a glance: big numbers + inspector / lift / date line
    var o = getStats(itemsOf(cl), st);
    function box(num, label, color, fill) {
      return { stack: [{ text: String(num), fontSize: 18, bold: true, color: color, alignment: 'center' },
        { text: label, fontSize: 7.5, color: '#444', alignment: 'center', margin: [0, 1, 0, 0] }], fillColor: fill, margin: [0, 5, 0, 5] };
    }
    var head = [entryInfoVal(info, { k: 'inspectorName' }), entryInfoVal(info, { k: 'address' }),
      [info.liftId, info.serialNumber || info.regNumber].filter(Boolean).map(pdfText).join(' / '), entryInfoVal(info, { k: 'inspectionDate' })].filter(Boolean);
    content.push({ table: { widths: ['*', '*', '*', '*', '*'], body: [
      [{ text: t('summaryBox') + (head.length ? ':  ' + head.join('  ·  ') : ''), colSpan: 5, bold: true, fontSize: 9, fillColor: '#f2f4f7', margin: [2, 3, 2, 3] }, {}, {}, {}, {}],
      [box(o.total, t('totalItems'), '#111', null), box(o.compliant, t('compliant'), '#15803d', '#ecfdf3'),
        box(o.noncompliant, t('noncompliant'), '#c81e1e', o.noncompliant ? '#fdecec' : null),
        box(o.na, t('na'), '#555', null), box(o.unchecked, t('unchecked'), o.unchecked ? '#b45309' : '#555', o.unchecked ? '#fff7e6' : null)]
    ] }, layout: thinLayout(), margin: [0, 0, 0, 6] });
    if (o.noncompliant) {
      content.push({ text: t('noncompliant') + ': ' + o.noncompliant + ' / ' + o.total, color: '#c81e1e', bold: true, fontSize: 9, margin: [0, 0, 0, 8] });
    } else if (o.done) {
      content.push({ text: t('allOk'), color: '#15803d', bold: true, fontSize: 9, margin: [0, 0, 0, 8] });
    }

    // Report form (same layout as the printed act)
    var cols = INFO_GROUPS[0].fields.length, body = [], widths = [], i;
    for (i = 0; i < cols; i++) widths.push('*');
    function padRow(row) { while (row.length < cols) row.push({}); return row; }
    INFO_GROUPS.forEach(function (g, gi) {
      body.push(padRow([{ text: L(g, 'title'), colSpan: cols, style: 'grpTitle' }]));
      if (gi === 0) {
        body.push(g.fields.map(function (f) { return { text: L(f, 'label'), style: 'lab' }; }));
        body.push(g.fields.map(function (f) { return { text: entryInfoVal(info, f) || ' ', style: 'val' }; }));
      } else {
        g.fields.forEach(function (f) {
          body.push(padRow([{ text: L(f, 'label'), colSpan: 2, style: 'lab' }, {},
            { text: entryInfoVal(info, f) || ' ', colSpan: cols - 2, style: 'val' }]));
        });
      }
    });
    content.push({ table: { widths: widths, body: body, dontBreakRows: true }, layout: thinLayout(), margin: [0, 0, 0, 10] });

    // Summary
    content.push({ text: t('printSummary'), style: 'h2' });
    content.push({ text: t('totalItems') + ': ' + o.total + '  |  ' + t('compliant') + ': ' + o.compliant + '  |  ' +
      t('noncompliant') + ': ' + o.noncompliant + '  |  ' + t('na') + ': ' + o.na + '  |  ' + t('unchecked') + ': ' + o.unchecked +
      '  |  ' + t('passRate') + ': ' + o.pct + '%', margin: [0, 0, 0, 6] });
    var sBody = [[t('stage'), t('totalItems'), t('compliantShort'), t('noncompliantShort'), t('naShort'), t('uncheckedShort'), '%']
      .map(function (h) { return { text: h, style: 'th' }; })];
    cl.data.forEach(function (sec) {
      var s = getStats(sectionItems(sec), st);
      sBody.push([{ text: sec.num + '. ' + pdfText(L(sec, 'title')) }, { text: String(s.total), alignment: 'center' },
        { text: String(s.compliant), alignment: 'center', color: '#15803d', bold: true },
        { text: String(s.noncompliant), alignment: 'center', color: '#c81e1e', bold: true },
        { text: String(s.na), alignment: 'center' }, { text: String(s.unchecked), alignment: 'center' },
        { text: s.pct + '%', alignment: 'center' }]);
    });
    content.push({ table: { headerRows: 1, widths: ['*', 40, 34, 40, 38, 40, 30], body: sBody }, layout: thinLayout(), margin: [0, 0, 0, 10] });

    // Non-compliant items with the inspector's notes
    var fBody = [];
    cl.data.forEach(function (sec) {
      sec.subsections.forEach(function (ss) {
        ss.items.forEach(function (it) {
          if (st[it.key] !== 'noncompliant') return;
          fBody.push([{ text: pdfText(it.num), color: '#c81e1e', bold: true }, { text: pdfText(it.band), color: '#c81e1e' },
            SEV_FILL[it.color] ? { text: '', fillColor: SEV_FILL[it.color] } : { text: '' },
            { stack: [{ text: pdfText(L(it, 'text')), color: '#7f1d1d' },
              { text: stageLabel(sec.num) + ' / ' + ss.num + '. ' + pdfText(L(ss, 'title')), style: 'sub' }] },
            { text: pdfText(cm[it.key] || ''), bold: !!cm[it.key] }]);
          if (photos[it.key]) fBody.push([{ colSpan: 5, stack: [{ text: t('photosPdf') + ' — ' + pdfText(it.num), fontSize: 7, color: '#666', margin: [0, 0, 0, 2] }, pdfPhotoRow(photos[it.key])] }, {}, {}, {}, {}]);
        });
      });
    });
    if (fBody.length) {
      // The heading is the table's first header row, so it can never be left alone at the bottom of a page.
      fBody.unshift(['№', t('band'), '', t('workList'), t('comment')].map(function (h) { return { text: h, style: 'th' }; }));
      fBody.unshift([{ text: t('ncList') + ' (' + o.noncompliant + ')', style: 'h2', color: '#c81e1e', colSpan: 5, border: [false, false, false, true], margin: [-4, 0, 0, 0] }, {}, {}, {}, {}]);
      content.push({ table: { headerRows: 2, keepWithHeaderRows: 1, widths: [34, 42, 8, '*', 140], body: fBody, dontBreakRows: true }, layout: thinLayout(), margin: [0, 0, 0, 10] });
    }

    // Photos attached to items that are not marked non-compliant
    var other = [];
    cl.data.forEach(function (sec) { sec.subsections.forEach(function (ss) { ss.items.forEach(function (it) {
      if (photos[it.key] && st[it.key] !== 'noncompliant') other.push({ text: pdfText(it.num) + '  ' + pdfText(L(it, 'text')), photos: photos[it.key] });
    }); }); });
    if (other.length) {
      content.push({ text: t('otherPhotos'), style: 'h2' });
      other.forEach(function (o) { content.push({ text: o.text, fontSize: 8, margin: [0, 4, 0, 2] }); content.push(pdfPhotoRow(o.photos)); });
    }
    if (photos._skipped) content.push({ text: t('photosSkipped') + ' ' + photos._skipped, fontSize: 8, color: '#b45309', margin: [0, 6, 0, 0] });

    content.push({ text: t('printSign'), margin: [0, 24, 0, 0], preserveLeadingSpaces: true });

    var stamp = fmtStamp(new Date());
    var footerName = pdfText(entry.name || '');
    return {
      pageSize: 'A4',
      pageMargins: [28, 28, 28, 34],
      info: { title: footerName || t('printTitle'), creator: liftName() + ' — ' + t('appTitle') },
      defaultStyle: { font: 'Roboto', fontSize: 8.5, lineHeight: 1.15 },
      styles: {
        h1: { fontSize: 14, bold: true, alignment: 'center', margin: [0, 0, 0, 4] },
        clTitle: { fontSize: 9.5, bold: true, alignment: 'center', margin: [0, 0, 0, 10] },
        h2: { fontSize: 11, bold: true, margin: [0, 4, 0, 4] },
        grpTitle: { bold: true, fillColor: '#e8e8e8', alignment: 'center' },
        lab: { color: '#444', fontSize: 7.5 },
        val: { bold: true },
        th: { bold: true, fillColor: '#eeeeee', alignment: 'center', fontSize: 8 },
        sub: { fontSize: 7, color: '#666', margin: [0, 2, 0, 0] }
      },
      content: content,
      footer: function (page, pages) {
        return { columns: [
          { text: t('createdAt') + ': ' + stamp + (footerName ? '  ·  ' + footerName : ''), fontSize: 7, color: '#666' },
          { text: t('page') + ' ' + page + ' / ' + pages, fontSize: 7, color: '#666', alignment: 'right', width: 60 }
        ], margin: [28, 10, 28, 0] };
      }
    };
  }
  function thinLayout() {
    return { hLineWidth: function () { return 0.5; }, vLineWidth: function () { return 0.5; },
      hLineColor: function () { return '#555'; }, vLineColor: function () { return '#555'; },
      paddingLeft: function () { return 4; }, paddingRight: function () { return 4; },
      paddingTop: function () { return 2.5; }, paddingBottom: function () { return 2.5; } };
  }
  function makePdfBlob(entry) {
    return Promise.all([loadPdfLib(), photosForPdf(entry).catch(function () { return {}; })]).then(function (r) {
      var pdfMake = r[0], photos = r[1];
      return new Promise(function (res, rej) {
        try { pdfMake.createPdf(buildActDoc(entry, photos)).getBlob(function (b) { res(b); }); } catch (e) { rej(e); }
      });
    });
  }
  function pdfFileName(entry) {
    var n = String(entry.name || defaultName()).replace(/[\\\/:*?"<>|\r\n]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 110);
    return (n || 'checklist') + '.pdf';
  }
  function sendCaption(entry) {
    var cl = findChecklist(entry.checklist) || CHECKLISTS[0], info = entry.elevatorInfo || {};
    var s = getStats(itemsOf(cl), entry.itemStatuses || {});
    var lines = [liftName() + ' — ' + L(cl, 'name')];
    if (info.address) lines.push(info.address);
    var ids = [info.liftId, info.serialNumber || info.regNumber].filter(Boolean).join(' / ');
    if (ids) lines.push(ids);
    if (info.inspectorName) lines.push(t('printSign').split(':')[0] + ': ' + info.inspectorName);
    lines.push(fmtDate(info.inspectionDate || entry.date || ''));
    lines.push(t('compliantShort') + ' ' + s.compliant + ' · ' + t('noncompliantShort') + ' ' + s.noncompliant + ' · ' + t('naShort') + ' ' + s.na + ' · ' + s.done + '/' + s.total);
    return lines.filter(Boolean).join('\n').slice(0, 1000);
  }

  // Structured data for the office inbox: who, which lift, which inspection, and the result.
  function sendMeta(entry) {
    var cl = findChecklist(entry.checklist) || CHECKLISTS[0], info = entry.elevatorInfo || {};
    var s = getStats(itemsOf(cl), entry.itemStatuses || {});
    return JSON.stringify({ v: 1, entryId: entry.id || null, kind: CFG.kind || '', checklist: cl.id,
      type: /^davriy/.test(cl.id) ? 'davriy' : 'dastlabki', typeName: L(cl, 'name'),
      inspector: info.inspectorName || '', address: info.address || '', liftId: info.liftId || '',
      serial: info.serialNumber || info.regNumber || '', reportNo: info.reportNo || '',
      date: info.inspectionDate || entry.date || '', lang: state.lang,
      total: s.total, compliant: s.compliant, noncompliant: s.noncompliant, na: s.na, unchecked: s.unchecked });
  }

  // ---------- Outbox (IndexedDB): jobs survive closing the app and no internet ----------
  var OUTBOX_DB = CFG.storagePrefix + '_outbox';
  var outboxCount = 0, flushing = false, dbPromise = null;
  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error('no idb')); return; }
      var rq = indexedDB.open(OUTBOX_DB, 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('jobs', { keyPath: 'id', autoIncrement: true }); };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error); };
    }).catch(function (e) { dbPromise = null; throw e; });
    return dbPromise;
  }
  function idb(mode, fn) {
    return openDb().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('jobs', mode), store = tx.objectStore('jobs'), out;
        var r = fn(store); if (r) r.onsuccess = function () { out = r.result; };
        tx.oncomplete = function () { res(out); };
        tx.onerror = tx.onabort = function () { rej(tx.error); };
      });
    });
  }
  function refreshOutboxCount() {
    return idb('readonly', function (s) { return s.count(); }).then(function (n) { outboxCount = n || 0; updateOutboxBadge(); return outboxCount; })
      .catch(function () { return outboxCount; });
  }
  function updateOutboxBadge() {
    var b = document.getElementById('btn-outbox');
    if (!b) return;
    b.style.display = outboxCount > 0 ? '' : 'none';
    b.textContent = '⏳ ' + t('outbox') + ': ' + outboxCount;
  }
  // Jobs keep the PDF as an ArrayBuffer: plain bytes survive IndexedDB everywhere (Blobs did not in older iOS).
  function blobToBuffer(blob) {
    if (blob.arrayBuffer) return blob.arrayBuffer();
    return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.onerror = function () { rej(fr.error); }; fr.readAsArrayBuffer(blob); });
  }
  function postJob(job) {
    return Promise.resolve().then(function () { return postJobNow(job); });
  }
  function postPhotoNow(job, c) {
    var fd = new FormData();
    fd.append('file', new Blob([job.data], { type: job.type || 'image/jpeg' }), job.filename || 'photo.jpg');
    ['uid', 'parentUid', 'entryId', 'itemKey', 'itemNum', 'itemText', 'takenAt'].forEach(function (k) { if (job[k] != null) fd.append(k, String(job[k])); });
    fd.append('app', CFG.kind || '');
    return fetch(c.endpoint + '/upload-photo', { method: 'POST', body: fd, headers: { 'X-Office-Key': c.key } }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok) { var e = new Error((j && j.error) || ('HTTP ' + r.status)); e.auth = r.status === 401; throw e; }
        return j;
      });
    });
  }
  function postJobNow(job) {
    var c = sendSettings();
    if (!validEndpoint(c.endpoint) || !c.key) { var ne = new Error('auth'); ne.auth = true; return Promise.reject(ne); }
    if (job.kind === 'photo') return postPhotoNow(job, c);
    var fd = new FormData();
    fd.append('file', new Blob([job.data], { type: 'application/pdf' }), job.filename);
    fd.append('filename', job.filename);
    fd.append('caption', job.caption || '');
    fd.append('app', CFG.kind || '');
    fd.append('uid', job.uid || '');
    if (job.meta) fd.append('meta', job.meta);
    return fetch(c.endpoint + '/upload', { method: 'POST', body: fd, headers: { 'X-Office-Key': c.key } }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok) { var e = new Error((j && j.error) || ('HTTP ' + r.status)); e.auth = r.status === 401; throw e; }
        return j;
      });
    });
  }
  function markSent(entryId) {
    if (!entryId) return;
    var h = getHistory(), changed = false;
    h.forEach(function (e) { if (e.id === entryId) { e.sentAt = new Date().toISOString(); changed = true; } });
    if (changed) { setHistory(h); var hm = document.getElementById('history-modal'); if (hm && hm.classList.contains('active')) renderHistoryList(); }
  }
  // One job at a time per id, so a background retry never sends the same act twice.
  var inFlight = {}, lastAuthError = false;
  function sendJob(job) {
    if (inFlight[job.id]) return inFlight[job.id];
    var p = postJob(job).then(function () {
      if (job.kind !== 'photo') markSent(job.entryId);
      return idb('readwrite', function (s) { return s.delete(job.id); }).then(function () { return true; });
    }, function (err) {
      lastAuthError = !!(err && err.auth);
      job.tries = (job.tries || 0) + 1; job.lastError = String(err && err.message || err);
      return idb('readwrite', function (s) { return s.put(job); }).then(function () { return false; }, function () { return false; });
    });
    inFlight[job.id] = p;
    p.then(function () { delete inFlight[job.id]; refreshOutboxCount(); });
    return p;
  }
  // Sends queued jobs oldest first. Stops at the first failure and tries again later.
  function flushOutbox() {
    if (flushing || !sendEnabled()) return Promise.resolve();
    if (navigator.onLine === false) return refreshOutboxCount();
    flushing = true;
    return idb('readonly', function (s) { return s.getAll(); }).then(function (jobs) {
      jobs = (jobs || []).filter(function (j) { return !inFlight[j.id]; });
      var sent = 0;
      function next(i) {
        if (i >= jobs.length) return sent;
        return sendJob(jobs[i]).then(function (ok) { if (!ok) return sent; if (jobs[i].kind !== 'photo') sent++; return next(i + 1); });
      }
      return next(0);
    }).then(function (sent) {
      flushing = false;
      if (sent) showToast(t('sentOk') + (sent > 1 ? ' (' + sent + ')' : ''));
      return refreshOutboxCount();
    }, function () { flushing = false; return refreshOutboxCount(); });
  }
  // Queue first (so nothing is lost if the app is closed), then try to send right away.
  // Resolves to 'sent' | 'queued' | 'failed'.
  function queueAndSend(entry, blob) {
    return blobToBuffer(blob).then(function (data) { return queueAndSendData(entry, data); });
  }
  // Original photos follow the PDF as separate jobs in the same outbox (so they also wait for the internet).
  function photoJobs(entry, parentUid) {
    var owner = entry.id ? 'h:' + entry.id : 'current', cl = findChecklist(entry.checklist) || CHECKLISTS[0], byKey = {};
    itemsOf(cl).forEach(function (it) { byKey[it.key] = it; });
    return photoChain.then(function () { return photosOf(owner); }).then(function (list) {
      return list.filter(function (p) { return byKey[p.itemKey]; }).map(function (p) {
        var it = byKey[p.itemKey], ext = /png/.test(p.origType || '') ? '.png' : /heic|heif/.test(p.origType || '') ? '.heic' : '.jpg';
        return { kind: 'photo', data: p.orig || p.data, type: p.orig ? (p.origType || 'image/jpeg') : 'image/jpeg', uid: p.uid || newUid(),
          parentUid: parentUid, entryId: entry.id || null, itemKey: p.itemKey, itemNum: it.num, itemText: String(L(it, 'text') || '').slice(0, 300),
          takenAt: p.takenAt || '', filename: String(it.num).replace(/[^\w.-]+/g, '_') + ext, createdAt: new Date().toISOString(), tries: 0 };
      });
    }).catch(function () { return []; });
  }
  function queueAndSendData(entry, data) {
    var job = { data: data, uid: newUid(), meta: sendMeta(entry), filename: pdfFileName(entry), caption: sendCaption(entry), entryId: entry.id || null, createdAt: new Date().toISOString(), tries: 0 };
    return photoJobs(entry, job.uid).then(function (pj) {
      return idb('readwrite', function (s) { var r = s.add(job); pj.forEach(function (x) { s.add(x); }); return r; });
    }).then(function (id) {
      job.id = id;
      refreshOutboxCount();
      if (navigator.onLine === false) return 'queued';
      return sendJob(job).then(function (ok) {
        if (ok) flushOutbox();
        return ok ? 'sent' : (lastAuthError ? 'auth' : navigator.onLine === false ? 'queued' : 'failed');
      });
    }, function () {
      // No IndexedDB (e.g. private mode): send directly, without a queue.
      return postJob(job).then(function () { markSent(job.entryId); return 'sent'; }, function (e) { return e && e.auth ? 'auth' : 'failed'; });
    });
  }
  function setupOutbox() {
    refreshOutboxCount().then(function () { flushOutbox(); });
    window.addEventListener('online', function () { flushOutbox(); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') flushOutbox(); });
    setInterval(function () { if (outboxCount > 0) flushOutbox(); }, 60000);
  }

  // ---------- Send modal ----------
  var sendCtx = null; // { entry, blob, file }
  function setSendStatus(msg, kind) {
    var el = document.getElementById('send-status');
    if (el) { el.textContent = msg; el.className = 'send-status' + (kind ? ' ' + kind : ''); }
  }
  function setSendButtons(ready) {
    var sh = document.getElementById('send-share-btn'); if (sh) sh.disabled = !ready;
    var of = document.getElementById('send-office-btn'); if (of) { of.disabled = !ready; of.style.display = sendEnabled() ? '' : 'none'; }
  }
  // Office server settings inside the send modal: address + password, with a connection check.
  function toggleSendSetup(open) {
    var box = document.getElementById('send-setup'); if (!box) return;
    if (open === undefined) open = !box.classList.contains('open');
    box.classList.toggle('open', open);
    if (open) { var c = sendSettings(); document.getElementById('send-ep-input').value = c.endpoint; document.getElementById('send-key-input').value = c.key; }
  }
  function checkSendSetup() {
    var ep = document.getElementById('send-ep-input').value.trim().replace(/\/+$/, '');
    var key = document.getElementById('send-key-input').value;
    var out = document.getElementById('send-setup-result');
    if (!validEndpoint(ep)) { out.textContent = t('badAddress'); out.className = 'send-setup-result err'; return; }
    saveSendSettings(ep, key);
    setSendButtons(!!(sendCtx && sendCtx.blob));
    out.textContent = t('checking'); out.className = 'send-setup-result';
    fetch(ep + '/ping', { headers: { 'X-Office-Key': key } }).then(function (r) {
      if (r.ok) { out.textContent = '✓ ' + t('connOk'); out.className = 'send-setup-result ok'; flushOutbox(); }
      else if (r.status === 401) { out.textContent = t('wrongKey'); out.className = 'send-setup-result err'; }
      else { out.textContent = t('connFail') + ' (HTTP ' + r.status + ')'; out.className = 'send-setup-result err'; }
    }, function () { out.textContent = t('connFail'); out.className = 'send-setup-result err'; });
  }
  // auto=true: right after saving — send to the office without another tap.
  function openSendModal(entry, auto) {
    var my = sendCtx = { entry: entry, blob: null, file: null };
    document.getElementById('send-modal').classList.add('active');
    document.getElementById('send-entry-name').textContent = entry.name || '';
    document.getElementById('send-hint').textContent = sendEnabled() ? t('shareHint') : t('noSendCfg') + ' ' + t('shareHint');
    setSendButtons(false);
    toggleSendSetup(!sendReady());
    setSendStatus(t('pdfPreparing'));
    makePdfBlob(entry).then(function (blob) {
      if (sendCtx !== my) return;
      my.blob = blob;
      try { my.file = new File([blob], pdfFileName(entry), { type: 'application/pdf' }); } catch (e) { my.file = null; }
      setSendButtons(true);
      if (auto && sendEnabled()) return sendFromModal(my);
      setSendStatus(t('pdfReady'), 'ok');
    }).catch(function () { if (sendCtx === my) setSendStatus(t('pdfError'), 'err'); });
  }
  function sendFromModal(ctx) {
    if (!ctx || !ctx.blob) return;
    var of = document.getElementById('send-office-btn'); if (of) of.disabled = true;
    setSendStatus(t('sending'));
    return queueAndSend(ctx.entry, ctx.blob).then(function (res) {
      if (of) of.disabled = false;
      if (sendCtx !== ctx) { showToast(res === 'sent' ? t('sentOk') : res === 'auth' ? t('needSetup') : t('queued')); return; }
      if (res === 'sent') setSendStatus('✓ ' + t('sentOk'), 'ok');
      else if (res === 'queued') setSendStatus(t('queued'), 'warn');
      else if (res === 'auth') { setSendStatus(t('needSetup'), 'warn'); toggleSendSetup(true); }
      else setSendStatus(t('sendFailed'), 'warn');
    });
  }
  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  // Share sheet (Telegram / mail / AirDrop / Print) — must run straight from the tap, so the file is made beforehand.
  function shareFromModal(ctx) {
    if (!ctx || !ctx.blob) return;
    var name = pdfFileName(ctx.entry);
    if (ctx.file && navigator.canShare && navigator.share && navigator.canShare({ files: [ctx.file] })) {
      navigator.share({ files: [ctx.file], title: name }).catch(function (e) {
        if (!e || e.name !== 'AbortError') downloadBlob(ctx.blob, name);
      });
    } else downloadBlob(ctx.blob, name);
  }
  function currentSnapshot() {
    var keys = {};
    getAllItems().forEach(function (it) { keys[it.key] = 1; });
    function pick(obj) { var o = {}; Object.keys(obj).forEach(function (k) { if (keys[k] && obj[k]) o[k] = obj[k]; }); return o; }
    return { name: defaultName(), checklist: state.activeChecklist, date: new Date().toISOString().split('T')[0],
      elevatorInfo: JSON.parse(JSON.stringify(state.elevatorInfo)), itemStatuses: pick(state.itemStatuses), itemComments: pick(state.itemComments) };
  }

  // ===================== UI SIZE / TABLET CONTROLS =====================
  var uiPrefs = { scale: 1, stickyHeader: true };
  var UI_TXTS = {
    uz: { title: 'Интерфейс ўлчами', reset: 'Қайта', pinOff: 'Сарлавҳа маҳкамланмаган', pinOn: 'Сарлавҳа маҳкамланган' },
    ru: { title: 'Размер интерфейса', reset: 'Сброс', pinOff: 'Шапка не закреплена', pinOn: 'Шапка закреплена' }
  };
  function loadUiPrefs() {
    try {
      var p = JSON.parse(localStorage.getItem(UI_KEY));
      if (p && typeof p.scale === 'number') uiPrefs.scale = Math.min(1.8, Math.max(0.6, p.scale));
      if (p && typeof p.stickyHeader === 'boolean') uiPrefs.stickyHeader = p.stickyHeader;
    } catch (e) { /* */ }
  }
  function saveUiPrefs() { try { localStorage.setItem(UI_KEY, JSON.stringify(uiPrefs)); } catch (e) { /* */ } }
  // The header is position:fixed; a spacer keeps the room for its full size, so shrinking it
  // never moves the page content (otherwise scrolling would jump and the header would flicker).
  function updateStickyTop() {
    var h = document.getElementById('app-header');
    var sp = document.getElementById('header-spacer');
    if (!h) return;
    if (sp && !headerCompact) sp.style.height = h.offsetHeight + 'px';
    document.documentElement.style.setProperty('--sticky-top', (uiPrefs.stickyHeader ? h.offsetHeight : 0) + 'px');
  }
  function applyUiPrefs() {
    var root = document.documentElement;
    root.style.setProperty('--ui-scale', uiPrefs.scale);
    root.classList.toggle('header-free', !uiPrefs.stickyHeader);
    updateStickyTop();
  }
  function setUiScale(v) {
    uiPrefs.scale = Math.round(Math.min(1.8, Math.max(0.6, v)) * 100) / 100;
    saveUiPrefs(); applyUiPrefs(); setTimeout(updateStickyTop, 50); refreshUiPanel();
  }
  function refreshUiPanel() {
    var UI_TXT = UI_TXTS[state.lang] || UI_TXTS.uz;
    var p = document.getElementById('ui-panel');
    if (!p) return;
    p.querySelector('.ui-title-text').textContent = UI_TXT.title;
    p.querySelector('.ui-val').textContent = Math.round(uiPrefs.scale * 100) + '%';
    p.querySelector('input[type=range]').value = Math.round(uiPrefs.scale * 100);
    p.querySelector('[data-ui-reset]').textContent = UI_TXT.reset;
    var tg = p.querySelector('[data-ui-pin]');
    tg.textContent = uiPrefs.stickyHeader ? UI_TXT.pinOn : UI_TXT.pinOff;
    tg.classList.toggle('on', uiPrefs.stickyHeader);
    [].forEach.call(p.querySelectorAll('[data-ui-preset]'), function (b) {
      b.classList.toggle('on', Math.abs(parseFloat(b.getAttribute('data-ui-preset')) - uiPrefs.scale) < 0.001);
    });
  }
  // Header shrinks while scrolling down (only department switch + stage tabs stay),
  // and comes back in full as soon as the user scrolls up or reaches the top.
  var headerRO = null;
  function observeHeader() {
    var h = document.getElementById('app-header');
    if (headerRO && h) { headerRO.disconnect(); headerRO.observe(h); }
  }
  // Compact header: while scrolling down only the department switch + stage tabs stay.
  // It comes back in full when scrolling up, at the top of the page, or when the user
  // taps / pulls down the handle under the compact header.
  var hdr = { lastY: 0, lockUntil: 0, manualAt: -1 };
  function setHeaderCompact(c) {
    if (!uiPrefs.stickyHeader) c = false;
    if (c === headerCompact) return;
    hdr.lockUntil = Date.now() + 250;
    headerCompact = c;
    var h = document.getElementById('app-header');
    if (h) h.classList.toggle('compact', c);
    updateStickyTop();
    requestAnimationFrame(updateStickyTop);
  }
  function expandHeaderManually() {
    hdr.manualAt = window.scrollY;   // stays open until the user scrolls down a bit more
    hdr.lastY = window.scrollY;
    setHeaderCompact(false);
  }

  function setupCompactHeader() {
    var ticking = false;
    hdr.lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var y = window.scrollY, dy = y - hdr.lastY;
        updateToTop(y);
        if (y < 60) { hdr.lockUntil = 0; hdr.manualAt = -1; setHeaderCompact(false); hdr.lastY = y; return; }
        if (Date.now() < hdr.lockUntil) { hdr.lastY = y; return; }
        var ae = document.activeElement;
        if (ae && ae.id === 'search-input') { hdr.lastY = y; return; }
        if (hdr.manualAt >= 0) {
          if (Math.abs(y - hdr.manualAt) < 150) return;
          hdr.manualAt = -1; hdr.lastY = y;
        }
        if (dy > 12) setHeaderCompact(true);
        else if (dy < -40) setHeaderCompact(false);
        if (Math.abs(dy) > 12) hdr.lastY = y;
      });
    }, { passive: true });
    if (window.ResizeObserver) headerRO = new ResizeObserver(function () { updateStickyTop(); });
    observeHeader();

    // Tap or pull down on the handle (or on the empty part of the compact header) → full header.
    var startY = null;
    document.addEventListener('pointerdown', function (e) {
      var h = e.target.closest && e.target.closest('#app-header');
      if (!h || !headerCompact) return;
      if (e.target.closest('.header-handle')) { startY = e.clientY; return; }
      if (!e.target.closest('button, input, a')) startY = e.clientY;
    });
    document.addEventListener('pointermove', function (e) {
      if (startY === null) return;
      if (e.clientY - startY > 25) { startY = null; expandHeaderManually(); }
    });
    document.addEventListener('pointerup', function (e) {
      if (startY === null) return;
      var tap = Math.abs(e.clientY - startY) < 6 && e.target.closest && e.target.closest('.header-handle');
      startY = null;
      if (tap) expandHeaderManually();
    });
    document.addEventListener('pointercancel', function () { startY = null; });

    // "Back to top" button
    var tt = document.createElement('button');
    tt.id = 'to-top'; tt.type = 'button';
    tt.innerHTML = '&#8593;';
    tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(tt);
    updateToTop(window.scrollY);
  }
  function updateToTop(y) {
    var tt = document.getElementById('to-top');
    if (!tt) return;
    tt.classList.toggle('visible', y > 600);
    tt.title = t('toTop'); tt.setAttribute('aria-label', t('toTop'));
  }

  function setupUiControl() {
    var fab = document.createElement('button');
    fab.id = 'ui-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'UI size');
    fab.innerHTML = 'A<span style="font-size:14px">A</span>';
    var panel = document.createElement('div');
    panel.id = 'ui-panel';
    panel.innerHTML =
      '<div class="ui-title"><span class="ui-title-text"></span><span class="ui-val"></span></div>' +
      '<div class="ui-row"><button type="button" data-ui-step="-0.05">&minus;</button>' +
      '<input type="range" min="60" max="180" step="5">' +
      '<button type="button" data-ui-step="0.05">+</button></div>' +
      '<div class="ui-row ui-presets">' +
      '<button type="button" data-ui-preset="0.85">S</button><button type="button" data-ui-preset="1">M</button>' +
      '<button type="button" data-ui-preset="1.25">L</button><button type="button" data-ui-preset="1.5">XL</button>' +
      '<button type="button" data-ui-reset="1"></button></div>' +
      '<div class="ui-row"><button type="button" class="ui-toggle" data-ui-pin="1"></button></div>';
    document.body.appendChild(panel);
    document.body.appendChild(fab);
    fab.addEventListener('click', function (e) { e.stopPropagation(); panel.classList.toggle('open'); refreshUiPanel(); });
    panel.addEventListener('click', function (e) {
      e.stopPropagation();
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-ui-step')) setUiScale(uiPrefs.scale + parseFloat(b.getAttribute('data-ui-step')));
      else if (b.hasAttribute('data-ui-preset')) setUiScale(parseFloat(b.getAttribute('data-ui-preset')));
      else if (b.hasAttribute('data-ui-reset')) setUiScale(1);
      else if (b.hasAttribute('data-ui-pin')) { uiPrefs.stickyHeader = !uiPrefs.stickyHeader; saveUiPrefs(); applyUiPrefs(); refreshUiPanel(); }
    });
    panel.querySelector('input[type=range]').addEventListener('input', function (e) { setUiScale(parseInt(e.target.value, 10) / 100); });
    document.addEventListener('click', function (e) { if (panel.classList.contains('open') && !panel.contains(e.target)) panel.classList.remove('open'); });
    window.addEventListener('resize', updateStickyTop);
    window.addEventListener('orientationchange', function () { setTimeout(updateStickyTop, 200); });
    refreshUiPanel();
  }

  loadUiPrefs();
  applyUiPrefs();

  // ===================== PHOTOS (for non-compliant items) =====================
  // Photos live in IndexedDB (not localStorage): owner "current" = the inspection being filled in,
  // owner "h:<history id>" = a saved inspection. Each photo is a JPEG (max 1280 px) kept as an ArrayBuffer.
  var PHOTO_DB = CFG.storagePrefix + '_photos', PHOTO_MAX = 1280, PHOTO_Q = 0.72;
  var photoDbP = null, photoChain = Promise.resolve(), photoOwner = 'current', photoMap = {};
  var CAM_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>';
  function photoDb() {
    if (photoDbP) return photoDbP;
    photoDbP = new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error('no idb')); return; }
      var rq = indexedDB.open(PHOTO_DB, 1);
      rq.onupgradeneeded = function () {
        var st = rq.result.createObjectStore('photos', { keyPath: 'id', autoIncrement: true });
        st.createIndex('owner', 'owner');
      };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error); };
    }).catch(function (e) { photoDbP = null; throw e; });
    return photoDbP;
  }
  function photoTx(mode, fn) {
    return photoDb().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('photos', mode), out;
        var r = fn(tx.objectStore('photos')); if (r) r.onsuccess = function () { out = r.result; };
        tx.oncomplete = function () { res(out); };
        tx.onerror = tx.onabort = function () { rej(tx.error); };
      });
    });
  }
  function photosOf(owner) {
    return photoTx('readonly', function (s) { return s.index('owner').getAll(owner); }).then(function (a) { return a || []; }, function () { return []; });
  }
  // Queue every change, so a copy always finishes before a delete of the same photos.
  function photoQueue(fn) { photoChain = photoChain.then(fn).catch(function () {}); return photoChain; }
  function loadPhotoMap(owner) {
    photoOwner = owner;
    return photoChain.then(function () { return photosOf(owner); }).then(function (list) {
      if (photoOwner !== owner) return;
      photoMap = {};
      list.forEach(function (p) { (photoMap[p.itemKey] = photoMap[p.itemKey] || []).push(p); });
    });
  }
  function photoCount(key) { return (photoMap[key] || []).length; }
  function copyPhotos(from, to, keys) {
    return photoQueue(function () {
      return photosOf(from).then(function (list) {
        list = list.filter(function (p) { return !keys || keys[p.itemKey]; });
        if (!list.length) return;
        return photoTx('readwrite', function (s) {
          list.forEach(function (p) {
            s.add({ owner: to, itemKey: p.itemKey, uid: p.uid, data: p.data, w: p.w, h: p.h, orig: p.orig, origType: p.origType, takenAt: p.takenAt, createdAt: p.createdAt });
          });
        });
      });
    });
  }
  function deletePhotos(owner, keys) {
    return photoQueue(function () {
      return photosOf(owner).then(function (list) {
        list = list.filter(function (p) { return !keys || keys[p.itemKey]; });
        if (!list.length) return;
        return photoTx('readwrite', function (s) { list.forEach(function (p) { s.delete(p.id); }); });
      });
    });
  }
  // Shrink a camera photo to max 1280 px JPEG. Drawing an <img> applies the EXIF rotation in current Safari/Chrome.
  function shrinkPhoto(file) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var k = Math.min(1, PHOTO_MAX / Math.max(img.naturalWidth, img.naturalHeight));
        var w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) {
          if (!b) return rej(new Error('jpeg'));
          blobToBuffer(b).then(function (data) { res({ data: data, w: w, h: h }); }, rej);
        }, 'image/jpeg', PHOTO_Q);
      };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error('image')); };
      img.src = url;
    });
  }
  function addPhotos(itemKey, files) {
    var list = [].slice.call(files || []);
    if (!list.length) return Promise.resolve();
    setPhotoBusy(true);
    var chain = Promise.resolve(), added = 0;
    list.forEach(function (f) {
      // The small copy goes into the PDF; the untouched original (with its EXIF date) goes to the office as evidence.
      chain = chain.then(function () { return Promise.all([shrinkPhoto(f), blobToBuffer(f)]); }).then(function (r) {
        var p = r[0], orig = r[1];
        return photoQueue(function () {
          return photoTx('readwrite', function (s) {
            return s.add({ owner: 'current', itemKey: itemKey, uid: newUid(), data: p.data, w: p.w, h: p.h, orig: orig, origType: f.type || 'image/jpeg',
              takenAt: new Date(f.lastModified || Date.now()).toISOString(), createdAt: new Date().toISOString() });
          });
        }).then(function () { added++; });
      }, function () { /* skip a file that is not an image */ });
    });
    return chain.then(function () { return loadPhotoMap('current'); }).then(function () {
      setPhotoBusy(false);
      if (!added) showToast(t('photoError'));
      refreshPhotoUi(itemKey);
    });
  }
  function removePhoto(itemKey, id) {
    return photoQueue(function () { return photoTx('readwrite', function (s) { s.delete(id); }); })
      .then(function () { return loadPhotoMap('current'); }).then(function () { refreshPhotoUi(itemKey); });
  }
  function photoButtonHtml(key, status) {
    var n = photoCount(key);
    if (status !== 'noncompliant' && !n) return '';
    if (state.readonlyMode && !n) return '';
    return '<button class="btn-comment btn-photo' + (n ? ' has-photo' : '') + '" data-photo-btn="' + key + '" title="' + t('photos') + '">' +
      CAM_SVG + (n ? '<span class="photo-count">' + n + '</span>' : '') + '</button>';
  }
  // Photo window for one item: thumbnails, delete, "take a photo".
  var photoModalKey = null, thumbUrls = [];
  function setPhotoBusy(b) { var el = document.getElementById('photo-busy'); if (el) el.style.display = b ? '' : 'none'; }
  function openPhotoModal(key) {
    photoModalKey = key;
    document.getElementById('photo-modal').classList.add('active');
    renderPhotoModal();
  }
  function renderPhotoModal() {
    var key = photoModalKey; if (!key) return;
    thumbUrls.forEach(function (u) { URL.revokeObjectURL(u); }); thumbUrls = [];
    var item = null; getAllItems().forEach(function (it) { if (it.key === key) item = it; });
    document.getElementById('photo-item').textContent = item ? item.num + '  ' + L(item, 'text') : '';
    var list = photoMap[key] || [], ro = state.readonlyMode;
    document.getElementById('photo-grid').innerHTML = list.length ? list.map(function (p) {
      var u = URL.createObjectURL(new Blob([p.data], { type: 'image/jpeg' })); thumbUrls.push(u);
      return '<div class="photo-thumb"><a href="' + u + '" target="_blank" rel="noopener"><img src="' + u + '" alt=""></a>' +
        (ro ? '' : '<button type="button" class="photo-del" data-photo-del="' + p.id + '" aria-label="' + t('delete') + '">&#10005;</button>') + '</div>';
    }).join('') : '<div class="photo-empty">' + t('noPhotos') + '</div>';
    document.getElementById('photo-add').style.display = ro ? 'none' : '';
  }
  function refreshPhotoUi(key) {
    var sub = findSubByItem(key); if (sub) rerenderSub(sub);
    if (photoModalKey === key && document.getElementById('photo-modal').classList.contains('active')) renderPhotoModal();
  }
  // Photos for the PDF act, grouped by item key, as data URLs.
  function photosForPdf(entry) {
    var owner = entry.id ? 'h:' + entry.id : 'current';
    return photoChain.then(function () { return photosOf(owner); }).then(function (list) {
      var out = {}, total = 0, LIMIT = 14 * 1024 * 1024;
      list.forEach(function (p) {
        if (total + p.data.byteLength > LIMIT) { out._skipped = (out._skipped || 0) + 1; return; }
        total += p.data.byteLength;
        var bin = '', bytes = new Uint8Array(p.data);
        for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        (out[p.itemKey] = out[p.itemKey] || []).push({ src: 'data:image/jpeg;base64,' + btoa(bin), w: p.w, h: p.h });
      });
      return out;
    });
  }
  function pdfPhotoRow(photos) {
    var cells = photos.map(function (p) { return { image: p.src, fit: [160, 120], margin: [0, 2, 4, 2] }; });
    var rows = [];
    for (var i = 0; i < cells.length; i += 3) rows.push({ columns: cells.slice(i, i + 3).concat([{ text: '', width: '*' }]), columnGap: 6 });
    return { stack: rows };
  }

  // ===================== AUTO UPDATE =====================
  // An app added to the Home Screen is usually resumed, not reloaded, so a new version on GitHub would not show.
  // When the app comes back to the screen (and at most once a minute), ask the server whether the main files
  // changed (ETag / Last-Modified); if so, save everything and reload. Unsent PDFs stay in the outbox (IndexedDB).
  var UPDATE_FILES = ['index.html', 'app.js', 'data.js', 'style.css'];
  var loadedVersion = null, lastUpdateCheck = 0;
  function fileVersions() {
    return Promise.all(UPDATE_FILES.map(function (f) {
      return fetch(f, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
        return r.ok ? (r.headers.get('ETag') || r.headers.get('Last-Modified') || '') : '';
      }, function () { return null; });
    })).then(function (v) { return v.indexOf(null) !== -1 ? null : v.join('|'); });
  }
  function busy() {
    return !!document.querySelector('.modal-overlay.active') || flushing || Object.keys(inFlight).length > 0;
  }
  function checkForUpdate() {
    if (navigator.onLine === false || Date.now() - lastUpdateCheck < 60000) return;
    lastUpdateCheck = Date.now();
    fileVersions().then(function (v) {
      if (!v) return;
      if (loadedVersion === null) { loadedVersion = v; return; }
      if (v === loadedVersion || busy()) return;
      saveState();
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function (reg) { return reg && reg.update(); }).catch(function () {}).then(function () { location.reload(); });
      } else location.reload();
    });
  }
  function setupAutoUpdate() {
    if (!window.fetch || location.protocol === 'file:') return;
    lastUpdateCheck = 0; checkForUpdate();
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') checkForUpdate(); });
    window.addEventListener('focus', checkForUpdate);
    window.addEventListener('online', function () { lastUpdateCheck = 0; checkForUpdate(); });
  }

  // ===================== INIT =====================
  function init() {
    loadState();
    if (state.lang !== 'ru') state.lang = 'uz';
    if (/[?&#]lang=ru/.test(location.search + location.hash)) state.lang = 'ru';
    applyLang();
    // Allow deep links: ?cl=davriy-electr or #davriy-electr
    var m = (location.search + location.hash).match(/(dastlabki|davriy)-[a-z]+/);
    if (m && findChecklist(m[0])) state.activeChecklist = m[0];
    setActiveChecklist(state.activeChecklist);
    if (!state.elevatorInfo.inspectionDate) state.elevatorInfo.inspectionDate = new Date().toISOString().split('T')[0];
    if (!state.elevatorInfo.inspectorName && rememberedInspector()) state.elevatorInfo.inspectorName = rememberedInspector();
    render();
    setupEventDelegation();
    setupUiControl();
    setupCompactHeader();
    setupOutbox();
    setupAutoUpdate();
    loadPhotoMap('current').then(function () { if (Object.keys(photoMap).length) { var y = window.scrollY; render(); window.scrollTo(0, y); } });
    if (state.scrollPosition) setTimeout(function () { window.scrollTo(0, state.scrollPosition); }, 0);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') saveState(); });
    window.addEventListener('beforeunload', saveState);
    window.addEventListener('pagehide', saveState);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
