(function () {
  'use strict';
  var C = window.OrthoCalc, D = window.OrthoData;

  var UI = {
    en: {
      title: 'Ortho Toolkit', tagline: 'Free orthopaedic scores, criteria and classifications. Open on any phone, no install.',
      search: 'Search', calcs: 'Calculators', classes: 'Classifications', back: 'Back', source: 'Sources', reset: 'Reset',
      disclaimer: 'For education and reference only. Not a substitute for clinical judgment. Always check the original source. No patient data is collected or stored: everything runs on your device.',
      total: 'Total', result: 'Result', notAnswered: 'Not answered', pick: 'Tap a type to see it', selected: 'Selected',
      author: 'Author: Ahmed Mansy (@ahmedeidmansy). MIT licence. Open source on GitHub.',
      offline: 'Works offline after the first load.', noResults: 'No matches.', notCalc: 'Cannot calculate yet.',
      yes: 'Present', score: 'Score'
    },
    ar: {
      title: 'أدوات العظام', tagline: 'مقاييس ومعايير وتصنيفات العظام، مجانًا. تفتح على أي موبايل بدون تحميل.',
      search: 'بحث', calcs: 'الحاسبات', classes: 'التصنيفات', back: 'رجوع', source: 'المصادر', reset: 'مسح',
      disclaimer: 'للتعليم والمراجعة فقط. لا يغني عن الحكم الإكلينيكي. راجع المصدر الأصلي دائمًا. لا يتم جمع أو حفظ أي بيانات مرضى: كل شيء يعمل على جهازك.',
      total: 'المجموع', result: 'النتيجة', notAnswered: 'لم يُجب', pick: 'اضغط على نوع لعرضه', selected: 'المختار',
      author: 'المؤلف: أحمد منسي (@ahmedeidmansy). رخصة MIT. مفتوح المصدر على GitHub.',
      offline: 'يعمل بدون إنترنت بعد أول تحميل.', noResults: 'لا توجد نتائج.', notCalc: 'لا يمكن الحساب بعد.',
      yes: 'موجود', score: 'الدرجة'
    }
  };

  function lang() { return document.documentElement.lang === 'ar' ? 'ar' : 'en'; }
  function t(k) { return UI[lang()][k]; }
  function pick(o) { return o[lang()]; }

  function opt(v, en, ar) { return { v: v, en: en, ar: ar }; }
  var N = function (n) { return { v: n, en: String(n), ar: String(n) }; };

  var calculators = [
    {
      id: 'mirels',
      name: { en: 'Mirels score (impending pathological fracture in long bones)', ar: 'مقياس ميريلز (الكسر المرضي الوشيك في العظام الطويلة)' },
      intro: { en: 'Four features, each scored 1 to 3. For metastatic lesions in long bones.', ar: 'أربع سمات، لكل منها درجة من ١ إلى ٣. للآفات النقيلية في العظام الطويلة.' },
      fields: [
        { id: 'site', label: { en: 'Site of lesion', ar: 'موضع الآفة' }, opts: [opt(1, 'Upper limb', 'الطرف العلوي'), opt(2, 'Lower limb', 'الطرف السفلي'), opt(3, 'Trochanteric region', 'منطقة المدور')] },
        { id: 'pain', label: { en: 'Pain', ar: 'الألم' }, opts: [opt(1, 'Mild', 'خفيف'), opt(2, 'Moderate', 'متوسط'), opt(3, 'Functional', 'وظيفي (مع الحركة)')] },
        { id: 'nature', label: { en: 'Nature of lesion', ar: 'طبيعة الآفة' }, opts: [opt(1, 'Blastic', 'بانية'), opt(2, 'Mixed', 'مختلطة'), opt(3, 'Lytic', 'حالّة')] },
        { id: 'size', label: { en: 'Size of lesion (fraction of cortex)', ar: 'حجم الآفة (كسر من سمك القشرة)' }, opts: [opt(1, 'Less than 1/3', 'أقل من ثلث'), opt(2, '1/3 to 2/3', 'من ثلث إلى ثلثين'), opt(3, 'More than 2/3', 'أكثر من ثلثين')] }
      ],
      compute: function (v) {
        var r = C.mirels(v.site, v.size, v.nature, v.pain); if (!r) return null;
        var txt = {
          low: { en: '7 or less: radiotherapy and observation (published recommendation).', ar: '٧ أو أقل: علاج إشعاعي ومتابعة (التوصية المنشورة).' },
          mid: { en: '8: clinical dilemma. Mirels reported a fracture probability of 15 percent and advised clinical judgment.', ar: '٨: موقف إكلينيكي صعب. ذكر ميريلز احتمال كسر ١٥٪ ونصح بالحكم الإكلينيكي.' },
          high: { en: '9 or more: prophylactic fixation (published recommendation).', ar: '٩ أو أكثر: تثبيت وقائي (التوصية المنشورة).' }
        }[r.band];
        return { total: r.total, max: 12, text: pick(txt) };
      },
      sources: [
        { t: 'Mirels H. Metastatic disease in long bones. A proposed scoring system for diagnosing impending pathologic fractures. Clin Orthop Relat Res 1989;249:256-264', u: 'https://pubmed.ncbi.nlm.nih.gov/2684463/' },
        { t: 'Mirels Classification (tables and interpretation). Classifications in Brief, Clin Orthop Relat Res 2010', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3049613/' }
      ]
    },
    {
      id: 'mess',
      name: { en: 'MESS (Mangled Extremity Severity Score, lower limb)', ar: 'مقياس MESS (شدة الطرف المهروس، الطرف السفلي)' },
      intro: { en: 'Four components. The ischaemia score is doubled if ischaemia lasts more than 6 hours. A guide only, not an absolute predictor.', ar: 'أربعة مكونات. تُضاعف درجة نقص التروية إذا استمر أكثر من ٦ ساعات. دليل مساعد فقط وليس مؤشرًا مطلقًا.' },
      fields: [
        { id: 'isch', label: { en: 'Limb ischaemia', ar: 'نقص تروية الطرف' }, opts: [opt(1, 'Poor pulse', 'نبض ضعيف'), opt(2, 'Pulseless and poor capillary refill', 'لا نبض وامتلاء شعري ضعيف'), opt(3, 'Totally avascular', 'انعدام كامل للتروية')] },
        { id: 'injury', label: { en: 'Skeletal and soft tissue injury', ar: 'إصابة العظام والأنسجة الرخوة' }, opts: [opt(1, 'Low energy', 'طاقة منخفضة'), opt(2, 'Medium energy', 'طاقة متوسطة'), opt(3, 'High energy', 'طاقة عالية'), opt(4, 'Very high energy', 'طاقة عالية جدًا')] },
        { id: 'shock', label: { en: 'Shock', ar: 'الصدمة' }, opts: [opt(0, 'Systolic BP above 90 mmHg', 'الضغط الانقباضي أعلى من ٩٠'), opt(1, 'Transient hypotension', 'هبوط ضغط عابر'), opt(2, 'Persistent hypotension', 'هبوط ضغط مستمر')] },
        { id: 'age', label: { en: 'Age', ar: 'العمر' }, opts: [opt(0, 'Under 30 years', 'أقل من ٣٠ سنة'), opt(1, '30 to 50 years', 'من ٣٠ إلى ٥٠ سنة'), opt(2, 'Over 50 years', 'أكثر من ٥٠ سنة')] },
        { id: 'over6', type: 'check', label: { en: 'Ischaemia for more than 6 hours (doubles the ischaemia score)', ar: 'نقص التروية أكثر من ٦ ساعات (يضاعف درجة نقص التروية)' } }
      ],
      compute: function (v) {
        var r = C.mess(v.isch, v.injury, v.shock, v.age, v.over6); if (!r) return null;
        return { total: r.total, max: 14, text: r.atOrAbove7
          ? pick({ en: '7 or more: in the published series, limbs scoring 7 or more were the ones that went on to amputation. Use as a guide only.', ar: '٧ أو أكثر: في السلسلة المنشورة كانت الأطراف التي بلغت ٧ أو أكثر هي التي انتهت بالبتر. استخدمه كدليل مساعد فقط.' })
          : pick({ en: 'Below 7: below the published threshold. Use as a guide only.', ar: 'أقل من ٧: دون العتبة المنشورة. استخدمه كدليل مساعد فقط.' }) };
      },
      sources: [
        { t: 'Johansen K, Daines M, Howey T, Helfet D, Hansen ST Jr. Objective criteria accurately predict amputation following lower extremity trauma. J Trauma 1990;30(5):568-572', u: 'https://pubmed.ncbi.nlm.nih.gov/2194732/' },
        { t: 'Scoring table: Orthofracs, Mangled Extremity Severity Score', u: 'https://www.orthofracs.com/adult-fractures/principles/mangled-extremity-severity-score/' },
        { t: 'Threshold of 7 or more: Salvage versus amputation: utility of MESS in severely injured lower limbs (PMC)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2989115/' }
      ]
    },
    {
      id: 'kocher',
      name: { en: 'Kocher criteria (septic arthritis versus transient synovitis of the hip, children)', ar: 'معايير كوخر (التهاب المفصل الصديدي مقابل الالتهاب الزلالي العابر في الورك، الأطفال)' },
      intro: { en: 'Four yes/no predictors in a child with an acutely irritable hip. Tick each one that is present.', ar: 'أربعة عوامل (نعم/لا) عند طفل يعاني من ورك مثار حاد. علّم على كل عامل موجود.' },
      fields: [
        { id: 'fever', type: 'check', label: { en: 'History of fever', ar: 'قصة حمى' } },
        { id: 'nwb', type: 'check', label: { en: 'Non-weight-bearing', ar: 'لا يحمل على الساق' } },
        { id: 'esr', type: 'check', label: { en: 'ESR 40 mm/h or more', ar: 'سرعة الترسيب ٤٠ ملم/ساعة أو أكثر' } },
        { id: 'wbc', type: 'check', label: { en: 'Serum WBC above 12,000 cells/mm3', ar: 'كريات الدم البيضاء أكثر من ١٢٬٠٠٠ في الملم المكعب' } }
      ],
      compute: function (v) {
        var r = C.kocher(v.fever, v.nwb, v.esr, v.wbc);
        return { total: r.count, max: 4, text: pick({ en: 'Published predicted probability of septic arthritis: ' + r.probability + ' percent.', ar: 'احتمال التهاب المفصل الصديدي المنشور: ' + r.probability.replace('< ', 'أقل من ') + '٪.' }) };
      },
      sources: [
        { t: 'Kocher MS, Zurakowski D, Kasser JR. Differentiating between septic arthritis and transient synovitis of the hip in children. J Bone Joint Surg Am 1999', u: 'https://pubmed.ncbi.nlm.nih.gov/10608376/' }
      ]
    },
    {
      id: 'ottawa',
      name: { en: 'Ottawa ankle rules (adult)', ar: 'قواعد أوتاوا للكاحل (البالغين)' },
      intro: { en: 'For traumatic ankle or midfoot pain. Tick the findings that are present.', ar: 'لألم الكاحل أو منتصف القدم بعد إصابة. علّم على الموجودات.' },
      fields: [
        { id: 'lat', type: 'check', label: { en: 'Point tenderness at the posterior edge (distal 6 cm) or tip of the lateral malleolus', ar: 'ألم موضعي عند الحافة الخلفية (آخر ٦ سم) أو طرف الكعب الوحشي' } },
        { id: 'med', type: 'check', label: { en: 'Point tenderness at the posterior edge (distal 6 cm) or tip of the medial malleolus', ar: 'ألم موضعي عند الحافة الخلفية (آخر ٦ سم) أو طرف الكعب الإنسي' } },
        { id: 'mt5', type: 'check', label: { en: 'Point tenderness at the base of the fifth metatarsal', ar: 'ألم موضعي عند قاعدة المشط الخامس' } },
        { id: 'nav', type: 'check', label: { en: 'Point tenderness at the navicular', ar: 'ألم موضعي عند العظم الزورقي' } },
        { id: 'walk', type: 'check', label: { en: 'Unable to take four steps, both immediately after injury and in the department', ar: 'لا يستطيع أخذ أربع خطوات، مباشرة بعد الإصابة وفي قسم الطوارئ' } }
      ],
      compute: function (v) {
        var r = C.ottawa({ lateralMalleolus: v.lat, medialMalleolus: v.med, fifthMetatarsalBase: v.mt5, navicular: v.nav, cannotWalk4Steps: v.walk });
        var a = r.ankleXray ? pick({ en: 'Ankle X-ray series indicated.', ar: 'يُطلب تصوير الكاحل بالأشعة.' }) : pick({ en: 'Ankle X-ray not indicated by the rule.', ar: 'القاعدة لا تستدعي تصوير الكاحل.' });
        var f = r.footXray ? pick({ en: 'Midfoot X-ray series indicated.', ar: 'يُطلب تصوير منتصف القدم بالأشعة.' }) : pick({ en: 'Midfoot X-ray not indicated by the rule.', ar: 'القاعدة لا تستدعي تصوير منتصف القدم.' });
        return { total: null, text: a + ' ' + f };
      },
      sources: [
        { t: 'Ottawa ankle rules (adult). NSW Emergency Care Institute, adapted from Stiell IG et al. JAMA 1994;271:827', u: 'https://aci.health.nsw.gov.au/ecat/appendices/ottawa-ankle-adult' },
        { t: 'Stiell IG et al. Decision rules for the use of radiography in acute ankle injuries. JAMA 1993;269:1127', u: 'https://doi.org/10.1001/jama.269.9.1127' }
      ]
    },
    {
      id: 'quickdash',
      name: { en: 'QuickDASH (arm, shoulder and hand disability score)', ar: 'مقياس QuickDASH (إعاقة الذراع والكتف واليد)' },
      intro: { en: 'Enter the 11 responses (1 to 5) from the completed patient questionnaire. At least 10 must be answered. The questionnaire wording belongs to its owners and is not reproduced here.', ar: 'أدخل الإجابات الـ ١١ (من ١ إلى ٥) من الاستبيان الذي أكمله المريض. يجب الإجابة على ١٠ على الأقل. نص الاستبيان ملك لأصحابه ولم يُنسخ هنا.' },
      fields: (function () { var a = []; for (var i = 1; i <= 11; i++) a.push({ id: 'q' + i, optional: true, label: { en: 'Item ' + i, ar: 'البند ' + i }, opts: [N(1), N(2), N(3), N(4), N(5)] }); return a; })(),
      compute: function (v) {
        var arr = []; for (var i = 1; i <= 11; i++) arr.push(v['q' + i] === undefined ? null : v['q' + i]);
        var s = C.quickdash(arr); if (s === null) return null;
        return { total: Math.round(s * 10) / 10, max: 100, text: pick({ en: 'Score = ((sum of responses / number answered) - 1) x 25. 0 is no disability, 100 is the most severe.', ar: 'الدرجة = ((مجموع الإجابات ÷ عدد الإجابات) - ١) × ٢٥. صفر يعني لا إعاقة و ١٠٠ أشد إعاقة.' }) };
      },
      sources: [
        { t: 'The QuickDASH Outcome Measure: Information for Users (scoring). Institute for Work & Health', u: 'https://dash.iwh.on.ca/sites/dash/files/downloads/QuickDASH_scoring_2010.pdf' }
      ]
    },
    {
      id: 'odi',
      name: { en: 'Oswestry Disability Index (low back pain)', ar: 'مؤشر أوزويستري للإعاقة (ألم أسفل الظهر)' },
      intro: { en: 'Enter the 10 section scores (0 to 5) from the completed patient questionnaire. Leave a section blank if the patient skipped it. The questionnaire wording belongs to its owners and is not reproduced here.', ar: 'أدخل درجات الأقسام العشرة (من ٠ إلى ٥) من الاستبيان الذي أكمله المريض. اترك القسم فارغًا إذا تخطاه المريض. نص الاستبيان ملك لأصحابه ولم يُنسخ هنا.' },
      fields: (function () { var a = []; for (var i = 1; i <= 10; i++) a.push({ id: 's' + i, optional: true, label: { en: 'Section ' + i, ar: 'القسم ' + i }, opts: [N(0), N(1), N(2), N(3), N(4), N(5)] }); return a; })(),
      compute: function (v) {
        var arr = []; for (var i = 1; i <= 10; i++) arr.push(v['s' + i] === undefined ? null : v['s' + i]);
        var s = C.odi(arr); if (s === null) return null;
        return { total: Math.round(s * 10) / 10, max: 100, text: pick({ en: 'Percentage = sum / (5 x sections answered) x 100. The denominator falls by 5 for each unanswered section.', ar: 'النسبة = المجموع ÷ (٥ × عدد الأقسام المجاب عليها) × ١٠٠. ينقص المقام ٥ لكل قسم لم يُجب عليه.' }), pct: true };
      },
      sources: [
        { t: 'Fairbank JCT, Pynsent PB. The Oswestry Disability Index. Spine 2000', u: 'https://pubmed.ncbi.nlm.nih.gov/11074683/' },
        { t: 'Oswestry Disability Index scoring made easy. Ann R Coll Surg Engl (denominator rule)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2647244/' }
      ]
    }
  ];

  var $ = function (s) { return document.querySelector(s); };
  var app = $('#app');

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) {
      if (k === 'class') e.className = attrs[k]; else if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }

  function sourcesBlock(list) {
    return el('div', { class: 'sources' }, [el('h3', { text: t('source') }), el('ul', {}, list.map(function (s) {
      return el('li', {}, [el('a', { href: s.u, target: '_blank', rel: 'noopener', dir: 'ltr', text: s.t })]);
    }))]);
  }

  function setLang(l) {
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', l); } catch (e) {}
    render();
  }

  function header(back) {
    return el('header', {}, [
      back ? el('a', { class: 'back', href: '#/', text: '\u2190 ' + t('back') }) : el('span'),
      el('div', { class: 'lang' }, [
        el('button', { class: lang() === 'en' ? 'on' : '', onclick: function () { setLang('en'); }, text: 'English', lang: 'en' }),
        el('button', { class: lang() === 'ar' ? 'on' : '', onclick: function () { setLang('ar'); }, text: 'العربية', lang: 'ar' })
      ])
    ]);
  }

  function footer() {
    return el('footer', {}, [el('p', { class: 'disc', text: t('disclaimer') }), el('p', { text: t('author') }), el('p', { text: t('offline') }),
      el('p', {}, [el('a', { href: 'https://github.com/ahmedeidmansy/ortho-toolkit', target: '_blank', rel: 'noopener', dir: 'ltr', text: 'github.com/ahmedeidmansy/ortho-toolkit' })])]);
  }

  function home() {
    var q = '';
    var wrap = el('div');
    var list = el('div');
    function draw() {
      list.innerHTML = '';
      var ql = q.trim().toLowerCase();
      var cs = calculators.filter(function (c) { return !ql || pick(c.name).toLowerCase().indexOf(ql) >= 0; });
      var ks = D.classifications.filter(function (c) { return !ql || pick(c.name).toLowerCase().indexOf(ql) >= 0; });
      if (!cs.length && !ks.length) list.appendChild(el('p', { class: 'muted', text: t('noResults') }));
      if (cs.length) { list.appendChild(el('h2', { text: t('calcs') })); cs.forEach(function (c) { list.appendChild(el('a', { class: 'card', href: '#/calc/' + c.id, text: pick(c.name) })); }); }
      if (ks.length) {
        list.appendChild(el('h2', { text: t('classes') }));
        Object.keys(D.regions).forEach(function (r) {
          var items = ks.filter(function (c) { return c.region === r; }); if (!items.length) return;
          list.appendChild(el('h3', { class: 'region', text: pick(D.regions[r]) }));
          items.forEach(function (c) { list.appendChild(el('a', { class: 'card', href: '#/class/' + c.id, text: pick(c.name) })); });
        });
      }
    }
    wrap.appendChild(el('h1', { text: t('title') }));
    wrap.appendChild(el('p', { class: 'muted', text: t('tagline') }));
    wrap.appendChild(el('input', { type: 'search', placeholder: t('search'), 'aria-label': t('search'), oninput: function (e) { q = e.target.value; draw(); } }));
    wrap.appendChild(list); draw();
    return wrap;
  }

  function calcPage(c) {
    var vals = {};
    var out = el('div', { class: 'result', 'aria-live': 'polite' });
    function update() {
      var r = c.compute(vals); out.innerHTML = '';
      if (!r) { out.appendChild(el('p', { class: 'muted', text: t('notCalc') })); return; }
      if (r.total !== null) out.appendChild(el('div', { class: 'total' }, [el('span', { text: t('total') + ': ' }), el('strong', { text: String(r.total) + (r.pct ? '%' : '') + (r.max && !r.pct ? ' / ' + r.max : '') })]));
      out.appendChild(el('p', { text: r.text }));
    }
    var form = el('div', { class: 'form' });
    c.fields.forEach(function (f) {
      if (f.type === 'check') {
        var cb = el('input', { type: 'checkbox', id: c.id + f.id, onchange: function (e) { vals[f.id] = e.target.checked; update(); } });
        form.appendChild(el('label', { class: 'check', for: c.id + f.id }, [cb, el('span', { text: pick(f.label) })]));
        vals[f.id] = false;
      } else {
        var sel = el('select', { id: c.id + f.id, onchange: function (e) { if (e.target.value === '') delete vals[f.id]; else vals[f.id] = Number(e.target.value); update(); } });
        sel.appendChild(el('option', { value: '', text: f.optional ? '- ' + t('notAnswered') : '-' }));
        f.opts.forEach(function (o) { sel.appendChild(el('option', { value: String(o.v), text: (c.id === 'quickdash' || c.id === 'odi') ? pick(o) : (o.v + ' = ' + pick(o)) })); });
        form.appendChild(el('div', { class: 'field' }, [el('label', { for: c.id + f.id, text: pick(f.label) }), sel]));
      }
    });
    update();
    return el('div', {}, [el('h1', { text: pick(c.name) }), el('p', { class: 'muted', text: pick(c.intro) }), form,
      el('button', { class: 'reset', onclick: render, text: t('reset') }), out, sourcesBlock(c.sources)]);
  }

  function classPage(c) {
    var detail = el('div', { class: 'detail', 'aria-live': 'polite' }, [el('p', { class: 'muted', text: t('pick') })]);
    var btns = [];
    var wrap = el('div', { class: 'grades' });
    c.grades.forEach(function (g, i) {
      var b = el('button', { class: 'grade', onclick: function () {
        btns.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        detail.innerHTML = '';
        detail.appendChild(el('h3', { text: t('selected') + ': ' + g[0] }));
        detail.appendChild(el('p', { text: lang() === 'ar' ? g[2] : g[1] }));
      } }, [el('span', { class: 'lbl', dir: 'ltr', text: g[0] }), el('span', { text: lang() === 'ar' ? g[2] : g[1] })]);
      btns.push(b); wrap.appendChild(b);
    });
    return el('div', {}, [el('h1', { text: pick(c.name) }), el('p', { class: 'muted', text: pick(c.note) }), detail, wrap, sourcesBlock(c.sources)]);
  }

  function render() {
    var h = location.hash || '#/'; var m = h.match(/^#\/(calc|class)\/(.+)$/);
    var body, back = false;
    if (m) {
      var src = m[1] === 'calc' ? calculators : D.classifications;
      var item = src.filter(function (x) { return x.id === m[2]; })[0];
      if (item) { body = m[1] === 'calc' ? calcPage(item) : classPage(item); back = true; }
    }
    if (!body) body = home();
    app.innerHTML = '';
    app.appendChild(header(back)); app.appendChild(body); app.appendChild(footer());
    window.scrollTo(0, 0);
    document.title = (m && back ? '' : '') + t('title');
  }

  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  var l0 = saved || ((navigator.language || '').slice(0, 2) === 'ar' ? 'ar' : 'en');
  document.documentElement.lang = l0; document.documentElement.dir = l0 === 'ar' ? 'rtl' : 'ltr';
  window.addEventListener('hashchange', render);
  render();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
