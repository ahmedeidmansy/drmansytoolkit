/* Score definitions added in batches. See SOURCES.md. */
(function (root) {
  var S = root.OrthoScores || require('./scores.js');
  var opt = function (v, en, ar) { return { v: v, en: en, ar: ar }; };
  var defs = S.defs;
  // BATCH_DEFS
  // ===== Batch 2 =====
  var chk = function (id, p, en, ar) { return { id: id, type: 'check', p: p, label: { en: en, ar: ar } }; };

  defs.push({
    id: 'sins', area: 'tumour-spine',
    name: { en: 'SINS (Spinal Instability Neoplastic Score)', ar: 'مقياس SINS (عدم ثبات العمود الفقري في الأورام)' },
    intro: { en: 'Six components, total 0 to 18, for spinal metastases.', ar: 'ستة مكونات، المجموع من ٠ إلى ١٨، لنقائل العمود الفقري.' },
    fields: [
      { id: 'loc', label: { en: 'Location', ar: 'الموضع' }, opts: [opt(3, 'Junctional (occiput-C2, C7-T2, T11-L1, L5-S1)', 'مناطق الاتصال (القذالي-C2، C7-T2، T11-L1، L5-S1)'), opt(2, 'Mobile spine (C3-C6, L2-L4)', 'العمود المتحرك (C3-C6، L2-L4)'), opt(1, 'Semirigid (T3-T10)', 'شبه الصلب (T3-T10)'), opt(0, 'Rigid (S2-S5)', 'الصلب (S2-S5)')] },
      { id: 'pain', label: { en: 'Pain (improves lying down and/or worse with movement or loading)', ar: 'الألم (يتحسن بالاستلقاء و/أو يزداد مع الحركة أو التحميل)' }, opts: [opt(3, 'Yes', 'نعم'), opt(1, 'Occasional pain, not mechanical', 'ألم متقطع غير ميكانيكي'), opt(0, 'Pain-free lesion', 'آفة بلا ألم')] },
      { id: 'lesion', label: { en: 'Bone lesion', ar: 'الآفة العظمية' }, opts: [opt(2, 'Lytic', 'حالّة'), opt(1, 'Mixed (lytic and blastic)', 'مختلطة'), opt(0, 'Blastic', 'بانية')] },
      { id: 'align', label: { en: 'Radiographic spinal alignment', ar: 'محاذاة العمود في الأشعة' }, opts: [opt(4, 'Subluxation or translation present', 'تحت خلع أو إزاحة'), opt(2, 'De novo deformity (kyphosis or scoliosis)', 'تشوه جديد (حدب أو جنف)'), opt(0, 'Normal alignment', 'محاذاة طبيعية')] },
      { id: 'collapse', label: { en: 'Vertebral body collapse', ar: 'انهيار جسم الفقرة' }, opts: [opt(3, 'More than 50% collapse', 'انهيار أكثر من ٥٠٪'), opt(2, 'Less than 50% collapse', 'انهيار أقل من ٥٠٪'), opt(1, 'No collapse, more than 50% of the body involved', 'لا انهيار مع إصابة أكثر من ٥٠٪ من الجسم'), opt(0, 'None of the above', 'لا شيء مما سبق')] },
      { id: 'post', label: { en: 'Posterolateral involvement (facet, pedicle or costovertebral joint fracture or tumour replacement)', ar: 'إصابة العناصر الخلفية الجانبية (كسر أو استبدال ورمي للمفصل الوجيهي أو الجسر أو المفصل الضلعي الفقري)' }, opts: [opt(3, 'Bilateral', 'ثنائية الجانب'), opt(1, 'Unilateral', 'أحادية الجانب'), opt(0, 'None of the above', 'لا شيء مما سبق')] }
    ],
    bands: [
      { min: 0, max: 6, en: '0 to 6: stable.', ar: '٠ إلى ٦: ثابت.' },
      { min: 7, max: 12, en: '7 to 12: indeterminate (possibly impending) instability. The authors recommend surgical assessment for current or possible instability (score 7 or more).', ar: '٧ إلى ١٢: عدم ثبات غير محسوم (محتمل وشيك). يوصي المؤلفون بتقييم جراحي عند وجود عدم ثبات حالي أو محتمل (الدرجة ٧ أو أكثر).' },
      { min: 13, max: 18, en: '13 to 18: unstable. Surgical assessment is recommended.', ar: '١٣ إلى ١٨: غير ثابت. يوصى بتقييم جراحي.' }
    ],
    examples: [{ vals: { loc: 3, pain: 3, lesion: 2, align: 4, collapse: 3, post: 3 }, total: 18 }, { vals: { loc: 0, pain: 0, lesion: 0, align: 0, collapse: 0, post: 0 }, total: 0 }, { vals: { loc: 2, pain: 3, lesion: 2, align: 0, collapse: 0, post: 0 }, total: 7 }],
    verify: { level: 3,
      en: 'Three sources agree on every item, every point value and the three bands: a PubMed Central reliability study reproducing the table, an orthopaedic summary of Fisher 2010, and a Duke-hosted copy. No published worked example was found, so the unit tests use boundary and sum checks.',
      ar: 'ثلاثة مصادر تتفق على كل بند وكل قيمة والفئات الثلاث: دراسة موثوقية في PubMed Central تنقل الجدول، وملخص جراحة العظام لورقة Fisher 2010، ونسخة مستضافة في Duke. لم أجد مثالًا محلولًا منشورًا، لذا تعتمد الاختبارات على الحدود والمجاميع.' },
    sources: [
      { t: 'Fisher CG et al. A novel classification system for spinal instability in neoplastic disease: an evidence-based approach and expert consensus from the Spine Oncology Study Group. Spine 2010', u: 'https://pubmed.ncbi.nlm.nih.gov/20562730/' },
      { t: 'Reliability of the Spinal Instability Neoplastic Score (SINS) among radiation oncologists (PMC; reproduces Table 1)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3995991/' },
      { t: 'Orthopedic Index summary of Fisher 2010', u: 'https://orthopedicindex.com/library/fisher-2010-a-novel-classification-system-for-spinal-instability-in-neoplastic-disease-an' },
      { t: 'Duke repository copy of the SINS text', u: 'https://dukespace.lib.duke.edu/server/api/core/bitstreams/8ec60c06-010b-4a7d-b5a5-a1e2d2c704a8/content' }
    ]
  });

  defs.push({
    id: 'tlics', area: 'spine',
    name: { en: 'TLICS (Thoracolumbar Injury Classification and Severity score)', ar: 'مقياس TLICS (تصنيف وشدة إصابات الظهر الصدري القطني)' },
    intro: { en: 'Three components. If several morphologies are present, score the most severe. Total 0 to 10.', ar: 'ثلاثة مكونات. إذا وُجد أكثر من نمط، سجّل الأشد. المجموع من ٠ إلى ١٠.' },
    fields: [
      { id: 'morph', label: { en: 'Injury morphology', ar: 'نمط الإصابة' }, opts: [opt(1, 'Compression fracture', 'كسر انضغاطي'), opt(2, 'Burst fracture (compression 1 plus burst modifier 1)', 'كسر انفجاري (انضغاط ١ مع معدّل الانفجار ١)'), opt(3, 'Translational or rotational', 'انزياح أو دوران'), opt(4, 'Distraction', 'تباعد (شد)')] },
      { id: 'plc', label: { en: 'Posterior ligamentous complex', ar: 'المركب الرباطي الخلفي' }, opts: [opt(0, 'Intact', 'سليم'), opt(2, 'Injury suspected or indeterminate', 'إصابة مشتبه بها أو غير محسومة'), opt(3, 'Injured', 'مصاب')] },
      { id: 'neuro', label: { en: 'Neurological status', ar: 'الحالة العصبية' }, opts: [opt(0, 'Intact', 'سليمة'), opt(2, 'Nerve root injury', 'إصابة جذر عصبي'), opt(2, 'Complete spinal cord injury', 'إصابة نخاعية كاملة'), opt(3, 'Incomplete spinal cord injury', 'إصابة نخاعية غير كاملة'), opt(3, 'Cauda equina syndrome', 'متلازمة ذيل الفرس')] }
    ],
    bands: [
      { min: 0, max: 3, en: '3 or less: nonoperative management in the published algorithm.', ar: '٣ أو أقل: علاج غير جراحي في الخوارزمية المنشورة.' },
      { min: 4, max: 4, en: '4: nonoperative or operative (the surgeon decides).', ar: '٤: علاج جراحي أو غير جراحي (يقرر الجراح).' },
      { min: 5, max: 10, en: '5 or more: operative management in the published algorithm.', ar: '٥ أو أكثر: علاج جراحي في الخوارزمية المنشورة.' }
    ],
    note: { en: 'Clinical factors can override the score. Accuracy of PLC assessment depends on the imaging used.', ar: 'قد تتغلب العوامل الإكلينيكية على الدرجة. دقة تقييم المركب الرباطي الخلفي تعتمد على التصوير المستخدم.' },
    examples: [
      { vals: { morph: 1, plc: 0, neuro: 0 }, total: 1, source: 'PMC6263590 case 1' },
      { vals: { morph: 2, plc: 2, neuro: 0 }, total: 4, source: 'PMC6263590 case 2' },
      { vals: { morph: 2, plc: 3, neuro: 3 }, total: 8, source: 'PMC6263590 case 3' }
    ],
    verify: { level: 3,
      en: 'Three sources agree on the point values (PMC2779435, Ars Neurochirurgica, Classifications in Brief PMC6263590). The thresholds (0-3, 4, 5 or more) agree between the first two; Ars Neurochirurgica writes "more than 4", the same thing for integers. The three worked cases in the Classifications in Brief article (totals 1, 4 and 8) are in the unit tests and pass.',
      ar: 'ثلاثة مصادر تتفق على قيم الدرجات (PMC2779435 وArs Neurochirurgica وClassifications in Brief PMC6263590). الحدود (٠-٣ و٤ و٥ أو أكثر) متفقة بين أول مصدرين؛ يكتب Ars Neurochirurgica «أكثر من ٤» وهو نفسه للأعداد الصحيحة. الحالات الثلاث المحلولة في مقال Classifications in Brief (المجاميع ١ و٤ و٨) ضمن الاختبارات وتنجح.' },
    sources: [
      { t: 'Thoracolumbar injury classification and severity score: a new paradigm for the treatment of thoracolumbar spine trauma (PMC)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2779435/' },
      { t: 'A New Classification of Thoracolumbar Injuries. Spine 2005 (original paper)', u: 'http://www.spinaldeformity.com/Educational/Spine%20Papers/AO%20Fellows%20Reading%20List/Vaccaro%202005.pdf' },
      { t: 'Ars Neurochirurgica, TLICS', u: 'https://www.ars-neurochirurgica.com/en/scores-and-classifications/thoracolumbar-injury-classification-and-severity-scale-tlics' },
      { t: 'Classifications in Brief: TLICS. Clin Orthop Relat Res (worked cases)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6263590/' }
    ]
  });

  defs.push({
    id: 'slic', area: 'spine',
    name: { en: 'SLIC (Subaxial Injury Classification score, cervical spine)', ar: 'مقياس SLIC (تصنيف إصابات الفقرات العنقية السفلية)' },
    intro: { en: 'Morphology, discoligamentous complex and neurological status. Score the most severe morphology.', ar: 'النمط، والمركب القرصي الرباطي، والحالة العصبية. سجّل أشد نمط.' },
    fields: [
      { id: 'morph', label: { en: 'Injury morphology', ar: 'نمط الإصابة' }, opts: [opt(1, 'Compression', 'انضغاط'), opt(2, 'Burst (compression 1 plus 1)', 'انفجاري (انضغاط ١ مع ١)'), opt(3, 'Distraction', 'تباعد (شد)'), opt(4, 'Rotation or translation', 'دوران أو انزياح')] },
      { id: 'dlc', label: { en: 'Discoligamentous complex', ar: 'المركب القرصي الرباطي' }, opts: [opt(0, 'Intact', 'سليم'), opt(1, 'Indeterminate', 'غير محسوم'), opt(2, 'Disrupted', 'ممزق')] },
      { id: 'neuro', label: { en: 'Neurological status', ar: 'الحالة العصبية' }, opts: [opt(0, 'Intact', 'سليمة'), opt(1, 'Root injury', 'إصابة جذر عصبي'), opt(2, 'Complete cord injury', 'إصابة نخاعية كاملة'), opt(3, 'Incomplete cord injury', 'إصابة نخاعية غير كاملة')] },
      { id: 'comp', type: 'check', p: 1, label: { en: 'Ongoing (continuous) cord compression in the setting of a neurological deficit (+1)', ar: 'ضغط مستمر على النخاع مع عجز عصبي (+١)' } }
    ],
    bands: [
      { min: 0, max: 3, en: '3 or less: nonoperative treatment in the published algorithm.', ar: '٣ أو أقل: علاج غير جراحي في الخوارزمية المنشورة.' },
      { min: 4, max: 4, en: '4: indeterminate, the surgeon decides.', ar: '٤: غير محسوم، يقرر الجراح.' },
      { min: 5, max: 10, en: '5 or more: operative treatment in the published algorithm.', ar: '٥ أو أكثر: علاج جراحي في الخوارزمية المنشورة.' }
    ],
    examples: [{ vals: { morph: 2, dlc: 0, neuro: 0, comp: false }, total: 2, source: 'Neurosurg Focus 2008 case (C7 burst, DLC intact, neuro intact)' }, { vals: { morph: 4, dlc: 2, neuro: 3, comp: true }, total: 10 }],
    verify: { level: 3,
      en: 'Three sources agree on the point values: development paper in PMC3032869 and the Neurosurgical Focus article, plus the UW radiology reference. UW writes "incomplete cord injury with ongoing compression 4", which equals 3 plus 1. The Neurosurgical Focus worked case (burst, intact, intact = 2) is in the unit tests. Thresholds are given in the Neurosurgical Focus article as under 4 nonoperative and 5 or more operative, with 4 indeterminate (UW).',
      ar: 'ثلاثة مصادر تتفق على قيم الدرجات: ورقة التطوير PMC3032869 ومقال Neurosurgical Focus ومرجع الأشعة في UW. يكتب UW «إصابة نخاعية غير كاملة مع ضغط مستمر ٤» وهو يساوي ٣ زائد ١. الحالة المحلولة في Neurosurgical Focus (انفجاري، سليم، سليمة = ٢) ضمن الاختبارات. الحدود في مقال Neurosurgical Focus: أقل من ٤ غير جراحي و٥ أو أكثر جراحي، و٤ غير محسوم (UW).' },
    sources: [
      { t: 'The Subaxial Cervical Spine Injury Classification System. Spine 2007 (original paper)', u: 'https://doi.org/10.1097/brs.0b013e3181557b92' },
      { t: 'The Development and Evaluation of the Subaxial Injury Classification Scoring System for Cervical Spine Trauma (PMC)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3032869/' },
      { t: 'Subaxial cervical spine trauma classification: the SLIC system and case examples. Neurosurg Focus 2008;25(5):E8', u: 'https://thejns.org/focus/view/journals/neurosurg-focus/25/5/article-pE8.xml' },
      { t: 'UW Emergency Radiology, SLIC', u: 'https://faculty.washington.edu/jeff8rob/trauma-radiology-reference-resource/3-spine/subaxial-cervical-spine-injury-classification-slic/' }
    ]
  });

  defs.push({
    id: 'rust', area: 'trauma', noPoints: false,
    name: { en: 'RUST (Radiographic Union Scale for Tibial fractures)', ar: 'مقياس RUST (التئام كسور الظنبوب إشعاعيًا)' },
    intro: { en: 'Score each of the four cortices (anterior, posterior, medial, lateral) on AP and lateral radiographs of a tibial shaft fracture treated with an intramedullary nail. 1 = callus absent, fracture line visible. 2 = callus present, fracture line visible. 3 = callus present, fracture line invisible.', ar: 'قيّم كل قشرة من القشرات الأربع (الأمامية والخلفية والإنسية والوحشية) على الأشعة الأمامية الخلفية والجانبية لكسر جسم الظنبوب المعالج بمسمار نخاعي. ١ = لا يوجد كالس، وخط الكسر ظاهر. ٢ = يوجد كالس وخط الكسر ظاهر. ٣ = يوجد كالس وخط الكسر غير ظاهر.' },
    fields: ['AP view, medial cortex|AP: القشرة الإنسية', 'AP view, lateral cortex|AP: القشرة الوحشية', 'Lateral view, anterior cortex|الجانبية: القشرة الأمامية', 'Lateral view, posterior cortex|الجانبية: القشرة الخلفية'].map(function (x, i) {
      var a = x.split('|');
      return { id: 'c' + i, label: { en: a[0], ar: a[1] }, opts: [opt(1, 'Callus absent, fracture line visible', 'لا كالس، خط الكسر ظاهر'), opt(2, 'Callus present, fracture line visible', 'كالس موجود، خط الكسر ظاهر'), opt(3, 'Callus present, fracture line invisible', 'كالس موجود، خط الكسر غير ظاهر')] };
    }),
    bands: [{ min: 4, max: 12, en: 'Range 4 to 12: 4 means no healing and 12 means healed.', ar: 'المدى من ٤ إلى ١٢: ٤ يعني لا التئام و١٢ يعني التئامًا كاملًا.' }],
    note: { en: 'The sources read give no single validated cut-off for union, so none is shown. The original definition of 3 was interpreted in two ways at an independent centre (fracture line in the original cortex or in the bridging callus); that study settled on the bridging callus.', ar: 'المصادر التي قرأتها لا تحدد حدًا فاصلًا واحدًا مثبتًا للالتئام، لذا لا يُعرض حد. تعريف الدرجة ٣ الأصلي فُسر بطريقتين في مركز مستقل (خط الكسر في القشرة الأصلية أو في الكالس الجسري)؛ واستقرت تلك الدراسة على الكالس الجسري.' },
    examples: [{ vals: { c0: 1, c1: 1, c2: 1, c3: 1 }, total: 4 }, { vals: { c0: 3, c1: 3, c2: 3, c3: 3 }, total: 12 }],
    verify: { level: 2,
      en: 'Per-cortex criteria and the 4 to 12 range agree between the PMC review of fracture union and the independent-centre reliability study (Bone Joint Res 2016); the original Whelan 2010 abstract was read for the context only. No worked numeric example in the sources. No union threshold is stated.',
      ar: 'معايير كل قشرة والمدى ٤ إلى ١٢ متفقة بين مراجعة PMC عن التئام الكسور ودراسة الموثوقية في مركز مستقل (Bone Joint Res 2016)؛ وقُرئ ملخص Whelan 2010 الأصلي للسياق فقط. لا مثال عددي محلول في المصادر. لم يُذكر حد للالتئام.' },
    sources: [
      { t: 'Whelan DB et al. Development of the radiographic union score for tibial fractures for the assessment of tibial fracture healing after intramedullary fixation. J Trauma 2010', u: 'https://pubmed.ncbi.nlm.nih.gov/19996801/' },
      { t: 'Current Options for Determining Fracture Union (PMC; Table 1)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4590948/' },
      { t: 'The radiographic union scale in tibial (RUST) fractures: reliability at an independent centre. Bone Joint Res 2016;5:116-121', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5009237/' }
    ]
  });

  defs.push({
    id: 'beighton', area: 'general',
    name: { en: 'Beighton score (generalised joint hypermobility)', ar: 'مقياس بيتون (فرط حركة المفاصل العام)' },
    intro: { en: 'Nine points. Tick each positive manoeuvre (each side counts separately).', ar: 'تسع نقاط. علّم على كل مناورة إيجابية (كل جانب يُحسب منفصلًا).' },
    fields: [
      chk('f_l', 1, 'Left fifth finger passively bent back beyond 90 degrees', 'الخنصر الأيسر يُثنى للخلف أكثر من ٩٠ درجة'),
      chk('f_r', 1, 'Right fifth finger passively bent back beyond 90 degrees', 'الخنصر الأيمن يُثنى للخلف أكثر من ٩٠ درجة'),
      chk('t_l', 1, 'Left thumb touches the forearm', 'الإبهام الأيسر يلمس الساعد'),
      chk('t_r', 1, 'Right thumb touches the forearm', 'الإبهام الأيمن يلمس الساعد'),
      chk('e_l', 1, 'Left elbow hyperextends more than 10 degrees', 'المرفق الأيسر ينبسط أكثر من ١٠ درجات'),
      chk('e_r', 1, 'Right elbow hyperextends more than 10 degrees', 'المرفق الأيمن ينبسط أكثر من ١٠ درجات'),
      chk('k_l', 1, 'Left knee hyperextends more than 10 degrees', 'الركبة اليسرى تنبسط أكثر من ١٠ درجات'),
      chk('k_r', 1, 'Right knee hyperextends more than 10 degrees', 'الركبة اليمنى تنبسط أكثر من ١٠ درجات'),
      chk('spine', 1, 'Palms flat on the floor with knees straight (forward trunk flexion)', 'راحتا اليدين مسطحتان على الأرض والركبتان مستقيمتان (انحناء الجذع للأمام)')
    ],
    bands: [
      { min: 0, max: 3, en: 'Below 4 points. Below the cut-offs used by the sources.', ar: 'أقل من ٤ نقاط. دون الحدود التي تستخدمها المصادر.' },
      { min: 4, max: 4, en: '4 points. Meets the cut-off used by one source (4 or more with symptoms) but not the 5 or more cut-off of the other.', ar: '٤ نقاط. يبلغ حد مصدر واحد (٤ أو أكثر مع أعراض) ولا يبلغ حد ٥ أو أكثر في المصدر الآخر.' },
      { min: 5, max: 9, en: '5 or more: positive for generalised joint hypermobility (GeneReviews cut-off).', ar: '٥ أو أكثر: إيجابي لفرط الحركة المفصلية العام (حد GeneReviews).' }
    ],
    note: { en: 'Cut-offs differ between sources and with age, sex and ethnicity. The score is not a diagnosis.', ar: 'تختلف الحدود بين المصادر وبحسب العمر والجنس والعرق. المقياس ليس تشخيصًا.' },
    examples: [{ vals: {}, total: 0 }, { vals: { f_l: true, f_r: true, t_l: true, t_r: true, e_l: true, e_r: true, k_l: true, k_r: true, spine: true }, total: 9 }],
    verify: { level: 3,
      en: 'Three sources (GeneReviews table, Ehlers-Danlos Society, Cleveland Clinic) agree on the nine points and the manoeuvres. Not confirmed: the cut-off. GeneReviews uses 5 or more; Cleveland Clinic describes 4 or more together with joint pain. Both are shown.',
      ar: 'ثلاثة مصادر (جدول GeneReviews وجمعية Ehlers-Danlos وCleveland Clinic) تتفق على النقاط التسع والمناورات. غير مؤكد: الحد الفاصل. يستخدم GeneReviews ٥ أو أكثر، ويصف Cleveland Clinic ٤ أو أكثر مع ألم مفصلي. يُعرض الاثنان.' },
    sources: [
      { t: 'GeneReviews, Beighton criteria for joint hypermobility (Table 1)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK1244/table/eds.T.beighton_criteria_for_joint_hyperm/' },
      { t: 'The Ehlers-Danlos Society, The Beighton Scoring System', u: 'https://www.ehlers-danlos.com/resource/the-beighton-scoring-system/' },
      { t: 'Cleveland Clinic, Beighton score', u: 'https://my.clevelandclinic.org/health/diagnostics/24169-beighton-score' }
    ]
  });

  defs.push({
    id: 'nhfs', area: 'hip',
    name: { en: 'Nottingham Hip Fracture Score (30-day mortality)', ar: 'مقياس نوتنغهام لكسر الورك (الوفيات خلال ٣٠ يومًا)' },
    intro: { en: 'Admission score 0 to 10 for hip fracture surgery.', ar: 'درجة عند الدخول من ٠ إلى ١٠ لجراحة كسر الورك.' },
    fields: [
      { id: 'age', label: { en: 'Age', ar: 'العمر' }, opts: [opt(0, '65 years or under', '٦٥ سنة أو أقل'), opt(3, '66 to 85 years', 'من ٦٦ إلى ٨٥ سنة'), opt(4, '86 years or over', '٨٦ سنة أو أكثر')] },
      chk('male', 1, 'Male', 'ذكر'),
      chk('hb', 1, 'Haemoglobin 10 g/dL (100 g/L) or less on admission', 'الهيموغلوبين ١٠ غ/دل (١٠٠ غ/ل) أو أقل عند الدخول'),
      chk('amts', 1, 'Abbreviated mental test score 6/10 or less on admission', 'درجة الاختبار العقلي المختصر ٦/١٠ أو أقل عند الدخول'),
      chk('inst', 1, 'Living in an institution', 'يقيم في مؤسسة رعاية'),
      chk('comorb', 1, 'More than one comorbidity', 'أكثر من مرض مصاحب واحد'),
      chk('malig', 1, 'Active malignancy within the last 20 years', 'ورم خبيث نشط خلال آخر ٢٠ سنة')
    ],
    extra: function (r) {
      var t2008 = [0.4, 0.6, 1.0, 1.7, 2.9, 4.7, 7.6, 12.3, 18.2, 27.0, 38.0][r.total];
      var t2012 = (100 / (1 + Math.exp(5.012 - 0.481 * r.total))).toFixed(1);
      return { en: 'Predicted 30-day mortality: ' + t2008 + ' percent in the original 2008 table (Orthogeriatrics chapter table); ' + t2012 + ' percent by the recalibrated 2012 equation (reported by DocMath). Score 0 to 10.', ar: 'الوفيات المتوقعة خلال ٣٠ يومًا: ' + t2008 + '٪ في جدول ٢٠٠٨ الأصلي (جدول فصل Orthogeriatrics)؛ و' + t2012 + '٪ بحسب معادلة ٢٠١٢ المعاد معايرتها (كما أوردها DocMath). الدرجة من ٠ إلى ١٠.' };
    },
    examples: [{ vals: { age: 0 }, total: 0 }, { vals: { age: 4, male: true, hb: true, amts: true, inst: true, comorb: true, malig: true }, total: 10 }, { vals: { age: 3, male: true }, total: 4 }],
    verify: { level: 2,
      en: 'The point values agree between the Orthogeriatrics chapter table (NCBI Bookshelf, open access) and DocMath citing Maxwell 2008. The original 2008 paper abstract was read. Mortality: the 2008 table is from the Orthogeriatrics chapter; the 2012 recalibrated equation is from DocMath only (one source, the 2012 paper was not read). The two give different percentages, which is expected after recalibration. The chapter says "more than one comorbidity" and DocMath says "2 or more": the same.',
      ar: 'قيم الدرجات متفقة بين جدول فصل Orthogeriatrics (NCBI Bookshelf، وصول مفتوح) وDocMath الذي ينقل Maxwell 2008. قُرئ ملخص ورقة ٢٠٠٨ الأصلية. الوفيات: جدول ٢٠٠٨ من فصل Orthogeriatrics؛ ومعادلة ٢٠١٢ المعاد معايرتها من DocMath فقط (مصدر واحد، ولم تُقرأ ورقة ٢٠١٢). يعطيان نسبتين مختلفتين وهذا متوقع بعد إعادة المعايرة. الفصل يقول «أكثر من مرض مصاحب» وDocMath يقول «٢ أو أكثر»: وهما متطابقان.' },
    sources: [
      { t: 'Maxwell MJ, Moran CG, Moppett IK. Development and validation of a preoperative scoring system to predict 30 day mortality in patients undergoing hip fracture surgery. Br J Anaesth 2008;101:511-517', u: 'https://www.bjanaesthesia.org/article/S0007-0912(17)34165-X/pdf' },
      { t: 'Orthogeriatrics (Springer open access), Table 8.2: the Nottingham hip fracture score', u: 'https://www.ncbi.nlm.nih.gov/books/NBK565590/table/ch8.Tab2/?report=objectonly' },
      { t: 'DocMath, NHFS (2012 recalibrated equation, Moppett et al. Br J Anaesth 2012;109:546-550)', u: 'https://docmath.ca/calc/nottingham_hip/' }
    ]
  });

  defs.push({
    id: 'ottawaknee', area: 'trauma', noPoints: true,
    name: { en: 'Ottawa knee rules (adult)', ar: 'قواعد أوتاوا للركبة (البالغين)' },
    intro: { en: 'For acute knee injury. A knee X-ray series is needed if ANY finding is present. Tick the findings present.', ar: 'لإصابة الركبة الحادة. يلزم تصوير الركبة بالأشعة إذا وُجد أي من الموجودات. علّم على الموجود.' },
    fields: [
      chk('age55', 1, 'Age 55 years or older', 'العمر ٥٥ سنة أو أكثر'),
      chk('fib', 1, 'Tenderness at the head of the fibula', 'ألم عند رأس الشظية'),
      chk('pat', 1, 'Isolated tenderness of the patella (no other bone tenderness around the knee)', 'ألم منعزل في الرضفة (دون ألم عظمي آخر حول الركبة)'),
      chk('flex', 1, 'Unable to flex the knee to 90 degrees', 'لا يستطيع ثني الركبة إلى ٩٠ درجة'),
      chk('walk', 1, 'Unable to bear weight for four steps, both immediately after injury and in the department', 'لا يستطيع حمل الوزن لأربع خطوات، مباشرة بعد الإصابة وفي قسم الطوارئ')
    ],
    calc: function (v) {
      var n = ['age55', 'fib', 'pat', 'flex', 'walk'].filter(function (k) { return v[k]; }).length;
      return { total: null, text: n > 0
        ? { en: 'Knee X-ray series indicated (' + n + ' finding' + (n > 1 ? 's' : '') + ' present).', ar: 'يُطلب تصوير الركبة بالأشعة (عدد الموجودات: ' + n + ').' }
        : { en: 'No finding present: knee X-ray not indicated by the rule.', ar: 'لا يوجد أي موجود: القاعدة لا تستدعي تصوير الركبة.' } };
    },
    verify: { level: 3,
      en: 'Three sources agree on all five criteria (NSW Emergency Care Institute, an Ottawa Health Research Institute card citing Stiell JAMA 1996, an RACGP review). The rule is for adults; it is a screen to rule out fracture, not a diagnosis.',
      ar: 'ثلاثة مصادر تتفق على المعايير الخمسة (NSW Emergency Care Institute وبطاقة معهد أوتاوا للأبحاث الصحية التي تستشهد بـ Stiell JAMA 1996 ومراجعة RACGP). القاعدة للبالغين؛ وهي فحص لاستبعاد الكسر وليست تشخيصًا.' },
    sources: [
      { t: 'Stiell IG et al. Prospective validation of a decision rule for the use of radiography in acute knee injuries. JAMA 1996;275:611-615 (Ottawa card)', u: 'https://web.ncf.ca/ex864/schedule/docs/cdr_knee_card.pdf' },
      { t: 'NSW Emergency Care Institute, Ottawa knee rules (adult)', u: 'https://aci.health.nsw.gov.au/ecat/appendices/ottawa-knee' },
      { t: 'RACGP, The Ottawa knee rules: a useful clinical decision tool', u: 'https://www.racgp.org.au/getattachment/623a6713-5905-4ce5-9135-ce0b54a21dbd/The-Ottawa-knee-rules.aspx' }
    ]
  });

  S.pending = [
    // PENDING
  ];
})(typeof window !== 'undefined' ? window : globalThis);
