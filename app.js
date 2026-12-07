(function () {
  'use strict';
  var C = window.OrthoCalc, D = window.OrthoData;

  var UI = {
    en: {
      title: 'Ortho Toolkit', tagline: 'Free orthopaedic scores, criteria and classifications. Open on any phone, no install.',
      search: 'Search', calcs: 'Calculators', classes: 'Classifications', back: 'Back', source: 'Sources', reset: 'Reset',
      disclaimer: 'For education and reference only. Not a substitute for clinical judgment. Always check the original source. No patient data is collected or stored: everything runs on your device.',
      total: 'Total', result: 'Result', notAnswered: 'Not answered', pick: 'Tap a type to see it', selected: 'Selected',
      author: 'Author: @ahmedeidmansy. MIT licence. Open source on GitHub.',
      offline: 'Works offline after the first load.', noResults: 'No matches.', notCalc: 'Cannot calculate yet.',
      yes: 'Present', score: 'Score', verification: 'Verification', pending: 'Not yet verified (not live)', pendingNote: 'These items are not available as calculators or classifications yet because I could not confirm them against two independent sources. They are listed so nothing is hidden.', levelOne: 'Single source', levelTwo: 'Two independent sources', levelThree: 'Three independent sources', unit: 'Value', dev: 'Developer tools'
    },
    ar: {
      title: 'أدوات العظام', tagline: 'مقاييس ومعايير وتصنيفات العظام، مجانًا. تفتح على أي موبايل بدون تحميل.',
      search: 'بحث', calcs: 'الحاسبات', classes: 'التصنيفات', back: 'رجوع', source: 'المصادر', reset: 'مسح',
      disclaimer: 'للتعليم والمراجعة فقط. لا يغني عن الحكم الإكلينيكي. راجع المصدر الأصلي دائمًا. لا يتم جمع أو حفظ أي بيانات مرضى: كل شيء يعمل على جهازك.',
      total: 'المجموع', result: 'النتيجة', notAnswered: 'لم يُجب', pick: 'اضغط على نوع لعرضه', selected: 'المختار',
      author: 'المؤلف: @ahmedeidmansy. رخصة MIT. مفتوح المصدر على GitHub.',
      offline: 'يعمل بدون إنترنت بعد أول تحميل.', noResults: 'لا توجد نتائج.', notCalc: 'لا يمكن الحساب بعد.',
      yes: 'موجود', score: 'الدرجة', verification: 'التحقق', pending: 'غير موثّق بعد (غير مفعّل)', pendingNote: 'هذه العناصر غير متاحة كحاسبات أو تصنيفات بعد لأنني لم أتمكن من تأكيدها من مصدرين مستقلين. تُذكر هنا حتى لا يُخفى شيء.', levelOne: 'مصدر واحد', levelTwo: 'مصدران مستقلان', levelThree: 'ثلاثة مصادر مستقلة', unit: 'القيمة', dev: 'أدوات المطوّر'
    }
  };

  var LG = window.OrthoLangs;
  var forceEn = false;
  function lang() { var c = document.documentElement.lang; return LG.packs[c] ? c : 'en'; }
  function eff() { return forceEn ? 'en' : lang(); }
  function t(k) {
    var c = eff();
    if (UI[c] && UI[c][k] != null) return UI[c][k];
    var p = LG.packs[c];
    if (p && p.ui && p.ui[k] != null) return p.ui[k];
    return UI.en[k];
  }
  function pick(o) {
    var c = eff();
    if (o[c] != null) return o[c];
    var p = LG.packs[c];
    if (p && p.strings && o.en != null && p.strings[o.en] != null) return p.strings[o.en];
    return o.en;
  }
  function pickG(g) {
    var c = eff();
    if (c === 'ar') return g[2];
    var p = LG.packs[c];
    if (p && p.strings && p.strings[g[1]] != null) return p.strings[g[1]];
    return g[1];
  }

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
        { id: 'size', label: { en: 'Size of lesion (fraction of the cortex / bone width)', ar: 'حجم الآفة (كسر من سمك القشرة أو عرض العظم)' }, opts: [opt(1, 'Less than 1/3', 'أقل من ثلث'), opt(2, '1/3 to 2/3', 'من ثلث إلى ثلثين'), opt(3, 'More than 2/3', 'أكثر من ثلثين')] }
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
        { t: 'Mirels Classification (tables and interpretation). Classifications in Brief, Clin Orthop Relat Res 2010', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3049613/' },
        { t: 'DocMath Mirels calculator (independent transcription of the same table and bands)', u: 'https://docmath.ca/calc/mirels/' }
      ],
      verify: { level: 2,
        en: 'Two independent references agree on all four scoring tables and the bands (7 or less, 8, 9 or more). Not confirmed: the size item is worded as a fraction of the cortex in one source and of the bone diameter in the other. The original 1989 paper text was not available to me (abstract page only).',
        ar: 'مرجعان مستقلان يتفقان على جداول الدرجات الأربعة والفئات (٧ أو أقل، ٨، ٩ أو أكثر). غير مؤكد: بند الحجم مكتوب كنسبة من القشرة في مصدر وكنسبة من قطر العظم في الآخر. لم أتمكن من الاطلاع على نص ورقة ١٩٨٩ الأصلية (صفحة الملخص فقط).' }
    },
    {
      id: 'mess',
      name: { en: 'MESS (Mangled Extremity Severity Score, lower limb)', ar: 'مقياس MESS (شدة الطرف المهروس، الطرف السفلي)' },
      intro: { en: 'Four components. The ischaemia score is doubled if ischaemia lasts more than 6 hours. A guide only, not an absolute predictor.', ar: 'أربعة مكونات. تُضاعف درجة نقص التروية إذا استمر أكثر من ٦ ساعات. دليل مساعد فقط وليس مؤشرًا مطلقًا.' },
      fields: [
        { id: 'isch', label: { en: 'Limb ischaemia', ar: 'نقص تروية الطرف' }, opts: [opt(1, 'Pulse reduced or absent, perfusion normal', 'النبض ضعيف أو غائب لكن التروية طبيعية'), opt(2, 'Pulseless, paraesthesia or diminished capillary refill', 'لا نبض، مع تنميل أو بطء في امتلاء الشعيرات'), opt(3, 'Cool, paralysed, insensate, numb', 'بارد، مشلول، فاقد الإحساس، مخدّر')] },
        { id: 'injury', label: { en: 'Skeletal and soft tissue injury', ar: 'إصابة العظام والأنسجة الرخوة' }, opts: [opt(1, 'Low energy', 'طاقة منخفضة'), opt(2, 'Medium energy', 'طاقة متوسطة'), opt(3, 'High energy', 'طاقة عالية'), opt(4, 'Very high energy', 'طاقة عالية جدًا')] },
        { id: 'shock', label: { en: 'Shock', ar: 'الصدمة' }, opts: [opt(0, 'Systolic BP above 90 mmHg', 'الضغط الانقباضي أعلى من ٩٠'), opt(1, 'Transient hypotension', 'هبوط ضغط عابر'), opt(2, 'Persistent hypotension', 'هبوط ضغط مستمر')] },
        { id: 'age', label: { en: 'Age', ar: 'العمر' }, opts: [opt(0, 'Under 30 years', 'أقل من ٣٠ سنة'), opt(1, '30 to 50 years', 'من ٣٠ إلى ٥٠ سنة'), opt(2, 'Over 50 years', 'أكثر من ٥٠ سنة')] },
        { id: 'over6', type: 'check', label: { en: 'Ischaemia for more than 6 hours (doubles the ischaemia score)', ar: 'نقص التروية أكثر من ٦ ساعات (يضاعف درجة نقص التروية)' } }
      ],
      compute: function (v) {
        var r = C.mess(v.isch, v.injury, v.shock, v.age, v.over6); if (!r) return null;
        return { total: r.total, max: 14, text: r.atOrAbove7
          ? pick({ en: '7 or more: in the original derivation series (Johansen 1990), limbs scoring 7 or more went on to amputation. Later prospective data (Bosse 2001, 556 limbs) found low sensitivity: MESS must not be the sole criterion for amputation.', ar: '٧ أو أكثر: في سلسلة الاشتقاق الأصلية (جوهانسن ١٩٩٠) انتهت الأطراف التي بلغت ٧ أو أكثر بالبتر. بيانات مستقبلية لاحقة (بوس ٢٠٠١، ٥٥٦ طرفًا) أظهرت حساسية منخفضة: لا يجوز أن يكون MESS المعيار الوحيد لقرار البتر.' })
          : pick({ en: 'Below 7: below the published threshold. Later prospective data (Bosse 2001) found low sensitivity, so a low score does not exclude eventual amputation. Not a sole criterion.', ar: 'أقل من ٧: دون العتبة المنشورة. بيانات مستقبلية لاحقة (بوس ٢٠٠١) أظهرت حساسية منخفضة، فالدرجة المنخفضة لا تستبعد البتر لاحقًا. ليس معيارًا وحيدًا.' }) };
      },
      sources: [
        { t: 'Johansen K, Daines M, Howey T, Helfet D, Hansen ST Jr. Objective criteria accurately predict amputation following lower extremity trauma. J Trauma 1990;30(5):568-572', u: 'https://pubmed.ncbi.nlm.nih.gov/2194732/' },
        { t: 'Scoring table: Orthofracs, Mangled Extremity Severity Score', u: 'https://www.orthofracs.com/adult-fractures/principles/mangled-extremity-severity-score/' },
        { t: 'Threshold of 7 or more: Salvage versus amputation: utility of MESS in severely injured lower limbs (PMC)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2989115/' },
        { t: 'DocMath MESS calculator (transcribes Johansen 1990 Table II, incl. ischaemia wording)', u: 'https://docmath.ca/calc/mess/' },
        { t: 'The Bone School, Mangled Extremity Severity Score', u: 'https://www.boneschool.com/trauma-principles/amputations/mangled-extremity-severity-score' },
        { t: 'Cambridge Orthopaedics, the mangled extremity scores (summarises Bosse JBJS Am 2001;83:3-14)', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/trauma%20scores/mangled_extremity_scores.htm' }
      ],
      verify: { level: 2,
        en: 'Point values agree across four sources (Orthofracs, The Bone School, DocMath citing Johansen 1990 Table II, and the Johansen/Helfet abstracts for the four components). Threshold: three sources say "7 or more"; The Bone School writes "greater than 7", so I used "7 or more". Not confirmed: I could not open the full original paper. The ischaemia options use the wording DocMath transcribes from Table II. Known limits: low sensitivity in the Bosse prospective study.',
        ar: 'قيم الدرجات متفقة في أربعة مصادر (Orthofracs وThe Bone School وDocMath الذي ينقل الجدول II من جوهانسن ١٩٩٠، وملخصا جوهانسن/هيلفيت للمكونات الأربعة). العتبة: ثلاثة مصادر تقول «٧ أو أكثر» وThe Bone School تكتب «أكبر من ٧»، فاعتمدت «٧ أو أكثر». غير مؤكد: لم أتمكن من فتح الورقة الأصلية كاملة. تعريف خيارات نقص التروية مأخوذ من نقل DocMath للجدول II. حدود معروفة: حساسية منخفضة في دراسة بوس المستقبلية.' }
    },
    {
      id: 'kocher',
      name: { en: 'Kocher criteria (septic arthritis versus transient synovitis of the hip, children)', ar: 'معايير كوخر (التهاب المفصل الصديدي مقابل الالتهاب الزلالي العابر في الورك، الأطفال)' },
      intro: { en: 'Four yes/no predictors in a child with an acutely irritable hip. Tick each one that is present.', ar: 'أربعة عوامل (نعم/لا) عند طفل يعاني من ورك مثار حاد. علّم على كل عامل موجود.' },
      fields: [
        { id: 'fever', type: 'check', label: { en: 'History of fever (Medscape specifies measured temperature above 38.5 C)', ar: 'قصة حمى (يحددها موقع Medscape بحرارة مقاسة أعلى من ٣٨٫٥ مئوية)' } },
        { id: 'nwb', type: 'check', label: { en: 'Non-weight-bearing', ar: 'لا يحمل على الساق' } },
        { id: 'esr', type: 'check', label: { en: 'ESR 40 mm/h or more', ar: 'سرعة الترسيب ٤٠ ملم/ساعة أو أكثر' } },
        { id: 'wbc', type: 'check', label: { en: 'Serum WBC above 12,000 cells/mm3', ar: 'كريات الدم البيضاء أكثر من ١٢٬٠٠٠ في الملم المكعب' } }
      ],
      compute: function (v) {
        var r = C.kocher(v.fever, v.nwb, v.esr, v.wbc);
        var VAL = ['2', '9.5', '35', '72.8', '93'][r.count];
        return { total: r.count, max: 4, text: pick({ en: 'Original 1999 derivation: predicted probability of septic arthritis ' + r.probability + ' percent. In the later 2004 validation (as reported by Medscape) the risk was lower: ' + VAL + ' percent. Use the validation figure as the more conservative estimate of what to expect.', ar: 'الاشتقاق الأصلي ١٩٩٩: احتمال التهاب المفصل الصديدي ' + r.probability.replace('< ', 'أقل من ') + '٪. في دراسة التحقق اللاحقة ٢٠٠٤ (كما أوردها Medscape) كان الخطر أقل: ' + VAL + '٪. يُعد رقم دراسة التحقق تقديرًا أكثر تحفظًا لما يُتوقع.' }) };
      },
      sources: [
        { t: 'Kocher MS, Zurakowski D, Kasser JR. Differentiating between septic arthritis and transient synovitis of the hip in children. J Bone Joint Surg Am 1999;81:1662-1670', u: 'https://pubmed.ncbi.nlm.nih.gov/10608376/' },
        { t: 'Medscape Kocher criteria (also reports the 2004 validation)', u: 'https://reference.medscape.com/calculator/592/kocher-criteria-for-septic-arthritis' },
        { t: 'The limping child: when to worry and when to refer (BJGP Open/GP guide, cites Kocher 1999)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7449436/' }
      ],
      verify: { level: 2,
        en: 'The original abstract and Medscape agree on the four predictors and the 1999 probabilities (under 0.2, 3.0, 40.0, 93.1 or 93, 99.6 percent). Unconfirmed: the original abstract says "history of fever" while Medscape says measured temperature above 38.5 C; the 2004 validation figures come from Medscape only and I did not read that paper. The 2004 figures are lower, so the 1999 probabilities may overstate risk outside the derivation hospital.',
        ar: 'الملخص الأصلي وMedscape يتفقان على العوامل الأربعة واحتمالات ١٩٩٩ (أقل من ٠٫٢ و٣٫٠ و٤٠٫٠ و٩٣٫١ أو ٩٣ و٩٩٫٦٪). غير مؤكد: الملخص الأصلي يقول «قصة حمى» بينما Medscape يقول حرارة مقاسة فوق ٣٨٫٥ مئوية؛ أرقام دراسة التحقق ٢٠٠٤ من Medscape فقط ولم أقرأ تلك الورقة. أرقام ٢٠٠٤ أقل، لذا قد تبالغ احتمالات ١٩٩٩ في الخطر خارج مستشفى الاشتقاق.' }
    },
    {
      id: 'ottawa',
      name: { en: 'Ottawa ankle rules (adult)', ar: 'قواعد أوتاوا للكاحل (البالغين)' },
      intro: { en: 'For traumatic ankle or midfoot pain (the ankle series applies only if there is pain in the malleolar zone). Tick the findings that are present.', ar: 'لألم الكاحل أو منتصف القدم بعد إصابة (يُطبق جزء الكاحل فقط إذا وُجد ألم في منطقة الكعبين). علّم على الموجودات.' },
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
        { t: 'Stiell IG et al. Decision rules for the use of radiography in acute ankle injuries. JAMA 1993;269:1127', u: 'https://doi.org/10.1001/jama.269.9.1127' },
        { t: 'Diagnostic accuracy of the Ottawa ankle rule: systematic review and meta-analysis (PMC)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9502997/' },
        { t: 'Scottish Emergency Medicine guideline, Ottawa ankle rules (PDF)', u: 'https://www.cem.scot.nhs.uk/adult/ottawa.pdf' }
      ],
      verify: { level: 3,
        en: 'Three independent references (NSW ECI, a systematic review, a Scottish emergency medicine PDF) agree on every criterion, including the 6 cm distal posterior edge and four steps. The original 1993 paper text could not be opened. The rule is a screen to rule out fracture, not a diagnosis.',
        ar: 'ثلاثة مراجع مستقلة (NSW ECI ومراجعة منهجية وملف PDF للطوارئ في اسكتلندا) تتفق على كل المعايير، بما فيها ٦ سم من الحافة الخلفية السفلية وأربع خطوات. لم يمكن فتح نص ورقة ١٩٩٣ الأصلية. القاعدة فحص لاستبعاد الكسر وليست تشخيصًا.' }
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
        { t: 'The QuickDASH Outcome Measure: Information for Users (scoring). Institute for Work & Health', u: 'https://dash.iwh.on.ca/sites/dash/files/downloads/QuickDASH_scoring_2010.pdf' },
        { t: 'UCSF EARS, QuickDASH clinician scoring notes', u: 'https://ears.ucsf.edu/en/tools/occupational-therapy-adult-quickdash' },
        { t: 'OBERD, QuickDASH outcome measure', u: 'https://www.oberd.com/outcomes/quick-dash/' }
      ],
      verify: { level: 3,
        en: 'Three sources (the instrument owners, UCSF, OBERD) agree on the formula, the 1 to 5 scale, the 0 to 100 range, and the rule that at least 10 of 11 items must be answered. No numeric worked example was found. Optional work/sport modules are not included.',
        ar: 'ثلاثة مصادر (أصحاب الأداة وUCSF وOBERD) تتفق على المعادلة ومقياس ١ إلى ٥ ومدى ٠ إلى ١٠٠ وقاعدة وجوب الإجابة على ١٠ من ١١ بندًا على الأقل. لم أجد مثالًا عدديًا محلولًا. الوحدات الاختيارية للعمل والرياضة غير مضمنة.' }
    },
    {
      id: 'odi',
      name: { en: 'Oswestry Disability Index (low back pain)', ar: 'مؤشر أوزويستري للإعاقة (ألم أسفل الظهر)' },
      intro: { en: 'Enter the 10 section scores (0 to 5) from the completed patient questionnaire. Leave a section blank if the patient skipped it. The questionnaire wording belongs to its owners and is not reproduced here.', ar: 'أدخل درجات الأقسام العشرة (من ٠ إلى ٥) من الاستبيان الذي أكمله المريض. اترك القسم فارغًا إذا تخطاه المريض. نص الاستبيان ملك لأصحابه ولم يُنسخ هنا.' },
      fields: (function () { var a = []; for (var i = 1; i <= 10; i++) a.push({ id: 's' + i, optional: true, label: { en: 'Section ' + i, ar: 'القسم ' + i }, opts: [N(0), N(1), N(2), N(3), N(4), N(5)] }); return a; })(),
      compute: function (v) {
        var arr = []; for (var i = 1; i <= 10; i++) arr.push(v['s' + i] === undefined ? null : v['s' + i]);
        var s = C.odi(arr); if (s === null) return null;
        var bands = [[20, 'Minimal disability', 'إعاقة دنيا'], [40, 'Moderate disability', 'إعاقة متوسطة'], [60, 'Severe disability', 'إعاقة شديدة'], [80, 'Crippled', 'مقعِد (إعاقة بالغة)'], [100, 'Bed-bound or exaggerating symptoms', 'طريح الفراش أو مبالغة في الأعراض']];
        var bi = s <= 20 ? 0 : s <= 40 ? 1 : s <= 60 ? 2 : s <= 80 ? 3 : 4;
        return { total: Math.round(s * 10) / 10, max: 100, text: pick({ en: 'Percentage = sum / (5 x sections answered) x 100. The denominator falls by 5 for each unanswered section. Interpretation band (Fairbank, ncor.org.uk): ' + bands[bi][1] + '.', ar: 'النسبة = المجموع ÷ (٥ × عدد الأقسام المجاب عليها) × ١٠٠. ينقص المقام ٥ لكل قسم لم يُجب عليه. فئة التفسير (فيربانك، ncor.org.uk): ' + bands[bi][2] + '.' }), pct: true };
      },
      sources: [
        { t: 'Fairbank JCT, Pynsent PB. The Oswestry Disability Index. Spine 2000', u: 'https://pubmed.ncbi.nlm.nih.gov/11074683/' },
        { t: 'Oswestry Disability Index scoring made easy. Ann R Coll Surg Engl (denominator rule)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2647244/' },
        { t: 'ODI questionnaire v2.1a with scoring and interpretation (ncor.org.uk PDF)', u: 'https://ncor.org.uk/wp/wp-content/uploads/2012/12/Oswestry-Disability-questionnairev2.pdf' }
      ],
      verify: { level: 2,
        en: 'Two sources (an RCS England audit and the ncor.org.uk questionnaire PDF) agree on 0 to 5 per section, percentage of the maximum, and the reduced denominator for unanswered sections. The five interpretation bands (0-20, 21-40, 41-60, 61-80, 81-100) come from the ncor PDF only: one source. The Fairbank 2000 review abstract was read but does not state the formula.',
        ar: 'مصدران (تدقيق في الكلية الملكية للجراحين بإنجلترا وملف استبيان ncor.org.uk) يتفقان على ٠ إلى ٥ لكل قسم والنسبة من الحد الأقصى والمقام المخفض للأقسام غير المجاب عليها. فئات التفسير الخمس (٠-٢٠ و٢١-٤٠ و٤١-٦٠ و٦١-٨٠ و٨١-١٠٠) من ملف ncor فقط: مصدر واحد. ملخص مراجعة فيربانك ٢٠٠٠ قُرئ لكنه لا يذكر المعادلة.' }
    }
  ];

  window.OrthoScores.defs.forEach(function (d) {
    d.compute = function (v) {
      if (d.calc) { var x = d.calc(v); if (x && typeof x.text === 'object') x.text = pick(x.text); return x; }
      var r = window.OrthoScores.compute(d, v); if (!r) return null;
      var parts = [];
      if (r.band) parts.push(pick(r.band));
      if (d.extra) parts.push(pick(d.extra(r)));
      if (d.note) parts.push(pick(d.note));
      return { total: r.total, max: r.max, text: parts.join(' ') };
    };
    calculators.push(d);
  });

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

  function verifyBlock(v) {
    if (!v) return null;
    var lbl = v.level >= 3 ? t('levelThree') : v.level === 2 ? t('levelTwo') : t('levelOne');
    return el('div', { class: 'verify' }, [el('h3', { text: t('verification') + ': ' + lbl }), el('p', { text: pick(v) })]);
  }

  function sourcesBlock(list) {
    return el('div', { class: 'sources' }, [el('h3', { text: t('source') }), el('ul', {}, list.map(function (s) {
      return el('li', {}, [el('a', { href: s.u, target: '_blank', rel: 'noopener', dir: 'ltr', text: s.t })]);
    }))]);
  }

  function setLang(l) {
    var m = LG.meta(l) || LG.meta('en');
    document.documentElement.lang = m.code; document.documentElement.dir = m.dir;
    try { localStorage.setItem('lang', m.code); } catch (e) {}
    render();
  }

  function header(back) {
    var sel = el('select', { class: 'langsel', 'aria-label': 'Language', onchange: function () { setLang(sel.value); } },
      LG.list.map(function (m) { var o = el('option', { value: m.code, text: m.name + (m.machine ? ' *' : '') }); if (m.code === lang()) o.selected = true; return o; }));
    return el('header', {}, [
      back ? el('a', { class: 'back', href: '#/', text: '\u2190 ' + t('back') }) : el('span'),
      el('div', { class: 'lang' }, [sel])
    ]);
  }

  function banner() {
    var m = LG.meta(lang());
    if (!m || !m.machine) return null;
    var txt = t('machineNote') + (forceEn ? '' : '');
    return el('p', { class: 'mtbanner', text: txt });
  }

  function footer() {
    return el('footer', {}, [el('p', { class: 'disc', text: t('disclaimer') }), el('p', { text: t('author') }), el('p', { text: t('offline') }),
      el('p', {}, [el('a', { href: 'https://github.com/ahmedeidmansy/drmansytoolkit', target: '_blank', rel: 'noopener', dir: 'ltr', text: 'github.com/ahmedeidmansy/drmansytoolkit' })])]);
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
    if (window.OrthoScores.pending.length) wrap.appendChild(el('a', { class: 'card pend', href: '#/pending', text: t('pending') + ' (' + window.OrthoScores.pending.length + ')' }));
    wrap.appendChild(el('a', { class: 'card', href: '#/dev', text: t('dev') }));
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
      } else if (f.type === 'num') {
        var inp = el('input', { type: 'number', inputmode: 'decimal', step: 'any', id: c.id + f.id, oninput: function (e) { if (e.target.value === '') delete vals[f.id]; else vals[f.id] = Number(e.target.value); update(); } });
        form.appendChild(el('div', { class: 'field' }, [el('label', { for: c.id + f.id, text: pick(f.label) }), inp]));
      } else {
        var sel = el('select', { id: c.id + f.id, onchange: function (e) { if (e.target.value === '') delete vals[f.id]; else vals[f.id] = Number(e.target.value); update(); } });
        sel.appendChild(el('option', { value: '', text: f.optional ? '- ' + t('notAnswered') : '-' }));
        f.opts.forEach(function (o) { sel.appendChild(el('option', { value: String(o.v), text: (c.id === 'quickdash' || c.id === 'odi') ? pick(o) : (c.noPoints ? pick(o) : (o.v + ' = ' + pick(o))) })); });
        form.appendChild(el('div', { class: 'field' }, [el('label', { for: c.id + f.id, text: pick(f.label) }), sel]));
      }
    });
    update();
    return el('div', {}, [el('h1', { text: pick(c.name) }), el('p', { class: 'muted', text: pick(c.intro) }), form,
      el('button', { class: 'reset', onclick: render, text: t('reset') }), out, verifyBlock(c.verify), sourcesBlock(c.sources)]);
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
        detail.appendChild(el('p', { text: pickG(g) }));
      } }, [el('span', { class: 'lbl', dir: 'ltr', text: g[0] }), el('span', { text: pickG(g) })]);
      btns.push(b); wrap.appendChild(b);
    });
    return el('div', {}, [el('h1', { text: pick(c.name) }), el('p', { class: 'muted', text: pick(c.note) }), detail, wrap, verifyBlock(c.verify), sourcesBlock(c.sources)]);
  }

  function render() {
    var h = location.hash || '#/'; var m =
      h === '#/pending' ? null : null; m = h.match(/^#\/(calc|class)\/(.+)$/);
    var body, back = false;
    var dosing = false; forceEn = false;
    if (m && m[1] === 'calc' && LG.dosingIds.indexOf(m[2]) >= 0 && lang() !== 'en' && lang() !== 'ar') { dosing = true; }
    if (m) {
      forceEn = dosing;
      var src = m[1] === 'calc' ? calculators : D.classifications;
      var item = src.filter(function (x) { return x.id === m[2]; })[0];
      if (item) { body = m[1] === 'calc' ? calcPage(item) : classPage(item); back = true; }
    }
    if (!body && h === '#/pending') {
      body = el('div', {}, [el('h1', { text: t('pending') }), el('p', { class: 'muted', text: t('pendingNote') }),
        el('ul', {}, window.OrthoScores.pending.map(function (p) { return el('li', {}, [el('strong', { text: pick(p.name) }), el('span', { text: ' - ' + pick(p.note) })]); }))]);
      back = true;
    }
    if (!body && h === '#/dev' && window.OrthoDev) { body = window.OrthoDev.page(lang()); back = true; }
    if (!body) body = home();
    app.innerHTML = '';
    var keep = forceEn; forceEn = false;
    app.appendChild(header(back));
    var bn = banner(); if (bn) app.appendChild(bn);
    if (dosing) app.appendChild(el('p', { class: 'mtbanner', text: t('dosingEnglish') }));
    app.appendChild(body); app.appendChild(footer());
    forceEn = keep;
    window.scrollTo(0, 0);
    document.title = (m && back ? '' : '') + t('title');
  }

  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  var nav = (navigator.language || '').slice(0, 2);
  var l0 = (saved && LG.packs[saved]) ? saved : (nav === 'ar' ? 'ar' : 'en');
  var m0 = LG.meta(l0);
  document.documentElement.lang = m0.code; document.documentElement.dir = m0.dir;
  window.addEventListener('hashchange', render);
  render();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
