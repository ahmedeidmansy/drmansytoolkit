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


  // ===== Batch 3: general formulas and local anaesthetic maximum dose =====
  var num = function (id, en, ar, min, max) { return { id: id, type: 'num', min: min, max: max, label: { en: en, ar: ar } }; };
  var sexF = { id: 'sex', label: { en: 'Sex', ar: 'الجنس' }, opts: [opt(1, 'Male', 'ذكر'), opt(0, 'Female', 'أنثى')] };
  var N = function (x, d) { return x.toFixed(d === undefined ? 1 : d); };
  var bad = function (v, def) {
    // returns null if all numeric fields present and in range; a message object if out of range; undefined if incomplete
    var miss = false;
    for (var i = 0; i < def.fields.length; i++) {
      var f = def.fields[i]; if (f.type !== 'num' || f.optional) continue;
      var x = v[f.id]; if (x === undefined || x === null || isNaN(x)) { miss = true; continue; }
      if (x < f.min || x > f.max) return { total: null, text: { en: 'Out of range: ' + f.label.en + ' must be between ' + f.min + ' and ' + f.max + '. Check the value and the unit. No result shown.', ar: 'خارج النطاق: يجب أن تكون قيمة "' + f.label.ar + '" بين ' + f.min + ' و' + f.max + '. تحقق من القيمة والوحدة. لا تظهر نتيجة.' } };
    }
    return miss ? undefined : null;
  };
  var prep = function (def) { // wraps calc with range check and sex check
    var inner = def.calc;
    def.calc = function (v) {
      var b = bad(v, def); if (b === undefined) return null; if (b) return b;
      if (def.fields.some(function (f) { return f.id === 'sex'; }) && (v.sex === undefined)) return null;
      return inner(v);
    };
  };
  var CHECK = { en: 'Check against your local formulary and the product information before use. This tool is not a substitute for clinical judgment.', ar: 'تحقق من الدليل الدوائي المحلي ومعلومات المنتج قبل الاستخدام. هذه الأداة لا تغني عن الحكم السريري.' };

  defs.push({
    id: 'bmi', area: 'general', noPoints: true,
    name: { en: 'Body mass index (adult)', ar: 'مؤشر كتلة الجسم (البالغين)' },
    intro: { en: 'Weight in kg divided by height in metres squared. For adults aged 18 and over.', ar: 'الوزن بالكيلوغرام مقسومًا على مربع الطول بالمتر. للبالغين من عمر ١٨ سنة فأكثر.' },
    fields: [num('h', 'Height (cm)', 'الطول (سم)', 100, 230), num('w', 'Weight (kg)', 'الوزن (كغ)', 25, 400)],
    calc: function (v) {
      var bmi = v.w / Math.pow(v.h / 100, 2), c;
      if (bmi < 18.5) c = ['under 18.5: underweight', 'أقل من ١٨٫٥: نقص وزن'];
      else if (bmi < 25) c = ['18.5 to 24.9: healthy range', '١٨٫٥ إلى ٢٤٫٩: ضمن المدى الصحي'];
      else if (bmi < 30) c = ['25 to 29.9: overweight', '٢٥ إلى ٢٩٫٩: زيادة وزن'];
      else c = ['30 or more: obese', '٣٠ أو أكثر: سمنة'];
      return { total: Number(N(bmi)), text: { en: 'BMI ' + N(bmi) + ' kg/m2, ' + c[0] + '. People from some ethnic backgrounds are at higher risk at a lower BMI (NICE NG246); BMI is a screen, not a diagnosis.', ar: 'مؤشر كتلة الجسم ' + N(bmi) + ' كغ/م²، ' + c[1] + '. بعض الأعراق أكثر عرضة للخطر عند مؤشر أقل (NICE NG246)؛ المؤشر فحص أولي وليس تشخيصًا.' } };
    },
    verify: { level: 2, en: 'Formula and the 18.5 / 25 / 30 cut-offs agree in two sources (NHS, NHS inform). NICE NG246 read for the ethnicity caveat only. Adults only.', ar: 'الصيغة وحدود ١٨٫٥ و٢٥ و٣٠ متفقة في مصدرين (NHS وNHS inform). قُرئ NICE NG246 لتحفظ العرق فقط. للبالغين فقط.' },
    sources: [
      { t: 'NHS, Overweight and obesity', u: 'https://www.nhs.uk/conditions/overweight-and-obesity/' },
      { t: 'NHS inform, How do I measure my BMI', u: 'https://www.nhsinform.scot/healthy-living/weight-loss/understanding-healthy-weight/how-do-i-measure-my-body-mass-index-bmi' },
      { t: 'NICE NG246, Overweight and obesity management (2025)', u: 'https://www.nice.org.uk/guidance/ng246/chapter/identifying-and-assessing-overweight-obesity-and-central-adiposity/' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'bsa', area: 'general', noPoints: true,
    name: { en: 'Body surface area (Mosteller and Du Bois)', ar: 'مساحة سطح الجسم (Mosteller وDu Bois)' },
    intro: { en: 'Shows both formulas. Mosteller: square root of (height cm x weight kg / 3600). Du Bois: 0.007184 x height^0.725 x weight^0.425.', ar: 'تُعرض الصيغتان. Mosteller: الجذر التربيعي لـ (الطول سم × الوزن كغ ÷ ٣٦٠٠). Du Bois: ‎0.007184 × الطول^0.725 × الوزن^0.425.' },
    fields: [num('h', 'Height (cm)', 'الطول (سم)', 40, 230), num('w', 'Weight (kg)', 'الوزن (كغ)', 2, 400)],
    calc: function (v) {
      var m = Math.sqrt(v.h * v.w / 3600), d = 0.007184 * Math.pow(v.h, 0.725) * Math.pow(v.w, 0.425);
      return { total: null, text: { en: 'Mosteller ' + N(m, 2) + ' m2. Du Bois ' + N(d, 2) + ' m2. Estimates only; formulas differ more at unusual body sizes.', ar: 'Mosteller ' + N(m, 2) + ' م². Du Bois ' + N(d, 2) + ' م². تقديرات فقط؛ تتباعد الصيغ أكثر عند الأحجام غير المعتادة.' } };
    },
    verify: { level: 3, en: 'Both formulas agree across StatPearls (NCBI), eviQ and Radiopaedia (Mosteller) with the original citations (Du Bois 1916, Mosteller NEJM 1987).', ar: 'الصيغتان متفقتان في StatPearls وeviQ وRadiopaedia (Mosteller) مع الاستشهادات الأصلية (Du Bois 1916، Mosteller NEJM 1987).' },
    sources: [
      { t: 'StatPearls, Body Surface Area (NCBI Bookshelf NBK559005)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK559005/' },
      { t: 'eviQ, Body surface area calculator (Du Bois and Du Bois 1916; Mosteller 1987)', u: 'https://www.eviq.org.au/clinical-resources/eviq-calculators/3198-body-surface-area-calculator' },
      { t: 'Radiopaedia, Body surface area', u: 'https://radiopaedia.org/articles/body-surface-area' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'crcl', area: 'general', noPoints: true,
    name: { en: 'Creatinine clearance (Cockcroft-Gault)', ar: 'تصفية الكرياتينين (Cockcroft-Gault)' },
    intro: { en: 'Adults. CrCl = (140 - age) x weight x 1.23 (men) or 1.04 (women) / serum creatinine in micromol/L. Enter height to also get the weight the NHS Greater Glasgow and Clyde guidance uses (actual weight if at or below ideal, otherwise adjusted weight).', ar: 'للبالغين. التصفية = (١٤٠ − العمر) × الوزن × ١٫٢٣ (رجال) أو ١٫٠٤ (نساء) ÷ الكرياتينين بالميكرومول/لتر. أدخل الطول للحصول أيضًا على الحساب بالوزن الذي يعتمده دليل NHS Greater Glasgow and Clyde (الوزن الفعلي إن كان مساويًا للمثالي أو أقل، وإلا الوزن المعدّل).' },
    fields: [sexF, num('age', 'Age (years)', 'العمر (سنة)', 18, 110), num('w', 'Actual weight (kg)', 'الوزن الفعلي (كغ)', 30, 300), num('scr', 'Serum creatinine (micromol/L)', 'كرياتينين المصل (ميكرومول/لتر)', 20, 1500), { id: 'h', type: 'num', optional: true, min: 140, max: 220, label: { en: 'Height (cm), optional', ar: 'الطول (سم)، اختياري' } }],
    calc: function (v) {
      var k = v.sex === 1 ? 1.23 : 1.04;
      var cg = function (w) { return (140 - v.age) * w * k / v.scr; };
      var en = 'CrCl with actual weight: ' + N(cg(v.w)) + ' mL/min.', ar = 'التصفية بالوزن الفعلي: ' + N(cg(v.w)) + ' مل/دقيقة.';
      if (v.h !== undefined && !isNaN(v.h)) {
        if (v.h < 140 || v.h > 220) return { total: null, text: { en: 'Out of range: height must be between 140 and 220 cm (the guidance used here applies from 142 cm). No result shown.', ar: 'خارج النطاق: يجب أن يكون الطول بين ١٤٠ و٢٢٠ سم (يسري الدليل المستخدم من ١٤٢ سم). لا تظهر نتيجة.' } };
        if (v.h < 142) return { total: null, text: { en: 'Height under 142 cm (4 ft 8 in): the guidance used here says to seek pharmacy advice. No weight-adjusted result shown.', ar: 'الطول أقل من ١٤٢ سم: يوصي الدليل المستخدم باستشارة الصيدلية. لا تظهر نتيجة بالوزن المعدّل.' } };
        var inch = v.h / 2.54, ibw = (v.sex === 1 ? 50 : 45.5) + 2.3 * (inch - 60), adj = ibw + 0.4 * (v.w - ibw), used = v.w <= ibw ? v.w : adj;
        en += ' Ideal weight ' + N(ibw) + ' kg; weight used ' + N(used) + ' kg (' + (v.w <= ibw ? 'actual' : 'adjusted') + '): CrCl ' + N(cg(used)) + ' mL/min.';
        ar += ' الوزن المثالي ' + N(ibw) + ' كغ؛ الوزن المستخدم ' + N(used) + ' كغ (' + (v.w <= ibw ? 'الفعلي' : 'المعدّل') + ')؛ التصفية ' + N(cg(used)) + ' مل/دقيقة.';
      }
      en += ' MSF suggests ideal weight if BMI is over 25, so methods differ; follow the drug\'s own product information for which to use. ' + CHECK.en;
      ar += ' توصي MSF بالوزن المثالي عند مؤشر كتلة جسم فوق ٢٥، فالطرق تختلف؛ اتبع معلومات المنتج للدواء المعني. ' + CHECK.ar;
      return { total: null, text: { en: en, ar: ar } };
    },
    tests: 'crcl',
    verify: { level: 2, en: 'The formula and the 1.23 / 1.04 constants agree in two sources (NHS GGC handbook, MSF guidelines 2022), and the MSF worked example (woman, 50 kg, 46 years, creatinine 212: 23.1 mL/min) is reproduced exactly by the unit test. Weight choice is where guidance differs (GGC adjusted weight vs MSF ideal weight), so both are flagged. Ideal weight uses the GGC inch formula. Valid for adults only.', ar: 'الصيغة والثابتان ١٫٢٣ / ١٫٠٤ متفقة في مصدرين (دليل NHS GGC وإرشادات MSF 2022)، ويعيد اختبار الوحدة مثال MSF المحلول (امرأة ٥٠ كغ و٤٦ سنة وكرياتينين ٢١٢: ٢٣٫١ مل/دقيقة) بدقة. الاختلاف بين الأدلة في اختيار الوزن (المعدّل في GGC مقابل المثالي في MSF) ولذلك يُنبَّه إليه. الوزن المثالي بصيغة البوصة في GGC. للبالغين فقط.' },
    sources: [
      { t: 'NHS Greater Glasgow and Clyde, Manual calculation of creatinine clearance', u: 'https://handbook.ggcmedicines.org.uk/guidelines/infections/manual-calculation-of-creatinine-clearance/' },
      { t: 'MSF Medical Guidelines, Appendix 12: dose adjustments in renal insufficiency (Jan 2022)', u: 'https://medicalguidelines.msf.org/en/viewport/TUB/english/appendix-12-dose-adjustments-in-renal-insufficiency-20324400.html' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'abl', area: 'arthroplasty', noPoints: true,
    name: { en: 'Blood volume (Nadler) and allowable blood loss (Gross)', ar: 'حجم الدم (Nadler) والفقد الدموي المسموح (Gross)' },
    intro: { en: 'Adults. Blood volume by Nadler 1962. Allowable blood loss = blood volume x (starting Hct - lowest acceptable Hct) / average of the two. The lowest acceptable Hct is your decision, not a published standard.', ar: 'للبالغين. حجم الدم حسب Nadler 1962. الفقد المسموح = حجم الدم × (الهيماتوكريت الابتدائي − أدنى هيماتوكريت مقبول) ÷ متوسط القيمتين. أدنى هيماتوكريت مقبول قرارك أنت وليس معيارًا منشورًا.' },
    fields: [sexF, num('h', 'Height (cm)', 'الطول (سم)', 120, 230), num('w', 'Weight (kg)', 'الوزن (كغ)', 30, 300), num('hi', 'Starting haematocrit (%)', 'الهيماتوكريت الابتدائي (٪)', 15, 65), num('hf', 'Lowest acceptable haematocrit (%)', 'أدنى هيماتوكريت مقبول (٪)', 10, 60)],
    calc: function (v) {
      if (v.hf >= v.hi) return { total: null, text: { en: 'The lowest acceptable haematocrit must be below the starting value. No result shown.', ar: 'يجب أن يكون أدنى هيماتوكريت مقبول أقل من القيمة الابتدائية. لا تظهر نتيجة.' } };
      var H = v.h / 100, bv = v.sex === 1 ? 0.3669 * H * H * H + 0.03219 * v.w + 0.6041 : 0.3561 * H * H * H + 0.03308 * v.w + 0.1833; // litres
      var mabl = bv * 1000 * (v.hi - v.hf) / ((v.hi + v.hf) / 2);
      return { total: null, text: { en: 'Estimated blood volume ' + N(bv, 2) + ' L. Allowable blood loss about ' + Math.round(mabl) + ' mL. A prediction from body size, not a transfusion trigger: rapid or ongoing loss and clinical signs matter more.', ar: 'حجم الدم المقدّر ' + N(bv, 2) + ' لتر. الفقد المسموح نحو ' + Math.round(mabl) + ' مل. تقدير من حجم الجسم وليس معيارًا لنقل الدم: الفقد السريع أو المستمر والعلامات السريرية أهم.' } };
    },
    tests: 'abl',
    verify: { level: 2, en: 'Nadler constants agree in two transcriptions (an apheresis-society teaching deck citing Surgery 1962;51:224, and a calculator documentation page); the PMC review names the formula but shows it as an image I could not read. The allowable-loss formula agrees across an anaesthesia text (Aneskey), a calculator page and the PMC review (Gross 1983, with the average of the two haematocrits as the denominator). I could not open the original 1962 or 1983 papers. Adults only.', ar: 'ثوابت Nadler متفقة في نسختين منقولتين (عرض تعليمي لجمعية الفصادة يستشهد بـ Surgery 1962;51:224 وصفحة توثيق حاسبة)؛ والمراجعة في PMC تسمّي الصيغة لكنها صورة لم أستطع قراءتها. صيغة الفقد المسموح متفقة في مرجع تخدير (Aneskey) وصفحة حاسبة ومراجعة PMC (Gross 1983 بالمتوسط في المقام). لم أستطع فتح ورقتي 1962 و1983 الأصليتين. للبالغين فقط.' },
    sources: [
      { t: 'Neyrinck M, Vrielink H. Math in donor apheresis (Nadler 1962 formula)', u: 'https://cdn.ymaws.com/www.apheresis.org/resource/collection/58D1AAF3-70A2-48B8-9CB0-5AE9BE984F9A/16.05.05_-_1525_-_RANCHO_MIRAGE_-_NEYRINCK.pdf' },
      { t: 'Nadler blood volume, formula documentation (Magent)', u: 'https://magentlab.com/docs/nadler' },
      { t: 'Fluid and transfusion management (Aneskey): MABL = EBV x (Hi - Hf) / Hav', u: 'https://aneskey.com/15-fluid-and-transfusion-management/' },
      { t: 'Int Orthop 2013: Blood loss estimation formulas in orthopaedic surgery (PMC3609988), Gross 1983', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3609988/' }
    ]
  }); prep(defs[defs.length - 1]);

  var LA = {
    lido: { name: { en: 'Lidocaine (plain)', ar: 'ليدوكايين (بدون أدرينالين)' }, mgkg: 3, cap: 300, sm: 'Cap 300 mg from the B. Braun SmPC (which allows up to 4.5 mg/kg; the more cautious 3 mg/kg used here is from WFSA and e-safe-anaesthesia).' },
    lidoadr: { name: { en: 'Lidocaine with adrenaline', ar: 'ليدوكايين مع الأدرينالين' }, mgkg: 7, cap: 500, sm: 'Cap 500 mg from two emc SmPCs.' },
    bupi: { name: { en: 'Bupivacaine (plain)', ar: 'بوبيفاكايين (بدون أدرينالين)' }, mgkg: 2, cap: 150, sm: 'Cap 150 mg from two emc SmPCs.' },
    pril: { name: { en: 'Prilocaine (plain)', ar: 'بريلوكايين (بدون أدرينالين)' }, mgkg: 6, cap: 400, sm: '' },
    priladr: { name: { en: 'Prilocaine with adrenaline', ar: 'بريلوكايين مع الأدرينالين' }, mgkg: 8, cap: 400, sm: 'Sources disagree: WFSA 2007 gives 9 mg/kg and e-safe-anaesthesia 8 mg/kg; the lower figure is shown. ' },
    bupiadr: { name: { en: 'Bupivacaine with adrenaline', ar: 'بوبيفاكايين مع الأدرينالين' }, mgkg: 2, cap: 150, sm: 'Sources disagree: WFSA 2007 gives 2.5 mg/kg and e-safe-anaesthesia 2 mg/kg; the lower figure is shown. ' }
  };
  var laDef;
  defs.push({
    id: 'lamax', area: 'general', noPoints: true,
    name: { en: 'Local anaesthetic maximum dose by weight', ar: 'الحد الأقصى لجرعة المخدر الموضعي حسب الوزن' },
    intro: { en: 'Maximum single dose for infiltration, from weight, capped at the SmPC absolute maximum. Where two sources disagree the lower (safer) figure is shown and the disagreement is stated in the result. Drugs with only one source are not offered: see the Not yet verified list.', ar: 'الحد الأقصى للجرعة الواحدة للارتشاح حسب الوزن، مع سقف أقصى مطلق من ملخص خصائص المنتج. عند اختلاف مصدرين تُعرض القيمة الأدنى (الأكثر أمانًا) مع ذكر الاختلاف في النتيجة. الأدوية ذات المصدر الواحد غير معروضة: انظر قائمة "لم يُتحقق منه بعد".' },
    fields: [
      { id: 'drug', label: { en: 'Drug', ar: 'الدواء' }, opts: [opt(1, 'Lidocaine (plain)', 'ليدوكايين (بدون أدرينالين)'), opt(2, 'Lidocaine with adrenaline', 'ليدوكايين مع الأدرينالين'), opt(3, 'Bupivacaine (plain)', 'بوبيفاكايين (بدون أدرينالين)'), opt(4, 'Bupivacaine with adrenaline', 'بوبيفاكايين مع الأدرينالين'), opt(5, 'Prilocaine (plain)', 'بريلوكايين (بدون أدرينالين)'), opt(6, 'Prilocaine with adrenaline', 'بريلوكايين مع الأدرينالين')] },
      num('w', 'Weight (kg)', 'الوزن (كغ)', 2, 150),
      { id: 'conc', label: { en: 'Solution strength (for the volume)', ar: 'تركيز المحلول (لحساب الحجم)' }, opts: [opt(0.25, '0.25% (2.5 mg/mL)', '٠٫٢٥٪ (٢٫٥ ملغ/مل)'), opt(0.5, '0.5% (5 mg/mL)', '٠٫٥٪ (٥ ملغ/مل)'), opt(1, '1% (10 mg/mL)', '١٪ (١٠ ملغ/مل)'), opt(2, '2% (20 mg/mL)', '٢٪ (٢٠ ملغ/مل)')] }
    ],
    calc: function (v) {
      if (v.drug === undefined || v.conc === undefined) return null;
      var b = bad(v, laDef); if (b === undefined) return null; if (b) return b;
      var d = LA[['', 'lido', 'lidoadr', 'bupi', 'bupiadr', 'pril', 'priladr'][v.drug]], raw = d.mgkg * v.w, mg = Math.min(raw, d.cap), ml = mg / (v.conc * 10);
      var capped = raw > d.cap;
      return { total: null, text: { en: d.name.en + ': maximum ' + N(mg, 0) + ' mg (' + d.mgkg + ' mg/kg' + (capped ? ', capped at the ' + d.cap + ' mg absolute maximum' : ', absolute maximum ' + d.cap + ' mg') + '). ' + d.sm + 'At ' + v.conc + '% that is at most ' + N(ml) + ' mL. Total across all injections including blocks and any infusion. Source date: WFSA 2007, e-safe-anaesthesia, emc SmPCs read 2 Dec 2026. Use ideal body weight in obese patients (SmPC advice for children with high body weight). ' + CHECK.en,
        ar: d.name.ar + ': الحد الأقصى ' + N(mg, 0) + ' ملغ (' + d.mgkg + ' ملغ/كغ' + (capped ? '، مع سقف مطلق ' + d.cap + ' ملغ' : '، والسقف المطلق ' + d.cap + ' ملغ') + '). بتركيز ' + v.conc + '٪ يعادل ' + N(ml) + ' مل كحد أقصى. المجموع عبر كل الحقن بما فيها الإحصارات وأي تسريب. تاريخ المصادر: WFSA 2007 وe-safe-anaesthesia وملخصات emc بتاريخ ٢ ديسمبر ٢٠٢٦. استخدم الوزن المثالي لدى البدناء (إرشاد ملخص خصائص المنتج للأطفال ذوي الوزن الكبير). ' + CHECK.ar } };
    },
    tests: 'lamax',
    verify: { level: 2, en: 'Per-kg maxima agree in at least two independent sources for each drug offered: lidocaine plain 3 mg/kg (WFSA Anaesthesia Tutorial 49, e-safe-anaesthesia), lidocaine with adrenaline 7 mg/kg (WFSA, e-safe, emc SmPC), bupivacaine 2 mg/kg (WFSA, e-safe, emc SmPC for children). Absolute caps are from emc SmPCs (500 mg lidocaine with adrenaline; 150 mg bupivacaine; 300 mg plain lidocaine from one SmPC). Sources differ for plain lidocaine (SmPC allows 4.5 mg/kg): the lower value is shown. Prilocaine 6 mg/kg agrees between WFSA 2007 and e-safe-anaesthesia, with the 400 mg course cap from the BNF. Prilocaine with adrenaline (WFSA 9 vs e-safe 8 mg/kg) and bupivacaine with adrenaline (WFSA 2.5 vs e-safe 2 mg/kg) are offered at the lower figure with the disagreement stated in the result. Ropivacaine and levobupivacaine are not offered: only WFSA 2007 gives a per-kg figure and it marks both insufficient data; the BNF gives absolute block doses only.', ar: 'الحدود لكل كغ متفقة في مصدرين مستقلين على الأقل لكل دواء معروض: ليدوكايين بدون أدرينالين ٣ ملغ/كغ (WFSA وe-safe-anaesthesia)، ليدوكايين مع أدرينالين ٧ ملغ/كغ (WFSA وe-safe وemc)، بوبيفاكايين ٢ ملغ/كغ (WFSA وe-safe وemc للأطفال). السقوف المطلقة من ملخصات emc (٥٠٠ ملغ ليدوكايين مع أدرينالين؛ ١٥٠ ملغ بوبيفاكايين؛ ٣٠٠ ملغ للليدوكايين العادي من ملخص واحد). تختلف المصادر في الليدوكايين العادي (يسمح الملخص بـ ٤٫٥ ملغ/كغ) فتُعرض القيمة الأدنى. بريلوكايين ٦ ملغ/كغ متفق بين WFSA 2007 وe-safe-anaesthesia مع سقف ٤٠٠ ملغ للمسار من BNF. البريلوكايين مع الأدرينالين (٩ مقابل ٨ ملغ/كغ) والبوبيفاكايين مع الأدرينالين (٢٫٥ مقابل ٢ ملغ/كغ) معروضان بالقيمة الأدنى مع ذكر الاختلاف في النتيجة. الروبيفاكايين واللفوبيوبيفاكايين غير معروضين: WFSA 2007 وحده يعطي قيمة لكل كغ ويصفها بأنها بيانات غير كافية، وBNF يعطي جرعات مطلقة للإحصار فقط.' },
    sources: [
      { t: 'WFSA Anaesthesia Tutorial of the Week 49: Pharmacology for regional anaesthesia (2007)', u: 'https://resources.wfsahq.org/wp-content/uploads/049_english-1.pdf' },
      { t: 'e-safe-anaesthesia (e-LfH): maximum safe dose of local anaesthetic drugs', u: 'https://e-safe-anaesthesia.org/sessions/09_07/d/ELFH_Session/1308/tab_1485.html' },
      { t: 'emc SmPC: Lidocaine 1% with adrenaline 1:200,000', u: 'https://www.medicines.org.uk/emc/product/2397/smpc' },
      { t: 'emc SmPC: Lidocaine injection BP 2% (B. Braun)', u: 'https://www.medicines.org.uk/emc/product/15150/smpc' },
      { t: 'emc SmPC: Bupivacaine 0.5% (glass ampoules)', u: 'https://www.medicines.org.uk/emc/product/5763/smpc' },
      { t: 'emc SmPC: Bupivacaine 0.5% w/v solution for injection', u: 'https://www.medicines.org.uk/emc/product/13991/smpc' },
      { t: 'BNF (NICE): Prilocaine hydrochloride - maximum 400 mg per course', u: 'https://bnf.nice.org.uk/drugs/prilocaine-hydrochloride/' }
    ]
  }); laDef = defs[defs.length - 1]; prep(laDef);

  // ===== Batch 4: disease scores =====
  defs.push({
    id: 'lrinec', area: 'infection',
    name: { en: 'LRINEC (Laboratory Risk Indicator for Necrotising Fasciitis)', ar: 'مقياس LRINEC (المؤشر المخبري لخطر التهاب اللفافة التنخري)' },
    intro: { en: 'Six admission blood tests, total 0 to 13, in a patient with a severe soft tissue infection. A screening aid only: a low score does not exclude necrotising fasciitis, and the decision to explore is clinical.', ar: 'ست فحوص دم عند القبول، المجموع من ٠ إلى ١٣، لمريض مصاب بعدوى شديدة في الأنسجة الرخوة. أداة مساعدة للفحص فقط: الدرجة المنخفضة لا تستبعد التهاب اللفافة التنخري، والقرار بالاستكشاف سريري.' },
    fields: [
      { id: 'crp', label: { en: 'C-reactive protein (mg/L)', ar: 'البروتين التفاعلي C (ملغ/لتر)' }, opts: [opt(4, '150 or more', '١٥٠ أو أكثر'), opt(0, 'Under 150', 'أقل من ١٥٠')] },
      { id: 'wbc', label: { en: 'White cell count (x10^9/L)', ar: 'تعداد كريات الدم البيضاء (×10^9/لتر)' }, opts: [opt(0, 'Under 15', 'أقل من ١٥'), opt(1, '15 to 25', '١٥ إلى ٢٥'), opt(2, 'Over 25', 'أكثر من ٢٥')] },
      { id: 'hb', label: { en: 'Haemoglobin (g/dL)', ar: 'الهيموغلوبين (غ/ديسيلتر)' }, opts: [opt(0, 'Over 13.5', 'أكثر من ١٣٫٥'), opt(1, '11 to 13.5', '١١ إلى ١٣٫٥'), opt(2, 'Under 11', 'أقل من ١١')] },
      { id: 'na', label: { en: 'Sodium (mmol/L)', ar: 'الصوديوم (ملمول/لتر)' }, opts: [opt(2, 'Under 135', 'أقل من ١٣٥'), opt(0, '135 or more', '١٣٥ أو أكثر')] },
      { id: 'cr', label: { en: 'Creatinine (micromol/L)', ar: 'الكرياتينين (ميكرومول/لتر)' }, opts: [opt(2, 'Over 141', 'أكثر من ١٤١'), opt(0, '141 or less', '١٤١ أو أقل')] },
      { id: 'glu', label: { en: 'Glucose (mmol/L)', ar: 'الغلوكوز (ملمول/لتر)' }, opts: [opt(1, 'Over 10', 'أكثر من ١٠'), opt(0, '10 or less', '١٠ أو أقل')] }
    ],
    bands: [
      { min: 0, max: 5, en: '5 or less: low risk (risk under 50% in the 2004 paper, as tabulated in the systematic review). Does not exclude it.', ar: '٥ أو أقل: خطر منخفض (خطر أقل من ٥٠٪ في ورقة ٢٠٠٤ كما في جدول المراجعة المنهجية). لا يستبعد التشخيص.' },
      { min: 6, max: 7, en: '6 to 7: intermediate risk. The original authors recommend careful evaluation for necrotising fasciitis at 6 or more.', ar: '٦ إلى ٧: خطر متوسط. يوصي المؤلفون الأصليون بتقييم دقيق لالتهاب اللفافة التنخري عند ٦ أو أكثر.' },
      { min: 8, max: 13, en: '8 or more: high risk (risk over 75% in the 2004 paper, as tabulated in the systematic review).', ar: '٨ أو أكثر: خطر مرتفع (خطر أكثر من ٧٥٪ في ورقة ٢٠٠٤ كما في جدول المراجعة المنهجية).' }
    ],
    note: { en: 'Published figures. Original paper (Wong 2004), cut-off 6: positive predictive value 92.0%, negative predictive value 96.0%. Meta-analysis of 23 later studies (5982 patients, Fernando 2019): score 6 or more had sensitivity 68.2% and specificity 84.8%; score 8 or more had sensitivity 40.8% and specificity 94.9%. The authors conclude LRINEC had poor sensitivity and should not be used to rule out necrotising soft tissue infection; a high clinical suspicion warrants early surgical consultation. Do not delay it to wait for the score.', ar: 'أرقام منشورة. الورقة الأصلية (Wong 2004)، حد القطع ٦: القيمة التنبؤية الإيجابية ٩٢٫٠٪ والسلبية ٩٦٫٠٪. تحليل تلوي لـ ٢٣ دراسة لاحقة (٥٩٨٢ مريضًا، Fernando 2019): الدرجة ٦ أو أكثر حساسية ٦٨٫٢٪ ونوعية ٨٤٫٨٪؛ والدرجة ٨ أو أكثر حساسية ٤٠٫٨٪ ونوعية ٩٤٫٩٪. يستنتج المؤلفون أن حساسية LRINEC ضعيفة ولا ينبغي استخدامه لاستبعاد العدوى التنخرية للأنسجة الرخوة؛ والشك السريري العالي يستدعي استشارة جراحية مبكرة. لا تؤخر ذلك انتظارًا للدرجة.' },
    examples: [
      { vals: { crp: 4, wbc: 2, hb: 2, na: 2, cr: 2, glu: 1 }, total: 13 },
      { vals: { crp: 4, wbc: 1, hb: 1, na: 0, cr: 0, glu: 0 }, total: 6 },
      { vals: { crp: 0, wbc: 0, hb: 0, na: 0, cr: 0, glu: 0 }, total: 0 }
    ],
    verify: { level: 3, en: 'Point values agree in three sources (systematic review PMC5449710, University of Colorado trauma protocol, emed.ie); the original paper abstract (Wong 2004, Crit Care Med) confirms the threshold of 6 or more. CRP is written "150 or more" in two sources and "over 150" in the review, so exactly 150 is scored 4 as in the original. The review table of the "modified" score contains a unit error (mg/dL), which I did not use. The risk range of the 6 to 7 band is not stated in the sources I read (only below 50% and above 75%), and the per-band PPVs of the original paper are not in its abstract; I could not open its full text, so only the cut-off 6 PPV and NPV are given. No published worked example found; examples are boundary and sum checks.', ar: 'قيم النقاط متفقة في ثلاثة مصادر (مراجعة منهجية PMC5449710 وبروتوكول جامعة كولورادو وemed.ie)، وملخص الورقة الأصلية (Wong 2004) يؤكد حد ٦ أو أكثر. كُتب CRP "١٥٠ أو أكثر" في مصدرين و"أكثر من ١٥٠" في المراجعة، فيُحتسب ١٥٠ بالضبط ٤ كما في الأصل. جدول النسخة "المعدّلة" في المراجعة فيه خطأ وحدات (ملغ/ديسيلتر) لم أستخدمه. لم تذكر المصادر التي قرأتها نطاق خطر الفئة ٦-٧ (فقط أقل من ٥٠٪ وأكثر من ٧٥٪)، ولم أستطع فتح النص الكامل للورقة الأصلية فلا تُعرض القيم التنبؤية لكل فئة بل لحد القطع ٦ فقط. لم يُوجد مثال محلول منشور؛ الأمثلة اختبارات حدود ومجاميع.' },
    sources: [
      { t: 'Fernando SM et al. NSTI: diagnostic accuracy of physical examination, imaging and LRINEC, systematic review and meta-analysis. Ann Surg 2019;269:58-65', u: 'https://pubmed.ncbi.nlm.nih.gov/29672405/' },
      { t: 'Wong CH et al. The LRINEC score. Crit Care Med 2004;32:1535-41 (PubMed abstract)', u: 'https://pubmed.ncbi.nlm.nih.gov/15241098/' },
      { t: 'LRINEC score for the assessment of early necrotising fasciitis: a systematic review (PMC5449710)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5449710/' },
      { t: 'University of Colorado, Trauma and acute care surgery protocol: LRINEC', u: 'https://medschool.cuanschutz.edu/docs/librariesprovider74/trauma-and-acute-care-surgery-pdfs/trauma-protocols/lrinec.pdf?sfvrsn=632041b9_2' },
      { t: 'emed.ie, Necrotising fasciitis', u: 'https://emed.ie/Infections/Nec-Fasc.php' }
    ]
  });

  defs.push({
    id: 'wells', area: 'vte',
    name: { en: 'Wells score for DVT (two-level, NICE)', ar: 'مقياس Wells للخثار الوريدي العميق (مستويان، NICE)' },
    intro: { en: 'Pre-test probability of deep vein thrombosis in a person with a suspected DVT. Tick what applies.', ar: 'الاحتمال المسبق للخثار الوريدي العميق لدى شخص يُشتبه بإصابته. علّم على ما ينطبق.' },
    fields: [
      chk('ca', 1, 'Active cancer (treatment ongoing, within the last 6 months, or palliative)', 'سرطان نشط (علاج جارٍ أو خلال آخر ٦ أشهر أو تلطيفي)'),
      chk('par', 1, 'Paralysis, paresis or recent plaster immobilisation of the legs', 'شلل أو خزل أو تثبيت حديث بالجبس للساقين'),
      chk('bed', 1, 'Recently bedridden for 3 days or more, or major surgery within the last 12 weeks needing general or regional anaesthesia', 'ملازمة الفراش ٣ أيام أو أكثر حديثًا، أو جراحة كبرى خلال آخر ١٢ أسبوعًا بتخدير عام أو ناحي'),
      chk('tend', 1, 'Localised tenderness along the distribution of the deep venous system', 'ألم موضعي على امتداد الجهاز الوريدي العميق'),
      chk('calf', 1, 'Calf swelling at least 3 cm larger than the asymptomatic leg', 'تورم الربلة أكبر بـ ٣ سم على الأقل من الساق السليمة'),
      chk('pit', 1, 'Pitting oedema confined to the symptomatic leg', 'وذمة انطباعية محصورة في الساق المصابة'),
      chk('coll', 1, 'Collateral superficial veins (non-varicose)', 'أوردة سطحية رديفة (غير دوالية)'),
      chk('prev', 1, 'Previously documented DVT', 'خثار وريدي عميق موثق سابقًا'),
      chk('alt', -2, 'An alternative diagnosis is at least as likely as DVT (subtract 2)', 'تشخيص بديل بنفس احتمال الخثار على الأقل (اطرح ٢)')
    ],
    bands: [
      { min: -2, max: 1, en: 'DVT unlikely (1 point or less). NICE CKS: offer a D-dimer test, with the result available within 4 hours if possible; consider an alternative diagnosis.', ar: 'الخثار غير محتمل (نقطة واحدة أو أقل). إرشاد NICE CKS: يُطلب فحص D-dimer ويُفضّل أن تصدر النتيجة خلال ٤ ساعات؛ ويُنظر في تشخيص بديل.' },
      { min: 2, max: 8, en: 'DVT likely (2 points or more). NICE CKS: offer a proximal leg vein ultrasound scan, with the result available within 4 hours if possible.', ar: 'الخثار محتمل (نقطتان أو أكثر). إرشاد NICE CKS: يُطلب تصوير فوق صوتي لأوردة الساق القريبة ويُفضّل أن تصدر النتيجة خلال ٤ ساعات.' }
    ],
    note: { en: 'The Society for Vascular Medicine page adds an "entire leg swollen" item and uses three levels; this page follows the NICE two-level version.', ar: 'تضيف صفحة Society for Vascular Medicine بند "تورم الساق كاملة" وتستخدم ثلاثة مستويات؛ هذه الصفحة تتبع نسخة NICE ذات المستويين.' },
    examples: [
      { vals: { ca: true, tend: true, calf: true }, total: 3 },
      { vals: { ca: true, tend: true, alt: true }, total: 0 },
      { vals: { ca: true, par: true, bed: true, tend: true, calf: true, pit: true, coll: true, prev: true }, total: 8 }
    ],
    verify: { level: 3, en: 'The eight one-point items, the minus-two item and the cut-off (2 or more = likely) agree in three UK sources (NICE CKS, NHS Dumfries and Galloway, NHS Dorset appendix) and, apart from one extra item and the three-level banding, the Society for Vascular Medicine. NICE CKS states NICE recommends the two-level version, which is used here. Pathway text is quoted from NICE CKS only.', ar: 'البنود الثمانية بنقطة واحدة وبند الناقص اثنين وحد القطع (٢ أو أكثر = محتمل) متفقة في ثلاثة مصادر بريطانية (NICE CKS وNHS Dumfries and Galloway وملحق NHS Dorset)، وكذلك Society for Vascular Medicine عدا بند إضافي وتقسيم ثلاثي. تذكر NICE CKS أن NICE توصي بنسخة المستويين المستخدمة هنا. نص المسار مقتبس من NICE CKS فقط.' },
    sources: [
      { t: 'NICE CKS, Deep vein thrombosis: management (two-level Wells score)', u: 'https://cks.nice.org.uk/topics/deep-vein-thrombosis/management/management/' },
      { t: 'NHS Dumfries and Galloway, Right Decisions: DVT', u: 'https://www.rightdecisions.scot.nhs.uk/dgrefhelp-nhs-dumfries-galloway/general-medicine/dvt/' },
      { t: 'NHS Dorset, Appendix C: two-level Wells score tables', u: 'https://nhsdorset.nhs.uk/Downloads/aboutus/finance/03_CVDS_0036%20Community%20DVT/03_CVDS_0036%20Appendix%20C%20Wells%20Score%20Tables.pdf' },
      { t: 'Society for Vascular Medicine, Wells score (three-level variant, for comparison)', u: 'https://mydeepveinthrombosis.com/dvt-risk-stratification-wells-score/' }
    ]
  });

  defs.push({
    id: 'icmpji', area: 'infection', noPoints: true,
    name: { en: 'Periprosthetic joint infection, 2018 ICM definition (hip and knee)', ar: 'تعريف ICM لعام 2018 لعدوى المفصل الاصطناعي (الورك والركبة)' },
    intro: { en: 'Tick what is present. Any major criterion means infected. Otherwise the pre-operative minor criteria are added up (CRP or D-dimer 2, ESR 1, synovial WBC or LE 3, alpha-defensin 3, synovial PMN 2, synovial CRP 1). If the result is not clear, tick "intraoperative findings assessed" and add those (histology 3, purulence 3, one positive culture 2).', ar: 'علّم على الموجود. أي معيار رئيسي يعني وجود عدوى. وإلا تُجمع المعايير الصغرى قبل العملية (CRP أو D-dimer ٢، ESR ١، كريات بيضاء أو LE في السائل الزليلي ٣، ألفا-ديفنسين ٣، PMN في السائل ٢، CRP في السائل ١). إذا لم تكن النتيجة حاسمة علّم "تم تقييم الموجودات أثناء العملية" وأضف (نسيج مرضي ٣، قيح ٣، زرع إيجابي واحد ٢).' },
    fields: [
      chk('maj1', 0, 'Major: two positive cultures with the same organism', 'رئيسي: زرعان إيجابيان لنفس الكائن'),
      chk('maj2', 0, 'Major: sinus tract communicating with the joint, or the prosthesis is visible', 'رئيسي: ناسور يتصل بالمفصل أو الجهاز الاصطناعي مرئي'),
      chk('crp', 2, 'Serum CRP over 10 mg/L or D-dimer over 860 ng/mL (2)', 'CRP المصل أكثر من ١٠ ملغ/لتر أو D-dimer أكثر من ٨٦٠ نانوغرام/مل (٢)'),
      chk('esr', 1, 'Serum ESR over 30 mm/h (1)', 'سرعة الترسيب في المصل أكثر من ٣٠ ملم/ساعة (١)'),
      chk('swbc', 3, 'Synovial WBC over 3000 cells/microlitre or leukocyte esterase ++ (3)', 'كريات بيضاء في السائل الزليلي أكثر من ٣٠٠٠/ميكرولتر أو LE ++ (٣)'),
      chk('adef', 3, 'Positive alpha-defensin (signal-to-cut-off ratio over 1) (3)', 'ألفا-ديفنسين إيجابي (نسبة الإشارة إلى الحد أكثر من ١) (٣)'),
      chk('spmn', 2, 'Synovial PMN over 80 percent (2)', 'نسبة PMN في السائل الزليلي أكثر من ٨٠٪ (٢)'),
      chk('scrp', 1, 'Synovial CRP over 6.9 mg/L (1)', 'CRP في السائل الزليلي أكثر من ٦٫٩ ملغ/لتر (١)'),
      chk('intra', 0, 'Intraoperative findings assessed (also use if the aspirate was a dry tap)', 'تم تقييم الموجودات أثناء العملية (يُستخدم أيضًا عند عدم الحصول على سائل)'),
      chk('hist', 3, 'Intraoperative: positive histology (3)', 'أثناء العملية: نسيج مرضي إيجابي (٣)'),
      chk('pus', 3, 'Intraoperative: purulence (3)', 'أثناء العملية: قيح (٣)'),
      chk('cult', 2, 'Intraoperative: one positive culture (2)', 'أثناء العملية: زرع إيجابي واحد (٢)')
    ],
    calc: function (v) {
      var pre = ['crp', 'esr', 'swbc', 'adef', 'spmn', 'scrp'].reduce(function (a, k) { return a + (v[k] ? { crp: 2, esr: 1, swbc: 3, adef: 3, spmn: 2, scrp: 1 }[k] : 0); }, 0);
      var op = ['hist', 'pus', 'cult'].reduce(function (a, k) { return a + (v[k] ? { hist: 3, pus: 3, cult: 2 }[k] : 0); }, 0);
      var en, ar;
      if (v.maj1 || v.maj2) { en = 'Infected: a major criterion is present.'; ar = 'عدوى: يوجد معيار رئيسي.'; return { total: null, text: { en: en + ' ' + CHECK.en, ar: ar + ' ' + CHECK.ar } }; }
      var tot = pre + ((v.intra || op > 0) ? op : 0), used = v.intra || op > 0;
      if (!used) {
        if (pre >= 6) { en = 'Infected'; ar = 'عدوى'; } else if (pre >= 2) { en = 'Possibly infected: the pre-operative score is inconclusive. Add intraoperative findings when available'; ar = 'عدوى محتملة: درجة ما قبل العملية غير حاسمة. أضف الموجودات أثناء العملية عند توفرها'; } else { en = 'Not infected'; ar = 'لا عدوى'; }
        return { total: pre, max: 12, text: { en: 'Pre-operative minor score ' + pre + ' of 12: ' + en + '. ' + CHECK.en, ar: 'درجة المعايير الصغرى قبل العملية ' + pre + ' من ١٢: ' + ar + '. ' + CHECK.ar } };
      }
      if (tot >= 6) { en = 'Infected'; ar = 'عدوى'; } else if (tot >= 4) { en = 'Inconclusive'; ar = 'غير حاسم'; } else { en = 'Not infected'; ar = 'لا عدوى'; }
      return { total: tot, max: 20, text: { en: 'Pre-operative ' + pre + ' plus intraoperative ' + op + ' = ' + tot + ': ' + en + ' (6 or more infected, 4 to 5 inconclusive, 3 or less not infected). ' + CHECK.en, ar: 'قبل العملية ' + pre + ' + أثناء العملية ' + op + ' = ' + tot + ': ' + ar + ' (٦ أو أكثر عدوى، ٤ إلى ٥ غير حاسم، ٣ أو أقل لا عدوى). ' + CHECK.ar } };
    },
    verify: { level: 3, en: 'Criteria, weights and cut-offs agree in three sources: a Bone Joint J comparison paper (PMC9533249), SICOT-J table 2, and the Scientific Reports table (the 2018 ICM definition, Parvizi et al. J Arthroplasty 2018). CRP is ">1 mg/dL" in SICOT-J and ">10 mg/L" elsewhere (same value). The sources read give one set of thresholds; I did not verify whether the original paper sets different thresholds for early postoperative or acute haematogenous infection, so check the original for those. This is a diagnostic definition, not a treatment guide. Other definitions (EBJIS 2021, MSIS, IDSA) are not included yet.', ar: 'المعايير والأوزان وحدود القطع متفقة في ثلاثة مصادر: ورقة مقارنة (PMC9533249) وجدول ٢ في SICOT-J وجدول Scientific Reports (تعريف ICM لعام 2018، Parvizi وزملاؤه). يُكتب CRP "أكثر من ١ ملغ/ديسيلتر" في SICOT-J و"أكثر من ١٠ ملغ/لتر" في غيره (القيمة نفسها). تعرض المصادر المقروءة مجموعة حدود واحدة؛ لم أتحقق إن كانت الورقة الأصلية تضع حدودًا مختلفة للعدوى المبكرة بعد العملية أو الدموية الحادة، فراجع الأصل. هذا تعريف تشخيصي وليس دليل علاج. التعريفات الأخرى (EBJIS 2021 وMSIS وIDSA) غير مضافة بعد.' },
    sources: [
      { t: 'Parvizi J et al. The 2018 definition of periprosthetic hip and knee infection. J Arthroplasty 2018 (abstract)', u: 'https://europepmc.org/article/MED/29551303' },
      { t: 'Diagnosing periprosthetic joint infections: a comparison of EBJIS 2021, ICM 2018 and IDSA 2013 (PMC9533249)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9533249/' },
      { t: 'SICOT-J 2021, Diagnosis and management of infected arthroplasty, Table 2', u: 'https://www.sicot-j.org/articles/sicotj/full_html/2021/01/sicotj210017/T2.html' },
      { t: 'Scientific Reports 2021, Table 1: evidence-based definition of PJI', u: 'https://www.nature.com/articles/s41598-020-80547-z/tables/1' }
    ]
  });

  defs.push({
    id: 'caprini', area: 'vte',
    name: { en: 'Caprini score (VTE risk, 2013 version)', ar: 'مقياس Caprini (خطر الخثار الوريدي، نسخة 2013)' },
    intro: { en: 'Surgical VTE risk assessment. Choose age, surgery and bed rest, then tick every risk factor that applies (now or within the past month unless stated). Add the 5-point items as they apply.', ar: 'تقييم خطر الخثار الوريدي الجراحي. اختر العمر والجراحة والراحة في الفراش ثم علّم كل عامل خطر ينطبق (الآن أو خلال الشهر الماضي ما لم يُذكر غير ذلك). أضف بنود الخمس نقاط حسب الانطباق.' },
    fields: [
      { id: 'age', label: { en: 'Age', ar: 'العمر' }, opts: [opt(0, '40 years or under', '٤٠ سنة أو أقل'), opt(1, '41 to 60 years', '٤١ إلى ٦٠'), opt(2, '61 to 74 years', '٦١ إلى ٧٤'), opt(3, '75 years or over', '٧٥ فأكثر')] },
      { id: 'surg', optional: true, label: { en: 'Planned surgery (do not score total joint replacement here, it is a 5-point item below)', ar: 'الجراحة المخططة (لا تحسب استبدال المفصل هنا فهو بند الخمس نقاط أدناه)' }, opts: [opt(0, 'None', 'لا يوجد'), opt(1, 'Minor surgery, under 45 minutes', 'جراحة صغرى أقل من ٤٥ دقيقة'), opt(2, 'Major surgery, over 45 minutes (including laparoscopic and arthroscopic)', 'جراحة كبرى أكثر من ٤٥ دقيقة (تشمل بالمنظار)')] },
      { id: 'bed', optional: true, label: { en: 'Bed rest or reduced mobility', ar: 'الراحة في الفراش أو قلة الحركة' }, opts: [opt(0, 'None', 'لا يوجد'), opt(1, 'Under 72 hours', 'أقل من ٧٢ ساعة'), opt(2, '72 hours or more', '٧٢ ساعة أو أكثر')] },
      chk('maj1', 1, '1 point: major surgery over 45 minutes within the past month', 'نقطة: جراحة كبرى أكثر من ٤٥ دقيقة خلال الشهر الماضي'),
      chk('varic', 1, '1 point: visible varicose veins (not spider veins)', 'نقطة: دوالي مرئية (ليست الشعيرات)'),
      chk('ibd', 1, '1 point: history of inflammatory bowel disease', 'نقطة: تاريخ مرض التهاب الأمعاء'),
      chk('swell', 1, '1 point: swollen legs (current)', 'نقطة: تورم الساقين (حالي)'),
      chk('bmi25', 1, '1 point: BMI over 25', 'نقطة: مؤشر كتلة الجسم أكثر من ٢٥'),
      chk('mi', 1, '1 point: heart attack', 'نقطة: احتشاء القلب'),
      chk('chf', 1, '1 point: congestive heart failure', 'نقطة: فشل القلب الاحتقاني'),
      chk('inf', 1, '1 point: serious infection (for example pneumonia)', 'نقطة: عدوى خطيرة (مثل الالتهاب الرئوي)'),
      chk('lung', 1, '1 point: chronic lung disease (for example COPD)', 'نقطة: مرض رئوي مزمن (مثل COPD)'),
      chk('hrt', 1, '1 point (women): oral contraceptive or hormone replacement therapy', 'نقطة (للنساء): حبوب منع الحمل أو العلاج الهرموني البديل'),
      chk('preg', 1, '1 point (women): pregnant or postpartum within 1 month', 'نقطة (للنساء): حمل أو نفاس خلال شهر'),
      chk('obst', 1, '1 point (women): unexplained stillbirth, recurrent miscarriage (3 or more), premature birth with pre-eclampsia or growth restriction', 'نقطة (للنساء): ولادة ميتة غير مفسرة أو إجهاض متكرر (٣ أو أكثر) أو ولادة مبكرة مع تسمم الحمل أو تأخر نمو'),
      chk('bmi40', 1, '1 point: BMI over 40', 'نقطة: مؤشر كتلة الجسم أكثر من ٤٠'),
      chk('smoke', 1, '1 point: smoking', 'نقطة: التدخين'),
      chk('dm', 1, '1 point: diabetes requiring insulin', 'نقطة: سكري يحتاج الأنسولين'),
      chk('chemo', 1, '1 point: chemotherapy', 'نقطة: علاج كيميائي'),
      chk('trans', 1, '1 point: blood transfusion', 'نقطة: نقل دم'),
      chk('hiv', 1, '1 point: HIV (listed in one of the two sources only)', 'نقطة: فيروس HIV (مذكور في أحد المصدرين فقط)'),
      chk('long2h', 1, '1 point: surgery longer than 2 hours (not for total joint replacement)', 'نقطة: جراحة أطول من ساعتين (ليس لاستبدال المفصل)'),
      chk('malig', 2, '2 points: malignancy, present or past (excluding non-melanoma skin cancer)', 'نقطتان: ورم خبيث حالي أو سابق (عدا سرطان الجلد غير الميلانيني)'),
      chk('cast', 2, '2 points: immobilising plaster cast within the past month', 'نقطتان: جبس مثبّت خلال الشهر الماضي'),
      chk('cvc', 2, '2 points: central venous access within the past month', 'نقطتان: قسطرة وريدية مركزية خلال الشهر الماضي'),
      chk('vte', 3, '3 points: history of VTE (DVT or pulmonary embolism)', 'ثلاث نقاط: تاريخ خثار وريدي (خثار عميق أو انصمام رئوي)'),
      chk('fam', 3, '3 points: family history of VTE', 'ثلاث نقاط: تاريخ عائلي للخثار الوريدي'),
      chk('thr', 3, '3 points: known thrombophilia, personal or family (for example factor V Leiden)', 'ثلاث نقاط: ميل للتخثر معروف شخصي أو عائلي (مثل العامل V لايدن)'),
      chk('tja', 5, '5 points: elective hip or knee replacement', 'خمس نقاط: استبدال مفصل ورك أو ركبة اختياري'),
      chk('fx', 5, '5 points: hip, pelvis or leg fracture', 'خمس نقاط: كسر في الورك أو الحوض أو الساق'),
      chk('trauma', 5, '5 points: serious trauma (for example multiple fractures)', 'خمس نقاط: رضح خطير (مثل كسور متعددة)'),
      chk('sci', 5, '5 points: spinal cord injury with paralysis', 'خمس نقاط: إصابة نخاع شوكي مع شلل'),
      chk('stroke', 5, '5 points: stroke', 'خمس نقاط: سكتة دماغية')
    ],
    note: { en: 'Risk cut-offs differ by population, so no single band is shown. From the Cronin 2019 paper: 5 or more is high risk for general surgery; in total joint replacement 10 or more was high risk (Krauss, 1078 patients); 12 or more was very high risk in hip fracture. This score estimates risk. It does not choose prophylaxis: follow your local VTE policy and NICE.', ar: 'تختلف حدود الخطر حسب الفئة فلا يُعرض نطاق واحد. من ورقة Cronin 2019: ٥ أو أكثر خطر مرتفع في الجراحة العامة؛ وفي استبدال المفاصل ١٠ أو أكثر خطر مرتفع (Krauss، ١٠٧٨ مريضًا)؛ و١٢ أو أكثر خطر مرتفع جدًا في كسر الورك. هذا المقياس يقدّر الخطر ولا يختار الوقاية: اتبع سياسة الخثار المحلية وإرشادات NICE.' },
    examples: [
      { vals: { age: 2, tja: true, bmi25: true }, total: 8 },
      { vals: { age: 3, fx: true }, total: 8 },
      { vals: { age: 0, surg: 1 }, total: 1 },
      { vals: { age: 1, surg: 2, bed: 2, malig: true, vte: true }, total: 10 }
    ],
    verify: { level: 2, en: 'Items and point values agree between the StatPearls table of the 2013 model and the Cronin et al 2019 completion guide (Clin Appl Thromb Hemost, with the Caprini group). Differences noted: BMI over 25 (Cronin) vs 25 or more (StatPearls); HIV appears only in Cronin. Cut-offs are population-specific and come from the Cronin paper only. Not in the sources: any recommendation to give or withhold a drug.', ar: 'البنود والنقاط متفقة بين جدول StatPearls للنسخة 2013 ودليل Cronin وزملائه 2019 (مع مجموعة Caprini). الفروق: مؤشر الكتلة أكثر من ٢٥ (Cronin) مقابل ٢٥ أو أكثر (StatPearls)؛ وHIV في Cronin فقط. حدود الخطر خاصة بكل فئة ومن ورقة Cronin وحدها. لا توجد في المصادر توصية بإعطاء دواء أو منعه.' },
    sources: [
      { t: 'Cronin M et al. Completion of the Updated Caprini Risk Assessment Model (2013 Version). Clin Appl Thromb Hemost 2019', u: 'https://capriniriskscore.org/wp-content/uploads/2025/02/Completion-of-the-Updated-Caprini-Risk-Assessment-Model-2013-Version.pdf' },
      { t: 'StatPearls: Caprini Risk Assessment Model 2013 (table)', u: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK616080/table/article-145196.table0/' }
    ]
  });

  var dif = function (id, en, ar, top) { return { id: id, label: { en: en, ar: ar }, opts: [opt(0, 'None', 'لا صعوبة'), opt(1, 'Some', 'بعض الصعوبة'), opt(2, top[0], top[1])] }; };
  defs.push({
    id: 'sarcf', area: 'frailty',
    name: { en: 'SARC-F (sarcopenia screen)', ar: 'مقياس SARC-F (فحص قلة العضل)' },
    intro: { en: 'Five self-reported items, total 0 to 10. A screen for people at risk of sarcopenia, not a diagnosis.', ar: 'خمسة بنود يبلّغ عنها المريض، المجموع ٠ إلى ١٠. فحص لمن هم معرضون لقلة العضل وليس تشخيصًا.' },
    fields: [
      dif('str', 'Strength: difficulty lifting and carrying about 4.5 kg (10 lb)', 'القوة: صعوبة رفع وحمل نحو ٤٫٥ كغ (١٠ باوند)', ['A lot or unable', 'صعوبة كبيرة أو عدم القدرة']),
      dif('walk', 'Assistance walking: difficulty walking across a room', 'المساعدة في المشي: صعوبة المشي عبر غرفة', ['A lot, uses aids, or unable', 'صعوبة كبيرة أو يستخدم وسائل مساعدة أو لا يستطيع']),
      dif('chair', 'Rise from a chair: difficulty transferring from a chair or bed', 'النهوض من الكرسي: صعوبة الانتقال من كرسي أو سرير', ['A lot or unable without help', 'صعوبة كبيرة أو لا يستطيع دون مساعدة']),
      dif('stairs', 'Climb stairs: difficulty climbing a flight of 10 stairs', 'صعود الدرج: صعوبة صعود ١٠ درجات', ['A lot or unable', 'صعوبة كبيرة أو عدم القدرة']),
      { id: 'falls', label: { en: 'Falls: number of falls in the past year', ar: 'السقوط: عدد مرات السقوط في السنة الماضية' }, opts: [opt(0, 'None', 'لا يوجد'), opt(1, '1 to 3 falls', '١ إلى ٣ مرات'), opt(2, '4 or more falls', '٤ مرات أو أكثر')] }
    ],
    bands: [
      { min: 0, max: 3, en: '0 to 3: low risk of sarcopenia.', ar: '٠ إلى ٣: خطر منخفض لقلة العضل.' },
      { min: 4, max: 10, en: '4 or more: at risk of sarcopenia.', ar: '٤ أو أكثر: معرّض لقلة العضل.' }
    ],
    examples: [ { vals: { str: 1, walk: 0, chair: 1, stairs: 2, falls: 0 }, total: 4 }, { vals: { str: 0, walk: 0, chair: 0, stairs: 0, falls: 0 }, total: 0 }, { vals: { str: 2, walk: 2, chair: 2, stairs: 2, falls: 2 }, total: 10 } ],
    verify: { level: 3, en: 'Items, 0 to 2 scoring and the cut-off of 4 agree in four sources: a PMC validation paper (PMC4799853, range 0 to 10 and score of 4 or more), Physiopedia, a cancer malnutrition and sarcopenia programme PDF, and a US Office on Women\'s Health sheet. The item wording here is a short paraphrase, not the licensed form wording. No worked example was found.', ar: 'البنود وتسجيل ٠ إلى ٢ وحد القطع ٤ متفقة في أربعة مصادر: ورقة تحقق في PMC (PMC4799853، المدى ٠ إلى ١٠ والدرجة ٤ فأكثر) وPhysiopedia وملف برنامج سوء التغذية وقلة العضل في السرطان ونشرة Office on Women\'s Health الأمريكية. صياغة البنود هنا مختصرة وليست نص الاستمارة. لم يُوجد مثال محلول.' },
    sources: [
      { t: 'Woo J et al. SARC-F: a symptom score to predict persons with sarcopenia at risk for poor functional outcomes (PMC4799853)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4799853/' },
      { t: 'Physiopedia, SARC-F', u: 'https://www.physio-pedia.com/SARC-F:_A_Simple_Questionnaire_to_Rapidly_Diagnose_Sarcopenia' },
      { t: 'Cancer Malnutrition and Sarcopenia programme, SARC-F (Apr 2026)', u: 'https://cancermalnutritionandsarcopenia.org.au/wp-content/uploads/2026/05/SARC-F-Apr26.pdf' },
      { t: 'US Office on Women\'s Health, Screening for sarcopenia', u: 'https://womenshealth.gov/sites/default/files/_documents/2025/sarcopenia/SarcopeniaScreening.pdf' }
    ]
  });

  defs.push({
    id: 'txarenal', area: 'arthroplasty', noPoints: true,
    name: { en: 'Tranexamic acid: reduced IV dose for renal impairment (SmPC table)', ar: 'حمض الترانيكساميك: الجرعة الوريدية المخفضة عند القصور الكلوي (جدول ملخص خصائص المنتج)' },
    intro: { en: 'Adults. Looks up the SmPC dose for mild to moderate renal impairment from serum creatinine and weight. It does not give the standard dose for normal renal function: for hip or knee replacement NICE says to see the BNF or SmPC, and an NHS Blood and Transplant toolkit gives 1 g by slow IV bolus over 10 minutes before surgery. NICE also says the total of IV plus topical tranexamic acid must not exceed 3 g, with 1 g to 2 g topical.', ar: 'للبالغين. يبحث عن جرعة ملخص خصائص المنتج للقصور الكلوي الخفيف إلى المتوسط حسب كرياتينين المصل والوزن. لا يعطي الجرعة المعتادة لوظيفة الكلى الطبيعية: في استبدال الورك أو الركبة تحيل NICE إلى BNF أو ملخص خصائص المنتج، ويذكر دليل NHS Blood and Transplant جرعة ١ غ وريديًا ببطء خلال ١٠ دقائق قبل الجراحة. وتنص NICE أيضًا ألا يتجاوز مجموع الوريدي والموضعي ٣ غ، مع ١ إلى ٢ غ موضعيًا.' },
    fields: [num('w', 'Weight (kg)', 'الوزن (كغ)', 30, 250), num('scr', 'Serum creatinine (micromol/L)', 'كرياتينين المصل (ميكرومول/لتر)', 20, 2000)],
    calc: function (v) {
      var b = bad(v, txaDef); if (b === undefined) return null; if (b) return b;
      var w = v.w, c = v.scr, en, ar;
      if (c < 120) { en = 'Serum creatinine under 120: the SmPC table gives no reduction. Use the standard dose from the BNF or product information.'; ar = 'كرياتينين المصل أقل من ١٢٠: لا يذكر جدول ملخص خصائص المنتج تخفيضًا. استخدم الجرعة المعتادة من BNF أو معلومات المنتج.'; }
      else if (c <= 249) { en = 'Creatinine 120 to 249: 10 mg/kg IV every 12 hours = ' + Math.round(10 * w) + ' mg per dose for ' + w + ' kg.'; ar = 'كرياتينين ١٢٠ إلى ٢٤٩: ١٠ ملغ/كغ وريديًا كل ١٢ ساعة = ' + Math.round(10 * w) + ' ملغ للجرعة لوزن ' + w + ' كغ.'; }
      else if (c <= 500) { en = 'Creatinine 250 to 500: 10 mg/kg IV every 24 hours = ' + Math.round(10 * w) + ' mg per dose for ' + w + ' kg.'; ar = 'كرياتينين ٢٥٠ إلى ٥٠٠: ١٠ ملغ/كغ وريديًا كل ٢٤ ساعة = ' + Math.round(10 * w) + ' ملغ للجرعة لوزن ' + w + ' كغ.'; }
      else { return { total: null, text: { en: 'Creatinine over 500: the SmPC table lists 5 mg/kg every 24 hours but the same SmPC lists severe renal impairment as a contraindication. No dose is shown. Take specialist advice. ' + CHECK.en, ar: 'كرياتينين أكثر من ٥٠٠: يذكر الجدول ٥ ملغ/كغ كل ٢٤ ساعة لكن الملخص نفسه يعدّ القصور الكلوي الشديد مانع استعمال. لا تُعرض جرعة. استشر مختصًا. ' + CHECK.ar } }; }
      en += ' Source: emc SmPCs for tranexamic acid injection, read 2 Dec 2026. Total IV plus topical for arthroplasty must not exceed 3 g (NICE QS206). Check contraindications in the SmPC (for example acute thrombosis, history of convulsions). ' + CHECK.en;
      ar += ' المصدر: ملخصات emc لحقن حمض الترانيكساميك، قُرئت ٢ ديسمبر ٢٠٢٦. يجب ألا يتجاوز مجموع الوريدي والموضعي في استبدال المفصل ٣ غ (NICE QS206). راجع موانع الاستعمال في الملخص (مثل الخثار الحاد وتاريخ التشنجات). ' + CHECK.ar;
      return { total: null, text: { en: en, ar: ar } };
    },
    tests: 'txa',
    verify: { level: 2, en: 'The creatinine bands and doses (120 to 249: 10 mg/kg every 12 h; 250 to 500: 10 mg/kg every 24 h; over 500: 5 mg/kg every 24 h) match in two emc SmPCs from different manufacturers, though generic SmPCs often share wording, so they may not be fully independent. NICE QS206 confirms that a reduced IV dose on serum creatinine as in the SmPC is intended in mild to moderate impairment and that severe impairment is a contraindication; the over-500 row conflicts with that, so it is withheld. The arthroplasty standard dose is not calculated. Dose per kg uses actual body weight as the SmPC states.', ar: 'نطاقات الكرياتينين والجرعات (١٢٠ إلى ٢٤٩: ١٠ ملغ/كغ كل ١٢ ساعة؛ ٢٥٠ إلى ٥٠٠: ١٠ ملغ/كغ كل ٢٤ ساعة؛ أكثر من ٥٠٠: ٥ ملغ/كغ كل ٢٤ ساعة) متطابقة في ملخصي emc لمصنّعين مختلفين، لكن ملخصات الأدوية الجنيسة كثيرًا ما تتشارك الصياغة فقد لا تكون مستقلة تمامًا. وتؤكد NICE QS206 أن المقصود جرعة وريدية مخفضة حسب كرياتينين المصل كما في الملخص عند القصور الخفيف إلى المتوسط، وأن القصور الشديد مانع استعمال؛ وصف "أكثر من ٥٠٠" يتعارض مع ذلك فلا يُعرض. الجرعة المعتادة في استبدال المفصل لا تُحسب. الجرعة لكل كغ بالوزن الفعلي كما في الملخص.' },
    sources: [
      { t: 'NICE QS206 Statement 3: Tranexamic acid during hip and knee replacement', u: 'https://www.nice.org.uk/guidance/qs206/chapter/Statement-3-Tranexamic-acid-during-hip-and-knee-replacement' },
      { t: 'emc SmPC: Tranexamic acid 500 mg/5 mL solution for injection/infusion', u: 'https://www.medicines.org.uk/emc/product/8835/smpc' },
      { t: 'emc SmPC: Tranexamic acid 100 mg/mL solution for injection', u: 'https://www.medicines.org.uk/emc/product/11894/smpc' },
      { t: 'NHS Blood and Transplant, Tranexamic acid in the prevention and management of bleeding (toolkit, 2026)', u: 'https://nhsbtdbe.blob.core.windows.net/umbraco-assets-corp/39032/txa-pbm-toolkit-final-2026.pdf' }
    ]
  }); var txaDef = defs[defs.length - 1]; prep(txaDef);

  defs.push({
    id: 'das28', area: 'rheumatology', noPoints: true,
    name: { en: 'DAS28-ESR (rheumatoid arthritis disease activity)', ar: 'DAS28-ESR (نشاط التهاب المفاصل الروماتويدي)' },
    intro: { en: '0.56 x sqrt(tender joints) + 0.28 x sqrt(swollen joints) + 0.70 x ln(ESR) + 0.014 x patient global health (0 to 100), 28-joint count.', ar: '٠٫٥٦ × جذر (المفاصل المؤلمة) + ٠٫٢٨ × جذر (المفاصل المتورمة) + ٠٫٧٠ × ln(ESR) + ٠٫٠١٤ × التقييم العام للمريض (٠ إلى ١٠٠)، عدّ ٢٨ مفصلًا.' },
    fields: [num('tjc', 'Tender joints (0 to 28)', 'المفاصل المؤلمة (٠ إلى ٢٨)', 0, 28), num('sjc', 'Swollen joints (0 to 28)', 'المفاصل المتورمة (٠ إلى ٢٨)', 0, 28), num('esr', 'ESR (mm/h)', 'سرعة الترسيب (ملم/ساعة)', 1, 150), num('gh', 'Patient global health (0 to 100 mm scale)', 'التقييم العام للمريض (٠ إلى ١٠٠ ملم)', 0, 100)],
    calc: function (v) {
      var d = 0.56 * Math.sqrt(v.tjc) + 0.28 * Math.sqrt(v.sjc) + 0.70 * Math.log(v.esr) + 0.014 * v.gh, c;
      if (d < 2.6) c = ['remission (under 2.6)', 'هدأة (أقل من ٢٫٦)']; else if (d <= 3.2) c = ['low disease activity (2.6 to 3.2)', 'نشاط منخفض (٢٫٦ إلى ٣٫٢)']; else if (d <= 5.1) c = ['moderate disease activity (above 3.2 to 5.1)', 'نشاط متوسط (أكثر من ٣٫٢ إلى ٥٫١)']; else c = ['high disease activity (above 5.1)', 'نشاط مرتفع (أكثر من ٥٫١)'];
      return { total: null, text: { en: 'DAS28-ESR ' + N(d, 2) + ': ' + c[0] + '.', ar: 'DAS28-ESR ' + N(d, 2) + ': ' + c[1] + '.' } };
    },
    tests: 'das28',
    verify: { level: 2, en: 'Formula and the 2.6 / 3.2 / 5.1 thresholds agree between the DAS Study Group site (das-score.nl, two pages) and the Merck Manual calculator, which cites Aletaha 2005 (Arthritis Rheum 52:2625). I did not open the original paper. ESR version only; the CRP version has a different formula and is not included. A worked case is checked by the unit test (computed independently).', ar: 'الصيغة وحدود ٢٫٦ و٣٫٢ و٥٫١ متفقة بين موقع مجموعة DAS (das-score.nl، صفحتان) وحاسبة Merck Manual التي تستشهد بـ Aletaha 2005 (Arthritis Rheum 52:2625). لم أفتح الورقة الأصلية. نسخة ESR فقط؛ نسخة CRP صيغتها مختلفة وغير مضافة. تتحقق اختبارات الوحدة من حالة محلولة حُسبت بشكل مستقل.' },
    sources: [
      { t: 'DAS Study Group (Nijmegen): How to calculate the DAS28', u: 'https://www.das-score.nl/en/das-and-das28/how-to-meaure-the-das28/how-to-calculate-the-das28' },
      { t: 'DAS Study Group: DAS28 score and disease activity states', u: 'https://www.das-score.nl/en/what-is-das-28/das28-score-eng' },
      { t: 'Merck Manual Professional: DAS28 calculator (cites Aletaha 2005)', u: 'https://www.merckmanuals.com/professional/multimedia/clinical-calculator/rheumatoid-arthritis-disease-activity-score-das-28' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'isr', area: 'knee', noPoints: true,
    name: { en: 'Insall-Salvati ratio (patella height)', ar: 'نسبة Insall-Salvati (ارتفاع الرضفة)' },
    intro: { en: 'On a lateral knee view: patellar tendon length (lower pole of the patella to the tibial tubercle, posterior surface) divided by the greatest diagonal length of the patella. The modified Insall-Salvati uses the articular surface length instead of the whole patella when the lower pole is elongated. The ratio is unreliable when the tibial tuberosity is abnormal, for example after Osgood-Schlatter disease or tuberosity osteotomy; use Blackburne-Peel or Caton-Deschamps then.', ar: 'في الصورة الجانبية للركبة: طول وتر الرضفة (من القطب السفلي للرضفة إلى الحدبة الظنبوبية) مقسومًا على أكبر طول قطري للرضفة. النسبة المعدلة تستخدم طول السطح المفصلي بدل كامل الرضفة عند استطالة القطب السفلي. النسبة غير موثوقة عند شذوذ الحديبة الظنبوبية كما بعد داء أوزغود-شلاتر أو قطع عظم الحديبة؛ استخدم Blackburne-Peel أو Caton-Deschamps حينها.' },
    fields: [num('tl', 'Patellar tendon length (mm)', 'طول وتر الرضفة (ملم)', 10, 100), num('pl', 'Patellar length (mm)', 'طول الرضفة (ملم)', 10, 80)],
    calc: function (v) {
      var r = v.tl / v.pl, c;
      if (r < 0.8) c = ['below 0.8: patella baja (low-riding)', 'أقل من ٠٫٨: رضفة منخفضة'];
      else if (r <= 1.2) c = ['0.8 to 1.2: normal', '٠٫٨ إلى ١٫٢: طبيعي'];
      else c = ['above 1.2: patella alta (high-riding)', 'أكثر من ١٫٢: رضفة عالية'];
      return { total: null, text: { en: 'Ratio ' + N(r, 2) + ', ' + c[0] + '. Other published cut-offs exist (for example baja at 0.74 or less in a 2024 table of original-paper definitions; 0.74 and 1.5 as MRI criteria in Radiopaedia). Measure on the same view and method each time.', ar: 'النسبة ' + N(r, 2) + '، ' + c[1] + '. توجد حدود منشورة أخرى (مثل ٠٫٧٤ أو أقل للرضفة المنخفضة في جدول ٢٠٢٤ لتعريفات الأوراق الأصلية؛ و٠٫٧٤ و١٫٥ كمعايير الرنين في Radiopaedia). قِس بنفس الطريقة كل مرة.' } };
    },
    tests: 'isr',
    verify: { level: 2, en: 'Ratio definition and the 0.8 to 1.2 normal range agree between Radiopaedia and a PMC instructional review on patella height (PMC9397114). A 2024 Scientific Reports table gives baja as 0.74 or less and alta as 1.2 or more (original-paper definitions), so the cut-offs are not settled; both are shown. The Caton-Deschamps index is not live: its published cut-offs conflict (Radiopaedia 0.6 to 1.3, Scientific Reports alta at 1.2 or more).', ar: 'تعريف النسبة والمدى الطبيعي ٠٫٨ إلى ١٫٢ متفقان بين Radiopaedia ومراجعة تعليمية في PMC (PMC9397114). وجدول في Scientific Reports 2024 يعطي الرضفة المنخفضة ٠٫٧٤ أو أقل والعالية ١٫٢ أو أكثر (تعريفات الأوراق الأصلية) فالحدود غير محسومة؛ وتُعرض كلتاهما. مؤشر Caton-Deschamps غير معروض لأن حدوده المنشورة متضاربة (Radiopaedia من ٠٫٦ إلى ١٫٣، وScientific Reports العالية ١٫٢ أو أكثر).' },
    sources: [
      { t: 'Radiopaedia, Insall-Salvati ratio', u: 'https://radiopaedia.org/articles/insall-salvati-ratio' },
      { t: 'Evaluation of patella height in native knees and arthroplasty: an instructional review (PMC9397114)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9397114/' },
      { t: 'Scientific Reports 2024, Table 2: definitions of patella alta and baja per original papers', u: 'https://www.nature.com/articles/s41598-024-83663-2/tables/2' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'gcs', area: 'trauma',
    name: { en: 'Glasgow Coma Scale', ar: 'مقياس غلاسكو للغيبوبة' },
    intro: { en: 'Eye, verbal and motor response, total 3 to 15. For adults and for children over 5 years. Choose the best response observed.', ar: 'الاستجابة العينية واللفظية والحركية، المجموع من ٣ إلى ١٥. للبالغين وللأطفال فوق ٥ سنوات. اختر أفضل استجابة ملاحظة.' },
    fields: [
      { id: 'e', label: { en: 'Eye opening', ar: 'فتح العينين' }, opts: [opt(4, 'Spontaneous', 'تلقائي'), opt(3, 'To verbal command', 'للأمر اللفظي'), opt(2, 'To pain', 'للألم'), opt(1, 'None', 'لا يوجد')] },
      { id: 'v', label: { en: 'Verbal response', ar: 'الاستجابة اللفظية' }, opts: [opt(5, 'Oriented', 'متوجه'), opt(4, 'Confused', 'مشوش'), opt(3, 'Inappropriate words', 'كلمات غير مناسبة'), opt(2, 'Incomprehensible sounds', 'أصوات غير مفهومة'), opt(1, 'None', 'لا يوجد')] },
      { id: 'm', label: { en: 'Motor response', ar: 'الاستجابة الحركية' }, opts: [opt(6, 'Obeys commands', 'يطيع الأوامر'), opt(5, 'Localises pain', 'يحدد موضع الألم'), opt(4, 'Withdraws from pain', 'ينسحب من الألم'), opt(3, 'Abnormal flexion (decorticate)', 'ثني غير طبيعي'), opt(2, 'Extension (decerebrate)', 'بسط غير طبيعي'), opt(1, 'None', 'لا يوجد')] }
    ],
    bands: [
      { min: 3, max: 8, en: '3 to 8: severe. (Merck Manual: scores below 8 are typically regarded as coma.)', ar: '٣ إلى ٨: شديد. (Merck Manual: الدرجات أقل من ٨ تُعد غيبوبة عادةً.)' },
      { min: 9, max: 12, en: '9 to 12: moderate.', ar: '٩ إلى ١٢: متوسط.' },
      { min: 13, max: 15, en: '13 to 15: mild.', ar: '١٣ إلى ١٥: خفيف.' }
    ],
    note: { en: 'If the patient cannot give a verbal response (for example intubated), this total is not valid: record the eye and motor scores and mark verbal as not testable. In young children use a paediatric version. Do not use the total alone to decide on imaging or surgery.', ar: 'إذا تعذرت الاستجابة اللفظية (مثل المريض المنبوب) فلا يصح هذا المجموع: سجّل درجتي العين والحركة وعلّم اللفظي بأنه غير قابل للتقييم. للأطفال الصغار استخدم نسخة الأطفال. لا تعتمد على المجموع وحده لقرار التصوير أو الجراحة.' },
    examples: [ { vals: { e: 4, v: 5, m: 6 }, total: 15 }, { vals: { e: 1, v: 1, m: 1 }, total: 3 }, { vals: { e: 3, v: 4, m: 5 }, total: 12 }, { vals: { e: 2, v: 2, m: 4 }, total: 8 } ],
    verify: { level: 3, en: 'All 14 response descriptors and scores agree in three sources: Merck Manual Professional table, StatPearls (NBK513298), and the University of Ulster international standard document (GCS standard, post peer review). The severity bands 3 to 8, 9 to 12, 13 to 15 appear in StatPearls and the Ulster document; Merck words it as below 8 for coma, shown above. The advice about intubated and young patients is from StatPearls.', ar: 'الأوصاف الأربعة عشر ودرجاتها متفقة في ثلاثة مصادر: جدول Merck Manual Professional وStatPearls (NBK513298) ووثيقة المعيار الدولي من جامعة أولستر. نطاقات الشدة ٣ إلى ٨ و٩ إلى ١٢ و١٣ إلى ١٥ في StatPearls ووثيقة أولستر؛ وMerck يصيغها "أقل من ٨" للغيبوبة كما يظهر أعلاه. نصيحة المرضى المنبوبين والصغار من StatPearls.' },
    sources: [
      { t: 'Merck Manual Professional: Glasgow Coma Scale table', u: 'https://www.merckmanuals.com/professional/multimedia/table/glasgow-coma-scale' },
      { t: 'StatPearls: Glasgow Coma Scale (NBK513298)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK513298/' },
      { t: 'University of Ulster: The Glasgow Coma Scale, an international standard for education and practice', u: 'https://pure.ulster.ac.uk/ws/portalfiles/portal/219907921/GCS_Standard_post_peer_review_2_.pdf' }
    ]
  });

  defs.push({
    id: 'nexus', area: 'trauma', noPoints: true,
    name: { en: 'NEXUS low-risk criteria (cervical spine)', ar: 'معايير NEXUS منخفضة الخطورة (العمود الفقري العنقي)' },
    intro: { en: 'Adult blunt trauma. Imaging can be avoided only if ALL five findings are absent. Tick any finding that is present.', ar: 'إصابة كدمية عند البالغين. يمكن تجنب التصوير فقط إذا غابت جميع الموجودات الخمسة. علّم على الموجود.' },
    fields: [
      chk('tender', 1, 'Tenderness at the posterior midline of the cervical spine', 'ألم عند الخط الأوسط الخلفي للعمود العنقي'),
      chk('neuro', 1, 'Focal neurological deficit', 'عجز عصبي موضعي'),
      chk('alert', 1, 'Altered level of alertness', 'تغير في مستوى اليقظة'),
      chk('intox', 1, 'Evidence of intoxication', 'دليل على التسمم أو السكر'),
      chk('distract', 1, 'Painful distracting injury', 'إصابة مؤلمة مشتتة للانتباه')
    ],
    calc: function (v) {
      var n = ['tender', 'neuro', 'alert', 'intox', 'distract'].filter(function (k) { return v[k]; }).length;
      return { total: null, text: n > 0
        ? { en: 'Not low risk (' + n + ' finding' + (n > 1 ? 's' : '') + ' present): the rule does not allow imaging to be skipped.', ar: 'ليس منخفض الخطورة (عدد الموجودات: ' + n + '): القاعدة لا تسمح بتجاوز التصوير.' }
        : { en: 'All five absent: low risk by NEXUS, imaging not required by the rule. Use clinical judgement; the rule was derived in imaged patients and is less reliable in older adults.', ar: 'جميعها غائبة: منخفض الخطورة حسب NEXUS، والقاعدة لا تستدعي التصوير. استخدم الحكم السريري؛ فقد اشتُقت القاعدة من مرضى خضعوا للتصوير وهي أقل موثوقية عند كبار السن.' } };
    },
    verify: { level: 2,
      en: 'Two sources agree on the five criteria: Hoffman et al., NEJM 2000 (34,069 patients, 818 with injury: sensitivity 99.0%, negative predictive value 99.8%, specificity 12.9%, positive predictive value 2.7%) and Radiopaedia. Radiopaedia quotes sensitivity 99.6% for clinically significant injury; the NEJM abstract figure 99.0% is shown here. The original paper deliberately does not define each criterion precisely. A WakeMed card adds an under-60 age limit that the original paper does not state, and Radiopaedia cites a 2017 study that the rule is insufficient in older adults: unresolved, so treat age as a caution. Unassessable criteria (for example in a comatose patient) count as not met. The Canadian C-spine rule is not included yet.',
      ar: 'مصدران يتفقان على المعايير الخمسة: Hoffman وآخرون NEJM 2000 (٣٤٬٠٦٩ مريضًا، ٨١٨ منهم مصاب: الحساسية ٩٩٫٠٪ والقيمة التنبؤية السلبية ٩٩٫٨٪ والنوعية ١٢٫٩٪ والقيمة التنبؤية الإيجابية ٢٫٧٪) وRadiopaedia. يذكر Radiopaedia حساسية ٩٩٫٦٪ للإصابات المهمة سريريًا؛ والمعروض هنا رقم ملخص NEJM ٩٩٫٠٪. لا تعرّف الورقة الأصلية كل معيار بدقة عن قصد. تضيف بطاقة WakeMed حدًا عمريًا تحت ٦٠ سنة لا تذكره الورقة الأصلية، ويستشهد Radiopaedia بدراسة ٢٠١٧ بأن القاعدة غير كافية عند كبار السن: غير محسوم، فاعتبر العمر تحذيرًا. المعيار غير القابل للتقييم (مثل المريض فاقد الوعي) يُعد غير مستوفى. قاعدة العمود العنقي الكندية غير مضافة بعد.' },
    sources: [
      { t: 'Hoffman JR et al. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma (NEXUS). N Engl J Med 2000;343:94-99', u: 'https://www.nejm.org/doi/10.1056/NEJM200007133430203' },
      { t: 'Radiopaedia: NEXUS criteria', u: 'https://radiopaedia.org/articles/nexus-criteria' },
      { t: 'WakeMed: NEXUS low-risk criteria card (age note)', u: 'https://www.wakemed.org/sites/default/files/hg_features/mercury_standard_layout/3037a2eaa594258b78ce165fe7a2110c.pdf' }
    ]
  });

  defs.push({
    id: 'rcri', area: 'general',
    name: { en: 'Revised Cardiac Risk Index (RCRI, Lee index)', ar: 'مؤشر الخطر القلبي المعدّل (RCRI، مؤشر لي)' },
    intro: { en: 'Six yes/no predictors of major cardiac complications after non-cardiac surgery, one point each. Total 0 to 6.', ar: 'ستة عوامل (نعم/لا) تنبئ بالمضاعفات القلبية الكبرى بعد الجراحة غير القلبية، نقطة لكل عامل. المجموع من ٠ إلى ٦.' },
    fields: [
      chk('surg', 1, 'High-risk surgery (intraperitoneal, intrathoracic or suprainguinal vascular)', 'جراحة عالية الخطورة (داخل الصفاق أو الصدر أو وعائية فوق الأربية)'),
      chk('ihd', 1, 'History of ischaemic heart disease', 'قصة مرض قلبي إقفاري'),
      chk('chf', 1, 'History of heart failure', 'قصة قصور قلب'),
      chk('cva', 1, 'History of cerebrovascular disease (stroke or TIA)', 'قصة مرض دماغي وعائي (سكتة أو نوبة إقفارية عابرة)'),
      chk('ins', 1, 'Diabetes treated with insulin', 'سكري يُعالج بالإنسولين'),
      chk('cr', 1, 'Preoperative creatinine above 2 mg/dL (177 micromol/L)', 'كرياتينين قبل الجراحة أعلى من ٢ ملغ/ديسيلتر (١٧٧ ميكرومول/لتر)')
    ],
    bands: [
      { min: 0, max: 0, en: '0 points. Major cardiac complication risk: about 0.4% in the original 1999 validation cohort; about 3.9% in a contemporary meta-analysis.', ar: '٠ نقطة. خطر المضاعفات القلبية الكبرى: نحو ٠٫٤٪ في مجموعة التحقق الأصلية (١٩٩٩)؛ ونحو ٣٫٩٪ في تحليل تلوي حديث.' },
      { min: 1, max: 1, en: '1 point. About 0.9% in the original cohort; about 6.0% in the contemporary meta-analysis.', ar: 'نقطة واحدة. نحو ٠٫٩٪ في المجموعة الأصلية؛ ونحو ٦٫٠٪ في التحليل التلوي الحديث.' },
      { min: 2, max: 2, en: '2 points. About 6.6% in the original cohort; about 10.1% in the contemporary meta-analysis.', ar: 'نقطتان. نحو ٦٫٦٪ في المجموعة الأصلية؛ ونحو ١٠٫١٪ في التحليل التلوي الحديث.' },
      { min: 3, max: 6, en: '3 or more points. About 11% in the original cohort; about 15% in the contemporary meta-analysis.', ar: '٣ نقاط أو أكثر. نحو ١١٪ في المجموعة الأصلية؛ ونحو ١٥٪ في التحليل التلوي الحديث.' }
    ],
    note: { en: 'The original 1999 rates came from a single hospital cohort; later pooled data give higher rates at every level. The index can underestimate risk in vascular surgery. It estimates risk; it does not decide whether to operate.', ar: 'جاءت نسب ١٩٩٩ الأصلية من مجموعة مستشفى واحد؛ وتعطي البيانات المجمعة اللاحقة نسبًا أعلى في كل مستوى. قد يقلل المؤشر من الخطر في الجراحة الوعائية. هو تقدير للخطر ولا يقرر إجراء الجراحة.' },
    examples: [
      { vals: {}, total: 0 },
      { vals: { ihd: true, ins: true }, total: 2 },
      { vals: { surg: true, ihd: true, chf: true, cva: true, ins: true, cr: true }, total: 6 }
    ],
    verify: { level: 3,
      en: 'The six items and one point each agree in three sources (2 Minute Medicine summary of Lee 1999, MDTools RCRI, Canadian Cardiovascular Society guideline 2017). The risk percentages are shown twice and labelled: original-cohort figures (2 Minute Medicine, from Lee et al., Circulation 1999;100:1043) and contemporary pooled figures (a PMC review, PMC11765857, and the MDCalc updated review agree on 3.9, 6.0, 10.1 and about 15 percent).',
      ar: 'العوامل الستة ونقطة لكل منها متفقة في ثلاثة مصادر (2 Minute Medicine وMDTools وإرشادات الجمعية الكندية للقلب 2017). تُعرض النسب المئوية بصيغتين مع تسميتهما: نسب المجموعة الأصلية (Lee 1999) والنسب المجمعة الحديثة (PMC11765857 ومراجعة MDCalc المحدثة تتفقان على ٣٫٩ و٦٫٠ و١٠٫١ ونحو ١٥٪).' },
    sources: [
      { t: 'Lee TH et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation 1999;100:1043-1049', u: 'https://www.ahajournals.org/doi/10.1161/01.CIR.100.10.1043' },
      { t: '2 Minute Medicine: The Lee index', u: 'https://www.2minutemedicine.com/the-lee-index-a-validated-model-to-predict-risk-of-major-cardiovascular-events-in-patients-undergoing-noncardiac-surgery-classics-series/' },
      { t: 'MDTools: Revised Cardiac Risk Index', u: 'https://mdtools.org/rcri' },
      { t: 'Canadian Cardiovascular Society guidelines on perioperative cardiac risk (2017)', u: 'https://onlinecjc.ca/article/S0828-282X(16)30980-1/fulltext' },
      { t: 'PMC review of perioperative cardiac risk assessment (RCRI pooled risks)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11765857/' },
      { t: 'MDCalc: Updated review of the Revised Cardiac Risk Index', u: 'https://mdcalc.scholasticahq.com/article/154409-updated-review-of-revised-cardiac-risk-index' }
    ]
  });

  defs.push({
    id: 'ccsr', area: 'trauma', noPoints: true,
    name: { en: 'Canadian C-spine rule', ar: 'القاعدة الكندية للعمود العنقي' },
    intro: { en: 'Alert (GCS 15) and stable trauma patient, 16 years or older, where cervical spine injury is a concern. Not for obtunded, intoxicated or unstable patients. Tick what applies.', ar: 'مريض إصابات واعٍ (GCS 15) ومستقر الحالة بعمر 16 سنة أو أكثر مع اشتباه بإصابة العمود العنقي. لا تُستخدم للمرضى فاقدي الوعي أو المسممين أو غير المستقرين. علّم على ما ينطبق.' },
    fields: [
      chk('age65', 1, 'HIGH RISK: age 65 years or over', 'خطورة عالية: العمر 65 سنة أو أكثر'),
      chk('mech', 1, 'HIGH RISK: dangerous mechanism (fall from 3 ft / 1 m or 5 stairs or more; axial load to the head, e.g. diving; MVC high speed over 100 km/h, rollover or ejection; motorized recreational vehicle; bicycle collision)', 'خطورة عالية: آلية خطرة (سقوط من 3 أقدام / متر واحد أو 5 درجات سلم أو أكثر؛ حمل محوري على الرأس كالغوص؛ حادث سيارة بسرعة تفوق 100 كم/س أو انقلاب أو قذف خارج المركبة؛ مركبة ترفيهية ميكانيكية؛ تصادم دراجة هوائية)'),
      chk('pares', 1, 'HIGH RISK: paraesthesia in extremities', 'خطورة عالية: تنميل في الأطراف'),
      chk('lr_mvc', 1, 'Low risk: simple rear-end MVC (excludes pushed into oncoming traffic, hit by bus or large truck, rollover, hit by high-speed vehicle)', 'خطورة منخفضة: حادث اصطدام خلفي بسيط (يستثني الدفع نحو حركة السير المقبلة أو الاصطدام بحافلة أو شاحنة كبيرة أو الانقلاب أو الاصطدام بمركبة سريعة)'),
      chk('lr_sit', 1, 'Low risk: sitting position in the emergency department', 'خطورة منخفضة: وضعية الجلوس في قسم الطوارئ'),
      chk('lr_amb', 1, 'Low risk: ambulatory at any time since the injury', 'خطورة منخفضة: قادر على المشي في أي وقت منذ الإصابة'),
      chk('lr_delay', 1, 'Low risk: delayed (not immediate) onset of neck pain', 'خطورة منخفضة: ألم رقبة متأخر البدء (وليس فوريًا)'),
      chk('lr_tender', 1, 'Low risk: no midline cervical spine tenderness', 'خطورة منخفضة: لا ألم عند الخط الأوسط للعمود العنقي'),
      chk('rotate', 1, 'Able to actively rotate the neck 45 degrees left and right (assessed only when a low-risk factor is present)', 'قادر على تدوير الرقبة فعليًا 45 درجة يمينًا ويسارًا (يُقيَّم فقط عند وجود عامل خطورة منخفضة)')
    ],
    calc: function (v) {
      if (v.age65 || v.mech || v.pares) return { total: null, text: { en: 'High-risk factor present: cervical spine imaging is warranted (CT is the modality of choice in adults).', ar: 'يوجد عامل خطورة عالية: يلزم تصوير العمود العنقي (والتصوير المقطعي هو الوسيلة المفضلة عند البالغين).' } };
      var low = ['lr_mvc', 'lr_sit', 'lr_amb', 'lr_delay', 'lr_tender'].some(function (k) { return v[k]; });
      if (!low) return { total: null, text: { en: 'No low-risk factor: the rule does not allow imaging to be skipped; cervical spine imaging is warranted.', ar: 'لا يوجد عامل خطورة منخفضة: القاعدة لا تسمح بتجاوز التصوير؛ يلزم تصوير العمود العنقي.' } };
      return v.rotate
        ? { total: null, text: { en: 'No high-risk factor, a low-risk factor present, and 45-degree rotation possible: no cervical spine imaging required by the rule. Use clinical judgement.', ar: 'لا عامل خطورة عالية، ويوجد عامل خطورة منخفضة، والتدوير 45 درجة ممكن: القاعدة لا تستدعي تصوير العمود العنقي. استخدم الحكم السريري.' } }
        : { total: null, text: { en: 'Low-risk factor present but unable to rotate the neck 45 degrees: cervical spine imaging is warranted.', ar: 'يوجد عامل خطورة منخفضة لكن لا يمكن تدوير الرقبة 45 درجة: يلزم تصوير العمود العنقي.' } };
    },
    verify: { level: 2,
      en: 'Two independent sources agree on all three steps, every high-risk and low-risk factor and the 45-degree rotation test: the Trauma Services BC clinical practice guideline (2023, adapted from Stiell et al. NEJM 2003) and Radiopaedia (citing Stiell et al. JAMA 2001;286:1841-8 and NEJM 2003;349:2510-8). Both list fall height as 3 ft / 5 stairs; one says "3 feet or more" and the other "over 3 ft", flagged here as 3 ft / 1 m or more. The derivation study reported 100% sensitivity (95% CI 98-100%) for clinically important injuries. The rule applies only to alert (GCS 15), stable patients; CT is the imaging modality of choice in adults per the BC guideline.',
      ar: 'مصدران مستقلان يتفقان على الخطوات الثلاث وكل عاملي الخطورة العالية والمنخفضة واختبار التدوير 45 درجة: الدليل السريري لخدمات إصابات كولومبيا البريطانية (2023، مقتبس من Stiell وآخرون NEJM 2003) وRadiopaedia (يستشهد بـ Stiell وآخرون JAMA 2001 وNEJM 2003). كلاهما يذكر ارتفاع السقوط 3 أقدام / 5 درجات سلم؛ أحدهما يقول "3 أقدام أو أكثر" والآخر "أكثر من 3 أقدام"، وموضح هنا بـ 3 أقدام / متر واحد أو أكثر. أظهرت دراسة الاشتقاق حساسية 100٪ (فاصل ثقة 95٪: 98-100٪) للإصابات المهمة سريريًا. تنطبق القاعدة فقط على المرضى الواعين (GCS 15) المستقرين؛ والتصوير المقطعي هو الوسيلة المفضلة عند البالغين حسب دليل كولومبيا البريطانية.' },
    sources: [
      { t: 'Trauma Services BC: Management of suspected or confirmed spinal injury in adults, Appendix A (2023)', u: 'https://www.phsa.ca/Documents/Trauma-Services/12_2023-07-28_Spine_Appendix%20A.pdf' },
      { t: 'Radiopaedia: Canadian C-spine rules (rID 54095)', u: 'https://radiopaedia.org/articles/canadian-c-spine-rules-3' },
      { t: 'Stiell IG et al. The Canadian C-Spine Rule for Radiography in Alert and Stable Trauma Patients. JAMA 2001;286(15):1841-8', u: 'https://jamanetwork.com/journals/jama/fullarticle/194296' }
    ]
  });
  defs.push({
    id: 'meps', area: 'upper',
    name: { en: 'Mayo Elbow Performance Score (MEPS)', ar: 'درجة مايو لأداء الكوع (MEPS)' },
    intro: { en: 'Examiner-completed elbow rating, 100 points: pain 45, arc of motion 20, stability 10, and five daily tasks 25. Free to use (Morrey, An and Chao 1985).', ar: 'تقييم الكوع بإشراف الفاحص، ١٠٠ نقطة: الألم ٤٥، وقوس الحركة ٢٠، والثبات ١٠، وخمس مهام يومية ٢٥. مجاني الاستخدام (Morrey وAn وChao 1985).' },
    fields: [
      { id: 'pain', type: 'sel', label: { en: 'Pain', ar: 'الألم' }, opts: [
        { v: 45, en: 'None', ar: 'لا ألم' },
        { v: 30, en: 'Mild', ar: 'خفيف' },
        { v: 15, en: 'Moderate', ar: 'متوسط' },
        { v: 0, en: 'Severe', ar: 'شديد' }
      ]},
      { id: 'rom', type: 'sel', label: { en: 'Arc of flexion-extension', ar: 'قوس الثني والبسط' }, opts: [
        { v: 20, en: 'Over 100 degrees', ar: 'أكثر من ١٠٠ درجة' },
        { v: 15, en: '50 to 100 degrees', ar: 'من ٥٠ إلى ١٠٠ درجة' },
        { v: 5, en: 'Under 50 degrees', ar: 'أقل من ٥٠ درجة' }
      ]},
      { id: 'stab', type: 'sel', label: { en: 'Stability', ar: 'الثبات' }, opts: [
        { v: 10, en: 'Stable', ar: 'ثابت' },
        { v: 5, en: 'Moderately unstable', ar: 'عدم ثبات متوسط' },
        { v: 0, en: 'Grossly unstable', ar: 'عدم ثبات واضح' }
      ]},
      chk('hair', 5, 'Can comb hair', 'يستطيع تمشيط شعره'),
      chk('feed', 5, 'Can feed himself or herself', 'يستطيع إطعام نفسه'),
      chk('hygiene', 5, 'Can perform personal hygiene', 'يستطيع العناية بنظافته الشخصية'),
      chk('shirt', 5, 'Can put on a shirt', 'يستطيع ارتداء القميص'),
      chk('shoes', 5, 'Can put on shoes', 'يستطيع ارتداء الحذاء')
    ],
    bands: [
      { min: 90, max: 100, en: 'Excellent (90 to 100)', ar: 'ممتاز (٩٠ إلى ١٠٠)' },
      { min: 75, max: 89, en: 'Good (75 to 89)', ar: 'جيد (٧٥ إلى ٨٩)' },
      { min: 60, max: 74, en: 'Fair (60 to 74)', ar: 'مقبول (٦٠ إلى ٧٤)' },
      { min: 0, max: 59, en: 'Poor (under 60)', ar: 'ضعيف (أقل من ٦٠)' }
    ],
    examples: [
      { vals: { pain: 45, rom: 20, stab: 10, hair: true, feed: true, hygiene: true, shirt: true, shoes: true }, total: 100 },
      { vals: { pain: 30, rom: 15, stab: 10, hair: true, feed: true, hygiene: false, shirt: true, shoes: true }, total: 75 },
      { vals: { pain: 15, rom: 5, stab: 5, hair: false, feed: true, hygiene: false, shirt: false, shoes: false }, total: 30 },
      { vals: { pain: 0, rom: 5, stab: 0, hair: false, feed: false, hygiene: false, shirt: false, shoes: false }, total: 5 }
    ],
    verify: { level: 2,
      en: 'Items, point values and bands agree across three sources: the ISSH outcome measures page (subscale maxima 45/20/10/25, excellent over 90, poor under 60), Physio-pedia (pain 45/30/15/0, motion arc over 100 = 20, 50-100 = 15, under 50 = 5, stable 10) and orthomeasure (marks the score free to use, all eight items with the five 5-point daily tasks, bands excellent 90-100, good 75-89, fair 60-74, poor under 60). Original: Morrey, An and Chao, Functional evaluation of the elbow, 1985.',
      ar: 'البنود والنقاط والفئات متفقة عبر ثلاثة مصادر: صفحة ISSH لمقاييس النتائج (الحدود ٤٥/٢٠/١٠/٢٥، ممتاز فوق ٩٠، ضعيف تحت ٦٠)، وPhysio-pedia (الألم ٤٥/٣٠/١٥/٠، قوس الحركة فوق ١٠٠ = ٢٠، ٥٠-١٠٠ = ١٥، أقل من ٥٠ = ٥، الثبات ١٠)، وorthomeasure (يذكر أن الدرجة مجانية الاستخدام، البنود الثمانية كلها مع المهام اليومية الخمس ذات النقاط الخمس، الفئات: ممتاز ٩٠-١٠٠ وجيد ٧٥-٨٩ ومقبول ٦٠-٧٤ وضعيف أقل من ٦٠). الأصل: Morrey وAn وChao 1985.' },
    sources: [
      { t: 'ISSH: Outcome measures - elbow (Mayo Elbow Performance Score)', u: 'https://issh.org/outcome-measures-elbow' },
      { t: 'Physio-pedia: Mayo Elbow Performance Index', u: 'https://www.physio-pedia.com/Mayo_Elbow_Performance_Index' },
      { t: 'orthomeasure: Mayo Elbow Performance Score (free to use)', u: 'https://orthomeasure.com/tools/mayo-elbow-performance-score/' }
    ]
  });
  defs.push({
    id: 'tegner', area: 'knee',
    name: { en: 'Tegner activity level scale', ar: 'مقياس تيغنر لمستوى النشاط' },
    intro: { en: 'One-item activity grading from 0 to 10 used alongside functional knee scores (for example Lysholm) in knee ligament evaluation. Pick the highest level the patient can participate in; record before injury and current levels (Tegner and Lysholm 1985).', ar: 'تقييم نشاط من بند واحد من ٠ إلى ١٠ يُستخدم مع درجات الركبة الوظيفية (مثل Lysholm) في إصابات أربطة الركبة. اختر أعلى مستوى يستطيع المريض ممارسته؛ وسجّل مستوى ما قبل الإصابة والمستوى الحالي (Tegner وLysholm 1985).' },
    fields: [
      { id: 'lvl', type: 'sel', label: { en: 'Highest activity level', ar: 'أعلى مستوى نشاط' }, opts: [
        { v: 10, en: '10 - Competitive sports: soccer, football, rugby (national elite)', ar: '١٠ - رياضات تنافسية: كرة قدم وروغبي (نخبة وطنية)' },
        { v: 9, en: '9 - Competitive sports: soccer, football, rugby (lower divisions), ice hockey, wrestling, gymnastics, basketball', ar: '٩ - رياضات تنافسية: كرة قدم وروغبي (درجات أدنى)، هوكي جليد، مصارعة، جمباز، كرة سلة' },
        { v: 8, en: '8 - Competitive sports: racquetball (or bandy), squash or badminton, track and field (jumping), downhill skiing', ar: '٨ - رياضات تنافسية: راكيت بول (أو باندي)، إسكواش أو كرة ريشة، ألعاب قوى (قفز)، تزلج منحدر' },
        { v: 7, en: '7 - Competitive sports: tennis, running, motorcar speedway, handball; recreational: soccer, football, rugby, ice hockey, basketball, squash, racquetball, running', ar: '٧ - تنافسية: تنس وجري وسباق سيارات وكرة يد؛ ترفيهية: كرة قدم وروغبي وهوكي جليد وكرة سلة وإسكواش وراكيت بول وجري' },
        { v: 6, en: '6 - Recreational sports: tennis and badminton, handball, racquetball, downhill skiing, jogging at least 5 times per week', ar: '٦ - رياضات ترفيهية: تنس وكرة ريشة وكرة يد وراكيت بول وتزلج منحدر وهرولة ٥ مرات أسبوعيًا على الأقل' },
        { v: 5, en: '5 - Work: heavy labor (construction); competitive: cycling, cross-country skiing; recreational: jogging on uneven ground at least twice weekly', ar: '٥ - عمل: جهد ثقيل (بناء)؛ تنافسية: دراجات وتزلج ريفي؛ ترفيهية: هرولة على أرض وعرة مرتين أسبوعيًا على الأقل' },
        { v: 4, en: '4 - Work: moderately heavy labor (truck driving); recreational: cycling, cross-country skiing, jogging on even ground at least twice weekly', ar: '٤ - عمل: جهد متوسط الثقل (قيادة شاحنات)؛ ترفيهية: دراجات وتزلج ريفي وهرولة على أرض مستوية مرتين أسبوعيًا على الأقل' },
        { v: 3, en: '3 - Work: light labor (nursing); competitive and recreational: swimming; walking in forest possible', ar: '٣ - عمل: جهد خفيف (تمريض)؛ تنافسية وترفيهية: سباحة؛ والمشي في الغابة ممكن' },
        { v: 2, en: '2 - Work: light labor; walking on uneven ground possible, but impossible to backpack or hike', ar: '٢ - عمل: جهد خفيف؛ المشي على أرض وعرة ممكن لكن يستحيل حمل حقيبة ظهر أو التنزه الطويل' },
        { v: 1, en: '1 - Work: sedentary (secretarial)', ar: '١ - عمل: مكتبي (سكرتارية)' },
        { v: 0, en: '0 - Sick leave or disability pension because of knee problems', ar: '٠ - إجازة مرضية أو معاش عجز بسبب مشكلات الركبة' }
      ]}
    ],
    examples: [
      { vals: { lvl: 10 }, total: 10 },
      { vals: { lvl: 5 }, total: 5 },
      { vals: { lvl: 0 }, total: 0 }
    ],
    verify: { level: 2,
      en: 'All eleven level descriptions agree between the LOINC answer list LL6097-1 (the coded form of the scale) and a knee surgery reference quoting the original Tegner and Lysholm 1985 table. Minor wording variants: the 1985 table also lists bandy at levels 7 and 8, which the LOINC list omits; level 4 and 3 sport items are truncated in the knee reference extract but present in LOINC. The LOINC wording is shown, with bandy added at level 8 in parentheses from the original. The scale grades activity only; pair it with a functional score, since low activity can mask limited knee function.',
      ar: 'أوصاف المستويات الأحد عشر كلها متفقة بين قائمة إجابات LOINC (LL6097-1، الصيغة المشفرة للمقياس) ومرجع جراحة ركبة ينقل جدول Tegner وLysholm الأصلي لعام 1985. فروق صياغة طفيفة: يذكر جدول 1985 أيضًا لعبة الباندي في المستويين 7 و8 وهو محذوف في قائمة LOINC؛ وبنود الرياضة في المستويين 4 و3 مقتطعة في المرجع لكنها موجودة في LOINC. المعروض صياغة LOINC مع إضافة الباندي في المستوى 8 بين قوسين من الأصل. المقياس يدرج النشاط فقط؛ اقرنه بدرجة وظيفية لأن النشاط المنخفض قد يخفي قصور وظيفة الركبة.' },
    sources: [
      { t: 'LOINC answer list LL6097-1: Tegner Activity Scale', u: 'https://loinc.org/LL6097-1' },
      { t: 'Tegner and Lysholm 1985 activity grading (reproduced by kneejointsurgery.com)', u: 'https://www.kneejointsurgery.com/tegner-activity/' }
    ]
  });
  defs.push({
    id: 'ucla', area: 'hip',
    name: { en: 'UCLA activity score', ar: 'درجة UCLA للنشاط' },
    intro: { en: 'Single-item, 10-level activity rating developed for hip and knee arthroplasty patients. The patient picks the statement that best describes their current activity level; often used beside a joint-specific score such as the Oxford or Harris scores (Zahiri et al. 1998 version).', ar: 'تقييم نشاط من بند واحد بعشر درجات طُوّر لمرضى استبدال مفصل الورك والركبة. يختار المريض العبارة الأنسب لمستوى نشاطه الحالي؛ ويُستخدم غالبًا مع درجة خاصة بالمفصل مثل أكسفورد أو هاريس (نسخة Zahiri وآخرين 1998).' },
    fields: [
      { id: 'lvl', type: 'sel', label: { en: 'Current activity level', ar: 'مستوى النشاط الحالي' }, opts: [
        { v: 10, en: '10 - Regularly participates in impact sports', ar: '١٠ - يمارس رياضات صدمية بانتظام' },
        { v: 9, en: '9 - Sometimes participates in impact sports (jogging, tennis, skiing, acrobatics, ballet, heavy labor, backpacking)', ar: '٩ - يمارس أحيانًا رياضات صدمية (هرولة وتنس وتزلج وأكروبات وباليه وجهد ثقيل أو تنزه بحقيبة ظهر)' },
        { v: 8, en: '8 - Regularly participates in very active events (bowling or golf)', ar: '٨ - يمارس بانتظام أنشطة شديدة الحركة (بولينغ أو غولف)' },
        { v: 7, en: '7 - Regularly participates in active events (bicycling)', ar: '٧ - يمارس بانتظام أنشطة حركية (ركوب الدراجة)' },
        { v: 6, en: '6 - Regularly participates in moderate activities', ar: '٦ - يمارس بانتظام أنشطة متوسطة' },
        { v: 5, en: '5 - Sometimes participates in moderate activities (swimming); can do unlimited housework or shopping', ar: '٥ - يمارس أحيانًا أنشطة متوسطة (سباحة)؛ ويستطيع أعمال المنزل والتسوق بلا حدود' },
        { v: 4, en: '4 - Regularly participates in mild activities', ar: '٤ - يمارس بانتظام أنشطة خفيفة' },
        { v: 3, en: '3 - Sometimes participates in mild activities (walking, limited housework, limited shopping)', ar: '٣ - يمارس أحيانًا أنشطة خفيفة (مشي وأعمال منزلية وتسوق محدودان)' },
        { v: 2, en: '2 - Mostly inactive: restricted to minimum activities of daily living', ar: '٢ - خامِل غالبًا: مقيد بأدنى أنشطة الحياة اليومية' },
        { v: 1, en: '1 - Wholly inactive: dependent on others; cannot leave residence', ar: '١ - خامِل تمامًا: يعتمد على الآخرين ولا يستطيع مغادرة المنزل' }
      ]}
    ],
    examples: [
      { vals: { lvl: 10 }, total: 10 },
      { vals: { lvl: 5 }, total: 5 },
      { vals: { lvl: 1 }, total: 1 }
    ],
    verify: { level: 2,
      en: 'All ten level descriptions agree between a PMC review reproducing the UCLA activity table (PMC8635665, which also notes the Zahiri 1998 version added the instruction "which statement best describes your activity level") and a hip resurfacing outcomes study reproducing the same levels (PMC3167401). The score grades activity only and is normally reported beside a joint-specific score.',
      ar: 'أوصاف الدرجات العشر كلها متفقة بين مراجعة في PMC تنقل جدول نشاط UCLA (PMC8635665، وتذكر أن نسخة Zahiri 1998 أضافت تعليمات "أي عبارة تصف مستوى نشاطك بشكل أفضل") ودراسة نتائج لإعادة تسطيح الورك تنقل الدرجات نفسها (PMC3167401). الدرجة تقيس النشاط فقط وتُذكر عادةً مع درجة خاصة بالمفصل.' },
    sources: [
      { t: 'PMC8635665: review reproducing the UCLA activity score table', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8635665/' },
      { t: 'PMC3167401: sporting activity after hip resurfacing, UCLA table', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3167401/' }
    ]
  });
  defs.push({
    id: 'oxfordhip', area: 'hip', noPoints: true,
    name: { en: 'Oxford Hip Score - score entry and interpretation', ar: 'درجة أكسفورد للورك - إدخال الدرجة وتفسيرها' },
    intro: { en: 'The Oxford Hip Score questionnaire is copyright (Oxford University Innovation) and its items are not reproduced here. Complete the licensed questionnaire elsewhere and enter the total (0 to 48, higher is better) for interpretation.', ar: 'استبيان درجة أكسفورد للورك محمي بحقوق النشر (Oxford University Innovation) وبنوده غير منقولة هنا. أكمل الاستبيان المرخص في مكانه وأدخل المجموع (٠ إلى ٤٨، الأعلى أفضل) للتفسير.' },
    fields: [num('score', 'Total Oxford Hip Score (0-48)', 'مجموع درجة أكسفورد للورك (٠-٤٨)', 0, 48)],
    calc: function (v) {
      var s = Math.round(Number(v.score));
      if (isNaN(s) || s < 0 || s > 48) return { total: null, text: { en: 'Out of range: the Oxford Hip Score total must be a whole number from 0 to 48. No interpretation shown.', ar: 'خارج النطاق: يجب أن يكون مجموع درجة أكسفورد للورك رقمًا صحيحًا من ٠ إلى ٤٨. لا يظهر تفسير.' } };
      var band = s >= 40 ? { en: '40 to 48: may indicate satisfactory joint function; may not require formal treatment.', ar: '٤٠ إلى ٤٨: قد يشير إلى وظيفة مفصلية مرضية؛ وقد لا يحتاج علاجًا رسميًا.' }
        : s >= 30 ? { en: '30 to 39: may indicate mild to moderate hip arthritis; may benefit from non-surgical treatment (exercise, weight loss, anti-inflammatory medication).', ar: '٣٠ إلى ٣٩: قد يشير إلى خشونة ورك خفيفة إلى متوسطة؛ وقد يفيد العلاج غير الجراحي (تمارين وإنقاص وزن ومضادات التهاب).' }
        : s >= 20 ? { en: '20 to 29: may indicate moderate to severe hip arthritis; assessment and consideration of an orthopaedic consult are suggested.', ar: '٢٠ إلى ٢٩: قد يشير إلى خشونة ورك متوسطة إلى شديدة؛ يُقترح التقييم والنظر في استشارة جراح عظام.' }
        : { en: '0 to 19: may indicate severe hip arthritis; surgical intervention is highly likely to be needed.', ar: '٠ إلى ١٩: قد يشير إلى خشونة ورك شديدة؛ والتدخل الجراحي مرجح بشدة.' };
      return { total: null, text: { en: 'Score ' + s + ' / 48. ' + band.en + ' Interpretation bands from Kalairajah et al. 2005; they guide, not decide.', ar: 'الدرجة ' + s + ' / ٤٨. ' + band.ar + ' فئات التفسير من Kalairajah وآخرين ٢٠٠٥؛ وهي إرشاد لا قرار.' } };
    },
    verify: { level: 2,
      en: 'The 0-48 scoring direction (higher is better) and the four interpretation bands agree between Physio-pedia (Oxford Hip Score, citing Kalairajah et al., J Bone Joint Surg Br 2005) and the Kalairajah paper itself (Bone and Joint Journal). The questionnaire is proprietary, so this page is score-entry only by design; the older reversed 12-60 scoring exists in some papers, and this page assumes the standard 0-48 form.',
      ar: 'اتجاه الدرجات ٠-٤٨ (الأعلى أفضل) وفئات التفسير الأربع متفقة بين Physio-pedia (يستشهد بـ Kalairajah وآخرين J Bone Joint Surg Br 2005) وورقة Kalairajah نفسها. الاستبيان محمي، لذا صُممت هذه الصفحة لإدخال الدرجة فقط؛ وتوجد في بعض الأوراق صيغة معكوسة ١٢-٦٠، وهذه الصفحة تفترض الصيغة المعتادة ٠-٤٨.' },
    sources: [
      { t: 'Physio-pedia: Oxford Hip Score (interpretation bands)', u: 'https://www.physio-pedia.com/Oxford_Hip_Score' },
      { t: 'Kalairajah Y et al. Health outcome measures in the evaluation of total hip arthroplasty. J Bone Joint Surg Br 2005;89-B:1035-41', u: 'https://boneandjoint.org.uk/Article/10.1302/0301-620X.89B8.19424' }
    ]
  });
  defs.push({
    id: 'lefs', area: 'general', noPoints: true,
    name: { en: 'Lower Extremity Functional Scale (LEFS) - score entry and interpretation', ar: 'مقياس الوظيفة للطرف السفلي (LEFS) - إدخال الدرجة وتفسيرها' },
    intro: { en: 'The LEFS questionnaire is copyright (J M Binkley 1996) and its 20 items are not reproduced here. Complete the questionnaire elsewhere and enter the total (0 to 80, higher is better).', ar: 'استبيان LEFS محمي بحقوق النشر (J M Binkley 1996) وبنوده العشرون غير منقولة هنا. أكمل الاستبيان في مكانه وأدخل المجموع (٠ إلى ٨٠، الأعلى أفضل).' },
    fields: [num('score', 'Total LEFS (0-80)', 'مجموع LEFS (٠-٨٠)', 0, 80)],
    calc: function (v) {
      var s = Math.round(Number(v.score));
      if (isNaN(s) || s < 0 || s > 80) return { total: null, text: { en: 'Out of range: the LEFS total must be a whole number from 0 to 80. No interpretation shown.', ar: 'خارج النطاق: يجب أن يكون مجموع LEFS رقمًا صحيحًا من ٠ إلى ٨٠. لا يظهر تفسير.' } };
      return { total: null, text: { en: 'Score ' + s + ' / 80 (higher is better; 80 is full function). Minimal detectable change and minimal clinically important difference are both about 9 points, and the measurement error is about 5 points: a change smaller than 9 points may not be real or meaningful.', ar: 'الدرجة ' + s + ' / ٨٠ (الأعلى أفضل؛ ٨٠ وظيفة كاملة). أصغر تغير قابل للكشف وأصغر فرق مهم سريريًا نحو ٩ نقاط، وخطأ القياس نحو ٥ نقاط: التغير الأقل من ٩ نقاط قد لا يكون حقيقيًا أو ذا معنى.' } };
    },
    verify: { level: 2,
      en: 'The 0-80 total (20 items, 0 to 4 each), the error of about 5 scale points, and the MDC and MCID of 9 points agree between the APTA-hosted copy of the instrument and the Shirley Ryan AbilityLab (sralab) measure summary, which also marks the instrument free to use clinically. The questionnaire is copyrighted, so this page is score-entry only by design.',
      ar: 'المجموع ٠-٨٠ (٢٠ بندًا، من ٠ إلى ٤ لكل بند) وخطأ نحو ٥ نقاط وMDC وMCID بقيمة ٩ نقاط متفقة بين نسخة APTA للأداة وملخص مقياس Shirley Ryan AbilityLab الذي يذكر أيضًا أن الأداة مجانية الاستخدام السريري. الاستبيان محمي، لذا صُممت الصفحة لإدخال الدرجة فقط.' },
    sources: [
      { t: 'APTA: Lower Extremity Functional Scale (instrument copy)', u: 'https://www.apta.org/contentassets/d6463ac2e3fd454cb0c9f8b6ba7c495b/lefs-test.pdf' },
      { t: 'Shirley Ryan AbilityLab: Lower Extremity Functional Scale', u: 'https://www.sralab.org/rehabilitation-measures/lower-extremity-functional-scale' }
    ]
  });
  defs.push({
    id: 'oxfordknee', area: 'knee', noPoints: true,
    name: { en: 'Oxford Knee Score - score entry and interpretation', ar: 'درجة أكسفورد للركبة - إدخال الدرجة وتفسيرها' },
    intro: { en: 'The Oxford Knee Score questionnaire is copyright (Isis Innovation / Oxford University Innovation) and its 12 items are not reproduced here. Complete the licensed questionnaire elsewhere and enter the total (0 to 48, higher is better) for interpretation.', ar: 'استبيان درجة أكسفورد للركبة محمي بحقوق النشر (Oxford University Innovation) وبنوده الاثنا عشر غير منقولة هنا. أكمل الاستبيان المرخص في مكانه وأدخل المجموع (٠ إلى ٤٨، الأعلى أفضل) للتفسير.' },
    fields: [num('score', 'Total Oxford Knee Score (0-48)', 'مجموع درجة أكسفورد للركبة (٠-٤٨)', 0, 48)],
    calc: function (v) {
      var s = Math.round(Number(v.score));
      if (isNaN(s) || s < 0 || s > 48) return { total: null, text: { en: 'Out of range: the Oxford Knee Score total must be a whole number from 0 to 48. No interpretation shown.', ar: 'خارج النطاق: يجب أن يكون مجموع درجة أكسفورد للركبة رقمًا صحيحًا من ٠ إلى ٤٨. لا يظهر تفسير.' } };
      var band = s >= 40 ? { en: '40 to 48: may indicate satisfactory joint function; may not require formal treatment.', ar: '٤٠ إلى ٤٨: قد يشير إلى وظيفة مفصلية مرضية؛ وقد لا يحتاج علاجًا رسميًا.' }
        : s >= 30 ? { en: '30 to 39: may indicate mild to moderate knee arthritis; may benefit from non-surgical treatment (exercise, weight loss, anti-inflammatory medication).', ar: '٣٠ إلى ٣٩: قد يشير إلى خشونة ركبة خفيفة إلى متوسطة؛ وقد يفيد العلاج غير الجراحي (تمارين وإنقاص وزن ومضادات التهاب).' }
        : s >= 20 ? { en: '20 to 29: may indicate moderate to severe knee arthritis; assessment and consideration of an orthopaedic consult are suggested.', ar: '٢٠ إلى ٢٩: قد يشير إلى خشونة ركبة متوسطة إلى شديدة؛ يُقترح التقييم والنظر في استشارة جراح عظام.' }
        : { en: '0 to 19: may indicate severe knee arthritis; surgical intervention is highly likely to be needed.', ar: '٠ إلى ١٩: قد يشير إلى خشونة ركبة شديدة؛ والتدخل الجراحي مرجح بشدة.' };
      return { total: null, text: { en: 'Score ' + s + ' / 48. ' + band.en + ' These bands come from the Oxford group patient information sheets, not a peer-reviewed validation. A change of about 7 to 9 points is a sensible threshold for real improvement.', ar: 'الدرجة ' + s + ' / ٤٨. ' + band.ar + ' هذه الفئات من نشرات معلومات المرضى لمجموعة أكسفورد وليست تحققًا محكمًا. تغير نحو ٧ إلى ٩ نقاط حد معقول لتحسن حقيقي.' } };
    },
    verify: { level: 2,
      en: 'The 0-48 scoring direction (higher is better) and the four interpretation bands agree between Physiotutors (Oxford Knee Score), orthopaedicscore.com and the Gorav Datta practice page. Physiotutors notes the bands originate from Oxford group patient information sheets rather than a peer-reviewed validation, so the page states that caveat with every result. The original instrument is Dawson et al., J Bone Joint Surg Br 1998;80(1):63-9. The questionnaire is proprietary, so this page is score-entry only by design; the older reversed 12-60 scoring exists in some papers, and this page assumes the standard 0-48 form.',
      ar: 'اتجاه الدرجات ٠-٤٨ (الأعلى أفضل) وفئات التفسير الأربع متفقة بين Physiotutors و orthopaedicscore.com وصفحة عيادة Gorav Datta. يشير Physiotutors إلى أن الفئات مصدرها نشرات معلومات المرضى لمجموعة أكسفورد وليست تحققًا محكمًا، لذا تذكر الصفحة هذا التحفظ مع كل نتيجة. الأداة الأصلية لـ Dawson وآخرين J Bone Joint Surg Br 1998. الاستبيان محمي، لذا صُممت الصفحة لإدخال الدرجة فقط؛ وتوجد في بعض الأوراق صيغة معكوسة ١٢-٦٠، وهذه الصفحة تفترض الصيغة المعتادة ٠-٤٨.' },
    sources: [
      { t: 'Physiotutors: Oxford Knee Score (bands, MCID/MDC, caveat)', u: 'https://www.physiotutors.com/questionnaires/oxford-knee-score-oks/' },
      { t: 'Orthopaedic Scores: Oxford Knee Score grading', u: 'https://www.orthopaedicscore.com/scorepages/oxford_knee_score.html' },
      { t: 'Dawson J et al. J Bone Joint Surg Br 1998;80(1):63-9 (original instrument)', u: 'https://goravdatta.com/oxford-knee-score/' }
    ]
  });
  defs.push({
    id: 'caird', area: 'paeds',
    name: { en: 'Caird modified Kocher criteria (septic arthritis vs transient synovitis of the hip)', ar: 'معايير Kocher المعدّلة من Caird (التهاب المفصل الإنتاني مقابل التهاب الزليل العابر في الورك)' },
    intro: { en: 'In a child with an irritable hip, tick each predictor present. Caird et al. (JBJS 2006) added CRP as a fifth predictor to the four Kocher criteria and validated them prospectively in children who underwent hip aspiration. The probability shown is from that study cohort; it is an estimate, not a diagnosis, and these predictors do not reliably apply to other joints.', ar: 'في طفل مصاب بورك متهيج، علّم كل عامل تنبؤ موجود. أضاف Caird وآخرون (JBJS 2006) البروتين التفاعلي C كعامل خامس إلى معايير Kocher الأربعة وتحققوا منها مستقبليًا في أطفال خضعوا لبزل الورك. الاحتمال المعروض من تلك المجموعة الدراسية؛ وهو تقدير لا تشخيص، وهذه العوامل لا تنطبق بموثوقية على المفاصل الأخرى.' },
    fields: [
      chk('fever', 1, 'Fever over 38.5 C', 'حمى فوق ٣٨٫٥ درجة'),
      chk('nwb', 1, 'Not bearing weight on the affected side', 'عدم التحميل على الطرف المصاب'),
      chk('wbc', 1, 'Serum white cell count over 12,000 cells/microL', 'تعداد كريات الدم البيضاء فوق ١٢٠٠٠ خلية/ميكرولتر'),
      chk('esr', 1, 'ESR 40 mm/hr or more', 'سرعة التثفل ٤٠ ملم/ساعة أو أكثر'),
      chk('crp', 1, 'CRP over 2 mg/dL (20 mg/L)', 'البروتين التفاعلي C فوق ٢ ملغ/ديسيلتر (٢٠ ملغ/لتر)')
    ],
    calc: function (v) {
      var n = (v.fever ? 1 : 0) + (v.nwb ? 1 : 0) + (v.wbc ? 1 : 0) + (v.esr ? 1 : 0) + (v.crp ? 1 : 0);
      var p = [16.9, 36.7, 62.4, 82.6, 93.1, 97.5][n];
      return { total: null, text: { en: n + ' of 5 predictors present: predicted probability of septic arthritis about ' + p + '% in the Caird 2006 cohort. A low probability does not exclude septic arthritis; the decision to aspirate is clinical.', ar: n + ' من ٥ عوامل موجودة: الاحتمال المتوقع لالتهاب المفصل الإنتاني نحو ' + p + '٪ في مجموعة Caird 2006. الاحتمال المنخفض لا يستبعد التهاب المفصل الإنتاني؛ وقرار البزل سريري.' } };
    },
    verify: { level: 2,
      en: 'The five predictors and the full probability table (16.9, 36.7, 62.4, 82.6, 93.1, 97.5 percent for 0 to 5 predictors) agree between the Children\'s Hospital of Philadelphia infectious arthritis pathway and the UCSF infectious diseases programme Kocher/Caird page; both cite Caird et al., J Bone Joint Surg Am 2006. The four-predictor Kocher criteria are a separate calculator on this site.',
      ar: 'العوامل الخمسة وجدول الاحتمالات الكامل (١٦٫٩ و٣٦٫٧ و٦٢٫٤ و٨٢٫٦ و٩٣٫١ و٩٧٫٥ بالمئة لعدد ٠ إلى ٥ من العوامل) متفقان بين مسار مستشفى فيلادلفيا للأطفال لالتهاب المفاصل العدوائي وصفحة برنامج UCSF للأمراض المعدية عن Kocher/Caird؛ وكلاهما يستشهد بـ Caird وآخرين J Bone Joint Surg Am 2006. معايير Kocher بأربعة عوامل حاسبة منفصلة في هذا الموقع.' },
    sources: [
      { t: 'CHOP Clinical Pathway: Infectious arthritis - Kocher/Caird criteria', u: 'https://www.chop.edu/clinical-pathway/infectious-arthritis-kocher-caird-criteria' },
      { t: 'UCSF Infectious Diseases Management Program: Pediatric Kocher criteria for hip (Caird table)', u: 'https://idmp.ucsf.edu/kocher-criteria-hip' }
    ]
  });
  defs.push({
    id: 'catondeschamps', area: 'knee', noPoints: true,
    name: { en: 'Caton-Deschamps index (patellar height)', ar: 'مؤشر Caton-Deschamps (ارتفاع الرضفة)' },
    intro: { en: 'Patellar height on a lateral knee radiograph with the knee flexed 20 to 30 degrees. A is the distance from the inferior border of the patellar articular surface to the anterior angle of the tibial plateau; B is the length of the patellar articular surface. The index is A divided by B.', ar: 'ارتفاع الرضفة على أشعة جانبية للركبة بثنية ٢٠ إلى ٣٠ درجة. A هي المسافة من الحد السفلي للسطح المفصلي للرضفة إلى الزاوية الأمامية لهضبة الظنبوب؛ وB هو طول السطح المفصلي للرضفة. المؤشر هو A مقسومًا على B.' },
    fields: [
      num('a', 'A: inferior patellar articular surface to anterior tibial plateau angle (mm)', 'A: من الحد السفلي لسطح الرضفة المفصلي إلى زاوية الهضبة الظنبوبية الأمامية (ملم)', 1, 200),
      num('b', 'B: length of the patellar articular surface (mm)', 'B: طول السطح المفصلي للرضفة (ملم)', 1, 100)
    ],
    calc: function (v) {
      var a = Number(v.a), b = Number(v.b);
      if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) return { total: null, text: { en: 'Both distances must be positive numbers of millimetres. No index shown.', ar: 'يجب أن تكون المسافتان رقمين موجبين بالمليمتر. لا يظهر مؤشر.' } };
      var r = Math.round((a / b) * 100) / 100;
      var band = r > 1.3 ? { en: 'over 1.3: patella alta', ar: 'أكثر من ١٫٣: رضفة عالية (alta)' }
        : r < 0.6 ? { en: 'under 0.6: patella baja', ar: 'أقل من ٠٫٦: رضفة منخفضة (baja)' }
        : { en: '0.6 to 1.3: normal patellar height', ar: '٠٫٦ إلى ١٫٣: ارتفاع رضفة طبيعي' };
      return { total: r, text: { en: 'Caton-Deschamps index ' + r.toFixed(2) + ' (' + band.en + '). In children an age correction applies because patellar ossification starts proximally.', ar: 'مؤشر Caton-Deschamps ' + r.toFixed(2) + ' (' + band.ar + '). عند الأطفال يُطبق تصحيح للعمر لأن تعظم الرضفة يبدأ من جهته الدانية.' } };
    },
    verify: { level: 2,
      en: 'The normal range 0.6 to 1.3, patella alta over 1.3 and patella baja under 0.6 agree between Radiopaedia (Caton-Deschamps index) and StatPearls (Patellar Instability), including the landmark definitions. An earlier draft source listing alta at 1.2 was not used because these two sources agree at 1.3.',
      ar: 'النطاق الطبيعي ٠٫٦ إلى ١٫٣ والرضفة العالية فوق ١٫٣ والمنخفضة تحت ٠٫٦ متفقة بين Radiopaedia وStatPearls، بما في ذلك تعريفات المعالم. لم يُستخدم مصدر سابق يذكر العالية عند ١٫٢ لأن هذين المصدرين متفقان على ١٫٣.' },
    sources: [
      { t: 'Radiopaedia: Caton-Deschamps index (knee)', u: 'https://radiopaedia.org/articles/caton-deschamps-index-knee' },
      { t: 'StatPearls: Patellar Instability', u: 'https://www.ncbi.nlm.nih.gov/books/NBK482427/' }
    ]
  });
  defs.push({
    id: 'blackburnepeel', area: 'knee', noPoints: true,
    name: { en: 'Blackburne-Peel ratio (patellar height)', ar: 'نسبة Blackburne-Peel (ارتفاع الرضفة)' },
    intro: { en: 'Patellar height on a lateral knee radiograph flexed at least 30 degrees. Draw a horizontal line along the tibial plateau. A is the perpendicular distance from that line to the inferior aspect of the patellar articular surface; B is the length of the patellar articular surface. The ratio is A divided by B. It does not depend on the tibial tuberosity, so it stays usable after Osgood-Schlatter disease or tuberosity osteotomy, and it has higher interobserver reliability than Insall-Salvati.', ar: 'ارتفاع الرضفة على أشعة جانبية للركبة بثنية ٣٠ درجة على الأقل. ارسم خطًا أفقيًا على مستوى هضبة الظنبوب. A هي المسافة العمودية من ذلك الخط إلى الحد السفلي للسطح المفصلي للرضفة؛ وB هو طول السطح المفصلي للرضفة. النسبة هي A مقسومًا على B. لا تعتمد على الحديبة الظنبوبية، لذا تبقى صالحة بعد داء أوزغود-شلاتر أو قطع عظم الحديبة، وهي أعلى اتفاقًا بين الفاحصين من Insall-Salvati.' },
    fields: [
      num('a', 'A: perpendicular distance, tibial plateau line to inferior patellar articular surface (mm)', 'A: المسافة العمودية من خط هضبة الظنبوب إلى الحد السفلي لسطح الرضفة المفصلي (ملم)', 1, 200),
      num('b', 'B: length of the patellar articular surface (mm)', 'B: طول السطح المفصلي للرضفة (ملم)', 1, 100)
    ],
    calc: function (v) {
      var a = Number(v.a), b = Number(v.b);
      if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) return { total: null, text: { en: 'Both distances must be positive numbers of millimetres. No ratio shown.', ar: 'يجب أن تكون المسافتان رقمين موجبين بالمليمتر. لا تظهر نسبة.' } };
      var r = Math.round((a / b) * 100) / 100;
      var band = r > 1.0 ? { en: 'over 1.0: patella alta', ar: 'أكثر من ١٫٠: رضفة عالية (alta)' }
        : r < 0.5 ? { en: 'under 0.5: patella baja', ar: 'أقل من ٠٫٥: رضفة منخفضة (baja)' }
        : { en: '0.5 to 1.0: normal patellar height', ar: '٠٫٥ إلى ١٫٠: ارتفاع رضفة طبيعي' };
      return { total: r, text: { en: 'Blackburne-Peel ratio ' + r.toFixed(2) + ' (' + band.en + '). The original description gave a normal value of 0.8.', ar: 'نسبة Blackburne-Peel ' + r.toFixed(2) + ' (' + band.ar + '). الوصف الأصلي ذكر القيمة الطبيعية ٠٫٨.' } };
    },
    verify: { level: 2,
      en: 'The landmarks and thresholds (normal 0.5 to 1.0, alta over 1.0, baja under 0.5) agree between Radiopaedia (Blackburne-Peel ratio, normal value 0.8) and StatPearls (Patellar Instability: 0.5 to 1, alta over 1). The Cambridge Orthopaedics page agrees on the 0.8 normal and the alta threshold of 1.0. The reliability and tuberosity-independence advantages are stated by Radiopaedia and StatPearls.',
      ar: 'المعالم والعتبات (الطبيعي ٠٫٥ إلى ١٫٠، العالية فوق ١٫٠، المنخفضة تحت ٠٫٥) متفقة بين Radiopaedia (القيمة الطبيعية ٠٫٨) وStatPearls (٠٫٥ إلى ١، العالية فوق ١). وتوافق صفحة Cambridge Orthopaedics على الطبيعي ٠٫٨ وعتبة العالية ١٫٠. ميزتا الموثوقية والاستغناء عن الحديبة مذكورتان في Radiopaedia وStatPearls.' },
    sources: [
      { t: 'Radiopaedia: Blackburne-Peel ratio', u: 'https://radiopaedia.org/articles/blackburne-peel-ratio' },
      { t: 'StatPearls: Patellar Instability', u: 'https://www.ncbi.nlm.nih.gov/books/NBK482427/' }
    ]
  });
  defs.push({
    id: 'tokuhashi', area: 'tumour-spine',
    name: { en: 'Revised Tokuhashi score (spinal metastases prognosis)', ar: 'مقياس توكوهاشي المعدل (إنذار نقائل العمود الفقري)' },
    intro: { en: 'Six prognostic items, total 0 to 15, estimating survival in spinal metastases to inform the surgical strategy.', ar: 'ستة بنود إنذارية، المجموع من ٠ إلى ١٥، لتقدير البقيا في نقائل العمود الفقري وتوجيه الاستراتيجية الجراحية.' },
    fields: [
      { id: 'cond', label: { en: 'General condition (Karnofsky performance status)', ar: 'الحالة العامة (حالة كارنوفسكي الوظيفية)' }, opts: [opt(0, 'Poor (KPS 10 to 40)', 'ضعيفة (KPS ١٠ إلى ٤٠)'), opt(1, 'Moderate (KPS 50 to 70)', 'متوسطة (KPS ٥٠ إلى ٧٠)'), opt(2, 'Good (KPS 80 to 100)', 'جيدة (KPS ٨٠ إلى ١٠٠)')] },
      { id: 'extra', label: { en: 'Number of extraspinal bone metastases', ar: 'عدد النقائل العظمية خارج العمود' }, opts: [opt(0, '3 or more', '٣ أو أكثر'), opt(1, '1 to 2', '١ إلى ٢'), opt(2, 'None', 'لا يوجد')] },
      { id: 'vert', label: { en: 'Number of vertebral (spinal) metastases', ar: 'عدد النقائل الفقرية (الشوكية)' }, opts: [opt(0, '3 or more', '٣ أو أكثر'), opt(1, '2', '٢'), opt(2, '1', '١')] },
      { id: 'organ', label: { en: 'Metastases to major internal organs', ar: 'نقائل الأعضاء الداخلية الرئيسية' }, opts: [opt(0, 'Unresectable', 'غير قابلة للاستئصال'), opt(1, 'Resectable', 'قابلة للاستئصال'), opt(2, 'None', 'لا يوجد')] },
      { id: 'prim', label: { en: 'Primary site of the cancer', ar: 'الموضع البدئي للسرطان' }, opts: [opt(0, 'Lung, osteosarcoma, stomach, bladder, esophagus, pancreas', 'الرئة، الساركوما العظمية، المعدة، المثانة، المريء، البنكرياس'), opt(1, 'Liver, gallbladder, unidentified', 'الكبد، المرارة، مجهول'), opt(2, 'Other sites', 'مواضع أخرى'), opt(3, 'Kidney, uterus', 'الكلية، الرحم'), opt(4, 'Rectum', 'المستقيم'), opt(5, 'Thyroid, breast, prostate, carcinoid tumour', 'الدرقية، الثدي، البروستاتا، الورم السرطاوي')] },
      { id: 'palsy', label: { en: 'Spinal cord palsy (Frankel grade)', ar: 'الشلل النخاعي (درجة فرانكل)' }, opts: [opt(0, 'Complete (Frankel A, B)', 'كامل (فرانكل A، B)'), opt(1, 'Incomplete (Frankel C, D)', 'غير كامل (فرانكل C، D)'), opt(2, 'None (Frankel E)', 'لا يوجد (فرانكل E)')] }
    ],
    bands: [
      { min: 0, max: 8, en: '0 to 8: predicted survival under 6 months (conservative or palliative surgery in the published criteria).', ar: '٠ إلى ٨: بقيا متوقعة أقل من ٦ أشهر (تدبير محافظ أو جراحة تلطيفية في المعايير المنشورة).' },
      { min: 9, max: 11, en: '9 to 11: predicted survival 6 months or more (palliative or marginal excision in the published criteria).', ar: '٩ إلى ١١: بقيا متوقعة ٦ أشهر أو أكثر (استئصال تلطيفي أو هامشي في المعايير المنشورة).' },
      { min: 12, max: 15, en: '12 to 15: predicted survival 1 year or more (wide or marginal excision in the published criteria).', ar: '١٢ إلى ١٥: بقيا متوقعة سنة أو أكثر (استئصال واسع أو هامشي في المعايير المنشورة).' }
    ],
    note: { en: 'A prognosis estimate, not a treatment rule. External validation studies report predictive accuracy of 51 to 88 percent, and modern systemic therapies have improved survival beyond what the 2005 cohorts saw. The original 1990 version (0 to 12, primary site scored 0 to 2) is also still quoted.', ar: 'تقدير إنذاري وليس قاعدة علاجية. تذكر دراسات التحقق الخارجية دقة تنبؤية ٥١ إلى ٨٨٪، والعلاجات الجهازية الحديثة حسّنت البقيا عما شهدته مجموعات 2005. النسخة الأصلية لعام 1990 (من ٠ إلى ١٢، والموضع البدئي من ٠ إلى ٢) لا تزال مذكورة أيضًا.' },
    examples: [
      { vals: { cond: 2, extra: 2, vert: 2, organ: 2, prim: 5, palsy: 2 }, total: 15 },
      { vals: { cond: 1, extra: 1, vert: 1, organ: 1, prim: 2, palsy: 1 }, total: 7 },
      { vals: { cond: 0, extra: 0, vert: 0, organ: 0, prim: 0, palsy: 0 }, total: 0 }
    ],
    verify: { level: 2,
      en: 'The six items, their points and the three prognosis bands are taken from the review authored by Tokuhashi (PMC6698555, Table 4, the revised 2005 score). The comparison study (PMC4035401, Table 2) agrees on every item it reproduces but omits the vertebral-metastases item from its table, and the narrative review (PMC6125937, Table 2) misprints two primary-site rows and a total band; the complete Tokuhashi-authored table is shown. The 51 to 88 percent accuracy range comes from PMC6125937.',
      ar: 'البنود الستة ونقاطها ونطاقات الإنذار الثلاثة مأخوذة من المراجعة بقلم توكوهاشي (PMC6698555، جدول 4، مقياس 2005 المعدل). وتوافق دراسة المقارنة (PMC4035401، جدول 2) على كل بند تعيد إنتاجه لكنها تحذف بند النقائل الفقرية من جدولها، بينما تطبع المراجعة السردية (PMC6125937، جدول 2) صفين من الموضع البدئي ونطاقًا كليًا بشكل خاطئ؛ لذا يُعرض جدول توكوهاشي الكامل. مجال الدقة ٥١-٨٨٪ من PMC6125937.' },
    sources: [
      { t: 'Classification and scoring systems for metastatic spine tumors: a literature review (Tokuhashi, Spine Surg Relat Res 2017)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6698555/' },
      { t: 'A comparison of the modified Tokuhashi and Tomita scores (Can J Surg 2014)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4035401/' }
    ]
  });
  defs.push({
    id: 'tomita', area: 'tumour-spine',
    name: { en: 'Tomita score (spinal metastases prognosis)', ar: 'مقياس توميتا (إنذار نقائل العمود الفقري)' },
    intro: { en: 'Three prognostic factors, total 2 to 10, estimating survival in spinal metastases to guide between intra-compartmental excision and palliative care.', ar: 'ثلاثة عوامل إنذارية، المجموع من ٢ إلى ١٠، لتقدير البقيا في نقائل العمود الفقري والاختيار بين الاستئصال والرعاية التلطيفية.' },
    fields: [
      { id: 'prim', label: { en: 'Primary tumour growth rate', ar: 'سرعة نمو الورم البدئي' }, opts: [opt(1, 'Slow growth (breast, thyroid, etc.)', 'بطيء النمو (الثدي، الدرقية، إلخ)'), opt(2, 'Moderate growth (kidney, uterus, etc.)', 'متوسط النمو (الكلية، الرحم، إلخ)'), opt(4, 'Rapid growth (lung, stomach, etc.)', 'سريع النمو (الرئة، المعدة، إلخ)')] },
      { id: 'visc', label: { en: 'Visceral metastases', ar: 'النقائل الحشوية' }, opts: [opt(0, 'None', 'لا يوجد'), opt(2, 'Treatable', 'قابلة للعلاج'), opt(4, 'Untreatable', 'غير قابلة للعلاج')] },
      { id: 'bone', label: { en: 'Bone metastases', ar: 'النقائل العظمية' }, opts: [opt(1, 'Solitary or isolated', 'وحيدة أو معزولة'), opt(2, 'Multiple', 'متعددة')] }
    ],
    bands: [
      { min: 2, max: 3, en: '2 to 3: predicted survival over 2 years (wide or marginal excision in the published criteria).', ar: '٢ إلى ٣: بقيا متوقعة أكثر من سنتين (استئصال واسع أو هامشي في المعايير المنشورة).' },
      { min: 4, max: 5, en: '4 to 5: predicted survival 1 to 2 years (marginal or intralesional excision).', ar: '٤ إلى ٥: بقيا متوقعة سنة إلى سنتين (استئصال هامشي أو داخل الآفة).' },
      { min: 6, max: 7, en: '6 to 7: predicted survival 6 to 12 months (palliative decompression or stabilization).', ar: '٦ إلى ٧: بقيا متوقعة ٦ إلى ١٢ شهرًا (تخفيف ضغط أو تثبيت تلطيفي).' },
      { min: 8, max: 10, en: '8 to 10: predicted survival under 3 months (supportive care).', ar: '٨ إلى ١٠: بقيا متوقعة أقل من ٣ أشهر (رعاية داعمة).' }
    ],
    note: { en: 'The published table prints overlapping boundaries (2-4, 4-6, 6-8, 8-10); a boundary score (4, 6 or 8) is shown in the higher band here. Tomita also described a 7-type surgical classification of the tumour compartment, which is separate from this prognostic score. The score correlates with the Tokuhashi systems and shares their validation limits.', ar: 'يطبع الجدول المنشور حدودًا متداخلة (٢-٤، ٤-٦، ٦-٨، ٨-١٠)؛ وتُعرض الدرجة الحدية (٤ أو ٦ أو ٨) هنا في النطاق الأعلى. وصف توميتا أيضًا تصنيفًا جراحيًا سباعي الأنواع لحجرة الورم، وهو منفصل عن هذا المقياس الإنذاري. يترابط المقياس مع نظامي توكوهاشي ويشاركهما حدود التحقق.' },
    examples: [
      { vals: { prim: 1, visc: 0, bone: 1 }, total: 2 },
      { vals: { prim: 2, visc: 2, bone: 2 }, total: 6 },
      { vals: { prim: 4, visc: 4, bone: 2 }, total: 10 }
    ],
    verify: { level: 2,
      en: 'The three factors and their points agree between the Tokuhashi-authored review of metastatic spine scoring systems (PMC6698555, Table 5, which also gives the prognosis bands and the treatment implications) and the comparison study (PMC4035401, Table 1, which confirms the item points including the zero-point no-visceral-metastasis row).',
      ar: 'العوامل الثلاثة ونقاطها متفقة بين مراجعة توكوهاشي لأنظمة تسجيل نقائل العمود (PMC6698555، جدول 5، الذي يذكر أيضًا نطاقات الإنذار ودلالات العلاج) ودراسة المقارنة (PMC4035401، جدول 1، التي تؤكد نقاط البنود بما فيها صف صفر لغياب النقائل الحشوية).' },
    sources: [
      { t: 'Classification and scoring systems for metastatic spine tumors: a literature review (Spine Surg Relat Res 2017)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6698555/' },
      { t: 'A comparison of the modified Tokuhashi and Tomita scores (Can J Surg 2014)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4035401/' }
    ]
  });

  defs.push({
    id: 'bohler', area: 'foot', noPoints: true,
    name: { en: 'Bohler angle (calcaneus)', ar: 'زاوية بولر (العقب)' },
    intro: { en: 'On a lateral foot radiograph: the angle between a line from the highest point of the anterior process to the highest point of the posterior facet, and a line from the posterior facet to the highest point of the calcaneal tuberosity. Enter the measured angle.', ar: 'في الصورة الجانبية للقدم: الزاوية بين خط من أعلى نقطة في الناتئ الأمامي إلى أعلى نقطة في الوجه الخلفي، وخط من الوجه الخلفي إلى أعلى نقطة في حدوبة العقب. أدخل الزاوية المقاسة.' },
    fields: [num('a', 'Bohler angle (degrees)', 'زاوية بولر (درجات)', 0, 90)],
    calc: function (v) {
      var a = v.a, c;
      if (a < 20) c = ['below 20: reduced, consistent with posterior facet collapse in an intra-articular calcaneal fracture', 'أقل من ٢٠: منخفضة، تتوافق مع انهيار الوجه الخلفي في كسر العقب داخل المفصل'];
      else if (a <= 40) c = ['20 to 40: normal range', '٢٠ إلى ٤٠: المدى الطبيعي'];
      else c = ['above 40: above the usual published range, check the landmarks and projection', 'أكثر من ٤٠: فوق المدى المنشور المعتاد، راجع النقاط التشريحية والإسقاط'];
      return { total: null, text: { en: a + ' degrees, ' + c[0] + '. A normal angle does not exclude a non-displaced fracture, and a mildly reduced angle can be normal for that person; compare with the other side when in doubt. Radiopaedia gives the normal range as 25 to 40, the wider 20 to 40 is used by Merck Manual, BOFAS and POSNA.', ar: a + ' درجة، ' + c[1] + '. الزاوية الطبيعية لا تستبعد كسرًا غير منزاح، وقد يكون الانخفاض الطفيف طبيعيًا لدى بعض الأشخاص؛ قارن بالجانب الآخر عند الشك. يذكر Radiopaedia المدى الطبيعي ٢٥ إلى ٤٠، بينما يستخدم Merck Manual وBOFAS وPOSNA المدى الأوسع ٢٠ إلى ٤٠.' } };
    },
    verify: { level: 3, en: 'The measurement landmarks agree across Merck Manual Professional, POSNA, BOFAS Hyperbook and Radiopaedia. The normal range is 20 to 40 in Merck, POSNA, BOFAS and the Royal Children\'s Hospital Melbourne guideline; Radiopaedia quotes 25 to 40 citing Lau 2022 (JAAOS), so the lower bound is shown as 20 with the 25 discrepancy named. Poor interobserver reliability reported (Otero 2015).', ar: 'نقاط القياس متفقة بين Merck Manual Professional وPOSNA وBOFAS Hyperbook وRadiopaedia. المدى الطبيعي ٢٠ إلى ٤٠ في Merck وPOSNA وBOFAS وإرشاد مستشفى الأطفال الملكي في ملبورن؛ بينما يذكر Radiopaedia ٢٥ إلى ٤٠ استنادًا إلى Lau 2022، لذا يُعرض الحد الأدنى ٢٠ مع ذكر الخلاف. سُجلت موثوقية ضعيفة بين القياسين (Otero 2015).' },
    sources: [
      { t: 'Merck Manual Professional: Bohler angle', u: 'https://www.merckmanuals.com/professional/multimedia/image/bohler-angle' },
      { t: 'BOFAS Hyperbook: Radiology - Alignment (Bohler and Gissane)', u: 'https://www.bofas.org.uk/hyperbook/radiology/2-alignment' },
      { t: 'Radiopaedia: Bohler angle', u: 'https://radiopaedia.org/articles/bohler-angle-2' },
      { t: 'POSNA Study Guide: Calcaneus fractures', u: 'https://posna.org/physician-education/study-guide/calcaneus-fractures' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'gissane', area: 'foot', noPoints: true,
    name: { en: 'Gissane angle (critical angle of Gissane)', ar: 'زاوية جيسان (الزاوية الحرجة)' },
    intro: { en: 'On a lateral foot radiograph: the angle where the downward slope of the posterior facet meets the upward slope of the anterior process, at the calcaneal sulcus. Enter the measured angle.', ar: 'في الصورة الجانبية للقدم: الزاوية عند التقاء المنحدر الهابط للوجه الخلفي مع المنحدر الصاعد للناتئ الأمامي عند ثلم العقب. أدخل الزاوية المقاسة.' },
    fields: [num('a', 'Gissane angle (degrees)', 'زاوية جيسان (درجات)', 60, 180)],
    calc: function (v) {
      var a = v.a, c;
      if (a < 120) c = ['below 120: below the published normal range', 'أقل من ١٢٠: أدنى من المدى الطبيعي المنشور'];
      else if (a <= 145) c = ['120 to 145: normal range', '١٢٠ إلى ١٤٥: المدى الطبيعي'];
      else c = ['above 145: increased, suggests a calcaneal fracture with impaction of the facet', 'أكثر من ١٤٥: مرتفعة، توحي بكسر في العقب مع انطمار الوجه'];
      return { total: null, text: { en: a + ' degrees, ' + c[0] + '. A normal angle does not exclude a fracture. Gissane is less reliable and less used than the Bohler angle; surgery aims to restore both to normal. Population means vary (for example a Saudi series mean 116, range 96 to 152).', ar: a + ' درجة، ' + c[1] + '. الزاوية الطبيعية لا تستبعد الكسر. زاوية جيسان أقل موثوقية وأقل استخدامًا من زاوية بولر؛ وتهدف الجراحة إلى إعادة كلتيهما إلى الطبيعي. تتفاوت متوسطات الشعوب (مثلاً سلسلة سعودية بمتوسط ١١٦ ومدى ٩٦ إلى ١٥٢).' } };
    },
    verify: { level: 2, en: 'Landmarks and the normal range 120 to 145 agree between Radiopaedia (citing Lau 2022, JAAOS) and BOFAS Hyperbook, and an ESSR educational poster gives the same 120 to 145 with over 145 indicating fracture. Population variation documented in a Saudi Medical Journal series (mean 116, range 96 to 152), which does not change the published range but is named here.', ar: 'النقاط والمدى الطبيعي ١٢٠ إلى ١٤٥ متفقان بين Radiopaedia (استنادًا إلى Lau 2022) وBOFAS Hyperbook، ولوحة تعليمية في ESSR تعطي المدى نفسه مع كون القيمة فوق ١٤٥ مؤشرًا للكسر. وُثق التفاوت بين الشعوب في سلسلة بالمجلة الطبية السعودية (متوسط ١١٦، مدى ٩٦ إلى ١٥٢)، وهو لا يغير المدى المنشور لكنه مذكور هنا.' },
    sources: [
      { t: 'Radiopaedia: Gissane angle', u: 'https://radiopaedia.org/articles/gissane-angle' },
      { t: 'BOFAS Hyperbook: Radiology - Alignment (Bohler and Gissane)', u: 'https://www.bofas.org.uk/hyperbook/radiology/2-alignment' },
      { t: 'ESSR 2018 poster: quantitative radiographic analysis of foot alignment', u: 'https://epos.myesr.org/poster/essr/essr2018/P-0067/imaging%20findings%20or%20procedure' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'reimers', area: 'hip', noPoints: true,
    name: { en: 'Reimers migration percentage (hip)', ar: 'نسبة الهجرة لريمرز (الورك)' },
    intro: { en: 'On an AP pelvis radiograph (cerebral palsy hip surveillance): percentage of the ossified femoral head lateral to Perkin\'s line. Enter the head width lateral to Perkin\'s line (A) and the total femoral head width (B), both in mm.', ar: 'في صورة أمامية خلفية للحوض (مراقبة ورك الشلل الدماغي): نسبة رأس الفخذ المتعظم الواقعة وحشيةً لخط بيركن. أدخل عرض الرأس الوحشي للخط (أ) والعرض الكلي لرأس الفخذ (ب)، كلاهما بالملم.' },
    fields: [num('a', 'Width lateral to Perkin line, A (mm)', 'العرض الوحشي لخط بيركن، أ (ملم)', 0, 100), num('b', 'Total femoral head width, B (mm)', 'العرض الكلي لرأس الفخذ، ب (ملم)', 1, 120)],
    calc: function (v) {
      var mp = v.a / v.b * 100, c;
      if (mp < 10) c = ['under 10: within the usual range, continue surveillance as scheduled', 'أقل من ١٠: ضمن المدى المعتاد، أكمل المراقبة حسب الجدول'];
      else if (mp <= 30) c = ['10 to 30: subluxation below the at-risk threshold, monitor on serial films', '١٠ إلى ٣٠: تحت خلع جزئي دون حد الخطر، راقب بصور متسلسلة'];
      else if (mp <= 50) c = ['30 to 50: at-risk hip (threshold over 30 to 33 in surveillance guidance), needs referral and closer follow-up', '٣٠ إلى ٥٠: ورك معرض للخطر (الحد فوق ٣٠ إلى ٣٣ في إرشاد المراقبة)، يحتاج تحويلاً ومتابعة أقرب'];
      else if (mp < 100) c = ['50 to 99: will not reduce spontaneously, about a third progress to dislocation', '٥٠ إلى ٩٩: لن يتراجع تلقائيًا، ونحو ثلث الحالات يتطور إلى خلع'];
      else c = ['100: dislocation', '١٠٠: خلع'];
      return { total: null, text: { en: 'Migration percentage ' + N(mp, 1) + '%, ' + c[0] + '. Base decisions on serial films, not a single measurement: a change of over 8 to 13% is needed to be confident of true change, and progression of 10% or more in 12 months is unstable (Australian Hip Surveillance Guidelines 2014).', ar: 'نسبة الهجرة ' + N(mp, 1) + '٪، ' + c[1] + '. اتخذ القرارات على صور متسلسلة لا قياس مفرد: يلزم تغير يتجاوز ٨ إلى ١٣٪ للجزم بتغير حقيقي، وتقدم ١٠٪ أو أكثر خلال ١٢ شهرًا يُعد غير مستقر (إرشاد المراقبة الأسترالي ٢٠١٤).' } };
    },
    verify: { level: 3, en: 'The measurement method (Hilgenreiner and Perkin lines, A/B x 100) and interpretation agree across three sources: the Australian Hip Surveillance Guidelines 2014, a PMC review of hip displacement in CP (PMC7851306: at-risk threshold over 30 to 33%, over 50% no spontaneous reduction, a third progress to dislocation), and the BJJ 2004 reliability study. Stability definition (10% per 12 months) and the 8% true-change figure are from the Australian guidelines; the BJJ study gives up to 13% for one measurer, so both figures are shown.', ar: 'طريقة القياس (خطا هيلجنراينر وبيركن، أ/ب × ١٠٠) والتفسير متفقان عبر ثلاثة مصادر: إرشاد المراقبة الأسترالي ٢٠١٤، ومراجعة في PMC عن هجرة الورك في الشلل الدماغي (PMC7851306)، ودراسة الموثوقية في BJJ 2004. تعريف الاستقرار (١٠٪ لكل ١٢ شهرًا) ورقم التغير الحقيقي ٨٪ من الإرشاد الأسترالي؛ ودراسة BJJ تعطي حتى ١٣٪ للقياس الواحد، فعُرض الرقمان.' },
    sources: [
      { t: 'Australian Hip Surveillance Guidelines for Children with Cerebral Palsy 2014', u: 'https://www.hipscreen.org/_files/ugd/1b38da_59257bbc247f4ec3a6e5f1efe76dd979.pdf' },
      { t: 'Hip displacement in cerebral palsy: the role of surveillance (PMC7851306)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7851306/' },
      { t: 'Inter- and intra-measurer error in Reimers hip migration percentage, J Bone Joint Surg Br 2004', u: 'https://doi.org/10.1302/0301-620x.86b3.14094' }
    ]
  }); prep(defs[defs.length - 1]);

  defs.push({
    id: 'southwick', area: 'hip', noPoints: true,
    name: { en: 'Southwick slip angle (SCFE severity)', ar: 'زاوية الانزلاق لساوثويك (شدة الانزلاق)' },
    intro: { en: 'Slipped capital femoral epiphysis, frog-leg lateral: the head-shaft angle on the affected side minus the unaffected side. Enter both measured angles. If both hips are slipped, use 12 degrees as the reference.', ar: 'انزلاق المشاشة الرأسية للفخذ، الوضعية الجانبية الضفدعية: زاوية الرأس-الجذع في الجانب المصاب ناقص الجانب السليم. أدخل الزاويتين المقاستين. عند الانزلاق الثنائي استخدم ١٢ درجة مرجعًا.' },
    fields: [num('aff', 'Head-shaft angle, affected side (degrees)', 'زاوية الرأس-الجذع، الجانب المصاب (درجات)', 0, 90), num('unaff', 'Head-shaft angle, unaffected side (degrees). Use 12 if bilateral', 'زاوية الرأس-الجذع، الجانب السليم (درجات). استخدم ١٢ عند الانزلاق الثنائي', 0, 90)],
    calc: function (v) {
      var d = v.aff - v.unaff, c;
      if (d < 0) return { total: null, text: { en: 'Difference ' + N(d, 1) + ' degrees is negative: check which side is which, or whether the unaffected reference should be 12 degrees (bilateral slip).', ar: 'الفرق ' + N(d, 1) + ' درجة سالب: راجع أي الجانبين هو المصاب، أو ما إذا كان المرجع السليم ينبغي أن يكون ١٢ درجة (انزلاق ثنائي).' } };
      if (d < 30) c = ['under 30: mild', 'أقل من ٣٠: خفيف'];
      else if (d <= 50) c = ['30 to 50: moderate', '٣٠ إلى ٥٠: متوسط'];
      else c = ['over 50: severe', 'أكثر من ٥٠: شديد'];
      return { total: null, text: { en: 'Slip angle ' + N(d, 1) + ' degrees, ' + c[0] + '. Greater severity correlates with avascular necrosis, chondrolysis and earlier degenerative change. The PM&R KnowledgeNow page gives the bilateral reference as 10 degrees on the frog lateral; AAFP and the Journal of Children\'s Orthopaedics give 12, which is used here.', ar: 'زاوية الانزلاق ' + N(d, 1) + ' درجة، ' + c[1] + '. ترتبط الشدة الأكبر بالنخر اللاوعائي وانحلال الغضروف والتنكس المبكر. تعطي صفحة PM&R KnowledgeNow مرجع الثنائي ١٠ درجات في الوضعية الضفدعية؛ بينما تعطي AAFP ومجلة Journal of Children\'s Orthopaedics القيمة ١٢ وهي المستخدمة هنا.' } };
    },
    verify: { level: 3, en: 'The measurement method and the bands (mild under 30, moderate 30 to 50, severe over 50) agree in three sources: AAFP (Loder 1998), PM&R KnowledgeNow, and the Journal of Children\'s Orthopaedics imaging review (PMC5421351), plus a 2026 SICOT-J review (PMC13670928). The bilateral reference differs: 12 degrees in AAFP and JCO, 10 degrees in PM&R KnowledgeNow; 12 is used and the discrepancy named. Band boundary wording differs between sources (30 to 50 vs 0 to 30/30 to 50/over 50); the convention here assigns 30 itself to moderate and 50 itself to moderate.', ar: 'طريقة القياس والنطاقات (خفيف أقل من ٣٠، متوسط ٣٠ إلى ٥٠، شديد أكثر من ٥٠) متفقة في ثلاثة مصادر: AAFP (Loder 1998) وPM&R KnowledgeNow ومراجعة التصوير في Journal of Children\'s Orthopaedics (PMC5421351)، إضافة إلى مراجعة SICOT-J 2026. يختلف مرجع الانزلاق الثنائي: ١٢ درجة في AAFP وJCO، و١٠ درجات في PM&R KnowledgeNow؛ استُخدمت ١٢ مع ذكر الخلاف. تختلف صياغة حدود النطاقات بين المصادر؛ والمتبع هنا إدراج ٣٠ نفسها و٥٠ نفسها ضمن المتوسط.' },
    sources: [
      { t: 'AAFP: Slipped capital femoral epiphysis (Loder, 1998)', u: 'https://www.aafp.org/afp/1998/0501/p2135' },
      { t: 'PM&R KnowledgeNow: Slipped capital femoral epiphysis', u: 'https://now.aapmr.org/slipped-capital-femoral-epiphysis/' },
      { t: 'Imaging modalities in SCFE, Journal of Children\'s Orthopaedics (PMC5421351)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5421351/' }
    ]
  }); prep(defs[defs.length - 1]);


  defs.push({
    id: 'mirels', area: 'general',
    name: { en: 'Mirels score (impending pathological fracture)', ar: 'مقياس ميريلز (الكسر المرضي الوشيك)' },
    intro: { en: 'For a metastatic lesion in a long bone (not the spine): four items scored 1 to 3, total 4 to 12. Mirels 1989.', ar: 'لآفة نقيلية في عظم طويل (وليس العمود الفقري): أربعة بنود تُدرج من ١ إلى ٣، والمجموع من ٤ إلى ١٢. ميريلز 1989.' },
    fields: [
      { id: 'site', label: { en: 'Site of the lesion', ar: 'موضع الآفة' }, opts: [opt(1, 'Upper limb', 'الطرف العلوي'), opt(2, 'Lower limb', 'الطرف السفلي'), opt(3, 'Peritrochanteric region', 'منطقة حول المدورين')] },
      { id: 'pain', label: { en: 'Pain', ar: 'الألم' }, opts: [opt(1, 'Mild', 'خفيف'), opt(2, 'Moderate', 'متوسط'), opt(3, 'Functional (limits use of the limb)', 'وظيفي (يحد من استخدام الطرف)')] },
      { id: 'lesion', label: { en: 'Nature of the lesion', ar: 'طبيعة الآفة' }, opts: [opt(1, 'Blastic (sclerotic)', 'بانية (مُتصلّبة)'), opt(2, 'Mixed blastic and lytic', 'مختلطة بانية وحالّة'), opt(3, 'Lytic', 'حالّة للعظم')] },
      { id: 'size', label: { en: 'Size of the lesion (fraction of bone diameter)', ar: 'حجم الآفة (نسبة من قطر العظم)' }, opts: [opt(1, 'Less than 1/3', 'أقل من الثلث'), opt(2, '1/3 to 2/3', 'من الثلث إلى الثلثين'), opt(3, 'More than 2/3', 'أكثر من الثلثين')] }
    ],
    bands: [
      { min: 4, max: 7, en: '7 or less: radiotherapy and observation (fracture risk about 5% or less).', ar: '٧ أو أقل: علاج إشعاعي ومراقبة (خطر الكسر نحو ٥٪ أو أقل).' },
      { min: 8, max: 8, en: '8: clinical judgement; fracture risk about 15%.', ar: '٨: حكم سريري؛ خطر الكسر نحو ١٥٪.' },
      { min: 9, max: 12, en: '9 or more: prophylactic fixation indicated (fracture risk a third or more).', ar: '٩ أو أكثر: التثبيت الوقائي مُشار إليه (خطر الكسر ثلث أو أكثر).' }
    ],
    note: { en: 'Sensitivity about 91% but specificity only 35%, so some fixations will be unnecessary; strictly applying the rule at a score of 8 would fix two thirds of those patients needlessly. Site did not independently predict fracture in the original study, and pain is the most subjective item. Validated externally by Damron et al.', ar: 'الحساسية نحو ٩١٪ لكن النوعية ٣٥٪ فقط، لذا ستكون بعض التثبيتات غير لازمة؛ والتطبيق الحرفي عند درجة ٨ سيُثبت ثلثي هؤلاء المرضى دون فائدة. الموضع لم يتنبأ مستقلًا بالكسر في الدراسة الأصلية، والألم أكثر البنود ذاتية. تحقق خارجي من Damron وآخرين.' },
    examples: [
      { vals: { site: 1, pain: 1, lesion: 1, size: 1 }, total: 4 },
      { vals: { site: 3, pain: 3, lesion: 3, size: 3 }, total: 12 },
      { vals: { site: 2, pain: 2, lesion: 2, size: 2 }, total: 8 },
      { vals: { site: 3, pain: 2, lesion: 3, size: 2 }, total: 10 }
    ],
    verify: { level: 3, en: 'All twelve item options, the thresholds (7 or less, 8, 9 or more), the fracture risk percentages and the sensitivity and specificity agree across the Classifications in Brief review (PMC3049613, Tables 1 and 2), Radiopaedia (Mirels classification) and the MDM-Portal data model. Original: Mirels H, Clin Orthop Relat Res 1989;249:256-264.', ar: 'خيارات البنود الاثنا عشر والعتبات (٧ أو أقل، ٨، ٩ أو أكثر) ونسب خطر الكسر والحساسية والنوعية متفقة بين مراجعة Classifications in Brief (PMC3049613، الجدولان 1 و2) وRadiopaedia ونموذج بيانات MDM-Portal. الأصل: Mirels H، Clin Orthop Relat Res 1989;249:256-264.' },
    sources: [
      { t: 'In Brief: Mirels Classification: Metastatic Disease in Long Bones and Impending Pathologic Fracture (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3049613/' },
      { t: 'Radiopaedia: Mirels classification (pathological fracture risk)', u: 'https://radiopaedia.org/articles/mirels-classification-pathological-fracture-risk-1' },
      { t: 'MDM-Portal: Mirels Score of Pathologic Fracture Risk', u: 'https://medical-data-models.org/28163' }
    ]
  }); prep(defs[defs.length - 1]);


  defs.push({
    id: 'katagiri', area: 'tumour-spine',
    name: { en: 'Revised Katagiri score (skeletal metastases prognosis)', ar: 'مقياس كاتاغيري المعدل (إنذار النقائل العظمية)' },
    intro: { en: 'Six prognostic factors, total 0 to 10, estimating survival after detection of symptomatic skeletal metastases (2014 revision).', ar: 'ستة عوامل إنذارية، المجموع من ٠ إلى ١٠، لتقدير البقيا بعد كشف النقائل العظمية العرضية (مراجعة 2014).' },
    fields: [
      { id: 'prim', label: { en: 'Primary tumour growth group', ar: 'مجموعة نمو الورم البدئي' }, opts: [
        opt(0, 'Slow: hormone-dependent breast or prostate, thyroid, myeloma, lymphoma', 'بطيء: ثدي أو بروستاتا هرموني الاعتماد، درقية، ورم نقوي، لمفوما'),
        opt(2, 'Moderate: targeted-drug lung, hormone-independent breast or prostate, kidney, endometrium, ovary, sarcoma, others', 'متوسط: رئة بالعلاج الموجه، ثدي أو بروستاتا غير هرموني الاعتماد، كلية، بطانة رحم، مبيض، ساركوما، غيرها'),
        opt(3, 'Rapid: other lung, colorectal, gastric, pancreatic, head and neck, esophageal, urological, melanoma, liver, gallbladder, cervix, unknown origin', 'سريع: رئة أخرى، قولوني مستقيمي، معدة، بنكرياس، رأس وعنق، مريء، بولي، ميلانوما، كبد، مرارة، عنق رحم، مجهول المنشأ')] },
      { id: 'visc', label: { en: 'Visceral or cerebral metastases', ar: 'النقائل الحشوية أو الدماغية' }, opts: [opt(0, 'None', 'لا يوجد'), opt(1, 'Nodular', 'عقيدية'), opt(2, 'Disseminated (pleural, peritoneal or leptomeningeal)', 'منتثرة (جنبية أو صفاقية أو سحائية)')] },
      { id: 'lab', label: { en: 'Laboratory data', ar: 'البيانات المخبرية' }, opts: [
        opt(0, 'Normal', 'طبيعية'),
        opt(1, 'Abnormal: CRP 0.4 mg/dL or more, LDH 250 IU/L or more, or albumin under 3.7 g/dL', 'شاذة: CRP ‏0.4‏ mg/dL فأكثر، أو LDH ‏250‏ IU/L فأكثر، أو ألبومين أقل من 3.7 g/dL'),
        opt(2, 'Critical: platelets under 100000, calcium 10.3 mg/dL or more, or bilirubin 1.4 mg/dL or more', 'حرجة: صفيحات أقل من 100000، أو كالسيوم 10.3 mg/dL فأكثر، أو بيليروبين 1.4 mg/dL فأكثر')] },
      { id: 'ps', label: { en: 'Performance status (ECOG)', ar: 'الحالة الوظيفية (ECOG)' }, opts: [opt(0, 'PS 0 to 2', 'PS ‏٠ إلى ٢'), opt(1, 'PS 3 or 4', 'PS ‏٣ أو ٤')] },
      { id: 'chemo', label: { en: 'Previous chemotherapy', ar: 'علاج كيميائي سابق' }, opts: [opt(0, 'No', 'لا'), opt(1, 'Yes', 'نعم')] },
      { id: 'mult', label: { en: 'Multiple skeletal metastases', ar: 'نقائل عظمية متعددة' }, opts: [opt(0, 'No', 'لا'), opt(1, 'Yes', 'نعم')] }
    ],
    bands: [
      { min: 0, max: 3, en: '0 to 3: low risk. 1-year survival 91%, 2-year 78% in the derivation cohort.', ar: '٠ إلى ٣: خطر منخفض. البقيا سنة ٩١٪ وسنتين ٧٨٪ في مجموعة الاشتقاق.' },
      { min: 4, max: 6, en: '4 to 6: intermediate risk. 1-year survival 49%, 2-year 28% in the derivation cohort.', ar: '٤ إلى ٦: خطر متوسط. البقيا سنة ٤٩٪ وسنتين ٢٨٪ في مجموعة الاشتقاق.' },
      { min: 7, max: 10, en: '7 to 10: high risk. 1-year survival 6%, 2-year 2% in the derivation cohort.', ar: '٧ إلى ١٠: خطر عالٍ. البقيا سنة ٦٪ وسنتين ٢٪ في مجموعة الاشتقاق.' }
    ],
    note: { en: 'A prognosis estimate from a single-centre Japanese cohort (808 patients, 2005 to 2008, largely pre-targeted-therapy), not a treatment rule; modern systemic therapy improves survival beyond these figures. It applies to skeletal metastases at any site, not only the spine.', ar: 'تقدير إنذاري من مجموعة يابانية وحيدة المركز (808 مرضى، 2005-2008، قبل عصر العلاجات الموجهة غالبًا)، وليس قاعدة علاجية؛ العلاجات الجهازية الحديثة تحسن البقيا فوق هذه الأرقام. ينطبق على النقائل العظمية في أي موضع لا العمود فقط.' },
    examples: [
      { vals: { prim: 0, visc: 0, lab: 0, ps: 0, chemo: 0, mult: 0 }, total: 0 },
      { vals: { prim: 2, visc: 1, lab: 1, ps: 1, chemo: 1, mult: 1 }, total: 7 },
      { vals: { prim: 3, visc: 2, lab: 2, ps: 1, chemo: 1, mult: 1 }, total: 10 }
    ],
    verify: { level: 2,
      en: 'All six factors, their points, the lab thresholds and the survival figures are taken from the original 2014 revised Katagiri paper (PMC4302686, Tables 4 to 6; the middle worked example reproduces the paper\'s own worked example). The literature review of metastatic spine scoring systems (PMC6698555) independently describes the same factor set for the revised Katagiri score.',
      ar: 'العوامل الستة ونقاطها وعتبات المختبر وأرقام البقيا مأخوذة من ورقة كاتاغيري المعدلة الأصلية 2014 (PMC4302686، الجداول 4-6؛ والمثال المحسوب الأوسط يطابق مثال الورقة نفسها). وتصف مراجعة مقاييس أورام العمود النقيلية (PMC6698555) مجموعة العوامل نفسها بشكل مستقل.' },
    sources: [
      { t: 'Katagiri et al: New prognostic factors and scoring system for patients with skeletal metastasis (Cancer Med 2014)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4302686/' },
      { t: 'Classification and scoring systems for metastatic spine tumors: a literature review (PMC6698555)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6698555/' }
    ]
  });
  defs.push({
    id: 'grafcalc', area: 'paeds-hip',
    name: { en: 'Graf hip ultrasound type calculator (alpha and beta angles)', ar: 'حاسبة تصنيف غراف بالموجات فوق الصوتية للورك (زاويتا ألفا وبيتا)' },
    intro: { en: 'Classifies an infant hip ultrasound by the Graf method from the alpha and beta angles, age and roof position. The alpha angle sets the type; the beta angle and age set the subtype.', ar: 'يصنف تصوير الورك بالموجات فوق الصوتية للرضع بطريقة غراف من زاويتي ألفا وبيتا والعمر ووضع السقف. زاوية ألفا تحدد النوع، وزاوية بيتا والعمر يحددان النوع الفرعي.' },
    fields: [
      num('alpha', 'Alpha angle (degrees)', 'زاوية ألفا (درجات)', 20, 90),
      num('beta', 'Beta angle (degrees)', 'زاوية بيتا (درجات)', 20, 120),
      num('age', 'Age (weeks)', 'العمر (أسابيع)', 0, 52),
      { id: 'roof', label: { en: 'Cartilage roof position', ar: 'وضع سقف الغضروف' }, opts: [opt(0, 'Covers the femoral head (centred hip)', 'يغطي رأس الفخذ (ورك متمركز)'), opt(1, 'Pressed upwards (perichondrium slopes cranially)', 'مدفوع لأعلى (الحبل الغضروفي يميل قحفيًا)'), opt(2, 'Pressed downwards or horizontal', 'مدفوع لأسفل أو أفقي')] }
    ],
    calc: function (v) {
      var a = v.alpha, b = v.beta, w = v.age, out;
      if (v.roof === 1) out = { en: 'Graf type III: dislocated hip, cartilage roof pressed upwards (IIIa hypoechoic roof, IIIb hyperechoic roof).', ar: 'غراف النوع III: ورك مخلوع، سقف الغضروف مدفوع لأعلى (IIIa سقف ناقص الصدى، IIIb مفرط الصدى).' };
      else if (v.roof === 2) out = { en: 'Graf type IV: dislocated hip, cartilage roof pressed downwards or horizontal.', ar: 'غراف النوع IV: ورك مخلوع، سقف الغضروف مدفوع لأسفل أو أفقي.' };
      else if (a < 43) out = { en: 'Alpha under 43 degrees with a centred hip does not fit the Graf table: recheck the measurement and the roof position (types III and IV are decentred hips).', ar: 'زاوية ألفا أقل من 43 درجة مع ورك متمركز لا تطابق جدول غراف: أعد قياس الزاوية وتحقق من وضع السقف (النوعان III وIV أوراك لامركزية).' };
      else if (a >= 60) out = b <= 55
        ? { en: 'Graf type Ia: mature hip.', ar: 'غراف النوع Ia: ورك ناضج.' }
        : { en: 'Graf type Ib: mature hip.', ar: 'غراف النوع Ib: ورك ناضج.' };
      else if (a >= 50) {
        if (w > 12) out = { en: 'Graf type IIb: dysplastic hip (delayed ossification, age over 3 months).', ar: 'غراف النوع IIb: ورك خلل التنسج (تأخر التعظم، عمر أكثر من 3 أشهر).' };
        else if (w < 6) out = { en: 'Graf type IIa: physiologically immature hip. The IIa+/IIa- distinction applies from 6 weeks of age.', ar: 'غراف النوع IIa: ورك غير ناضج فيزيولوجيًا. التمييز بين IIa+ وIIa- يطبق من عمر 6 أسابيع.' };
        else { var minA = 50 + w * 5 / 6; out = a >= minA
          ? { en: 'Graf type IIa+: immature hip maturing appropriately for age (minimum alpha for ' + w + ' weeks is ' + Math.round(minA * 10) / 10 + ' degrees).', ar: 'غراف النوع IIa+: ورك غير ناضج ينضج بما يناسب العمر (الحد الأدنى لألفا في عمر ' + w + ' أسبوعًا هو ' + Math.round(minA * 10) / 10 + ' درجة).' }
          : { en: 'Graf type IIa-: immature hip below the expected minimum alpha for age (' + Math.round(minA * 10) / 10 + ' degrees at ' + w + ' weeks); Graf advises treating IIa- and worse.', ar: 'غراف النوع IIa-: ورك غير ناضج دون الحد الأدنى المتوقع لألفا للعمر (' + Math.round(minA * 10) / 10 + ' درجة في ' + w + ' أسبوعًا)؛ ينصح غراف بعلاج IIa- وأسوأ.' }; }
      } else out = b <= 77
        ? { en: 'Graf type IIc: severely dysplastic (critical) hip, still centred.', ar: 'غراف النوع IIc: ورك شديد خلل التنسج (حرج)، لا يزال متمركزًا.' }
        : { en: 'Graf type D: decentring hip (about to decentre).', ar: 'غراف النوع D: ورك في طور اللامركزية.' };
      return { total: null, text: out };
    },
    note: { en: 'Type I hips are discharged in screening pathways. IIa+ hips are followed to confirm maturity by 3 months; Graf advises treating IIa- and worse. Nearly one in four treated IIb hips can show residual dysplasia long-term. Measurements must be taken in the Graf standard plane; a decentred hip does not need angle measurement.', ar: 'تُخرج أوراك النوع I من مسارات المسح. تُتابع أوراك IIa+ لتأكيد النضج بعمر 3 أشهر؛ وينصح غراف بعلاج IIa- وأسوأ. نحو واحد من كل أربعة أوراك IIb معالَجة قد يظهر خلل تنسج متبقٍ بعيد المدى. تُؤخذ القياسات في المستوى المعياري لغراف؛ والورك اللامركزي لا يحتاج قياس الزوايا.' },
    verify: { level: 3,
      en: 'The type and subtype thresholds agree across Radiopaedia (Graf method for ultrasound classification of DDH), the Journal of Children\'s Orthopaedics ultrasound review (PMC3965765, Table 1, including the IIa+/IIa- age thresholds and the treatment and follow-up points in the note) and a Cardiff and Vale NHS hip ultrasound protocol. The age-linear minimum alpha table (50 at birth, 55 at 6 weeks, 60 at 12 weeks) is from Graf as reproduced by the radiologytutor Graf assistant.',
      ar: 'عتبات الأنواع والأنواع الفرعية متفقة بين Radiopaedia (طريقة غراف لتصنيف خلل تنسج الورك) ومراجعة الموجات فوق الصوتية في مجلة جراحة عظام الأطفال (PMC3965765، الجدول 1، بما فيها عتبات IIa+/IIa- ونقاط العلاج والمتابعة في الملاحظة) وبروتوكول صحة ويلز (كارديف) لتصوير الورك. جدول الحد الأدنى الخطي لألفا مع العمر (50 عند الولادة و55 بعمر 6 أسابيع و60 بعمر 12 أسبوعًا) من غراف كما أورده مساعد radiologytutor.' },
    sources: [
      { t: 'Radiopaedia: Graf method for ultrasound classification of developmental dysplasia of the hip', u: 'https://radiopaedia.org/articles/graf-method-for-ultrasound-classification-of-developmental-dysplasia-of-the-hip' },
      { t: 'Use of ultrasonography in developmental dysplasia of the hip (J Child Orthop, PMC3965765)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3965765/' },
      { t: 'Cardiff and Vale UHB: Hip ultrasound protocol (Graf grading)', u: 'https://bipcaf.gig.cymru/files/policies-procedures-and-guidelines/patient-safety-and-quality/u-patient-safety1/hip-ultrasound-protocol-part-2-amended-pdf/' }
    ]
  });
  defs.push({
    id: 'lysholm', area: 'knee',
    name: { en: 'Lysholm knee score: score entry', ar: 'مقياس لايسهولم للركبة: إدخال الدرجة' },
    intro: { en: 'Enter the total Lysholm score (0 to 100) from a completed questionnaire for interpretation. Higher is better. The questionnaire items are not reproduced here: no developer licence or registry confirmation for verbatim electronic redistribution could be found.', ar: 'أدخل درجة لايسهولم الكلية (من ٠ إلى ١٠٠) من استبيان مكتمل لتفسيرها. الأعلى أفضل. لا تُعاد صياغة بنود الاستبيان هنا: لم يُعثر على رخصة من المطور أو تأكيد من سجل الأدوات لإعادة النشر الإلكتروني الحرفي.' },
    fields: [
      num('score', 'Lysholm total score (0 to 100)', 'درجة لايسهولم الكلية (٠ إلى ١٠٠)', 0, 100)
    ],
    calc: function (v) { return { total: v.score }; },
    bands: [
      { min: 0, max: 64, en: 'Under 65: poor (commonly used categories, not validated normative data).', ar: 'أقل من ٦٥: سيئ (فئات شائعة الاستخدام، وليست بيانات مرجعية متحققًا منها).' },
      { min: 65, max: 83, en: '65 to 83: fair.', ar: '٦٥ إلى ٨٣: مقبول.' },
      { min: 84, max: 94, en: '84 to 94: good.', ar: '٨٤ إلى ٩٤: جيد.' },
      { min: 95, max: 100, en: '95 to 100: excellent.', ar: '٩٥ إلى ١٠٠: ممتاز.' }
    ],
    note: { en: 'Interpret the score alongside the activity level (Tegner): a high score at a low activity level is not the same as a high score at the desired level. The excellent/good/fair/poor categories are widely used but not based on validated normative data. Minimal clinically important difference about 8 to 10 points. Score-entry only: third-party instrument databases (OBERD, Code Technology, OrthoMeasure) describe the Lysholm as free to use without permission, but ePROVIDE lists no copyright information and no explicit developer licence was found, so item wording is not reproduced. A hosted copy of the questionnaire is linked below.', ar: 'فسّر النتيجة مع مستوى النشاط (تيغنر): نتيجة عالية مع نشاط منخفض لا تساوي نتيجة عالية مع النشاط المطلوب. فئات ممتاز/جيد/مقبول/سيئ شائعة لكنها ليست مبنية على بيانات مرجعية متحققًا منها. أصغر فرق مهم سريريًا نحو ٨-١٠ نقاط. إدخال الدرجة فقط: تصف قواعد أدوات طرف ثالث (OBERD وCode Technology وOrthoMeasure) مقياس لايسهولم بأنه مجاني دون إذن، لكن ePROVIDE لا يسرد معلومات حقوق ولم يُعثر على رخصة صريحة من المطور، لذا لا تُعاد صياغة البنود. نسخة مستضافة من الاستبيان مربوطة أدناه.' },
    verify: { level: 3,
      en: 'The 0 to 100 range, the eight weighted domains (pain and instability 25 each, locking 15, swelling and stair-climbing 10 each, limp, support and squatting 5 each), the category thresholds and the activity-level caveat agree across the OARSI cartilage study appendix (reproducing the full original scale), the OBERD outcomes summary and the Acta Orthopaedica knee rating scales review. Original: Lysholm and Gillquist 1982; Tegner and Lysholm 1985.',
      ar: 'المجال من ٠ إلى ١٠٠ والمجالات الثمانية الموزونة (الألم وعدم الثبات ٢٥ لكل منهما، الانغلاق ١٥، التورم وصعود السلالم ١٠ لكل منهما، العرج والمساعدة والقرفصاء ٥ لكل منها) وعتبات الفئات وتحفظ مستوى النشاط متفقة بين ملحق دراسة الغضروف في OARSI وملخص OBERD ومراجعة مقاييس تقييم الركبة في Acta Orthopaedica. الأصل: Lysholm وGillquist 1982؛ Tegner وLysholm 1985.' },
    sources: [
      { t: 'Modification and validation of the Lysholm Knee Scale (Osteoarthritis Cartilage, appendix with full scale)', u: 'https://www.oarsijournal.com/article/S1063-4584(08)00157-X/fulltext' },
      { t: 'OBERD: Lysholm Knee Scoring Scale (hosted questionnaire)', u: 'https://www.oberd.com/outcomes/lysholm/' },
      { t: 'Knee injury rating scales (Acta Orthopaedica 2007)', u: 'https://www.tandfonline.com/doi/full/10.1080/17453670710014068' }
    ]
  });
  defs.push({
    id: 'spadi', area: 'upper',
    name: { en: 'SPADI score-entry calculator (Shoulder Pain and Disability Index)', ar: 'حاسبة إدخال درجة SPADI (مؤشر ألم الكتف وإعاقته)' },
    intro: { en: 'Enter the item totals from a completed SPADI form (NRS version): pain subscale 0 to 50 from 5 items, disability subscale 0 to 80 from 8 items. The calculator returns the subscale percentages and the total score. Higher scores mean more pain and disability. Item wording is not reproduced here; complete the official form first (link below).', ar: 'أدخل مجاميع البنود من نموذج SPADI المكتمل (نسخة التدريج الرقمي): مقياس الألم من ٠ إلى ٥٠ (٥ بنود) ومقياس الإعاقة من ٠ إلى ٨٠ (٨ بنود). تعيد الحاسبة نسب المقياسين والدرجة الكلية. الدرجات الأعلى تعني ألمًا وإعاقة أكبر. لا تُعاد صياغة البنود هنا؛ أكمل النموذج الرسمي أولًا (الرابط أدناه).' },
    fields: [
      num('pain', 'Pain subscale total (0 to 50)', 'مجموع مقياس الألم (٠ إلى ٥٠)', 0, 50),
      num('dis', 'Disability subscale total (0 to 80)', 'مجموع مقياس الإعاقة (٠ إلى ٨٠)', 0, 80)
    ],
    calc: function (v) {
      var p = v.pain / 50 * 100, d = v.dis / 80 * 100, total = (p + d) / 2, pooled = (v.pain + v.dis) / 130 * 100;
      return { total: Math.round(total), text: {
        en: 'Pain ' + Math.round(p) + '%, disability ' + Math.round(d) + '%, total SPADI ' + Math.round(total) + '% (mean of the two subscales). Pooled total (' + Math.round(pooled) + '%) is also used in some forms. Higher is worse. Minimal clinically important difference about 8 points; a change under 13 points can be measurement error.',
        ar: 'الألم ' + Math.round(p) + '٪، الإعاقة ' + Math.round(d) + '٪، SPADI الكلي ' + Math.round(total) + '٪ (متوسط المقياسين). المجموع المجمّع (' + Math.round(pooled) + '٪) مستخدم أيضًا في بعض النماذج. الأعلى أسوأ. أصغر فرق مهم سريريًا نحو ٨ نقاط؛ والفرق دون ١٣ نقطة قد يكون خطأ قياس.' } };
    },
    note: { en: 'Score-entry only: the item wording is not reproduced because the redistribution rights for the instrument text are not established. One university physical therapy source describes the instrument as public domain and the Journal of Physiotherapy review notes it is available free of charge at several sites, but other instrument databases report the rights position as not established. An official form is hosted by the Transport Accident Commission (Victoria, Australia).', ar: 'إدخال الدرجة فقط: لا تُعاد صياغة البنود لأن حقوق إعادة نشر نص الأداة غير مثبتة. يصف مصدر جامعي للعلاج الطبيعي الأداة بأنها في الملك العام وتذكر مراجعة Journal of Physiotherapy أنها متاحة مجانًا في عدة مواقع، لكن قواعد أدوات أخرى تذكر أن وضع الحقوق غير مثبت. يستضيف النموذج الرسمي موقع Transport Accident Commission (فيكتوريا، أستراليا).' },
    verify: { level: 3,
      en: 'The subscale structure (5 pain items to 50, 8 disability items to 80), the percentage transformation, the not-applicable rule and the MCID of 8 points agree across the Journal of Physiotherapy SPADI summary (PubMed 21843839), Physiopedia and the official TAC form (which also gives the pooled /130 alternative and the 13-point minimum detectable change). The mean-of-subscales total follows Roach 1991 as described in the J Physiother summary.',
      ar: 'بنية المقياسين (٥ بنود ألم إلى ٥٠، ٨ بنود إعاقة إلى ٨٠) وتحويل النسب وقاعدة البند غير المنطبق وأصغر فرق مهم ٨ نقاط متفقة بين ملخص SPADI في Journal of Physiotherapy (PubMed 21843839) وPhysiopedia والنموذج الرسمي لـ TAC (الذي يعطي أيضًا البديل المجمّع /130 وحد الكشف الأدنى 13 نقطة). المجموع كمتوسط المقياسين يتبع Roach 1991 كما في ملخص J Physiother.' },
    sources: [
      { t: 'Shoulder Pain and Disability Index (J Physiother 2011, PubMed 21843839)', u: 'https://pubmed.ncbi.nlm.nih.gov/21843839/' },
      { t: 'Official SPADI form (Transport Accident Commission, Victoria)', u: 'https://www.tac.vic.gov.au/files-to-move/media/upload/spi.pdf' },
      { t: 'Physiopedia: Shoulder Pain and Disability Index', u: 'https://www.physio-pedia.com/Shoulder_Pain_and_Disability_Index_(SPADI)' }
    ]
  });
  defs.push({
    id: 'ikdc', area: 'knee',
    name: { en: 'IKDC subjective knee score: score entry', ar: 'مقياس IKDC الذاتي للركبة: إدخال الدرجة' },
    intro: { en: 'Enter the sum of the completed item scores and the maximum possible sum of those items from a completed 2000 IKDC Subjective Knee Evaluation Form (item 10a excluded). The calculator applies the official revised scoring: sum divided by maximum possible, times 100. Higher scores mean better function and fewer symptoms. Item wording is not reproduced here; complete the official AOSSM form first (link below).', ar: 'أدخل مجموع درجات البنود المكتملة والمجموع الأقصى الممكن لتلك البنود من نموذج تقييم الركبة الذاتي IKDC لعام 2000 (البند 10a مستبعد). تطبق الحاسبة التسجيل الرسمي المعدل: المجموع مقسومًا على الأقصى الممكن مضروبًا في ١٠٠. الدرجات الأعلى تعني وظيفة أفضل وأعراضًا أقل. لا تُعاد صياغة البنود هنا؛ أكمل النموذج الرسمي من AOSSM أولًا (الرابط أدناه).' },
    fields: [
      num('sum', 'Sum of completed item scores (0 to 87)', 'مجموع درجات البنود المكتملة (٠ إلى ٨٧)', 0, 87),
      num('max', 'Maximum possible sum of completed items (87 if all 18 scored)', 'المجموع الأقصى الممكن للبنود المكتملة (٨٧ إذا سُجلت الـ ١٨ كلها)', 1, 87)
    ],
    calc: function (v) {
      if (v.sum > v.max) return { total: null, text: { en: 'The sum of item scores cannot exceed the maximum possible sum: recheck the entries.', ar: 'لا يمكن أن يتجاوز مجموع الدرجات المجموع الأقصى الممكن: راجع المدخلات.' } };
      var s = Math.round(v.sum / v.max * 1000) / 10;
      return { total: s, text: { en: 'IKDC score ' + s + ' out of 100. 100 means no limitation in daily or sports activities and no symptoms. Compare with age- and sex-based US population norms where relevant.', ar: 'درجة IKDC ‏' + s + ' من ١٠٠. الدرجة ١٠٠ تعني غياب أي قيد في الأنشطة اليومية أو الرياضية وغياب الأعراض. قارنها بالقيم المرجعية للسكان الأمريكيين حسب العمر والجنس عند الحاجة.' } };
    },
    note: { en: 'Score-entry only: the AOSSM no-fee use of the IKDC form is for academic research investigators and allows no changes, so the item wording is not reproduced. The official form and a scoring spreadsheet (with percentile norms) are linked below. The score is valid with up to two missing items (at least 16 answered); with missing items, the maximum possible sum is that of the completed items only.', ar: 'إدخال الدرجة فقط: الاستخدام المجاني لنموذج IKDC من AOSSM مخصص للباحثين الأكاديميين ولا يسمح بأي تغيير، لذا لا تُعاد صياغة البنود. النموذج الرسمي وجدول التسجيل الإلكتروني (مع الشرائح المئينية المرجعية) مربوطان أدناه. الدرجة صالحة مع بندين ناقصين كحد أقصى (١٦ بندًا مكتملًا على الأقل)؛ وعند نقص بنود يكون المجموع الأقصى الممكن مجموع البنود المكتملة فقط.' },
    verify: { level: 3,
      en: 'The revised scoring formula (sum of completed items divided by their maximum possible sum, times 100; full form maximum 87; up to two missing items allowed) matches the official AOSSM scoring instructions on the form itself (sportsmed.org), which also give the worked example of 45 over 87 equals 51.7, and the Arthritis Care and Research measures review (PMC4336550).',
      ar: 'صيغة التسجيل المعدلة (مجموع البنود المكتملة مقسومًا على مجموعها الأقصى الممكن مضروبًا في ١٠٠؛ أقصى النموذج الكامل ٨٧؛ يُسمح ببندين ناقصين) مطابقة لتعليمات التسجيل الرسمية على النموذج نفسه (sportsmed.org)، الذي يعطي أيضًا المثال المحسوب 45 على 87 يساوي 51.7، ومراجعة مقاييس Arthritis Care and Research (PMC4336550).' },
    sources: [
      { t: 'AOSSM: 2000 IKDC Subjective Knee Evaluation Form (official form with scoring instructions)', u: 'https://www.sportsmed.org/uploads/main/files/general/IKDC/AOSSM_IKDC_English_US.pdf' },
      { t: 'Measures of Knee Function (Arthritis Care Res 2011, PMC4336550)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4336550/' }
    ]
  });
  defs.push({
    id: 'quickdash', area: 'upper',
    name: { en: 'QuickDASH score-entry calculator', ar: 'حاسبة إدخال درجة QuickDASH' },
    intro: { en: 'Enter the sum of the completed item responses (each 1 to 5) and how many items were completed (10 or 11) from a completed QuickDASH form. The calculator applies the official formula: mean minus 1, times 25, for a 0 to 100 score. Higher scores mean more disability. Item wording is not reproduced here; complete the official Institute for Work & Health form first (link below).', ar: 'أدخل مجموع إجابات البنود المكتملة (كل بند من ١ إلى ٥) وعدد البنود المكتملة (١٠ أو ١١) من نموذج QuickDASH. تطبق الحاسبة الصيغة الرسمية: المتوسط ناقص ١ مضروبًا في ٢٥ لدرجة من ٠ إلى ١٠٠. الدرجات الأعلى تعني إعاقة أكبر. لا تُعاد صياغة البنود هنا؛ أكمل النموذج الرسمي من معهد العمل والصحة أولًا (الرابط أدناه).' },
    fields: [
      num('sum', 'Sum of completed responses (10 to 55)', 'مجموع الإجابات المكتملة (١٠ إلى ٥٥)', 10, 55),
      num('n', 'Number of completed items (10 or 11)', 'عدد البنود المكتملة (١٠ أو ١١)', 10, 11)
    ],
    calc: function (v) {
      if (v.sum > v.n * 5 || v.sum < v.n) return { total: null, text: { en: 'The sum does not fit the number of completed items (each item scores 1 to 5): recheck the entries.', ar: 'المجموع لا يناسب عدد البنود المكتملة (كل بند من ١ إلى ٥): راجع المدخلات.' } };
      var s = Math.round(((v.sum / v.n) - 1) * 25 * 10) / 10;
      return { total: s, text: { en: 'QuickDASH score ' + s + ' out of 100. 0 means no disability, 100 the most severe disability. A change of about 12 to 15 points is the range patients are likely to notice; interpret against the person\'s own baseline, not as a pass/fail threshold.', ar: 'درجة QuickDASH ‏' + s + ' من ١٠٠. الصفر يعني غياب الإعاقة و١٠٠ أشد إعاقة. فرق نحو ١٢-١٥ نقطة هو المجال المرجح أن يلاحظه المرضى؛ فسّرها مقابل خط الأساس للشخص نفسه لا كعتبة نجاح ورسوب.' } };
    },
    note: { en: 'Score-entry only: the Institute for Work & Health permits only some not-for-profit uses of the QuickDASH without changes and requires written permission for other uses, so the item wording is not reproduced. A score can be calculated only when at least 10 of the 11 items are answered. The optional sport/music and work modules are scored separately and are not part of this score.', ar: 'إدخال الدرجة فقط: يسمح معهد العمل والصحة ببعض الاستخدامات غير الربحية لـ QuickDASH دون تغيير ويشترط إذنًا خطيًا للاستخدامات الأخرى، لذا لا تُعاد صياغة البنود. لا تُحسب الدرجة إلا بإكمال ١٠ من ١١ بندًا على الأقل. الوحدتان الاختياريتان (الرياضة/الموسيقى والعمل) تُسجلان منفصلتين وليستا جزءًا من هذه الدرجة.' },
    verify: { level: 3,
      en: 'The formula (mean of completed responses minus 1, times 25), the at-least-10-of-11 rule, the 0 to 100 direction and the module exclusion match the official IWH QuickDASH scoring document (dash.iwh.on.ca), the Medbridge scoring guide (which gives the worked example of a sum of 30 over 11 items scoring 43.3 and the 12 to 15 point meaningful-change range from a 2024 meta-analysis) and the UCSF EARS scoring summary.',
      ar: 'الصيغة (متوسط الإجابات المكتملة ناقص ١ مضروبًا في ٢٥) وقاعدة إكمال ١٠ من ١١ واتجاه المجال ٠-١٠٠ واستبعاد الوحدات مطابقة لوثيقة التسجيل الرسمية لـ IWH (dash.iwh.on.ca) ودليل Medbridge (الذي يعطي المثال المحسوب مجموع 30 على 11 بندًا يساوي 43.3 ومجال الفرق المهم 12-15 نقطة من تحليل شامل 2024) وملخص UCSF EARS.' },
    sources: [
      { t: 'Institute for Work & Health: The QuickDASH Outcome Measure, Information for Users (official scoring)', u: 'https://dash.iwh.on.ca/sites/dash/files/downloads/QuickDASH_scoring_2010.pdf' },
      { t: 'Medbridge: QuickDASH Assessment Guide and Scoring', u: 'https://www.medbridge.com/blog/quickdash-what-it-measures-how-to-score-it-and-why-it-matters' },
      { t: 'UCSF EARS: QuickDASH scoring summary', u: 'https://ears.ucsf.edu/en/tools/occupational-therapy-adult-quickdash' }
    ]
  });
  defs.push({
    id: 'drennan', area: 'paeds-knee',
    name: { en: 'Metaphyseal-diaphyseal angle (Levine-Drennan) interpreter', ar: 'مفسّر الزاوية المشاشية الجذعية (ليفين-درينان)' },
    intro: { en: 'Enter the metaphyseal-diaphyseal angle (Drennan angle) measured on a standing AP radiograph of the leg: the angle between a line through the transverse plane of the proximal tibial metaphysis and a line perpendicular to the long axis of the tibial diaphysis. It helps distinguish infantile tibia vara (Blount disease) from physiological bowing before the radiographic changes of Blount appear.', ar: 'أدخل الزاوية المشاشية الجذعية (زاوية درينان) المقاسة على صورة أمامية خلفية للساق واقفًا: الزاوية بين خط المستوى العرضي للمشاشة الظنبوبية الدانية وخط عمودي على المحور الطولي لجذع الظنبوب. تساعد على التمييز بين قوس الظنبوب الرضلي (داء بلونت) والتقوس الفيزيولوجي قبل ظهور التغيرات الشعاعية لبلونت.' },
    fields: [
      num('mda', 'Metaphyseal-diaphyseal angle (degrees)', 'الزاوية المشاشية الجذعية (درجات)', 0, 40)
    ],
    calc: function (v) {
      var a = v.mda, out;
      if (a <= 9) out = { en: 'MDA ' + a + ' degrees: 9 or less is more likely physiological bowing than early Blount disease. Follow clinically.', ar: 'الزاوية ' + a + ' درجة: ٩ أو أقل ترجح التقوس الفيزيولوجي على بلونت المبكر. تابع سريريًا.' };
      else if (a < 16) out = { en: 'MDA ' + a + ' degrees: above the 11 degree threshold of the original Levine-Drennan series (29 of 30 such limbs later showed tibia vara), but below 16 where a higher chance of progression is reported. Increased risk of Blount disease: arrange follow-up and consider referral.', ar: 'الزاوية ' + a + ' درجة: فوق عتبة 11 درجة في سلسلة ليفين-درينان الأصلية (29 من 30 طرفًا أظهرت لاحقًا قوس ظنبوب)، لكن دون 16 حيث يُذكر احتمال تطور أعلى. خطر مرتفع لداء بلونت: رتّب متابعة وفكّر بالإحالة.' };
      else out = { en: 'MDA ' + a + ' degrees: 16 or more is consistent with Blount disease with a higher chance of progression. Refer for specialist assessment.', ar: 'الزاوية ' + a + ' درجة: ١٦ أو أكثر تتوافق مع داء بلونت مع احتمال تطور أعلى. أحِل للتقييم التخصصي.' };
      return { total: a, text: out };
    },
    note: { en: 'The angle describes proximal tibial metaphyseal deformity, not the whole limb: in the original series about 60 percent of the deformity in tibia vara originated in the proximal metaphysis versus 20 percent in physiological bowing. Thresholds vary between sources: the original series used more than 11 degrees, while later reviews regard 9 degrees or less as likely physiological and 16 degrees or more as consistent with Blount. Langenskiold staging applies once radiographic changes appear.', ar: 'تصف الزاوية تشوه المشاشة الظنبوبية الدانية لا الطرف كله: في السلسلة الأصلية كان نحو ٦٠٪ من التشوه في قوس الظنبوب مصدره المشاشة الدانية مقابل ٢٠٪ في التقوس الفيزيولوجي. تختلف العتبات بين المصادر: استخدمت السلسلة الأصلية أكثر من 11 درجة، بينما تعد المراجعات اللاحقة ٩ درجات أو أقل فيزيولوجية مرجحة و١٦ درجة أو أكثر متوافقة مع بلونت. يُطبق تدريج لانغنسكيولد عند ظهور التغيرات الشعاعية.' },
    verify: { level: 3,
      en: 'The measurement method and the 11 degree threshold (29 of 30 limbs) are from the original Levine and Drennan abstract (PubMed 7130229, JBJS Am 1982), matched by Radiopaedia (metaphyseal diaphyseal angle). The graded interpretation (9 or less physiological, 16 or more consistent with Blount) and the threshold-variation caveat agree across the AAPMR KnowledgeNow Blount review and the Clinical Case Reports early-diagnosis report (PMC6637330).',
      ar: 'طريقة القياس وعتبة 11 درجة (29 من 30 طرفًا) من ملخص ليفين ودرينان الأصلي (PubMed 7130229، JBJS Am 1982)، بمطابقة Radiopaedia. أما التفسير المتدرج (٩ أو أقل فيزيولوجي، ١٦ أو أكثر متوافق مع بلونت) وتحفظ اختلاف العتبات فمتفقان بين مراجعة AAPMR لداء بلونت وتقرير التشخيص المبكر في Clinical Case Reports (PMC6637330).' },
    sources: [
      { t: 'Levine AM, Drennan JC: Physiological bowing and tibia vara (JBJS Am 1982, PubMed 7130229)', u: 'https://pubmed.ncbi.nlm.nih.gov/7130229/' },
      { t: 'Radiopaedia: Metaphyseal diaphyseal angle', u: 'https://radiopaedia.org/articles/metaphyseal-diaphyseal-angle' },
      { t: 'PM&R KnowledgeNow: Blount Disease', u: 'https://now.aapmr.org/blounts-disease/' },
      { t: 'Blount disease: the importance of early diagnosis and early treatment (PMC6637330)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6637330/' }
    ]
  });
  defs.push({
    id: 'kerboul', area: 'hip',
    name: { en: 'Kerboul combined necrotic angle calculator (ONFH)', ar: 'حاسبة زاوية كربول النخرية المجمعة (تنخر رأس الفخذ)' },
    intro: { en: 'Enter the necrotic arc measured from the centre of the femoral head on the AP radiograph and on the lateral radiograph. The calculator sums them into the combined necrotic angle and grades the lesion extent. Larger angles mean a worse prognosis.', ar: 'أدخل قوس النخر المقاس من مركز رأس الفخذ على الصورة الأمامية الخلفية وعلى الصورة الجانبية. تجمع الحاسبة الزاويتين في الزاوية النخرية المجمعة وتدرج امتداد الآفة. الزوايا الأكبر تعني إنذارًا أسوأ.' },
    fields: [
      num('ap', 'Necrotic arc on the AP view (degrees)', 'قوس النخر على الصورة الأمامية الخلفية (درجات)', 0, 360),
      num('lat', 'Necrotic arc on the lateral view (degrees)', 'قوس النخر على الصورة الجانبية (درجات)', 0, 360)
    ],
    calc: function (v) {
      var s = v.ap + v.lat, g;
      if (s <= 160) g = { en: 'small (group 1): better prognosis in the published series.', ar: 'صغير (المجموعة 1): إنذار أفضل في السلاسل المنشورة.' };
      else if (s < 200) g = { en: 'medium (group 2): intermediate prognosis.', ar: 'متوسط (المجموعة 2): إنذار متوسط.' };
      else g = { en: 'large (group 3): poor prognosis (in one core-decompression series, 92% failure).', ar: 'كبير (المجموعة 3): إنذار سيئ (في إحدى سلاسل تفريغ النخاع إخفاق ٩٢٪).' };
      return { total: s, text: { en: 'Combined necrotic angle ' + s + ' degrees: ' + g.en, ar: 'الزاوية النخرية المجمعة ' + s + ' درجة: ' + g.ar } };
    },
    bands: [
      { min: 0, max: 160, en: '160 degrees or less: small lesion, better prognosis.', ar: '١٦٠ درجة أو أقل: آفة صغيرة، إنذار أفضل.' },
      { min: 161, max: 199, en: '161 to 199 degrees: medium lesion, intermediate prognosis.', ar: '١٦١ إلى ١٩٩ درجة: آفة متوسطة، إنذار متوسط.' },
      { min: 200, max: 720, en: '200 degrees or more: large lesion, poor prognosis.', ar: '٢٠٠ درجة أو أكثر: آفة كبيرة، إنذار سيئ.' }
    ],
    note: { en: 'Measured on radiographs (or their equivalent on MRI): from the centre of the femoral head, the arc of the necrotic surface on the AP film plus the arc on the lateral film. The classic poor-outcome threshold is 200 degrees or more (Kerboul 1974); a stage III core-decompression study used 250 degrees as the poor-outcome cutoff, and modified schemes subdivide further (200 to 250, 250 to 300, over 300). Use it as one prognostic factor alongside stage, lesion location (JIC or Ohzono) and collapse.', ar: 'تُقاس على الأشعة (أو ما يكافؤها بالرنين): من مركز رأس الفخذ، قوس السطح المنخر على الصورة الأمامية الخلفية زائد القوس على الصورة الجانبية. عتبة الإنذار السيئ التقليدية ٢٠٠ درجة أو أكثر (كربول 1974)؛ واستخدمت دراسة تفريغ نخاع للمرحلة III عتبة 250 درجة، وتقسم مخططات معدلة أكثر (200-250 و250-300 وأكثر من 300). استخدمها عامل إنذار واحدًا مع المرحلة وموضع الآفة (JIC أو أوزونو) والانهيار.' },
    verify: { level: 3,
      en: 'The measurement method and the three groups (160 or less small, 161 to 199 medium, 200 or more large) agree across the Archives of Bone and Joint Surgery core-decompression study (PMC10479819, which also supplies the group failure rates in the note), the collapse-prediction review (PMC5866406, Table 1, including the original 160/200 thresholds) and the steroid-osteonecrosis review (doi 10.4236/crcm.2012.12008). The 250 degree variant is from Mont et al., CORR 1998. Original: Kerboul et al., Rev Chir Orthop 1974.',
      ar: 'طريقة القياس والمجموعات الثلاث (١٦٠ أو أقل صغير، ١٦١-١٩٩ متوسط، ٢٠٠ أو أكثر كبير) متفقة بين دراسة تفريغ النخاع في Archives of Bone and Joint Surgery (PMC10479819، وهي مصدر معدلات الإخفاق في الملاحظة) ومراجعة تنبؤ الانهيار (PMC5866406، الجدول 1، بما فيها العتبتان الأصليتان 160/200) ومراجعة تنخر الستيرويدات. البديل 250 درجة من Mont وزملاؤه، CORR 1998. الأصل: Kerboul وزملاؤه، 1974.' },
    sources: [
      { t: 'Predictors of Core Decompression Success in Femoral Head AVN (PMC10479819)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10479819/' },
      { t: 'Predicting the collapse of the femoral head due to osteonecrosis (PMC5866406)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5866406/' },
      { t: 'Osteonecrosis: the perils of steroids (Case Rep Clin Med 2012)', u: 'https://doi.org/10.4236/crcm.2012.12008' }
    ]
  });
  // ===== Batch 26 (10 Dec 2026): Load-Sharing Classification =====
  defs.push({
    id: 'lsc', area: 'spine',
    name: { en: 'Load-Sharing Classification (McCormack; thoracolumbar burst fracture)', ar: 'تصنيف مشاركة الحمل (ماكورماك؛ الكسر الانفجاري الصدري القطني)' },
    intro: { en: 'Three factors, 1 to 3 points each, total 3 to 9. Assesses how well the anterior column can share load after a burst fracture when short-segment posterior fixation is planned.', ar: 'ثلاثة عوامل، من ١ إلى ٣ نقاط لكل منها، المجموع ٣ إلى ٩. يقيّم قدرة العمود الأمامي على مشاركة الحمل بعد كسر انفجاري عند التخطيط لتثبيت خلفي قصير القطعة.' },
    fields: [
      { id: 'comm', label: { en: 'Comminution / involvement of the most injured vertebra (sagittal CT)', ar: 'تفتت/إصابة أكثر فقرة تضررًا (المقطع السهمي بالطبقي المحوري)' }, opts: [
        opt(1, 'Less than 30 percent comminution (little)', 'تفتت أقل من ٣٠٪ (بسيط)'),
        opt(2, '30 to 60 percent comminution (more)', 'تفتت ٣٠ إلى ٦٠٪ (أكثر)'),
        opt(3, 'More than 60 percent comminution (gross)', 'تفتت أكثر من ٦٠٪ (شديد)')] },
      { id: 'app', label: { en: 'Apposition of fragments (axial CT)', ar: 'تلاصق القطع (المقطع المحوري بالطبقي)' }, opts: [
        opt(1, 'Minimal displacement', 'إزاحة ضئيلة'),
        opt(2, 'Displacement of at least 2 mm involving under 50 percent of the body cross-section (spread)', 'إزاحة ٢ مم على الأقل تشمل أقل من ٥٠٪ من مقطع الجسم (متباعدة)'),
        opt(3, 'Displacement of at least 2 mm involving over 50 percent of the cross-section (wide)', 'إزاحة ٢ مم على الأقل تشمل أكثر من ٥٠٪ من المقطع (واسعة)')] },
      { id: 'corr', label: { en: 'Kyphosis correction on lateral films (pre- versus post-reduction)', ar: 'تصحيح الحدب في الأشعة الجانبية (قبل الرد وبعده)' }, opts: [
        opt(1, '3 degrees or less', '٣ درجات أو أقل'),
        opt(2, '4 to 9 degrees', '٤ إلى ٩ درجات'),
        opt(3, '10 degrees or more', '١٠ درجات أو أكثر')] }
    ],
    bands: [
      { min: 3, max: 6, en: '6 or less: little comminution; the anterior column shares load and short-segment posterior fixation alone was considered sufficient in the original series.', ar: '٦ أو أقل: تفتت بسيط؛ العمود الأمامي يشارك في الحمل وكان التثبيت الخلفي قصير القطعة وحده يُعدّ كافيًا في السلسلة الأصلية.' },
      { min: 7, max: 9, en: '7 to 9: high comminution. All ten screw breakages in the original series occurred at 7 or more, and the authors recommended adding anterior column reconstruction to short-segment posterior fixation.', ar: '٧ إلى ٩: تفتت شديد. حالات انكسار البراغي العشر كلها في السلسلة الأصلية حدثت عند ٧ أو أكثر، وأوصى المؤلفون بإضافة إعادة بناء العمود الأمامي إلى التثبيت الخلفي قصير القطعة.' }
    ],
    note: { en: 'Designed in 1994 for 4-screw short-segment constructs with the implants of that era. Later evidence is mixed: in a 2020 systematic review, 12 of 21 studies found no effect of the score on instrumentation failure, and modern 6-screw constructs may tolerate higher scores. It complements rather than replaces TLICS and AO Spine (both on this site).', ar: 'صُمم عام ١٩٩٤ لمنشآت التثبيت قصير القطعة بأربعة براغي وبغرسات ذلك العصر. الأدلة اللاحقة متفاوتة: في مراجعة منهجية عام ٢٠٢٠ لم تجد ١٢ من ٢١ دراسة تأثيرًا للدرجة على فشل المنشأة، وقد تتحمل المنشآت الحديثة بستة براغي درجات أعلى. يُكمّل ولا يستبدل مقياسي TLICS وAO Spine (كلاهما في هذا الموقع).' },
    examples: [
      { vals: { comm: 1, app: 1, corr: 1 }, total: 3, source: 'McCormack 1994 Table 2, patient 9' },
      { vals: { comm: 1, app: 1, corr: 2 }, total: 4, source: 'McCormack 1994 Table 2, patient 1' },
      { vals: { comm: 2, app: 2, corr: 2 }, total: 6, source: 'McCormack 1994 Table 2, patient 16' },
      { vals: { comm: 2, app: 2, corr: 3 }, total: 7, source: 'McCormack 1994 Table 2, patient 17' },
      { vals: { comm: 3, app: 3, corr: 3 }, total: 9, source: 'McCormack 1994 Table 2, patient 8' }
    ],
    verify: { level: 3,
      en: 'Three independent sources agree on the point definitions: the original McCormack 1994 Spine paper (PubMed 7973969; Figure 1 gives the three factors and Table 2 the patient rows used as the unit-test examples), the quantitative imaging review (PMC5219967) and the 2020 systematic review (PMC7222683). The 7-point threshold, the screw-breakage finding and the mixed modern evidence follow the same sources.',
      ar: 'ثلاثة مصادر مستقلة تتفق على تعريفات النقاط: ورقة ماكورماك الأصلية عام ١٩٩٤ في Spine (PubMed 7973969؛ الشكل 1 يعطي العوامل الثلاثة والجدول 2 صفوف المرضى المستخدمة أمثلة في اختبارات الوحدة)، ومراجعة التصوير الكمي (PMC5219967) والمراجعة المنهجية عام ٢٠٢٠ (PMC7222683). عتبة النقاط السبع ومشاهدة انكسار البراغي والأدلة الحديثة المتفاوتة من المصادر نفسها.' },
    sources: [
      { t: 'McCormack T, Karaikovic E, Gaines RW. The load sharing classification of spine fractures. Spine 1994;19:1741-4', u: 'https://pubmed.ncbi.nlm.nih.gov/7973969/' },
      { t: 'Classifying thoracolumbar fractures: role of quantitative imaging (PMC5219967)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5219967/' },
      { t: 'The predictive value of the Load Sharing Classification: a systematic literature review (PMC7222683, 2020)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7222683/' }
    ]
  });

  // ===== Batch 31 =====
  defs.push({
    id: 'hhs', area: 'hip',
    name: { en: 'Harris Hip Score (HHS)', ar: 'درجة هاريس للورك (HHS)' },
    intro: { en: 'Ten items in four domains: pain (44 points), function (47: gait 33 and activities 14), absence of deformity (4) and range of motion (5). Total 0 to 100, higher is better.', ar: 'عشرة بنود في أربعة مجالات: الألم (٤٤ نقطة)، والوظيفة (٤٧: المشي ٣٣ والأنشطة ١٤)، وغياب التشوه (٤)، ومدى الحركة (٥). المجموع من ٠ إلى ١٠٠، والأعلى أفضل.' },
    fields: [
      { id: 'pain', label: { en: 'Pain', ar: 'الألم' }, opts: [opt(44, 'None, or ignores it', 'لا ألم أو يتجاهله'), opt(40, 'Slight, occasional, no compromise in activity', 'خفيف ومتقطع دون تأثير على النشاط'), opt(30, 'Mild, no effect on average activities, rarely moderate pain with unusual activity; may take aspirin', 'خفيف لا يؤثر على الأنشطة المعتادة، ونادرًا متوسط مع النشاط غير المعتاد؛ قد يتناول الأسبرين'), opt(20, 'Moderate, tolerable but makes concessions to pain; some limitation of ordinary activity or work; may need stronger analgesia occasionally', 'متوسط ومحتمل لكنه يفرض تنازلات بسبب الألم؛ بعض الحد من النشاط أو العمل المعتاد؛ قد يحتاج مسكنًا أقوى أحيانًا'), opt(10, 'Marked pain, serious limitation of activities', 'ألم شديد مع تحديد كبير للأنشطة'), opt(0, 'Totally disabled, crippled, pain in bed, bedridden', 'عجز تام وألم في السرير وملازم للفراش')] },
      { id: 'limp', label: { en: 'Gait: limp', ar: 'المشي: العرج' }, opts: [opt(11, 'None', 'لا يوجد'), opt(8, 'Slight', 'بسيط'), opt(5, 'Moderate', 'متوسط'), opt(0, 'Severe or unable to walk', 'شديد أو غير قادر على المشي')] },
      { id: 'support', label: { en: 'Gait: walking aids', ar: 'المشي: أدوات المساعدة' }, opts: [opt(11, 'None', 'لا يحتاج'), opt(7, 'Cane for long walks', 'عصا في المشي الطويل'), opt(5, 'Cane most of the time', 'عصا معظم الوقت'), opt(3, 'One crutch', 'عكاز واحد'), opt(2, 'Two canes', 'عصاتان'), opt(0, 'Two crutches or not able to walk', 'عكازان أو غير قادر على المشي')] },
      { id: 'distance', label: { en: 'Gait: distance walked', ar: 'المشي: المسافة المقطوعة' }, opts: [opt(11, 'Unlimited', 'غير محدودة'), opt(8, 'Six blocks (about 30 minutes)', 'ستة مربعات سكنية (نحو ٣٠ دقيقة)'), opt(5, 'Two or three blocks (10 to 15 minutes)', 'مربعان أو ثلاثة (١٠ إلى ١٥ دقيقة)'), opt(2, 'Indoors only', 'داخل المنزل فقط'), opt(0, 'Bed and chair only', 'السرير والكرسي فقط')] },
      { id: 'stairs', label: { en: 'Activities: stairs', ar: 'الأنشطة: الدرج' }, opts: [opt(4, 'Normally without using a railing', 'طبيعي دون استخدام الدرابزين'), opt(2, 'Normally using a railing', 'طبيعي باستخدام الدرابزين'), opt(1, 'In any manner', 'بأي طريقة'), opt(0, 'Unable to do stairs', 'غير قادر على صعود الدرج')] },
      { id: 'shoes', label: { en: 'Activities: putting on shoes and socks', ar: 'الأنشطة: لبس الحذاء والجوارب' }, opts: [opt(4, 'With ease', 'بسهولة'), opt(2, 'With difficulty', 'بصعوبة'), opt(0, 'Unable', 'غير قادر')] },
      { id: 'sitting', label: { en: 'Activities: sitting', ar: 'الأنشطة: الجلوس' }, opts: [opt(5, 'Comfortably in an ordinary chair for one hour', 'بشكل مريح على كرسي عادي لمدة ساعة'), opt(3, 'On a high chair for half an hour', 'على كرسي مرتفع لنصف ساعة'), opt(0, 'Unable to sit comfortably in any chair', 'غير قادر على الجلوس بشكل مريح على أي كرسي')] },
      { id: 'transport', label: { en: 'Activities: public transport', ar: 'الأنشطة: النقل العام' }, opts: [opt(1, 'Able to use public transport', 'قادر على استخدام النقل العام'), opt(0, 'Unable to use public transport', 'غير قادر على استخدام النقل العام')] },
      { id: 'deformity', label: { en: 'Absence of deformity (examination)', ar: 'غياب التشوه (بالفحص)' }, opts: [opt(4, 'All four criteria met: fixed flexion under 30 degrees, fixed adduction under 10 degrees, fixed internal rotation in extension under 10 degrees, leg-length difference under 3.2 cm', 'تحققت المعايير الأربعة كلها: انثناء ثابت أقل من ٣٠ درجة، وضم ثابت أقل من ١٠ درجات، ودوران داخلي ثابت في البسط أقل من ١٠ درجات، وفرق طول الساقين أقل من ٣٫٢ سم'), opt(0, 'At least one criterion not met (all four or nothing, no partial credit)', 'معيار واحد على الأقل غير متحقق (الأربعة كلها أو لا شيء، دون نقاط جزئية)')] },
      { id: 'rom', label: { en: 'Range of motion: total arc in degrees, adding flexion, abduction, adduction, external rotation and internal rotation', ar: 'مدى الحركة: مجموع القوس بالدرجات بجمع الانثناء والتبعيد والضم والدوران الخارجي والداخلي' }, opts: [opt(5, '211 to 300 degrees', '٢١١ إلى ٣٠٠ درجة'), opt(4, '161 to 210 degrees', '١٦١ إلى ٢١٠ درجة'), opt(3, '101 to 160 degrees', '١٠١ إلى ١٦٠ درجة'), opt(2, '61 to 100 degrees', '٦١ إلى ١٠٠ درجة'), opt(1, '31 to 60 degrees', '٣١ إلى ٦٠ درجة'), opt(0, '0 to 30 degrees', '٠ إلى ٣٠ درجة')] }
    ],
    bands: [
      { min: 90, max: 100, en: '90 to 100: excellent.', ar: '٩٠ إلى ١٠٠: ممتاز.' },
      { min: 80, max: 89, en: '80 to 89: good.', ar: '٨٠ إلى ٨٩: جيد.' },
      { min: 70, max: 79, en: '70 to 79: fair.', ar: '٧٠ إلى ٧٩: مقبول.' },
      { min: 0, max: 69, en: 'Below 70: poor.', ar: 'أقل من ٧٠: ضعيف.' }
    ],
    note: { en: 'This page scores the original four-domain HHS. The modified HHS drops the deformity and range-of-motion items, has a maximum of 91 and is rescaled by 1.1. Some papers swap the deformity and range-of-motion maxima (5 and 4); the original paper and the sources here give deformity 4 and range of motion 5. Range of motion is scored here from the total arc, as on the standard form; some scoring tools instead add a per-plane table for the same 5 points, so compare like with like. Pain and function carry 91 of the 100 points, and the score is clinician-administered with examination items.', ar: 'تحسب هذه الصفحة النسخة الأصلية بأربعة مجالات. تحذف النسخة المعدلة بندي التشوه ومدى الحركة، وتكون بحد أقصى ٩١ ثم تُعاد إلى مقياس ١٠٠ بضربها في ١٫١. بعض الأوراق تبادل بين سقفي التشوه ومدى الحركة (٥ و٤)؛ الورقة الأصلية والمصادر هنا تعطي التشوه ٤ ومدى الحركة ٥. يُحسب مدى الحركة هنا من مجموع القوس كما في النموذج القياسي، وبعض أدوات الحساب تجمع جدولًا لكل مستوى لذات النقاط الخمس، فقارن المثل بالمثل. يحمل الألم والوظيفة ٩١ من ١٠٠ نقطة، والدرجة يجريها الإكلينيكي وتشمل بنود فحص.' },
    examples: [
      { vals: { pain: 44, limp: 11, support: 11, distance: 11, stairs: 4, shoes: 4, sitting: 5, transport: 1, deformity: 4, rom: 5 }, total: 100 },
      { vals: { pain: 0, limp: 0, support: 0, distance: 0, stairs: 0, shoes: 0, sitting: 0, transport: 0, deformity: 0, rom: 0 }, total: 0 },
      { vals: { pain: 30, limp: 8, support: 7, distance: 8, stairs: 2, shoes: 2, sitting: 3, transport: 1, deformity: 4, rom: 4 }, total: 69 },
      { vals: { pain: 30, limp: 8, support: 7, distance: 8, stairs: 4, shoes: 2, sitting: 3, transport: 1, deformity: 4, rom: 3 }, total: 70 },
      { vals: { pain: 44, limp: 11, support: 7, distance: 8, stairs: 4, shoes: 2, sitting: 3, transport: 1, deformity: 4, rom: 1 }, total: 85 },
      { vals: { pain: 44, limp: 8, support: 11, distance: 11, stairs: 4, shoes: 4, sitting: 3, transport: 1, deformity: 4, rom: 0 }, total: 90 }
    ],
    verify: { level: 3,
      en: 'Three independent sources agree on the domain maxima (pain 44, function 47 with gait 33 and activities 14, deformity 4, range of motion 5): the Arthritis Care and Research review of hip measures (Weick 2020), Orthopaedic Scores and the openEHR Harris Hip Score archetype. The item-level values (pain 44/40/30/20/10/0, limp 11/8/5/0, aids 11/7/5/3/2/0, distance 11/8/5/2/0, stairs 4/2/1/0, shoes 4/2/0, sitting 5/3/0, transport 1/0) and the all-four-or-nothing deformity rule agree across Orthopaedic Scores, the openEHR archetype and the standard form as reproduced in the BMC Musculoskeletal Disorders supplementary file. The interpretation bands (below 70 poor, 70 to 79 fair, 80 to 89 good, 90 to 100 excellent) agree between the review and Orthopaedic Scores; the review prints the boundaries as 70 to 80 and 80 to 90, which overlaps at the integer endpoints. The range-of-motion arc bands come from the standard form. No published worked case was found, so the unit tests use boundary sums at 69, 70, 85 and 90.',
      ar: 'ثلاثة مصادر مستقلة تتفق على سقوف المجالات (الألم ٤٤، والوظيفة ٤٧ منها المشي ٣٣ والأنشطة ١٤، والتشوه ٤، ومدى الحركة ٥): مراجعة Arthritis Care and Research لمقاييس الورك (Weick 2020) وOrthopaedic Scores ومخطط openEHR لدرجة هاريس للورك. قيم البنود (الألم ٤٤/٤٠/٣٠/٢٠/١٠/٠، والعرج ١١/٨/٥/٠، وأدوات المساعدة ١١/٧/٥/٣/٢/٠، والمسافة ١١/٨/٥/٢/٠، والدرج ٤/٢/١/٠، والحذاء ٤/٢/٠، والجلوس ٥/٣/٠، والنقل ١/٠) وقاعدة التشوه «الأربعة كلها أو لا شيء» تتفق بين Orthopaedic Scores ومخطط openEHR والنموذج القياسي كما هو منقول في الملحق الإضافي لمجلة BMC Musculoskeletal Disorders. فئات التفسير (أقل من ٧٠ ضعيف، و٧٠ إلى ٧٩ مقبول، و٨٠ إلى ٨٩ جيد، و٩٠ إلى ١٠٠ ممتاز) تتفق بين المراجعة وOrthopaedic Scores؛ وتكتب المراجعة الحدود ٧٠ إلى ٨٠ و٨٠ إلى ٩٠ بما يتداخل عند الأعداد الصحيحة. فئات قوس مدى الحركة من النموذج القياسي. لم أجد حالة محلولة منشورة، لذا تعتمد الاختبارات على مجاميع حدودية عند ٦٩ و٧٠ و٨٥ و٩٠.' },
    sources: [
      { t: 'Harris WH. Traumatic arthritis of the hip after dislocation and acetabular fractures: treatment by mold arthroplasty. J Bone Joint Surg Am 1969;51:737-755', u: 'https://pubmed.ncbi.nlm.nih.gov/5783851/' },
      { t: 'Weick JW et al. Measures of Hip Function and Symptoms. Arthritis Care Res 2020;72(S10):200-218 (Harris Hip Score section)', u: 'https://backend.production.deepblue-documents.lib.umich.edu/server/api/core/bitstreams/70efa84a-89ad-47b7-8f74-b86f0284525f/content' },
      { t: 'Orthopaedic Scores: Harris Hip Score (item table and interpretation bands)', u: 'https://www.orthopaedicscore.com/scorepages/harris_hip_score.html' },
      { t: 'openEHR Clinical Knowledge Manager: Harris Hip Score archetype', u: 'https://ckm.openehr.org/ckm/archetypes/1013.1.1873' },
      { t: 'Harris Hip Score form reproduced as a supplementary file of a BMC Musculoskeletal Disorders article', u: 'https://media.springernature.com/original/springer-static/esm/art%3A10.1186%2Fs12891-026-09532-3/MediaObjects/12891_2026_9532_MOESM2_ESM.pdf' }
    ]
  });

  S.pending = [
    { name: { en: 'Local anaesthetic maximum dose: ropivacaine, levobupivacaine', ar: 'الجرعة القصوى للمخدر الموضعي: روبيفاكايين، ليفوبيوبيفاكايين' },
      note: { en: 'Only one source gives a per-kg figure (WFSA 2007: ropivacaine 3 to 4 mg/kg, levobupivacaine 2.5 to 3 mg/kg) and it marks both as insufficient data. The BNF gives absolute block doses only, so a second agreeing per-kg source is still needed.', ar: 'مصدر واحد فقط يعطي قيمة لكل كغ (WFSA 2007: روبيفاكايين ٣ إلى ٤ ملغ/كغ، وليفوبيوبيفاكايين ٢٫٥ إلى ٣ ملغ/كغ) ويصف كليهما بأنها بيانات غير كافية. وBNF يعطي جرعات مطلقة للإحصار فقط، لذا ما زال يلزم مصدر ثانٍ متفق لكل كغ.' } }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
