/* Maalem v1 — client filter view + worker self-service, all local. */
(function () {
  'use strict';

  var LS_WORKERS = 'maalem.workers.v1';
  var LS_LANG = 'maalem.lang';
  var SW_URL = 'sw.js';
  var savedTimer = null;

  var I18N = {
    ar: {
      appName: 'معلم',
      appTag: 'منصة العمال اليدويين',
      demoBanner: 'نسخة تجريبية: البطاقات هنا نماذج من تأليفنا وأرقام الهاتف غير حقيقية.',
      tabClients: 'أبحث عن عامل',
      tabWorkers: 'أنا عامل',
      lblTrade: 'المهنة',
      lblTown: 'المدينة',
      lblEmergency: 'يقبل خدمة الطوارئ فقط',
      allTrades: 'كل المهن',
      allTowns: 'كل المدن',
      count: 'النتائج: {n}',
      years: '{n} سنة خبرة',
      yearsOne: 'سنة خبرة',
      yearsZero: 'بلا خبرة سابقة',
      emergencyBadge: 'طوارئ',
      demoBadge: 'تجريبي',
      mineBadge: 'بطاقتك',
      call: 'اتصل',
      whatsapp: 'واتساب',
      details: 'التفاصيل',
      close: 'سدّ',
      empty: 'ما لقيناش عامل بهاد المواصفات. بدّل المهنة ولا المدينة.',
      formTitle: 'زيد بطاقتك',
      formEditTitle: 'بدّل بطاقتك',
      deviceNote: 'البطاقة كتتسجل غير فهاد الجهاز. ما كايناش قاعدة بيانات في هاد النسخة.',
      lblName: 'الاسم الكامل',
      lblPhone: 'رقم الهاتف',
      lblTrade2: 'المهنة',
      lblTown2: 'المدينة',
      lblYears: 'سنوات الخبرة',
      lblArea: 'المنطقة',
      areaPh: 'حمرية، مرجان…',
      lblNote: 'كلمة قصيرة على الخدمة',
      lblEmergency2: 'كنقبل خدمة الطوارئ',
      save: 'سجّل البطاقة',
      saveEdit: 'حدّث البطاقة',
      cancel: 'إلغاء التعديل',
      myTitle: 'بطاقاتي فهاد الجهاز',
      myEmpty: 'ما عندكش بطاقة مسجلة فهاد الجهاز.',
      edit: 'بدّل',
      del: 'حيّد',
      confirmDel: 'واش بغيت تحيّد البطاقة؟',
      footerLine: 'معلم — نسخة أولى للعرض. البيانات تجريبية.',
      errName: 'دخل الاسم.',
      errPhone: 'دخل رقم هاتف صحيح (مثال 0612345678).',
      errTrade: 'ختار المهنة.',
      errTown: 'ختار المدينة.',
      savedMsg: 'تسجلت البطاقة.',
      demoNoteDlg: 'هاد البطاقة تجريبية: الاسم والرقم غير حقيقيين.',
      mineNoteDlg: 'هاد البطاقة زدتها نتا، محفوظة غير فهاد الجهاز.',
      tradeLbl: 'المهنة',
      townLbl: 'المدينة',
      yearsLbl: 'الخبرة',
      areaLbl: 'المنطقة',
      phoneLbl: 'الهاتف',
      emergLbl: 'الطوارئ',
      yes: 'نعم',
      no: 'لا',
      langBtn: 'FR'
    },
    fr: {
      appName: 'Maalem',
      appTag: 'La plateforme des métiers manuels',
      demoBanner: 'Version de démonstration : les fiches sont des exemples de notre cru et les numéros de téléphone sont fictifs.',
      tabClients: 'Trouver un ouvrier',
      tabWorkers: 'Je suis ouvrier',
      lblTrade: 'Métier',
      lblTown: 'Ville',
      lblEmergency: 'Urgences seulement',
      allTrades: 'Tous les métiers',
      allTowns: 'Toutes les villes',
      count: '{n} résultat(s)',
      years: "{n} ans d'expérience",
      yearsOne: "1 an d'expérience",
      yearsZero: 'Débutant',
      emergencyBadge: 'Urgence',
      demoBadge: 'Démo',
      mineBadge: 'Votre fiche',
      call: 'Appeler',
      whatsapp: 'WhatsApp',
      details: 'Détails',
      close: 'Fermer',
      empty: 'Aucun ouvrier pour ces critères. Changez de métier ou de ville.',
      formTitle: 'Ajoutez votre fiche',
      formEditTitle: 'Modifiez votre fiche',
      deviceNote: "La fiche est enregistrée sur cet appareil seulement. Pas de base de données dans cette version.",
      lblName: 'Nom complet',
      lblPhone: 'Téléphone',
      lblTrade2: 'Métier',
      lblTown2: 'Ville',
      lblYears: "Années d'expérience",
      lblArea: 'Zone',
      areaPh: 'Hamria, Marjane…',
      lblNote: 'Un mot sur votre travail',
      lblEmergency2: "J'accepte les urgences",
      save: 'Enregistrer',
      saveEdit: 'Mettre à jour',
      cancel: "Annuler la modification",
      myTitle: 'Mes fiches sur cet appareil',
      myEmpty: 'Aucune fiche enregistrée sur cet appareil.',
      edit: 'Modifier',
      del: 'Supprimer',
      confirmDel: 'Supprimer cette fiche ?',
      footerLine: 'Maalem — première version de démonstration. Données fictives.',
      errName: 'Entrez le nom.',
      errPhone: 'Entrez un numéro valide (ex. 0612345678).',
      errTrade: 'Choisissez un métier.',
      errTown: 'Choisissez une ville.',
      savedMsg: 'Fiche enregistrée.',
      demoNoteDlg: 'Fiche de démonstration : nom et numéro fictifs.',
      mineNoteDlg: 'Fiche ajoutée par vous, enregistrée sur cet appareil seulement.',
      tradeLbl: 'Métier',
      townLbl: 'Ville',
      yearsLbl: 'Expérience',
      areaLbl: 'Zone',
      phoneLbl: 'Téléphone',
      emergLbl: 'Urgences',
      yes: 'Oui',
      no: 'Non',
      langBtn: 'ع'
    }
  };

  var state = {
    lang: 'ar',
    tab: 'clients',
    trade: 'all',
    town: 'all',
    emergency: false,
    editingId: null
  };

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }

  function t(key, vars) {
    var s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace('{' + k + '}', vars[k]);
      });
    }
    return s;
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return null;
  }

  function tradeLabel(id) {
    var tr = findById(TRADES, id);
    return tr ? tr[state.lang] : id;
  }

  function townLabel(id) {
    var tn = findById(TOWNS, id);
    return tn ? tn[state.lang] : id;
  }

  /* phone: keep digits, normalise to local 0X XX XX XX XX and wa 212XXXXXXXXX */
  function phoneDigits(raw) {
    var d = String(raw || '').replace(/[^\d+]/g, '');
    if (d.indexOf('+212') === 0) { d = '0' + d.slice(4); }
    else if (d.indexOf('00212') === 0) { d = '0' + d.slice(5); }
    else if (d.indexOf('212') === 0 && d.length === 12) { d = '0' + d.slice(3); }
    return d.replace(/\D/g, '');
  }

  function phoneValid(raw) {
    return /^0[5-7]\d{8}$/.test(phoneDigits(raw));
  }

  function phoneDisplay(raw) {
    var d = phoneDigits(raw);
    if (!/^0\d{9}$/.test(d)) { return String(raw || ''); }
    return d.slice(0, 2) + ' ' + d.slice(2, 4) + ' ' + d.slice(4, 6) + ' ' + d.slice(6, 8) + ' ' + d.slice(8, 10);
  }

  function waNumber(raw) {
    var d = phoneDigits(raw);
    return d ? '212' + d.slice(1) : '';
  }

  function yearsText(n) {
    n = Number(n) || 0;
    if (n <= 0) { return t('yearsZero'); }
    if (n === 1) { return t('yearsOne'); }
    return t('years', { n: n });
  }

  /* ---------- storage ---------- */
  function loadMine() {
    try {
      var raw = localStorage.getItem(LS_WORKERS);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveMine(list) {
    try { localStorage.setItem(LS_WORKERS, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }

  function allWorkers() {
    var mine = loadMine().map(function (w) {
      return {
        id: w.id, trade: w.trade, town: w.town, years: w.years,
        emergency: !!w.emergency, phone: w.phone,
        name: w.name, area: w.area, note: w.note, demo: false
      };
    });
    var demo = DEMO_WORKERS.map(function (w) {
      return {
        id: w.id, trade: w.trade, town: w.town, years: w.years,
        emergency: w.emergency, phone: w.phone,
        name: w.name, area: w.area, note: w.note, demo: true
      };
    });
    return mine.concat(demo);
  }

  function value(field) {
    if (field == null) { return ''; }
    if (typeof field === 'string') { return field; }
    return field[state.lang] || field.ar || field.fr || '';
  }

  function filtered() {
    return allWorkers().filter(function (w) {
      if (state.trade !== 'all' && w.trade !== state.trade) { return false; }
      if (state.town !== 'all' && w.town !== state.town) { return false; }
      if (state.emergency && !w.emergency) { return false; }
      return true;
    });
  }

  /* ---------- static text ---------- */
  function applyStaticText() {
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = state.lang === 'ar'
      ? 'معلم — منصة العمال اليدويين'
      : 'Maalem — la plateforme des métiers manuels';

    $('appName').textContent = t('appName');
    $('appTag').textContent = t('appTag');
    $('demoBanner').textContent = t('demoBanner');
    $('tabClients').textContent = t('tabClients');
    $('tabWorkers').textContent = t('tabWorkers');
    $('lblTrade').textContent = t('lblTrade');
    $('lblTown').textContent = t('lblTown');
    $('lblEmergency').textContent = t('lblEmergency');
    $('lblName').textContent = t('lblName');
    $('lblPhone').textContent = t('lblPhone');
    $('lblTrade2').textContent = t('lblTrade2');
    $('lblTown2').textContent = t('lblTown2');
    $('lblYears').textContent = t('lblYears');
    $('lblArea').textContent = t('lblArea');
    $('lblNote').textContent = t('lblNote');
    $('lblEmergency2').textContent = t('lblEmergency2');
    $('deviceNote').textContent = t('deviceNote');
    $('myTitle').textContent = t('myTitle');
    $('myEmpty').textContent = t('myEmpty');
    $('footerLine').textContent = t('footerLine');
    if (!$('savedMsg').hidden) { $('savedMsg').textContent = t('savedMsg'); }
    $('dlgClose').textContent = t('close');
    $('cancelBtn').textContent = t('cancel');
    $('wArea').setAttribute('placeholder', t('areaPh'));
    $('langBtn').textContent = t('langBtn');
    $('langBtn').setAttribute('aria-label', state.lang === 'ar' ? 'Français' : 'العربية');
    $('saveBtn').textContent = state.editingId ? t('saveEdit') : t('save');
    $('formTitle').textContent = state.editingId ? t('formEditTitle') : t('formTitle');
  }

  function fillSelect(sel, items, allLabel, current) {
    var html = '';
    if (allLabel) { html += '<option value="all">' + esc(allLabel) + '</option>'; }
    items.forEach(function (it) {
      html += '<option value="' + esc(it.id) + '">' + esc(it[state.lang]) + '</option>';
    });
    sel.innerHTML = html;
    if (current && (current === 'all' || findById(items, current))) { sel.value = current; }
  }

  function buildSelects() {
    fillSelect($('fTrade'), TRADES, t('allTrades'), state.trade);
    fillSelect($('fTown'), TOWNS, t('allTowns'), state.town);
    fillSelect($('wTrade'), TRADES, null, $('wTrade').value);
    fillSelect($('wTown'), TOWNS, null, $('wTown').value);
  }

  /* ---------- client list ---------- */
  function cardHtml(w) {
    var badges = '';
    badges += '<span class="badge ' + (w.demo ? 'badge-demo' : 'badge-mine') + '">' +
      esc(w.demo ? t('demoBadge') : t('mineBadge')) + '</span>';
    if (w.emergency) { badges += '<span class="badge badge-emerg">' + esc(t('emergencyBadge')) + '</span>'; }

    var note = value(w.note);
    var area = value(w.area);

    return '' +
      '<article class="card" data-id="' + esc(w.id) + '">' +
        '<div class="card-head">' +
          '<h3>' + esc(value(w.name)) + '</h3>' +
          '<div class="badges">' + badges + '</div>' +
        '</div>' +
        '<p class="trade">' + esc(tradeLabel(w.trade)) + '</p>' +
        '<p class="meta">' + esc(townLabel(w.town)) + (area ? ' · ' + esc(area) : '') + '</p>' +
        '<p class="meta">' + esc(yearsText(w.years)) + '</p>' +
        (note ? '<p class="note">' + esc(note) + '</p>' : '') +
        '<span class="phone">' + esc(phoneDisplay(w.phone)) + '</span>' +
        '<div class="actions">' +
          '<a class="btn btn-solid" href="tel:' + esc(phoneDigits(w.phone)) + '">' + esc(t('call')) + '</a>' +
          '<a class="btn" href="https://wa.me/' + esc(waNumber(w.phone)) + '" target="_blank" rel="noopener">' + esc(t('whatsapp')) + '</a>' +
          '<button class="btn btn-quiet btn-details" type="button" data-open="' + esc(w.id) + '">' + esc(t('details')) + '</button>' +
        '</div>' +
      '</article>';
  }

  function renderList() {
    var rows = filtered();
    $('count').textContent = t('count', { n: rows.length });
    $('list').innerHTML = rows.map(cardHtml).join('');
    $('empty').hidden = rows.length > 0;
    if (!rows.length) { $('empty').textContent = t('empty'); }
  }

  /* ---------- worker view ---------- */
  function renderMine() {
    var mine = loadMine();
    $('myEmpty').hidden = mine.length > 0;
    $('myList').innerHTML = mine.map(function (w) {
      return '' +
        '<article class="card" data-mine="' + esc(w.id) + '">' +
          '<div class="card-head">' +
            '<h3>' + esc(w.name) + '</h3>' +
            '<div class="badges"><span class="badge badge-mine">' + esc(t('mineBadge')) + '</span>' +
              (w.emergency ? '<span class="badge badge-emerg">' + esc(t('emergencyBadge')) + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<p class="trade">' + esc(tradeLabel(w.trade)) + '</p>' +
          '<p class="meta">' + esc(townLabel(w.town)) + (w.area ? ' · ' + esc(w.area) : '') + '</p>' +
          '<p class="meta">' + esc(yearsText(w.years)) + '</p>' +
          (w.note ? '<p class="note">' + esc(w.note) + '</p>' : '') +
          '<span class="phone">' + esc(phoneDisplay(w.phone)) + '</span>' +
          '<div class="actions">' +
            '<button class="btn" type="button" data-edit="' + esc(w.id) + '">' + esc(t('edit')) + '</button>' +
            '<button class="btn btn-quiet" type="button" data-del="' + esc(w.id) + '">' + esc(t('del')) + '</button>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function showError(msg) {
    var el = $('formError');
    if (!msg) { el.hidden = true; el.textContent = ''; return; }
    el.hidden = false;
    el.textContent = msg;
  }

  function resetForm() {
    state.editingId = null;
    $('wForm').reset();
    $('wYears').value = '0';
    $('wEmergency').checked = false;
    $('cancelBtn').hidden = true;
    showError('');
    applyStaticText();
  }

  function submitForm(ev) {
    ev.preventDefault();
    var name = $('wName').value.trim();
    var phone = $('wPhone').value.trim();
    var trade = $('wTrade').value;
    var town = $('wTown').value;
    var years = parseInt($('wYears').value, 10);
    if (isNaN(years) || years < 0) { years = 0; }

    if (!name) { showError(t('errName')); $('wName').focus(); return; }
    if (!phoneValid(phone)) { showError(t('errPhone')); $('wPhone').focus(); return; }
    if (!findById(TRADES, trade)) { showError(t('errTrade')); return; }
    if (!findById(TOWNS, town)) { showError(t('errTown')); return; }

    var record = {
      id: state.editingId || ('m' + Date.now().toString(36)),
      name: name,
      phone: phoneDigits(phone),
      trade: trade,
      town: town,
      years: years,
      area: $('wArea').value.trim(),
      note: $('wNote').value.trim(),
      emergency: $('wEmergency').checked
    };

    var mine = loadMine();
    var idx = -1;
    for (var i = 0; i < mine.length; i++) { if (mine[i].id === record.id) { idx = i; } }
    if (idx >= 0) { mine[idx] = record; } else { mine.unshift(record); }
    saveMine(mine);

    resetForm();
    renderMine();
    renderList();
    $('myTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
    var note = $('savedMsg');
    note.textContent = t('savedMsg');
    note.hidden = false;
    if (savedTimer) { clearTimeout(savedTimer); }
    savedTimer = setTimeout(function () { note.hidden = true; }, 4000);
  }

  function startEdit(id) {
    var w = findById(loadMine(), id);
    if (!w) { return; }
    state.editingId = id;
    $('wName').value = w.name;
    $('wPhone').value = phoneDisplay(w.phone);
    $('wTrade').value = w.trade;
    $('wTown').value = w.town;
    $('wYears').value = String(w.years || 0);
    $('wArea').value = w.area || '';
    $('wNote').value = w.note || '';
    $('wEmergency').checked = !!w.emergency;
    $('cancelBtn').hidden = false;
    showError('');
    applyStaticText();
    $('wForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function removeWorker(id) {
    if (!window.confirm(t('confirmDel'))) { return; }
    saveMine(loadMine().filter(function (w) { return w.id !== id; }));
    if (state.editingId === id) { resetForm(); }
    renderMine();
    renderList();
  }

  /* ---------- detail dialog ---------- */
  function openCard(id) {
    var w = findById(allWorkers(), id);
    if (!w) { return; }
    var rows = [
      [t('tradeLbl'), tradeLabel(w.trade)],
      [t('townLbl'), townLabel(w.town)],
      [t('yearsLbl'), yearsText(w.years)],
      [t('areaLbl'), value(w.area) || '—'],
      [t('phoneLbl'), phoneDisplay(w.phone), 'phone'],
      [t('emergLbl'), w.emergency ? t('yes') : t('no')]
    ];
    var dl = rows.map(function (r) {
      var cell = r[2] === 'phone' ? '<bdi dir="ltr">' + esc(r[1]) + '</bdi>' : esc(r[1]);
      return '<dt>' + esc(r[0]) + '</dt><dd>' + cell + '</dd>';
    }).join('');

    $('dlgBody').innerHTML = '' +
      '<h2>' + esc(value(w.name)) + '</h2>' +
      '<p class="meta">' + esc(tradeLabel(w.trade)) + ' · ' + esc(townLabel(w.town)) + '</p>' +
      '<dl class="dl">' + dl + '</dl>' +
      (value(w.note) ? '<p class="note">' + esc(value(w.note)) + '</p>' : '') +
      '<div class="actions">' +
        '<a class="btn btn-solid" href="tel:' + esc(phoneDigits(w.phone)) + '">' + esc(t('call')) + '</a>' +
        '<a class="btn" href="https://wa.me/' + esc(waNumber(w.phone)) + '" target="_blank" rel="noopener">' + esc(t('whatsapp')) + '</a>' +
      '</div>' +
      '<p class="demo-note">' + esc(w.demo ? t('demoNoteDlg') : t('mineNoteDlg')) + '</p>';

    var dlg = $('cardDlg');
    if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { dlg.setAttribute('open', ''); }
  }

  /* ---------- tabs ---------- */
  function setTab(tab) {
    state.tab = tab;
    var isClients = tab === 'clients';
    $('viewClients').hidden = !isClients;
    $('viewWorkers').hidden = isClients;
    $('tabClients').classList.toggle('is-on', isClients);
    $('tabWorkers').classList.toggle('is-on', !isClients);
    $('tabClients').setAttribute('aria-selected', String(isClients));
    $('tabWorkers').setAttribute('aria-selected', String(!isClients));
  }

  function setLang(lang) {
    state.lang = lang === 'fr' ? 'fr' : 'ar';
    if (savedTimer) { clearTimeout(savedTimer); }
    $('savedMsg').hidden = true;
    try { localStorage.setItem(LS_LANG, state.lang); } catch (e) { /* ignore */ }
    applyStaticText();
    buildSelects();
    renderList();
    renderMine();
  }

  /* ---------- events ---------- */
  function bind() {
    $('tabClients').addEventListener('click', function () { setTab('clients'); });
    $('tabWorkers').addEventListener('click', function () { setTab('workers'); });
    $('langBtn').addEventListener('click', function () {
      setLang(state.lang === 'ar' ? 'fr' : 'ar');
    });

    $('fTrade').addEventListener('change', function () {
      state.trade = this.value; renderList();
    });
    $('fTown').addEventListener('change', function () {
      state.town = this.value; renderList();
    });
    $('fEmergency').addEventListener('change', function () {
      state.emergency = this.checked; renderList();
    });

    $('list').addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-open]') : null;
      if (btn) { openCard(btn.getAttribute('data-open')); return; }
      var card = ev.target.closest ? ev.target.closest('.card') : null;
      if (card && ev.target.tagName !== 'A') { openCard(card.getAttribute('data-id')); }
    });

    $('dlgClose').addEventListener('click', function () {
      var dlg = $('cardDlg');
      if (typeof dlg.close === 'function') { dlg.close(); } else { dlg.removeAttribute('open'); }
    });

    $('wForm').addEventListener('submit', submitForm);
    $('cancelBtn').addEventListener('click', function () { resetForm(); });

    $('myList').addEventListener('click', function (ev) {
      var edit = ev.target.closest ? ev.target.closest('[data-edit]') : null;
      if (edit) { startEdit(edit.getAttribute('data-edit')); return; }
      var del = ev.target.closest ? ev.target.closest('[data-del]') : null;
      if (del) { removeWorker(del.getAttribute('data-del')); }
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    try {
      var saved = localStorage.getItem(LS_LANG);
      if (saved === 'fr' || saved === 'ar') { state.lang = saved; }
    } catch (e) { /* ignore */ }

    applyStaticText();
    buildSelects();
    setTab('clients');
    bind();
    renderList();
    renderMine();

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register(SW_URL).catch(function () { /* offline cache is optional */ });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
