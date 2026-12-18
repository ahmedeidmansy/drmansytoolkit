/* Content. Every item lists its sources. Descriptions are paraphrased from the cited sources. No dosing or treatment advice. */
(function (root) {
  var PMC = function (id) { return 'https://pmc.ncbi.nlm.nih.gov/articles/' + id + '/'; };
  var V = function (level, en, ar) { return { level: level, en: en, ar: ar }; };
  var CIB = 'Classifications in Brief, Clin Orthop Relat Res';

  var classifications = [
    {
      id: 'garden', region: 'hip',
      name: { en: 'Garden classification (femoral neck fracture)', ar: 'تصنيف غاردن (كسر عنق عظمة الفخذ)' },
      note: { en: 'Based on the AP hip radiograph. Often simplified to nondisplaced (I, II) versus displaced (III, IV). Interobserver agreement for the four types is limited.',
              ar: 'يعتمد على أشعة الحوض الأمامية الخلفية. كثيرًا ما يُبسَّط إلى غير مزاح (I و II) أو مزاح (III و IV). الاتفاق بين الأطباء على الأنواع الأربعة محدود.' },
      grades: [
        ['I', 'Incomplete fracture, valgus impacted', 'كسر غير كامل مع انغراز في وضع الروحان (valgus)'],
        ['II', 'Complete fracture, nondisplaced', 'كسر كامل غير مزاح'],
        ['III', 'Complete fracture, partially displaced', 'كسر كامل مع إزاحة جزئية'],
        ['IV', 'Complete fracture, fully displaced', 'كسر كامل مع إزاحة كاملة']
      ],
      verify: V(2, 'Two or more sources agree on the four types: Classifications in Brief (PMC6259691), orthofracs (Subcapital femoral fractures) and Radiopaedia (Garden 1 and 2 undisplaced, 3 and 4 displaced).', 'ثلاثة مصادر متفقة على الأنواع الأربعة: Classifications in Brief وorthofracs وRadiopaedia.'),
      sources: [
        { t: 'Garden RS. Low-angle fixation in fractures of the femoral neck. J Bone Joint Surg Br 1961;43-B:647', u: 'https://boneandjoint.org.uk/Article/10.1302/0301-620X.43B4.647' },
        { t: 'Garden Classification of Femoral Neck Fractures. ' + CIB, u: PMC('PMC6259691') },
        { t: 'orthofracs: Subcapital femoral fractures', u: 'https://www.orthofracs.com/adult-fractures/principles/classifications/subcapital-femoral-fractures/' },
        { t: 'Radiopaedia: Garden classification of subcapital femoral neck fractures', u: 'https://radiopaedia.org/articles/garden-classification-of-subcapital-femoral-neck-fractures' }
      ]
    },
    {
      id: 'pauwels', region: 'hip',
      name: { en: 'Pauwels classification (femoral neck fracture)', ar: 'تصنيف باولز (كسر عنق عظمة الفخذ)' },
      note: { en: 'Based on the angle of the fracture line to the horizontal. As the angle grows, forces at the fracture shift from compression toward shear. Measuring the angle on a rotated or displaced hip is unreliable.',
              ar: 'يعتمد على زاوية خط الكسر مع الأفقي. كلما زادت الزاوية تحولت القوى عند الكسر من ضغط إلى قص. قياس الزاوية في الورك المدار أو المزاح غير دقيق.' },
      grades: [
        ['I', 'Fracture line angle less than 30 degrees', 'زاوية خط الكسر أقل من ٣٠ درجة'],
        ['II', 'Fracture line angle 30 to 50 degrees', 'زاوية خط الكسر من ٣٠ إلى ٥٠ درجة'],
        ['III', 'Fracture line angle greater than 50 degrees', 'زاوية خط الكسر أكبر من ٥٠ درجة']
      ],
      verify: V(2, 'Two independent sources now agree on the cut-offs shown (under 30, 30 to 50, over 50 degrees): the Classifications in Brief history of the Garden classification (PMC6259691) and Schmitz et al. (Acta Orthopaedica Belgica 2024), which reproduces the original description. The 30/70 version (for example OrthopaedicsOne) is a known misinterpretation: the figure in the original German text printed the upper value of each type (30, 50, 70 degrees), which was later misread as the type boundaries. Schmitz 2024 traces this explicitly, so the corrected 30/50 cut-offs are shown and the 70-degree version is kept here only as a documented error. The biomechanical rationale (compression at low angles, shear at high angles) follows the same sources.', 'مصدران مستقلان يتفقان الآن على الحدود المعروضة (أقل من ٣٠ و٣٠ إلى ٥٠ وأكثر من ٥٠ درجة): قسم التاريخ في مراجعة تصنيف غاردن (PMC6259691) وSchmitz وآخرون (Acta Orthopaedica Belgica 2024) الذي ينقل الوصف الأصلي. نسخة ٣٠/٧٠ (مثل OrthopaedicsOne) سوء فهم معروف: فقد طبع الشكل في النص الألماني الأصلي الحد الأعلى لكل نوع (٣٠ و٥٠ و٧٠ درجة) فقُرئت لاحقًا خطأً كحدود الأنواع. يتتبع Schmitz 2024 هذا صراحةً، لذا تُعرض حدود ٣٠/٥٠ المصححة وتبقى نسخة ٧٠ درجة هنا كخطأ موثق فقط. الأساس البيوميكانيكي (الضغط عند الزوايا المنخفضة والقص عند العالية) من المصدرين نفسيهما.'),
      sources: [
        { t: 'Garden Classification of Femoral Neck Fractures (history section describes Pauwels, 1935). ' + CIB, u: PMC('PMC6259691') },
        { t: 'Schmitz PP et al. Origin of proximal femur fracture classification and their namegivers. Acta Orthop Belg 2024;90:673-679 (explains the 30/50/70 misreading)', u: 'https://actaorthopaedica.be/assets/3539/ActaOrthopBelg-90-673.pdf' },
        { t: 'OrthopaedicsOne: Femoral neck fractures, Pauwels classification (gives 30 and 70 degree cut-offs - documented misreading, see verification)', u: 'https://www.orthopaedicsone.com/orthopaedicsone-articles-femoral-neck-fractures-pauwels-classification/' }
      ]
    },
    {
      id: 'vancouver', region: 'hip',
      name: { en: 'Vancouver classification (periprosthetic femoral fracture after hip replacement)', ar: 'تصنيف فانكوفر (كسر عظمة الفخذ حول مفصل الورك الصناعي)' },
      note: { en: 'Combines fracture location, stability of the stem and quality of the surrounding bone. Stem stability can be hard to judge on radiographs and may need to be assessed in theatre.',
              ar: 'يجمع بين موضع الكسر وثبات الساق الصناعية وجودة العظم المحيط. قد يصعب تقدير ثبات الساق من الأشعة وقد يلزم تقييمه أثناء العملية.' },
      grades: [
        ['A', 'Trochanteric region', 'منطقة المدور'],
        ['B1', 'Around or just below the stem, stem well fixed', 'حول الساق أو أسفلها مباشرة، والساق ثابتة'],
        ['B2', 'Around or just below the stem, stem loose, good bone stock', 'حول الساق أو أسفلها مباشرة، والساق سائبة، والعظم المحيط جيد'],
        ['B3', 'Around or just below the stem, stem loose, poor bone stock', 'حول الساق أو أسفلها مباشرة، والساق سائبة، والعظم المحيط ضعيف'],
        ['C', 'Well below the tip of the stem', 'أسفل طرف الساق الصناعية بمسافة واضحة']
      ],
      verify: V(2, 'Types A, B1, B2, B3 and C agree between the source already listed and Radiopaedia (Vancouver classification). Radiopaedia also splits A into greater (AG) and lesser (AL) trochanter.', 'الأنواع A وB1 وB2 وB3 وC متفقة بين المصدر المدرج وRadiopaedia. يقسم Radiopaedia النوع A إلى المدور الكبير (AG) والصغير (AL).'),
      sources: [
        { t: 'Vancouver Classification of Postoperative Periprosthetic Femur Fractures. ' + CIB + ' 2010', u: PMC('PMC3069264') },
        { t: 'Radiopaedia: Vancouver classification of periprosthetic hip fractures', u: 'https://radiopaedia.org/articles/vancouver-classification-of-periprosthetic-hip-fractures' }
      ]
    },
    {
      id: 'gustilo', region: 'trauma',
      name: { en: 'Gustilo-Anderson classification (open fractures)', ar: 'تصنيف غوستيلو وأندرسون (الكسور المفتوحة)' },
      note: { en: 'Grades the soft tissue injury. Definitive grading is best made in theatre after exploration and debridement, because the surface wound can under-represent deeper damage. Interobserver agreement is moderate.',
              ar: 'يصنف إصابة الأنسجة الرخوة. التصنيف النهائي الأفضل يكون في غرفة العمليات بعد الاستكشاف والتنظيف، لأن الجرح السطحي قد يقلل من حجم التلف العميق. الاتفاق بين الأطباء متوسط.' },
      grades: [
        ['I', 'Wound less than 1 cm and clean', 'جرح أقل من ١ سم ونظيف'],
        ['II', 'Laceration more than 1 cm without extensive soft tissue damage, flaps or avulsion', 'جرح أكبر من ١ سم دون تلف واسع في الأنسجة الرخوة أو شرائح أو اقتلاع'],
        ['III', 'Segmental open fracture, extensive soft tissue damage, or traumatic amputation', 'كسر مفتوح مقطعي، أو تلف واسع في الأنسجة الرخوة، أو بتر إصابي'],
        ['IIIA', 'Adequate soft tissue cover of the bone despite extensive laceration or flaps, or high-energy trauma regardless of wound size', 'تغطية كافية للعظم بالأنسجة الرخوة رغم الجرح الواسع أو الشرائح، أو إصابة عالية الطاقة بغض النظر عن حجم الجرح'],
        ['IIIB', 'Extensive soft tissue loss with periosteal stripping and exposed bone, usually with massive contamination', 'فقد واسع في الأنسجة الرخوة مع تعرية السمحاق وانكشاف العظم، وغالبًا مع تلوث شديد'],
        ['IIIC', 'Open fracture with an arterial injury needing repair', 'كسر مفتوح مع إصابة شريانية تحتاج إلى إصلاح']
      ],
      verify: V(2, 'Types I to III agree between Classifications in Brief (PMC3462875) and Radiopaedia (Gustilo and Anderson classification). The sources differ on wound-size cut-offs: Radiopaedia gives I under 1 cm, II 1 to 10 cm, III over 10 cm. Use the soft-tissue description, not wound length alone.', 'الأنواع I إلى III متفقة بين المصدرين. يختلفان في حدود حجم الجرح: Radiopaedia يذكر I أقل من ١ سم وII من ١ إلى ١٠ سم وIII أكثر من ١٠ سم. اعتمد وصف الأنسجة الرخوة لا طول الجرح وحده.'),
      sources: [
        { t: 'Gustilo-Anderson Classification. ' + CIB + ' (describes Gustilo and Anderson 1976 and Gustilo et al. 1984)', u: PMC('PMC3462875') },
        { t: 'Radiopaedia: Gustilo and Anderson classification of open fractures', u: 'https://radiopaedia.org/articles/gustilo-and-anderson-classification-of-open-fractures' }
      ]
    },
    {
      id: 'schatzker', region: 'knee',
      name: { en: 'Schatzker classification (tibial plateau fracture)', ar: 'تصنيف شاتزكر (كسر هضبة الظنبوب)' },
      note: { en: 'Designed on AP radiographs (1979). Does not capture coronal-plane or posterior column fractures. Medial plateau fractures (type IV) can represent a transient knee dislocation, so neurovascular assessment matters.',
              ar: 'صُمم على أشعة أمامية خلفية (١٩٧٩). لا يشمل الكسور في المستوى الإكليلي أو العمود الخلفي. كسور الهضبة الإنسية (النوع IV) قد تمثل خلعًا مؤقتًا في الركبة، لذلك يهم فحص الأعصاب والأوعية.' },
      grades: [
        ['I', 'Split fracture of the lateral plateau', 'كسر انشقاقي في الهضبة الوحشية'],
        ['II', 'Split-depression fracture of the lateral plateau', 'كسر انشقاقي مع انخساف في الهضبة الوحشية'],
        ['III', 'Central depression of the lateral plateau', 'انخساف مركزي في الهضبة الوحشية'],
        ['IV', 'Split fracture of the medial plateau', 'كسر انشقاقي في الهضبة الإنسية'],
        ['V', 'Bicondylar tibial plateau fracture', 'كسر في اللقمتين معًا'],
        ['VI', 'Dissociation between the metaphysis and the diaphysis', 'انفصال بين المشاش والجسم (الكردوس والجزل)']
      ],
      verify: V(2, 'Two sources agree on the six types: the original source already listed and Radiopaedia (Schatzker classification), which also splits type III into IIIa lateral and IIIb central depression (not shown here).', 'مصدران متفقان على الأنواع الستة: المصدر الأصلي وRadiopaedia الذي يقسم النوع III إلى IIIa وIIIb (غير معروض هنا).'),
      sources: [
        { t: 'Schatzker Classification of Tibial Plateau Fractures. ' + CIB, u: PMC('PMC3549155') },
        { t: 'Radiopaedia: Schatzker classification', u: 'https://radiopaedia.org/articles/schatzker-classification' }
      ]
    },
    {
      id: 'kl', region: 'knee',
      name: { en: 'Kellgren-Lawrence classification (osteoarthritis)', ar: 'تصنيف كيلغرين ولورانس (خشونة المفصل)' },
      note: { en: 'Original radiographic grading from AP knee films, grade 0 to 4.',
              ar: 'تدريج إشعاعي أصلي من أشعة الركبة الأمامية الخلفية، من الدرجة ٠ إلى ٤.' },
      grades: [
        ['0', 'No radiographic sign of osteoarthritis', 'لا علامات إشعاعية للخشونة'],
        ['1', 'Doubtful joint space narrowing and possible osteophyte', 'ضيق مشكوك فيه في الفراغ المفصلي وربما نابت عظمي'],
        ['2', 'Possible joint space narrowing and definite osteophyte', 'ضيق محتمل في الفراغ المفصلي ونابت عظمي واضح'],
        ['3', 'Definite joint space narrowing, moderate osteophytes, some sclerosis, possible deformity of bone ends', 'ضيق واضح في الفراغ المفصلي، نوابت عظمية متوسطة، بعض التصلب، وربما تشوه في نهايات العظام'],
        ['4', 'Large osteophytes, severe joint space narrowing, marked sclerosis, definite deformity of bone ends', 'نوابت عظمية كبيرة، ضيق شديد في الفراغ المفصلي، تصلب واضح، وتشوه مؤكد في نهايات العظام']
      ],
      verify: V(2, 'Grades 0 to 4 agree between the source already listed and Radiopaedia (Kellgren and Lawrence system).', 'الدرجات 0 إلى 4 متفقة بين المصدر المدرج وRadiopaedia.'),
      sources: [
        { t: 'Kellgren JH, Lawrence JS. Radiological assessment of osteo-arthrosis. Ann Rheum Dis 1957;16:494-502', u: PMC('PMC4925407') },
        { t: 'Kellgren-Lawrence Classification of Osteoarthritis. ' + CIB + ' 2016', u: PMC('PMC4925407') },
        { t: 'Radiopaedia: Kellgren and Lawrence system for classification of osteoarthritis', u: 'https://radiopaedia.org/articles/kellgren-and-lawrence-system-for-classification-of-osteoarthritis' }
      ]
    },
    {
      id: 'laugehansen', region: 'ankle',
      name: { en: 'Lauge-Hansen classification (ankle fracture)', ar: 'تصنيف لوغ هانسن (كسر الكاحل)' },
      note: { en: 'Mechanism-based: position of the foot at injury (supination or pronation) plus the deforming force. Injuries progress through stages. This table lists four of the categories described in the source.',
              ar: 'يعتمد على آلية الإصابة: وضع القدم وقت الإصابة (استلقاء أو انبطاح) مع القوة المسببة. تتدرج الإصابة في مراحل. يعرض هذا الجدول أربع فئات من الفئات الموصوفة في المصدر.' },
      grades: [
        ['SER 1', 'Supination external rotation, stage 1: injury of the anterior inferior tibiofibular ligament', 'استلقاء مع دوران خارجي، المرحلة ١: إصابة الرباط الظنبوبي الشظوي الأمامي السفلي'],
        ['SER 2', 'Stage 2: oblique or spiral fracture of the distal fibula', 'المرحلة ٢: كسر مائل أو لولبي في الشظية السفلية'],
        ['SER 3', 'Stage 3: injury of the posterior inferior tibiofibular ligament or avulsion of the posterior malleolus', 'المرحلة ٣: إصابة الرباط الظنبوبي الشظوي الخلفي السفلي أو اقتلاع الكعب الخلفي'],
        ['SER 4', 'Stage 4: medial malleolus fracture or deltoid ligament injury', 'المرحلة ٤: كسر الكعب الإنسي أو إصابة الرباط الدالي'],
        ['SAD 1', 'Supination adduction, stage 1: transverse (avulsion) fracture of the distal fibula below the syndesmosis, or rupture of the lateral collateral ligaments', 'استلقاء مع تقريب، المرحلة ١: كسر مستعرض (اقتلاعي) في الشظية السفلية تحت النقير، أو تمزق الأربطة الجانبية الوحشية'],
        ['SAD 2', 'Stage 2: vertical fracture of the medial malleolus', 'المرحلة ٢: كسر رأسي في الكعب الإنسي'],
        ['PER 1', 'Pronation external rotation, stage 1: medial malleolus fracture or deltoid ligament injury', 'انبطاح مع دوران خارجي، المرحلة ١: كسر الكعب الإنسي أو إصابة الرباط الدالي'],
        ['PER 2', 'Stage 2: injury of the anterior inferior tibiofibular ligament', 'المرحلة ٢: إصابة الرباط الظنبوبي الشظوي الأمامي السفلي'],
        ['PER 3', 'Stage 3: oblique or spiral fibula fracture above the tibial plafond', 'المرحلة ٣: كسر مائل أو لولبي في الشظية فوق سقف الظنبوب'],
        ['PER 4', 'Stage 4: injury of the posterior inferior tibiofibular ligament or avulsion of the posterior malleolus', 'المرحلة ٤: إصابة الرباط الظنبوبي الشظوي الخلفي السفلي أو اقتلاع الكعب الخلفي'],
        ['PAB 1', 'Pronation abduction, stage 1: medial malleolus fracture or deltoid ligament injury', 'انبطاح مع إبعاد، المرحلة ١: كسر الكعب الإنسي أو إصابة الرباط الدالي'],
        ['PAB 2', 'Stage 2: injury of the anterior inferior tibiofibular ligament', 'المرحلة ٢: إصابة الرباط الظنبوبي الشظوي الأمامي السفلي'],
        ['PAB 3', 'Stage 3: transverse or comminuted fibula fracture above the tibial plafond', 'المرحلة ٣: كسر مستعرض أو مفتت في الشظية فوق سقف الظنبوب']
      ],
      verify: V(2, 'Every stage shown agrees between the Classifications in Brief review (PMC4562928, 2015) and LITFL, whose tables reproduce Lauge-Hansen 1950 (stage 1 supination-adduction as a lateral ligament rupture or transverse lateral malleolus fracture below the syndesmosis; pronation-abduction stage 2 AITFL and stage 3 transverse or comminuted fibula above the plafond; pronation-external rotation stages as listed). Radiopaedia differs on a few stage details (supination-adduction stage 1 wording and some pronation stage groupings); where it differs, the wording of the two agreeing sources is shown. Lauge-Hansen described a fifth category (pronation-dorsiflexion), not listed here. LITFL and the review both note reproducibility limits: some fractures do not fit the model and the true foot position is often uncertain.', 'كل مرحلة معروضة متفقة بين مراجعة Classifications in Brief (PMC4562928 لعام 2015) وLITFL اللذين ينقلان جداول Lauge-Hansen الأصلية لعام 1950 (الكب-التقريب المرحلة 1: تمزق الرباط الجانبي أو كسر مستعرض بالكعب الوحشي تحت النقير؛ الكب-الإبعاد المرحلة 2: الرباط الظنبوبي الشظوي الأمامي، والمرحلة 3: كسر شظوي مستعرض أو مفتت فوق السقف؛ ومراحل الانبطاح مع الدوران الخارجي كما هي مدرجة). يختلف Radiopaedia في بعض تفاصيل المراحل (صياغة الكب-التقريب المرحلة 1 وبعض تجميعات مراحل الانبطاح)؛ وعند الاختلاف تُعرض صياغة المصدرين المتفقين. وصف Lauge-Hansen فئة خامسة (الانبطاح مع الثني الظهري) غير مدرجة هنا. يشير LITFL والمراجعة إلى حدود الثبات: بعض الكسور لا تنطبق على النموذج ووضع القدم الحقيقي غير مؤكد غالبًا.'),
      sources: [
        { t: 'Lauge-Hansen Classification of Ankle Fractures. ' + CIB + ' 2015', u: PMC('PMC4562928') },
        { t: 'LITFL: Lauge-Hansen classification of ankle injury (reproduces the 1950 tables)', u: 'https://litfl.com/lauge-hansen-classification-of-ankle-injury/' },
        { t: 'Radiopaedia: Lauge-Hansen classification of ankle injury (differs on some stage details - see verification)', u: 'https://radiopaedia.org/articles/lauge-hansen-classification-of-ankle-injury' }
      ]
    },
    {
      id: 'hawkins', region: 'ankle',
      name: { en: 'Hawkins classification (talar neck fracture)', ar: 'تصنيف هوكنز (كسر عنق عظم الكاحل)' },
      note: { en: 'Higher types are linked with a higher rate of osteonecrosis. Type IV was added later by Canale and Kelly.',
              ar: 'الأنواع الأعلى ترتبط بزيادة معدل النخر العظمي. أضاف كانالي وكيلي النوع IV لاحقًا.' },
      grades: [
        ['I', 'Nondisplaced', 'غير مزاح'],
        ['II', 'Subluxation or dislocation of the subtalar joint', 'خلع جزئي أو خلع في المفصل تحت الكاحلي'],
        ['III', 'Dislocation of both the tibiotalar and subtalar joints', 'خلع في المفصلين الظنبوبي الكاحلي وتحت الكاحلي معًا'],
        ['IV', 'Also dislocation of the talonavicular joint (Canale and Kelly)', 'مع خلع في المفصل الكاحلي الزورقي (كانالي وكيلي)']
      ],
      verify: V(2, 'Types I to III agree between the source already listed and Radiopaedia (Talar neck fracture). Type IV (Canale and Kelly) is from the listed source only. Radiopaedia notes most talar neck fractures cannot be classified by Hawkins and many are really body fractures extending into the neck.', 'الأنواع I إلى III متفقة بين المصدر المدرج وRadiopaedia. النوع IV (Canale وKelly) من المصدر المدرج فقط. يشير Radiopaedia إلى أن معظم كسور عنق الاستالة لا تُصنف بـ Hawkins وأن كثيرًا منها كسور جسم تمتد إلى العنق.'),
      sources: [
        { t: 'Current Concepts in Talar Neck Fracture Management (Hawkins classification section)', u: PMC('PMC6105488') },
        { t: 'Radiopaedia: Talar neck fracture', u: 'https://radiopaedia.org/articles/talar-neck-fracture' }
      ]
    },
    {
      id: 'sanders', region: 'ankle',
      name: { en: 'Sanders classification (calcaneal fracture)', ar: 'تصنيف ساندرز (كسر عظم العقب)' },
      note: { en: 'CT-based, uses the number of articular fragments of the posterior facet. Subtype letters A, B, C give the position of the primary fracture line.',
              ar: 'يعتمد على الأشعة المقطعية وعدد القطع المفصلية في الوجه الخلفي. الحروف A و B و C تحدد موضع خط الكسر الرئيسي.' },
      grades: [
        ['I', 'All minimally displaced (2 mm or less) articular fractures, regardless of fracture lines', 'كل الكسور المفصلية ذات الإزاحة الدنيا (٢ ملم أو أقل) مهما كان عدد خطوط الكسر'],
        ['II', 'Displaced two-part fracture of the posterior facet (IIA, IIB, IIC by line position)', 'كسر مزاح من قطعتين في الوجه الخلفي (IIA وIIB وIIC حسب موضع الخط)'],
        ['III', 'Three-part fracture of the posterior facet, often with central depression (IIIAB, IIIAC, IIIBC)', 'كسر من ثلاث قطع في الوجه الخلفي، غالبًا مع انخساف مركزي (IIIAB وIIIAC وIIIBC)'],
        ['IV', 'Three or more primary fracture lines, four or more articular fragments, severe comminution', 'ثلاثة خطوط كسر رئيسية أو أكثر وأربع قطع مفصلية أو أكثر مع تفتت شديد']
      ],
      verify: V(2, 'Types I to IV agree between the source already listed and Radiopaedia (Sanders CT classification), including the IIA/IIB/IIC and IIIAB/IIIAC/IIIBC subtypes.', 'الأنواع I إلى IV وأنواعها الفرعية متفقة بين المصدر المدرج وRadiopaedia.'),
      sources: [
        { t: 'Sanders Classification of Intraarticular Fractures of the Calcaneus. ' + CIB, u: PMC('PMC6370083') },
        { t: 'Radiopaedia: Sanders CT classification of calcaneal fractures', u: 'https://radiopaedia.org/articles/sanders-ct-classification-of-calcaneal-fractures' }
      ]
    },
    {
      id: 'mason', region: 'upper',
      name: { en: 'Mason classification (radial head fracture)', ar: 'تصنيف ماسون (كسر رأس الكعبرة)' },
      note: { en: 'Original description by Mason, 1954. Interobserver agreement is moderate.',
              ar: 'الوصف الأصلي لماسون عام ١٩٥٤. الاتفاق بين الأطباء متوسط.' },
      grades: [
        ['1', 'Fissure or marginal fracture without displacement', 'شرخ أو كسر حافي دون إزاحة'],
        ['2', 'Marginal sector fracture with displacement (segment impacted, depressed or tilted)', 'كسر قطاعي حافي مع إزاحة (القطعة منغرزة أو منخسفة أو مائلة)'],
        ['3', 'Comminuted fracture involving the whole radial head', 'كسر مفتت يشمل رأس الكعبرة كله']
      ],
      verify: V(2, 'Types 1 to 3 agree between the source already listed and Radiopaedia (Mason classification of radial head fractures). Radiopaedia also lists type IV (radial head fracture with elbow dislocation, Johnston), which is not shown here, and defines type II as displaced over 2 mm.', 'الأنواع 1 إلى 3 متفقة بين المصدر المدرج وRadiopaedia. يذكر Radiopaedia أيضًا النوع IV (مع خلع المرفق، Johnston) غير المعروض هنا، ويعرّف النوع II بإزاحة أكثر من ٢ مم.'),
      sources: [
        { t: 'Mason ML. Some observations on fractures of the head of the radius with a review of one hundred cases. Br J Surg 1954;42:123-132', u: PMC('PMC3348319') },
        { t: 'The Mason Classification of Radial Head Fractures. In Brief, Clin Orthop Relat Res', u: PMC('PMC3348319') },
        { t: 'Radiopaedia: Mason classification of radial head fractures', u: 'https://radiopaedia.org/articles/mason-classification-of-radial-head-fractures-1' }
      ]
    },
    {
      id: 'neer', region: 'upper',
      name: { en: 'Neer classification (proximal humerus fracture)', ar: 'تصنيف نير (كسر العضد العلوي)' },
      note: { en: 'Neer separates fracture patterns by the number of fragments, direction of displacement and involvement of the articular surface.',
              ar: 'يُذكر هنا تعريف القطعة فقط. يفرق نير بين أنماط الكسر حسب عدد القطع واتجاه الإزاحة وإصابة السطح المفصلي.' },
      grades: [
        ['Part', 'A part counts as a fragment only if displaced more than 1 cm or angulated more than 45 degrees', 'لا تُعد القطعة قطعة مستقلة إلا إذا أُزيحت أكثر من ١ سم أو زاويت أكثر من ٤٥ درجة']
,
        ['One-part', 'No part displaced (under 1 cm and under 45 degrees), whatever the number of fracture lines', 'لا قطعة مزاحة (أقل من ١ سم وأقل من ٤٥ درجة) مهما كان عدد خطوط الكسر'],
        ['Two-part', 'One part displaced (over 1 cm or over 45 degrees)', 'قطعة واحدة مزاحة (أكثر من ١ سم أو ٤٥ درجة)'],
        ['Three-part', 'Two parts displaced', 'قطعتان مزاحتان'],
        ['Four-part', 'Three parts displaced relative to the fourth', 'ثلاث قطع مزاحة بالنسبة إلى الرابعة'],
        ['The four parts', 'Greater tuberosity, lesser tuberosity, articular surface (head) and shaft', 'الحدبة الكبرى والحدبة الصغرى والسطح المفصلي (الرأس) والجسم']
      ],
      verify: V(2, 'Two sources agree on the part definition and the one- to four-part scheme: the original Neer paper citation shown below and StatPearls (Proximal humerus fracture, NBK470346). Fracture-dislocation and head-splitting variants of the full Neer scheme are not listed. StatPearls word the four-part line as "more than four parts" in one place, which looks like a typo; the standard meaning is used here.', 'مصدران متفقان على تعريف القطعة وتقسيم قطعة واحدة إلى أربع: ورقة نير الأصلية وStatPearls. لم تُدرج نسخ الكسر الخلعي وانشطار الرأس من تصنيف نير الكامل. يكتب StatPearls "أكثر من أربع قطع" في موضع، وهو على الأرجح خطأ مطبعي، وهنا المعنى المعتاد.'),
      sources: [
        { t: 'Neer CS. Displaced proximal humeral fractures. I. Classification and evaluation. J Bone Joint Surg Am 1970;52:1077-1089', u: PMC('PMC3261246') },
        { t: 'Proximal humeral fractures (review; states the fragment definition)', u: PMC('PMC3261246') },
        { t: 'StatPearls: Proximal humerus fracture (NBK470346)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK470346/' }
      ]
    },
    {
      id: 'lichtman', region: 'upper',
      name: { en: 'Lichtman classification (Kienbock disease)', ar: 'تصنيف ليختمان (داء كينبوك)' },
      note: { en: 'Radiographic stages of lunate osteonecrosis. Stage III was later divided into IIIA, IIIB and IIIC.',
              ar: 'مراحل إشعاعية لنخر العظم الهلالي. قُسمت المرحلة III لاحقًا إلى IIIA وIIIB وIIIC.' },
      grades: [
        ['I', 'Normal lunate architecture and density; may show a linear or compression fracture', 'بنية وكثافة طبيعية للعظم الهلالي؛ وقد يظهر كسر خطي أو انضغاطي'],
        ['II', 'Increased lunate density without change in shape, size or relation to other carpal bones', 'زيادة في كثافة العظم الهلالي دون تغير في الشكل أو الحجم أو العلاقة بعظام الرسغ الأخرى'],
        ['III', 'Lunate collapse with proximal migration of the capitate and carpal disruption', 'انهيار العظم الهلالي مع صعود العظم الرأسي وتفكك في بنية الرسغ'],
        ['IIIA', 'Collapse without fixed scaphoid rotation (radioscaphoid angle below 60 degrees)', 'انهيار دون دوران ثابت في العظم الزورقي (الزاوية الكعبرية الزورقية أقل من ٦٠ درجة)'],
        ['IIIB', 'Fixed scaphoid flexion (radioscaphoid angle above 60 degrees)', 'ثني ثابت في العظم الزورقي (الزاوية الكعبرية الزورقية أكبر من ٦٠ درجة)'],
        ['IIIC', 'Coronal fracture of the lunate', 'كسر إكليلي في العظم الهلالي'],
        ['IV', 'Pancarpal arthritis, including radiocarpal arthritis', 'التهاب مفصلي شامل للرسغ يشمل المفصل الكعبري الرسغي']
      ],
      verify: V(2, 'Stages I to IV agree in outline between the source already listed and Radiopaedia (Lichtman classification). They differ on stage I: Radiopaedia says normal radiograph with changes on MRI or bone scan, and adds stage 0 (prenecrotic). Check the stage I wording before relying on it.', 'المراحل I إلى IV متفقة في الإطار بين المصدر المدرج وRadiopaedia. يختلفان في المرحلة I: يذكر Radiopaedia أشعة طبيعية مع تغيرات في الرنين أو المسح العظمي، ويضيف المرحلة 0 (ما قبل النخر). راجع صياغة المرحلة I.'),
      sources: [
        { t: 'The Lichtman Classification for Kienbock Disease. In Brief, Clin Orthop Relat Res', u: PMC('PMC6554122') },
        { t: 'Radiopaedia: Lichtman classification of Kienbock disease', u: 'https://radiopaedia.org/articles/lichtman-classification-of-kienbock-disease' }
      ]
    },
    {
      id: 'gartland', region: 'paeds',
      name: { en: 'Gartland classification (supracondylar humerus fracture, extension type)', ar: 'تصنيف غارتلاند (كسر فوق اللقمة العضد، نوع البسط)' },
      note: { en: 'Table as modified by Wilkins and later authors. Higher displacement carries a higher risk of nerve or vascular injury.',
              ar: 'الجدول كما عدله ويلكنز ومن بعده. كلما زادت الإزاحة زاد خطر إصابة الأعصاب أو الأوعية.' },
      grades: [
        ['I', 'Minimal displacement; fat pad elevation on radiograph', 'إزاحة دنيا؛ ارتفاع في وسادة الدهن على الأشعة'],
        ['II', 'Anterior humeral line anterior to the capitellum; posterior cortical hinge intact', 'الخط الأمامي للعضد أمام الرأسية؛ المفصلة القشرية الخلفية سليمة'],
        ['III', 'Displaced; no cortical contact', 'إزاحة كاملة؛ لا اتصال قشري'],
        ['IV', 'Unstable in both flexion and extension (periosteal hinge not intact), seen under anaesthesia', 'غير ثابت في الثني والبسط (المفصلة السمحاقية غير سليمة)، يظهر أثناء التخدير']
      ],
      verify: V(2, 'Two sources agree on types I to IV: the source already listed and Radiopaedia (Gartland classification of supracondylar humeral fractures). Type IV is the later Wilkins addition, found under anaesthesia. StatPearls (NBK560933) confirms the modified Gartland scheme.', 'مصدران متفقان على الأنواع I إلى IV: المصدر الأصلي وRadiopaedia. النوع IV إضافة لاحقة (Wilkins) يُكتشف تحت التخدير. يؤكد StatPearls التصنيف المعدّل.'),
      sources: [
        { t: 'The Gartland Classification of Supracondylar Humerus Fractures. ' + CIB, u: PMC('PMC4294919') },
        { t: 'Radiopaedia: Gartland classification of supracondylar humeral fractures', u: 'https://radiopaedia.org/articles/gartland-classification-of-supracondylar-humeral-fractures' },
        { t: 'StatPearls: Pediatric supracondylar humerus fractures (NBK560933)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK560933/' }
      ]
    },
    {
      id: 'salterharris', region: 'paeds',
      name: { en: 'Salter-Harris classification (physeal fracture)', ar: 'تصنيف سالتر وهاريس (كسر صفيحة النمو)' },
      note: { en: 'Type II is the most common (74 percent of physeal fractures in the source). Types III and IV involve the joint surface.',
              ar: 'النوع II هو الأكثر شيوعًا (٧٤٪ من كسور صفيحة النمو في المصدر). النوعان III وIV يشملان السطح المفصلي.' },
      grades: [
        ['I', 'Fracture through the physis, separating epiphysis from metaphysis', 'كسر عبر صفيحة النمو يفصل المشاش عن الكردوس'],
        ['II', 'Through the physis then exits the metaphysis (Thurston-Holland fragment)', 'عبر صفيحة النمو ثم يخرج من الكردوس (قطعة ثورستون هولاند)'],
        ['III', 'Through the physis then exits the epiphysis (intra-articular)', 'عبر صفيحة النمو ثم يخرج من المشاش (داخل المفصل)'],
        ['IV', 'Crosses the physis, through epiphysis and metaphysis', 'يعبر صفيحة النمو عبر المشاش والكردوس'],
        ['V', 'Crush injury of the physis', 'سحق في صفيحة النمو']
      ],
      verify: V(2, 'Types I to IV agree between the source already listed and Radiopaedia (Salter-Harris classification). Type V (crush) is in the listed source.', 'الأنواع I إلى IV متفقة بين المصدر المدرج وRadiopaedia. النوع V (السحق) مذكور في المصدر المدرج.'),
      sources: [
        { t: 'Classifications In Brief: Salter-Harris Classification of Pediatric Physeal Fractures. Clin Orthop Relat Res 2016', u: PMC('PMC5052189') },
        { t: 'Radiopaedia: Salter-Harris classification', u: 'https://radiopaedia.org/articles/salter-harris-classification' }
      ]
    },
    {
      id: 'youngburgess', region: 'pelvis',
      name: { en: 'Young-Burgess classification (pelvic ring injury): overview', ar: 'تصنيف يونغ وبرغس (إصابات الحلقة الحوضية): نظرة عامة' },
      note: { en: 'Mechanism-based, from the AP pelvis. Only the patterns and the APC I and II definitions verified in the source are listed. Unstressed films can under-represent instability.',
              ar: 'يعتمد على آلية الإصابة من أشعة الحوض الأمامية الخلفية. يُذكر فقط الأنماط وتعريف APC I وII الموثق في المصدر. الأشعة دون إجهاد قد تقلل من تقدير عدم الثبات.' },
      grades: [
        ['APC', 'Anteroposterior compression', 'ضغط أمامي خلفي'],
        ['LC', 'Lateral compression', 'ضغط جانبي'],
        ['VS', 'Vertical shear', 'قص رأسي'],
        ['Combined', 'Combination of the patterns above (most often LC with APC or VS)', 'مزيج من الأنماط السابقة (غالبًا LC مع APC أو VS)'],
        ['APC I', 'Symphysis widening under 2.5 cm; no posterior instability', 'اتساع الارتفاق أقل من ٢٫٥ سم؛ لا عدم ثبات خلفي'],
        ['APC II', 'Symphysis widening with posterior instability from disruption of the anterior sacroiliac complex', 'اتساع الارتفاق مع عدم ثبات خلفي نتيجة تمزق المركب العجزي الحرقفي الأمامي']
      ],
      verify: V(2, 'Patterns and APC I and II agree between the source already listed and Radiopaedia (Young and Burgess classification). Radiopaedia also describes APC III and LC I to III, which are not itemised here.', 'الأنماط وAPC I وII متفقة بين المصدر المدرج وRadiopaedia. يصف Radiopaedia أيضًا APC III وLC I إلى III غير المفصلة هنا.'),
      sources: [
        { t: 'Young and Burgess Classification of Pelvic Ring Injuries. ' + CIB, u: PMC('PMC4079881') },
        { t: 'Radiopaedia: Young and Burgess classification of pelvic ring fractures', u: 'https://radiopaedia.org/articles/young-and-burgess-classification-of-pelvic-ring-fractures' }
      ]
    },
    {
      id: 'robinson', region: 'upper',
      name: { en: 'Robinson classification (clavicle fracture)', ar: 'تصنيف روبنسون (كسر الترقوة)' },
      note: { en: 'Based on 1000 adult clavicle fractures. Type depends on the site; subgroup A or B depends on displacement (B means complete translation of the main fragments).', ar: 'مبني على ١٠٠٠ كسر ترقوة عند البالغين. النوع يحدده الموضع؛ والمجموعة A أو B تحددها الإزاحة (B تعني انزياحًا كاملًا للقطع الرئيسية).' },
      grades: [
        ['1', 'Medial fifth of the clavicle (medial to a vertical line through the centre of the first rib). 1A undisplaced, 1B displaced; each can be extra-articular (1) or intra-articular (2), for example 1A1 and 1B2', 'الخُمس الإنسي من الترقوة (إنسي خط رأسي عبر مركز الضلع الأول). 1A غير مزاح و1B مزاح؛ وكل منهما إما خارج المفصل (1) أو داخله (2)، مثل 1A1 و1B2'],
        ['2', 'Intermediate three-fifths (diaphysis). 2A undisplaced (2A1 straight, 2A2 angulated, bone ends still in contact). 2B displaced (2B1 simple or wedge comminuted, 2B2 segmental: isolated or comminuted)', 'الأخماس الثلاثة الوسطى (الجسم). 2A غير مزاح (2A1 مستقيم، 2A2 مزاوي مع بقاء التماس بين الطرفين). 2B مزاح (2B1 بسيط أو بإسفين مفتت، 2B2 مقطعي: منفرد أو مفتت)'],
        ['3', 'Lateral fifth (lateral to a vertical line through the base of the coracoid). 3A undisplaced, 3B displaced; extra-articular or intra-articular subtypes as for type 1', 'الخُمس الوحشي (وحشي خط رأسي عبر قاعدة الناتئ الغرابي). 3A غير مزاح و3B مزاح؛ أنواع فرعية خارج المفصل أو داخله كما في النوع 1']
      ],
      verify: V(2, 'Two sources agree: the original paper (Robinson, J Bone Joint Surg Br 1998;80:476, abstract and results text) and Radiopaedia. Type 3 subtypes follow the same pattern as type 1 in the sources read; the sub-subtype detail for type 3 was not read in full.', 'مصدران متفقان: الورقة الأصلية (Robinson, JBJS Br 1998) وRadiopaedia. الأنواع الفرعية للنوع 3 تتبع نمط النوع 1 في المصادر المقروءة، ولم تُقرأ تفاصيلها كاملة.'),
      sources: [
        { t: 'Robinson CM. Fractures of the clavicle in the adult: epidemiology and classification. J Bone Joint Surg Br 1998;80-B:476-484', u: 'https://doi.org/10.1302/0301-620x.80b3.8079' },
        { t: 'Radiopaedia: Robinson classification of clavicle fractures', u: 'https://radiopaedia.org/articles/robinson-classification-of-clavicle-fractures' }
      ]
    },
    {
      id: 'mayo', region: 'upper',
      name: { en: 'Mayo classification (olecranon fracture)', ar: 'تصنيف مايو (كسر الزج)' },
      note: { en: 'Based on displacement, stability of the ulnohumeral joint and comminution. Reproducibility between observers is reported as poor.', ar: 'يعتمد على الإزاحة وثبات المفصل العضدي الزندي والتفتت. الاتفاق بين الأطباء ضعيف حسب الدراسات.' },
      grades: [
        ['I', 'Undisplaced', 'غير مزاح'],
        ['II', 'Displaced, ulnohumeral joint stable (collateral ligaments intact)', 'مزاح، المفصل العضدي الزندي ثابت (الأربطة الجانبية سليمة)'],
        ['III', 'Displaced, ulnohumeral joint unstable (torn collateral ligaments)', 'مزاح، المفصل العضدي الزندي غير ثابت (تمزق الأربطة الجانبية)'],
        ['A / B', 'Subtype for each type: A non-comminuted, B comminuted', 'النوع الفرعي لكل نوع: A غير مفتت، B مفتت']
      ],
      verify: V(2, 'Two sources agree: Classifications in Brief (Clin Orthop Relat Res 2019, PMC6437371) and Cambridge Orthopaedics EasyTrauma. Originally Cabanela and Morrey 1993.', 'مصدران متفقان: Classifications in Brief (CORR 2019) وCambridge Orthopaedics. الأصل Cabanela وMorrey 1993.'),
      sources: [
        { t: 'Classifications in Brief: Mayo Classification of Olecranon Fractures. Clin Orthop Relat Res 2019;477:908-910', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6437371/' },
        { t: 'Cambridge Orthopaedics: Olecranon fracture classification', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/elbow/olecranon.htm' }
      ]
    },
    {
      id: 'bado', region: 'upper',
      name: { en: 'Bado classification (Monteggia fracture-dislocation)', ar: 'تصنيف بادو (كسر مونتيجيا الخلعي)' },
      note: { en: 'Monteggia injury: ulnar fracture with dislocation of the radial head. The direction of the radial head dislocation matches the direction the ulnar fracture apex points.', ar: 'إصابة مونتيجيا: كسر الزند مع خلع رأس الكعبرة. اتجاه خلع رأس الكعبرة يوافق اتجاه رأس كسر الزند.' },
      grades: [
        ['I', 'Anterior dislocation of the radial head with fracture of the ulnar diaphysis, angulated anteriorly. Most common type in children', 'خلع أمامي لرأس الكعبرة مع كسر جسم الزند بزاوية أمامية. الأشيع عند الأطفال'],
        ['II', 'Posterior or posterolateral dislocation of the radial head with fracture of the ulnar diaphysis, angulated posteriorly. Most common type in adults', 'خلع خلفي أو خلفي وحشي لرأس الكعبرة مع كسر جسم الزند بزاوية خلفية. الأشيع عند البالغين'],
        ['III', 'Lateral or anterolateral dislocation of the radial head with fracture of the ulnar metaphysis', 'خلع وحشي أو أمامي وحشي لرأس الكعبرة مع كسر مشاش الزند'],
        ['IV', 'Anterior dislocation of the radial head with fractures of the proximal third of the radius and ulna at the same level', 'خلع أمامي لرأس الكعبرة مع كسر الثلث العلوي للكعبرة والزند في المستوى نفسه']
      ],
      verify: V(3, 'Three sources agree on the four types: Cambridge Orthopaedics EasyTrauma, Radiopaedia and the NSW Emergency Care Institute. Original: Bado 1967. The frequency remarks (children, adults) are from NSW ECI and Radiopaedia.', 'ثلاثة مصادر تتفق على الأنواع الأربعة: Cambridge Orthopaedics وRadiopaedia وNSW Emergency Care Institute. الأصل: Bado 1967. ملاحظات التكرار (أطفال، بالغون) من NSW وRadiopaedia.'),
      sources: [
        { t: 'Cambridge Orthopaedics: Monteggia fractures', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/forearm/monteggia.htm' },
        { t: 'Radiopaedia: Bado classification of Monteggia fracture-dislocations', u: 'https://radiopaedia.org/articles/bado-classification-of-monteggia-fracture-dislocations-1' },
        { t: 'NSW Emergency Care Institute: Monteggia fracture-dislocation', u: 'https://aci.health.nsw.gov.au/networks/eci/clinical/tools/monteggia-fracture-dislocation' }
      ]
    },
    {
      id: 'winquist', region: 'hip',
      name: { en: 'Winquist and Hansen classification (femoral shaft fracture)', ar: 'تصنيف وينكويست وهانسن (كسر جسم عظمة الفخذ)' },
      note: { en: 'Grades comminution of the femoral shaft. The sources quote the cut-offs differently (see verification), so treat the percentages as approximate.', ar: 'يصنف تفتت جسم الفخذ. المصادر تذكر الحدود بصيغ مختلفة (انظر التحقق)، فاعتبر النسب تقريبية.' },
      grades: [
        ['0', 'No comminution (Radiopaedia lists this as an extra grade)', 'لا تفتت (يذكرها Radiopaedia كدرجة إضافية)'],
        ['I', 'Minimal or no comminution; small butterfly fragment', 'تفتت قليل أو معدوم؛ قطعة فراشة صغيرة'],
        ['II', 'Comminution under about half of the circumference; butterfly fragment up to 50% of the bone width', 'تفتت أقل من نصف المحيط تقريبًا؛ قطعة فراشة حتى ٥٠٪ من عرض العظم'],
        ['III', 'Comminution of 50 to 100% of the circumference; large butterfly fragment over 50% of the width', 'تفتت ٥٠ إلى ١٠٠٪ من المحيط؛ قطعة فراشة كبيرة أكثر من ٥٠٪ من العرض'],
        ['IV', 'Severe segmental comminution with no cortical contact between the main fragments', 'تفتت مقطعي شديد دون تماس قشري بين القطع الرئيسية']
      ],
      verify: V(2, 'Two sources agree on the four grades: Radiopaedia and a PMC cohort paper (PMC4151415). They word grade I and II differently (Radiopaedia: butterfly under 25% and up to 50% of width; the paper: under 50% of circumference), so the percentages are approximate. Originals: Winquist and Hansen 1980; Winquist, Hansen and Clawson, J Bone Joint Surg Am 1984;66:529. The original papers were not opened. The "no cortical contact" wording for grade IV is a paraphrase of segmental comminution.', 'مصدران متفقان على الدرجات الأربع: Radiopaedia وورقة PMC. يصيغان الدرجتين I وII بشكل مختلف (Radiopaedia: فراشة أقل من ٢٥٪ وحتى ٥٠٪ من العرض؛ الورقة: أقل من ٥٠٪ من المحيط) فالنسب تقريبية. الأصل: Winquist وHansen 1980 وWinquist وآخرون JBJS Am 1984. لم تُفتح الأوراق الأصلية.'),
      sources: [
        { t: 'Radiopaedia: Winquist and Hansen classification of femoral shaft fractures', u: 'https://radiopaedia.org/articles/winquist-and-hansen-classification-of-femoral-shaft-fractures' },
        { t: 'Injuries associated with femoral shaft fractures (cohort using the Winquist grades), PMC4151415', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4151415/' },
        { t: 'Winquist RA, Hansen ST. Comminuted fractures of the femoral shaft treated by intramedullary nailing. Orthop Clin North Am 1980;11:633-648', u: 'https://pubmed.ncbi.nlm.nih.gov/7413179/' }
      ]
    },
    {
      id: 'andersondalonzo', region: 'spine',
      name: { en: "Anderson and D'Alonzo classification (odontoid fracture)", ar: 'تصنيف أندرسون ودالونزو (كسر الناتئ السني)' },
      note: { en: 'Based on the level of the fracture line. Type II is the most common and the most prone to nonunion.', ar: 'يعتمد على مستوى خط الكسر. النوع II هو الأشيع والأكثر عرضة لعدم الالتئام.' },
      grades: [
        ['I', 'Oblique fracture through the upper part of the odontoid process (probable alar ligament avulsion). Rare, usually stable', 'كسر مائل عبر الجزء العلوي من الناتئ السني (يُرجح قلع الرباط الجناحي). نادر وغالبًا ثابت'],
        ['II', 'Fracture at the junction of the odontoid process and the body of C2 (base or neck). Unstable, high risk of nonunion', 'كسر عند التقاء الناتئ السني بجسم C2 (القاعدة أو العنق). غير ثابت ويرتفع خطر عدم الالتئام'],
        ['III', 'Fracture extending into the body of C2 (and into the lateral masses). Larger fracture surface, best healing', 'كسر يمتد إلى جسم C2 (وإلى الكتل الجانبية). سطح كسر أكبر وأفضل التئام'],
        ['IIA (Hadley)', 'Subclassification: type II with comminution at the base; higher nonunion risk non-operatively', 'تقسيم فرعي: النوع II مع تفتت عند القاعدة؛ خطر أعلى لعدم الالتئام دون جراحة']
      ],
      verify: V(3, 'Three sources agree on types I to III: the original paper (Anderson and D\u2019Alonzo, J Bone Joint Surg Am 1974;56:1663), Radiopaedia and StatPearls (NBK441956). The IIA subtype is from Radiopaedia (Hadley) and StatPearls mentions a IIA variant too. The Grauer subclassification is not included.', 'ثلاثة مصادر تتفق على الأنواع I إلى III: الورقة الأصلية (Anderson وD\u2019Alonzo JBJS Am 1974) وRadiopaedia وStatPearls. النوع الفرعي IIA من Radiopaedia (Hadley) ويذكر StatPearls نوعًا IIA أيضًا. تقسيم Grauer غير مضمن.'),
      sources: [
        { t: "Anderson LD, D'Alonzo RT. Fractures of the odontoid process of the axis. J Bone Joint Surg Am 1974;56:1663-1674", u: 'https://cdn-links.lww.com/permalink/jbjs/a/jbjs_2017_02_12_anderson_2081_sdc1.pdf' },
        { t: "Radiopaedia: Anderson and D'Alonzo classification of odontoid process fracture", u: 'https://radiopaedia.org/articles/anderson-and-dalonzo-classification-of-odontoid-process-fracture' },
        { t: 'StatPearls: Odontoid fractures (NBK441956)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK441956/' }
      ]
    },
    {
      id: 'levine', region: 'spine',
      name: { en: 'Levine and Edwards classification (hangman fracture of C2)', ar: 'تصنيف ليفين وإدواردز (كسر الجلاد في C2)' },
      note: { en: 'Modified from Effendi. Based on translation and angulation of C2 on C3. Does not apply to children.', ar: 'معدل عن تصنيف إيفندي. يعتمد على إزاحة وزاوية C2 على C3. لا ينطبق على الأطفال.' },
      grades: [
        ['I', 'Minimal displacement: translation 3 mm or less, no angulation; C2/3 disc intact. Stable', 'إزاحة بسيطة: انزياح ٣ مم أو أقل دون زاوية؛ القرص C2/3 سليم. ثابت'],
        ['II', 'Translation over 3 mm with angulation up to about 10 degrees; C2/3 disc and posterior longitudinal ligament disrupted. Unstable', 'انزياح أكثر من ٣ مم مع زاوية حتى نحو ١٠ درجات؛ تمزق القرص C2/3 والرباط الطولاني الخلفي. غير ثابت'],
        ['IIA', 'Little or no translation but marked angulation (over about 10 degrees); horizontal or oblique fracture line; anterior longitudinal ligament intact. Avoid traction', 'انزياح قليل أو معدوم مع زاوية واضحة (أكثر من نحو ١٠ درجات)؛ خط كسر أفقي أو مائل؛ الرباط الطولاني الأمامي سليم. تُتجنب الجرّة'],
        ['III', 'Type II injury with uni- or bilateral C2/3 facet dislocation. Rare, surgical', 'إصابة من النوع II مع خلع مفصلي C2/3 في جانب أو جانبين. نادر وجراحي']
      ],
      verify: V(2, 'Two sources agree on the types: Radiopaedia and StatPearls (Hangman fractures, NBK519496). Angulation cut-off is quoted as 10 degrees by Radiopaedia and as 11 degrees by StatPearls, so shown as about 10. Originals: Effendi 1981; Levine and Edwards, J Bone Joint Surg Am 1985;67:217. Originals not opened.', 'مصدران متفقان على الأنواع: Radiopaedia وStatPearls. حد الزاوية ١٠ درجات عند Radiopaedia و١١ عند StatPearls، لذا يظهر "نحو ١٠". الأصل: Effendi 1981 وLevine وEdwards JBJS Am 1985. لم تُفتح الأوراق الأصلية.'),
      sources: [
        { t: 'Radiopaedia: Levine and Edwards classification of hangman (C2) fractures', u: 'https://radiopaedia.org/articles/levine-and-edwards-classification-of-hangman-c2-fractures' },
        { t: "StatPearls: Hangman's fractures (NBK519496)", u: 'https://www.ncbi.nlm.nih.gov/books/NBK519496/' }
      ]
    },
    {
      id: 'denis', region: 'spine',
      name: { en: 'Denis classification (thoracolumbar injuries) and three-column spine', ar: 'تصنيف دينيس (إصابات الصدري القطني) والعمود الثلاثي' },
      note: { en: 'Columns: anterior (ALL, anterior two-thirds of body and annulus), middle (posterior third of body and annulus, posterior wall, PLL), posterior (everything behind the PLL, including the posterior ligamentous complex). Middle column involvement was considered the sign of instability.', ar: 'الأعمدة: الأمامي (الرباط الطولاني الأمامي وثلثا الجسم الأماميان)، الأوسط (الثلث الخلفي للجسم والقرص والجدار الخلفي والرباط الطولاني الخلفي)، الخلفي (كل ما خلف الرباط الطولاني الخلفي). اعتُبر إصابة العمود الأوسط علامة عدم الثبات.' },
      grades: [
        ['1 Compression', 'Failure of the anterior column in compression; middle column intact', 'فشل العمود الأمامي بالانضغاط؛ العمود الأوسط سليم'],
        ['2 Burst', 'Anterior and middle columns fail under axial compression; posterior column may be involved', 'فشل العمودين الأمامي والأوسط بالضغط المحوري؛ قد يتأثر الخلفي'],
        ['3 Flexion-distraction (seat-belt type)', 'Middle and posterior columns fail in tension; anterior column may fail in compression, the anterior ligament acts as the hinge', 'فشل الأوسط والخلفي بالشد؛ قد ينضغط الأمامي ويعمل الرباط الأمامي كمفصل'],
        ['4 Fracture-dislocation', 'All three columns fail; shear, rotation, compression or tension mechanisms', 'فشل الأعمدة الثلاثة؛ آليات قص أو دوران أو ضغط أو شد']
      ],
      verify: V(2, 'The four types and column anatomy agree across three independent sources: StatPearls (NBK544310), Shetty et al. (International Journal of Spine 2016 review of thoracolumbar classifications) and Patel et al. (University of Pennsylvania Orthopaedic Journal 2002). The 1983 original paper abstract (Spine 1983;8:817-831, 412 injuries) confirms the three-column concept. One framing nuance: StatPearls and the IJS review describe flexion-distraction as middle and posterior columns failing in tension with the anterior column possibly intact as a hinge, while the UPOJ review groups flexion-distraction and fracture-dislocation together as three-column injuries, adding that significant translation separates a fracture-dislocation from a flexion-distraction injury; the StatPearls/IJS wording is shown. Radiopaedia (rID-15488) agrees on the column anatomy and on instability when two contiguous columns fail, and notes the system is now historical, superseded by AO Spine and TLICS. Subtypes of burst and flexion-distraction are not listed.', 'الأنواع الأربعة وتشريح الأعمدة متفقة عبر ثلاثة مصادر مستقلة: StatPearls، ومراجعة Shetty وآخرين (International Journal of Spine 2016)، ومراجعة Patel وآخرين (University of Pennsylvania Orthopaedic Journal 2002). ويؤكد ملخص الورقة الأصلية لعام 1983 (412 إصابة) مفهوم العمود الثلاثي. فارق صياغة واحد: تصف StatPearls ومراجعة IJS كسر الانثناء-التشتت بفشل العمودين الأوسط والخلفي بالشد مع بقاء الأمامي مفصلًا محتملًا، بينما تجمع مراجعة UPOJ الانثناء-التشتت والكسر-الخلع معًا كإصابات ثلاثية الأعمدة مع ملاحظة أن الانزياح الواضح يفرّق الكسر-الخلع؛ والمعروض صياغة StatPearls/IJS. يتفق Radiopaedia على تشريح الأعمدة وعلى عدم الثبات عند فشل عمودين متجاورين، ويذكر أن النظام أصبح تاريخيًا وقد حلّ محله AO Spine وTLICS. الأنواع الفرعية غير مدرجة.'),
      sources: [
        { t: 'StatPearls: Denis classification (NBK544310)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK544310/' },
        { t: 'Denis F. The three column spine and its significance in the classification of acute thoracolumbar spinal injuries. Spine 1983;8:817-831 (abstract)', u: 'https://pubmed.ncbi.nlm.nih.gov/6670016/' },
        { t: 'Shetty A et al. Thoracolumbar fractures: classification and clinical relevance. International Journal of Spine 2016', u: 'https://ijsonline.co.in/thoracolumbar-fractures-classification-and-clinical-relevance/' },
        { t: 'Patel CK et al. Evaluation and treatment of thoracolumbar junction trauma. U Penn Orthop J 2002;15:7-12', u: 'https://www.upoj.org/wp-content/uploads/v15/v15_05.pdf' },
        { t: 'Radiopaedia: Three column concept of spinal fractures (rID 15488)', u: 'https://radiopaedia.org/articles/three-column-concept-of-spinal-fractures' }
      ]
    },
    {
      id: 'frykman', region: 'upper',
      name: { en: 'Frykman classification (distal radius fracture)', ar: 'تصنيف فريكمان (كسر الكعبرة السفلي)' },
      note: { en: 'Based on the AP view: which joint surfaces are involved and whether the ulnar styloid is fractured. Even numbers add an ulnar styloid fracture to the odd number before.', ar: 'يعتمد على الصورة الأمامية الخلفية: أي الأسطح المفصلية مصابة وهل كُسر الناتئ الإبري الزندي. الأرقام الزوجية تضيف كسر الناتئ الإبري الزندي إلى الرقم الفردي السابق.' },
      grades: [
        ['I', 'Extra-articular transverse metaphyseal fracture (includes Colles and Smith patterns)', 'كسر مشاشي مستعرض خارج المفصل (يشمل نمطي كوليس وسميث)'],
        ['II', 'Type I plus ulnar styloid fracture', 'النوع I مع كسر الناتئ الإبري الزندي'],
        ['III', 'Involves the radiocarpal joint (includes Barton and chauffeur patterns)', 'يصيب المفصل الكعبري الرسغي (يشمل نمطي بارتون والسائق)'],
        ['IV', 'Type III plus ulnar styloid fracture', 'النوع III مع كسر الناتئ الإبري الزندي'],
        ['V', 'Involves the distal radioulnar joint', 'يصيب المفصل الكعبري الزندي السفلي'],
        ['VI', 'Type V plus ulnar styloid fracture', 'النوع V مع كسر الناتئ الإبري الزندي'],
        ['VII', 'Involves both radiocarpal and distal radioulnar joints', 'يصيب المفصلين الكعبري الرسغي والكعبري الزندي السفلي'],
        ['VIII', 'Type VII plus ulnar styloid fracture', 'النوع VII مع كسر الناتئ الإبري الزندي']
      ],
      verify: V(2, 'Types I to VIII agree between the source already listed and Radiopaedia (Frykman classification of distal radial fractures). Even numbers add an ulnar styloid fracture.', 'الأنواع I إلى VIII متفقة بين المصدر المدرج وRadiopaedia. الأرقام الزوجية تضيف كسر الناتئ الإبري الزندي.'),
      sources: [
        { t: 'Radiopaedia: Frykman classification of distal radial fractures', u: 'https://radiopaedia.org/articles/frykman-classification-of-distal-radial-fractures' },
        { t: 'Eaton Hand: Frykman classification (not yet read in full)', u: 'https://www.eatonhand.com/clf/clf447.htm' },
        { t: 'Radiopaedia: Frykman classification of distal radial fractures', u: 'https://radiopaedia.org/articles/frykman-classification-of-distal-radial-fractures' }
      ]
    },
    {
      id: 'herbert', region: 'upper',
      name: { en: 'Herbert and Fisher classification (scaphoid fracture)', ar: 'تصنيف هربرت وفيشر (كسر الزورقي)' },
      note: { en: 'Describes acute fractures as stable (A) or unstable (B), then delayed union and nonunion.', ar: 'يصف الكسور الحادة كثابتة (A) أو غير ثابتة (B) ثم تأخر الالتئام وعدم الالتئام.' },
      grades: [
        ['A1', 'Acute stable: fracture of the tubercle', 'حاد ثابت: كسر الحدبة'],
        ['A2', 'Acute stable: undisplaced waist fracture', 'حاد ثابت: كسر الخصر غير مزاح'],
        ['B1', 'Acute unstable: oblique fracture of the distal third', 'حاد غير ثابت: كسر مائل في الثلث البعيد'],
        ['B2', 'Acute unstable: displaced or unstable waist fracture', 'حاد غير ثابت: كسر الخصر مزاح أو غير ثابت'],
        ['B3', 'Acute unstable: proximal pole fracture', 'حاد غير ثابت: كسر القطب القريب'],
        ['B4', 'Acute unstable: fracture-dislocation of the carpus', 'حاد غير ثابت: كسر مع خلع في الرسغ'],
        ['B5', 'Acute unstable: comminuted fracture', 'حاد غير ثابت: كسر مفتت'],
        ['C', 'Delayed union', 'تأخر الالتئام'],
        ['D1 / D2', 'Nonunion: fibrous (D1) or sclerotic, pseudoarthrosis (D2)', 'عدم التئام: ليفي (D1) أو متصلب وفصال كاذب (D2)']
      ],
      verify: V(2, 'Types A to D and subtypes A1, A2, B1 to B5, C, D1 and D2 agree between the source already listed and Radiopaedia (Herbert classification of scaphoid fractures).', 'الأنواع A إلى D وأنواعها الفرعية متفقة بين المصدر المدرج وRadiopaedia.'),
      sources: [
        { t: 'Radiopaedia: Herbert classification of scaphoid fractures', u: 'https://radiopaedia.org/articles/herbert-classification-of-scaphoid-fractures' },
        { t: 'Herbert TJ, Fisher WE. Management of the fractured scaphoid using a new bone screw. J Bone Joint Surg Br 1984;66:114-123', u: 'https://doi.org/10.1302/0301-620x.66b1.6693468' },
        { t: 'Treatment of scaphoid fractures and nonunions (review, PMC4405116): confirms A versus B only', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4405116/' },
        { t: 'Radiopaedia: Herbert classification of scaphoid fractures', u: 'https://radiopaedia.org/articles/herbert-classification-of-scaphoid-fractures' }
      ]
    },
    {
      id: 'ruedi', region: 'leg',
      name: { en: 'Ruedi and Allgower classification (tibial pilon fracture)', ar: 'تصنيف روديه وألغور (كسر بيلون الظنبوب)' },
      note: { en: 'Three types by articular displacement and comminution.', ar: 'ثلاثة أنواع حسب إزاحة السطح المفصلي والتفتت.' },
      grades: [
        ['I', 'Cleavage fracture of the distal tibial articular surface without displacement (a later study used over 2 mm of incongruity or over 10 degrees malreduction as displaced)', 'كسر شقي في السطح المفصلي السفلي للظنبوب دون إزاحة (دراسة لاحقة اعتبرت أكثر من ٢ مم أو ١٠ درجات سوء رد إزاحة)'],
        ['II', 'Articular fracture with displacement, without comminution', 'كسر مفصلي مع إزاحة دون تفتت'],
        ['III', 'Articular fracture with marked comminution and metaphyseal impaction', 'كسر مفصلي مع تفتت واضح وانضغاط في المشاش']
      ],
      verify: V(2, 'Types I to III agree between the source already listed, orthofracs (Tibial plafond fractures) and the University of Washington radiology reference. Original: Ruedi and Allgower, Clin Orthop Relat Res 1979.', 'الأنواع I إلى III متفقة بين المصدر المدرج وorthofracs ومرجع جامعة واشنطن. الأصل: Ruedi وAllgower 1979.'),
      sources: [
        { t: 'Classifications in Brief: Ruedi-Allgower classification of tibial plafond fractures. Clin Orthop Relat Res 2017;475:1923-1928', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5449320/' },
        { t: 'orthofracs: Tibial plafond fractures', u: 'https://www.orthofracs.com/adult-fractures/principles/classifications/tibial-plafond-fractures/' },
        { t: 'University of Washington radiology: Ruedi and Allgower classification', u: 'https://sites.uw.edu/eradsite/trauma-radiology-reference-resource/11-lower-extremity/ruedi-and-allgower-classification-of-pilon-fractures/' }
      ]
    },
    {
      id: 'weber', region: 'ankle',
      name: { en: 'Weber (Danis-Weber) classification (ankle fracture)', ar: 'تصنيف ويبر (دانيس ويبر) (كسر الكاحل)' },
      note: { en: 'Based on the level of the fibular fracture relative to the syndesmosis. Stress views may be needed to judge stability.', ar: 'يعتمد على مستوى كسر الشظية بالنسبة للرباط الشظوي الظنبوبي. قد تلزم صور بالإجهاد لتقدير الثبات.' },
      grades: [
        ['A', 'Below the syndesmosis (infrasyndesmotic), usually transverse. Syndesmosis and deltoid intact; medial malleolus occasionally fractured. Corresponds to supination-adduction', 'تحت الرباط (تحت الرباط الظنبوبي الشظوي)، غالبًا مستعرض. الرباطان سليمان؛ قد ينكسر الكعب الإنسي أحيانًا. يوافق الاستلقاء مع التقريب'],
        ['B', 'At the level of the syndesmosis (trans-syndesmotic), usually spiral. Syndesmosis usually intact; medial malleolus or deltoid may be injured. Stability varies. Corresponds to supination-external rotation', 'عند مستوى الرباط (عبر الرباط)، غالبًا حلزوني. الرباط غالبًا سليم؛ قد يُصاب الكعب الإنسي أو الرباط الدالي. الثبات متغير. يوافق الاستلقاء مع الدوران الخارجي'],
        ['C', 'Above the syndesmosis (suprasyndesmotic), syndesmosis disrupted; may reach the fibular neck (Maisonneuve). Usually unstable. Corresponds to pronation-external rotation or pronation-abduction', 'فوق الرباط، مع تمزق الرباط؛ قد يصل إلى عنق الشظية (ميزونوف). غالبًا غير ثابت. يوافق الانبطاح مع الدوران الخارجي أو التبعيد']
      ],
      verify: V(2, 'Two sources agree on the three types and the syndesmosis levels: Radiopaedia and the BOFAS Hyperbook (Danis-Weber section). The Lauge-Hansen mechanism pairing and the B1 to B3 and C1 to C3 subtypes are from Radiopaedia only and are not shown here as subtypes.', 'مصدران متفقان على الأنواع الثلاثة ومستويات الرباط: Radiopaedia وBOFAS Hyperbook. ربط آلية لوجي هانسن من Radiopaedia فقط ولا تظهر الأنواع الفرعية هنا.'),
      sources: [
        { t: 'Radiopaedia: Weber classification of ankle fractures', u: 'https://radiopaedia.org/articles/weber-classification-of-ankle-fractures' },
        { t: 'BOFAS Hyperbook: Fractures (not yet read in full)', u: 'https://www.bofas.org.uk/hyperbook/radiology/5-fractures' }
      ]
    },
    {
      id: 'letournel', region: 'pelvis',
      name: { en: 'Judet and Letournel classification (acetabular fracture)', ar: 'تصنيف جوديه ولتورنيل (كسر الحُق)' },
      note: { en: 'Five elementary patterns (two main fragments) and five associated patterns (combinations). Read on the AP view and the two 45 degree Judet views. Posterior wall, both-column and transverse plus posterior wall are the most frequent.', ar: 'خمسة أنماط أساسية (قطعتان رئيسيتان) وخمسة أنماط مركبة (تركيبات). تُقرأ على الصورة الأمامية الخلفية وصورتي جوديه المائلتين ٤٥ درجة. الأشيع: الجدار الخلفي والعمودان معًا والمستعرض مع الجدار الخلفي.' },
      grades: [
        ['Elementary 1', 'Posterior wall: detaches the posterior articular surface and/or weight-bearing dome, sparing the quadrilateral plate', 'الجدار الخلفي: يفصل السطح المفصلي الخلفي و/أو قبة تحمل الوزن مع سلامة الصفيحة الرباعية'],
        ['Elementary 2', 'Posterior column: crosses the obturator foramen, detaching the posterior wall and most of the ischium', 'العمود الخلفي: يعبر الثقبة السدادية ويفصل الجدار الخلفي ومعظم الورك الإسكي'],
        ['Elementary 3', 'Anterior wall: segmental fracture of the middle third of the anterior column; fracture line exits at the superior pubic ramus', 'الجدار الأمامي: كسر مقطعي في الثلث الأوسط للعمود الأمامي؛ يخرج الخط عند الفرع العاني العلوي'],
        ['Elementary 4', 'Anterior column: crosses the obturator foramen, detaching the anterior wall and most of the pubis; exits at the ischiopubic ramus', 'العمود الأمامي: يعبر الثقبة السدادية ويفصل الجدار الأمامي ومعظم العانة؛ يخرج عند الفرع الإسكي العاني'],
        ['Elementary 5', 'Transverse: separates the ischiopubic and iliac portions across both columns; obturator ring stays intact', 'مستعرض: يفصل الجزأين الإسكي العاني والحرقفي عبر العمودين؛ تبقى الحلقة السدادية سليمة'],
        ['Associated 1', 'Posterior column plus posterior wall', 'العمود الخلفي مع الجدار الخلفي'],
        ['Associated 2', 'Transverse plus posterior wall (about 20% of acetabular fractures)', 'مستعرض مع الجدار الخلفي (نحو ٢٠٪ من كسور الحُق)'],
        ['Associated 3', 'T-shaped: transverse fracture plus an inferior vertical split (stem of the T)', 'شكل T: كسر مستعرض مع شق عمودي سفلي (ساق الحرف T)'],
        ['Associated 4', 'Anterior column or wall plus posterior hemitransverse', 'العمود أو الجدار الأمامي مع مستعرض خلفي نصفي'],
        ['Associated 5', 'Both columns: the acetabulum is completely disconnected from the axial skeleton; most common associated type', 'العمودان معًا: ينفصل الحُق تمامًا عن الهيكل المحوري؛ الأشيع بين المركبة']
      ],
      verify: V(2, 'Two sources agree on all ten patterns: Radiopaedia and StatPearls (Acetabular fractures, NBK544315). A Classifications in Brief paper (PMC3889427) exists but its text could not be retrieved. Original: Letournel and Judet, 1981 (not opened). The numbering is only for display; the source lists names, not numbers.', 'مصدران متفقان على الأنماط العشرة: Radiopaedia وStatPearls. توجد ورقة Classifications in Brief لكن تعذر جلب نصها. الأصل: Letournel وJudet 1981 (لم تُفتح). الترقيم للعرض فقط؛ المصادر تذكر الأسماء لا الأرقام.'),
      sources: [
        { t: 'Radiopaedia: Judet and Letournel classification for acetabular fractures', u: 'https://radiopaedia.org/articles/judet-and-letournel-classification-for-acetabular-fractures' },
        { t: 'StatPearls: Acetabular fractures (NBK544315)', u: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK544315/' },
        { t: 'Classifications in Brief: Letournel classification for acetabular fractures (text not retrieved)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3889427/' }
      ]
    },
    {
      id: 'tile', region: 'pelvis',
      name: { en: 'Tile classification (pelvic ring injury)', ar: 'تصنيف تايل (إصابة حلقة الحوض)' },
      note: { en: 'Based on stability of the posterior arch (the sacroiliac complex). Compare Young-Burgess, which is based on the mechanism.', ar: 'يعتمد على ثبات القوس الخلفي (المركب العجزي الحرقفي). قارن مع يونغ وبيرجس المبني على الآلية.' },
      grades: [
        ['A', 'Stable, posterior arch intact. A1 avulsion injury; A2 iliac wing or anterior arch fracture from a direct blow; A3 transverse sacrococcygeal fracture', 'ثابت، القوس الخلفي سليم. A1 كسر قلع؛ A2 كسر جناح الحرقفة أو القوس الأمامي بضربة مباشرة؛ A3 كسر عجزي عصعصي مستعرض'],
        ['B', 'Partially stable, incomplete disruption of the posterior arch. B1 open book (external rotation); B2 lateral compression (internal rotation; B2-1 ipsilateral, B2-2 contralateral or bucket handle); B3 bilateral', 'ثابت جزئيًا، تمزق غير كامل للقوس الخلفي. B1 كتاب مفتوح (دوران خارجي)؛ B2 انضغاط جانبي (دوران داخلي؛ B2-1 في الجانب نفسه، B2-2 في الجانب المقابل أو مقبض الدلو)؛ B3 ثنائي الجانب'],
        ['C', 'Unstable, complete disruption of the posterior arch. C1 unilateral (iliac fracture, sacroiliac fracture-dislocation or sacral fracture); C2 bilateral with one side B and one side C; C3 bilateral C', 'غير ثابت، تمزق كامل للقوس الخلفي. C1 أحادي (كسر حرقفة أو كسر خلع عجزي حرقفي أو كسر عجز)؛ C2 ثنائي مع جانب B وجانب C؛ C3 ثنائي C']
      ],
      verify: V(2, 'Types A, B and C (stable; partially or rotationally unstable with vertically stable; completely unstable) agree in two sources: Radiopaedia and OrthopaedicsOne. The subtype lists differ (OrthopaedicsOne: A1 fracture not involving the ring, A2 minimally displaced ring fracture, C3 with acetabular fracture; Radiopaedia: A1 avulsion, A2 iliac wing or anterior arch, A3 sacrococcygeal, C3 bilateral C). Treat the subtypes as unresolved and check the original (Tile, Fractures of the Pelvis and Acetabulum).', 'الأنواع A وB وC (ثابت؛ غير ثابت دورانيًا مع ثبات عمودي؛ غير ثابت كليًا) متفقة في مصدرين: Radiopaedia وOrthopaedicsOne. قوائم الأنواع الفرعية تختلف بين المصدرين (مثلًا C3 مع كسر الحُق عند OrthopaedicsOne وثنائي C عند Radiopaedia)، فاعتبرها غير محسومة وراجع الأصل.'),
      sources: [
        { t: 'OrthopaedicsOne: Fractures of the pelvis, Tile classification (subtypes differ from Radiopaedia)', u: 'https://www.orthopaedicsone.com/orthopaedicsone-articles-fractures-of-the-pelvis-tile-classification/' },
        { t: 'Radiopaedia: Tile classification of pelvic fractures', u: 'https://radiopaedia.org/articles/tile-classification-of-pelvic-fractures' },
        { t: 'Tile M. Acute pelvic fractures: I. Causation and classification. J Am Acad Orthop Surg 1996 (abstract, not read for the subtypes)', u: 'https://pubmed.ncbi.nlm.nih.gov/10795049/' }
      ]
    },
    {
      id: 'tscherne', region: 'trauma',
      name: { en: 'Tscherne and Oestern classification (soft tissue injury with fracture)', ar: 'تصنيف تشيرنه وأوسترن (إصابة النسج الرخوة مع الكسر)' },
      note: { en: 'Grades the soft tissue injury, closed (C) and open (O), in four grades each. No management is dictated by the grade alone; higher grades relate to worse outcomes and more infection in the studies cited.', ar: 'يصنف إصابة النسج الرخوة في الكسر المغلق (C) والمفتوح (O) بأربع درجات لكل منهما. لا يحدد العلاج بالدرجة وحدها؛ الدرجات الأعلى ترتبط بنتائج أسوأ وعدوى أكثر في الدراسات المذكورة.' },
      grades: [
        ['C0', 'Closed, low energy, spiral fracture; none to minimal soft tissue damage', 'مغلق، طاقة منخفضة، كسر حلزوني؛ أذية نسج رخوة معدومة إلى قليلة'],
        ['C1', 'Closed, mild to moderate energy (for example rotational ankle fracture-dislocation); superficial abrasion or contusion', 'مغلق، طاقة خفيفة إلى متوسطة (مثل كسر خلع دوراني للكاحل)؛ سحجة أو رض سطحي'],
        ['C2', 'Closed, high energy, transverse or segmental complex fracture; deep abrasions, impending compartment syndrome', 'مغلق، طاقة عالية، كسر مستعرض أو مقطعي معقد؛ سحجات عميقة، متلازمة حجرات وشيكة'],
        ['C3', 'Closed, high energy, complex; extensive skin contusion, myonecrosis, degloving, vascular injury or compartment syndrome', 'مغلق، طاقة عالية، معقد؛ رض جلدي واسع، تنخر عضلي، سلخ، إصابة وعائية أو متلازمة حجرات'],
        ['O1', 'Open, indirect trauma; skin laceration, none to minimal contamination', 'مفتوح، رض غير مباشر؛ تمزق جلدي، تلوث معدوم إلى قليل'],
        ['O2', 'Open, direct trauma; skin laceration, circumferential contusion, moderate contamination', 'مفتوح، رض مباشر؛ تمزق جلدي، رض محيطي، تلوث متوسط'],
        ['O3', 'Open, comminuted, farm injuries or high-velocity gunshot; extensive damage, major vascular or nerve injury, compartment syndrome', 'مفتوح، مفتت، إصابات مزارع أو إطلاق نار عالي السرعة؛ أذية واسعة وإصابة وعائية أو عصبية كبيرة، متلازمة حجرات'],
        ['O4', 'Open, subtotal or complete amputation', 'مفتوح، بتر شبه كامل أو كامل']
      ],
      verify: V(2, 'Closed grades C0 to C3 agree in two sources: Classifications in Brief (Clin Orthop Relat Res 2017) and Epomedicine. The open grades O1 to O4 are from the Classifications in Brief paper only (single source). Original: Oestern and Tscherne 1983.', 'درجات الكسر المغلق C0 إلى C3 متفقة في مصدرين: Classifications in Brief وEpomedicine. درجات الكسر المفتوح O1 إلى O4 من الورقة الأولى فقط (مصدر واحد). الأصل: Oestern وTscherne 1983.'),
      sources: [
        { t: 'Epomedicine: Oestern and Tscherne classification for closed fractures (C0 to C3)', u: 'https://epomedicine.com/medical-students/oestern-tscherne-classification-closed-fractures/' },
        { t: 'Classifications in Brief: The Tscherne classification of soft tissue injury. Clin Orthop Relat Res 2017', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5213932/' }
      ]
    },
    {
      id: 'lawrencebotte', region: 'ankle',
      name: { en: 'Lawrence and Botte classification (proximal fifth metatarsal fracture, including Jones)', ar: 'تصنيف لورنس وبوت (كسر المشط الخامس القريب بما فيه كسر جونز)' },
      note: { en: 'Three zones by site. Zone 1 usually heals well without surgery; zones 2 and 3 are prone to delayed union and nonunion.', ar: 'ثلاث مناطق حسب الموضع. المنطقة 1 تلتئم عادةً دون جراحة؛ والمنطقتان 2 و3 معرضتان لتأخر الالتئام وعدمه.' },
      grades: [
        ['Zone 1', 'Tuberosity (styloid process) avulsion fracture, from the lateral cortex. Most common', 'كسر قلع في الحدبة (الناتئ الإبري)، من القشرة الوحشية. الأشيع'],
        ['Zone 2', 'Jones fracture: distal tuberosity at the metaphyseal-diaphyseal junction, reaching the 4th-5th intermetatarsal articulation', 'كسر جونز: الحدبة البعيدة عند الملتقى المشاشي الجسمي، ويصل إلى المفصل بين المشطين الرابع والخامس'],
        ['Zone 3', 'Proximal diaphyseal (stress) fracture, within about 1.5 cm distal to the 4th-5th intermetatarsal articulation', 'كسر جسمي قريب (إجهادي)، ضمن نحو ١٫٥ سم بعد المفصل بين المشطين الرابع والخامس']
      ],
      verify: V(2, 'Two sources agree on the zones: Radiopaedia (Dameron-Lawrence-Botte) and a PMC review (PMC5251206). The 1.5 cm figure for zone 3 is from Radiopaedia only. Original: Lawrence and Botte, Foot Ankle 1993;14:358.', 'مصدران متفقان على المناطق: Radiopaedia ومراجعة PMC. رقم ١٫٥ سم للمنطقة 3 من Radiopaedia فقط. الأصل: Lawrence وBotte Foot Ankle 1993.'),
      sources: [
        { t: 'Radiopaedia: Dameron-Lawrence-Botte classification of proximal 5th metatarsal fractures', u: 'https://radiopaedia.org/articles/dameron-lawrence-botte-classification-of-proximal-5th-metatarsal-fractures' },
        { t: 'Proximal fifth metatarsal fractures: anatomy, classification, treatment and complications (PMC5251206)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5251206/' }
      ]
    },
    {
      id: 'aospine', region: 'spine',
      name: { en: 'AO Spine thoracolumbar injury classification', ar: 'تصنيف AO Spine لإصابات الصدري القطني' },
      note: { en: 'Three parts: morphology (type A, B or C with subtype), neurological status (N) and clinical modifiers (M). With combined injuries, list each injury and put the more severe first, for example T5-T6 B2; T6 A1.', ar: 'ثلاثة أجزاء: الشكل (النوع A أو B أو C مع النوع الفرعي) والحالة العصبية (N) والمعدّلات السريرية (M). في الإصابات المشتركة تُذكر كل إصابة والأشد أولًا، مثل T5-T6 B2; T6 A1.' },
      grades: [
        ['A0', 'Minor, non-structural fracture (spinous or transverse process)', 'كسر صغير غير بنيوي (الناتئ الشوكي أو المستعرض)'],
        ['A1', 'Wedge compression of a single endplate, not involving the posterior wall', 'انضغاط إسفيني لصفيحة نهائية واحدة دون إصابة الجدار الخلفي'],
        ['A2', 'Split or pincer fracture', 'كسر شقي أو ملقطي'],
        ['A3', 'Incomplete burst', 'انفجار غير كامل'],
        ['A4', 'Complete burst', 'انفجار كامل'],
        ['B1', 'Transosseous tension band disruption, monosegmental (Chance fracture)', 'تمزق الشريط الشادّ عبر العظم، قطعة واحدة (كسر تشانس)'],
        ['B2', 'Posterior tension band disruption (osseoligamentous), with or without bony involvement', 'تمزق الشريط الشادّ الخلفي (عظمي رباطي) مع أو دون إصابة عظمية'],
        ['B3', 'Hyperextension injury with violation of the anterior tension band; more common in an ankylosed spine', 'إصابة بسط مع تمزق الشريط الشادّ الأمامي؛ أشيع في العمود المتيبس'],
        ['C', 'Translation (displacement or dislocation) injury; no subtypes', 'إصابة انزياح (إزاحة أو خلع)؛ بلا أنواع فرعية'],
        ['N0 to N4, NX', 'N0 intact; N1 transient deficit; N2 radicular symptoms; N3 incomplete cord injury or any cauda equina injury; N4 complete cord injury; NX cannot be examined; "+" for continued cord compression', 'N0 سليم؛ N1 عجز عابر؛ N2 أعراض جذرية؛ N3 إصابة نخاع غير كاملة أو أي إصابة للفرس الذيلي؛ N4 إصابة نخاع كاملة؛ NX لا يمكن فحصه؛ "+" لاستمرار انضغاط النخاع'],
        ['M1, M2', 'M1 indeterminate tension band injury on imaging or examination; M2 patient-specific comorbidity that may affect surgery (for example ankylosing spondylitis, burns over the injury)', 'M1 إصابة غير محددة للشريط الشادّ بالتصوير أو الفحص؛ M2 مرض مرافق خاص بالمريض قد يؤثر على الجراحة (مثل التهاب الفقار المقسط أو حروق فوق الإصابة)']
      ],
      verify: V(2, 'Two sources agree: Classifications in Brief (Clin Orthop Relat Res 2020, PMC7438146) and the AO Spine pocket card for the thoracolumbar system. The A2 and A3 wording is the short card wording, not the full definition. Original: Vaccaro et al., Spine 2013. No treatment rules are included.', 'مصدران متفقان: Classifications in Brief (CORR 2020) وبطاقة AO Spine الجيبية. صياغة A2 وA3 مختصرة من البطاقة وليست التعريف الكامل. الأصل: Vaccaro وآخرون Spine 2013. لا تتضمن قواعد علاج.'),
      sources: [
        { t: 'Classifications in Brief: AO thoracolumbar classification system. Clin Orthop Relat Res 2020;478:434-441', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7438146/' },
        { t: 'AO Spine thoracolumbar injury classification system, pocket card', u: 'https://media.aofoundation.org/spine/-/media/project/aocd/aospine/documents/aos_injury_classification_pocket_card_thoracolumbar.pdf?rev=5059' }
      ]
    },
    {
      id: 'myerson', region: 'ankle',
      name: { en: 'Hardcastle and Myerson classification (Lisfranc, tarsometatarsal injury)', ar: 'تصنيف هاردكاسل ومايرسون (إصابة ليسفرانك)' },
      note: { en: 'Based on the pattern of tarsometatarsal incongruity. The quality of anatomical reduction is the strongest predictor of outcome whatever the classification (StatPearls).', ar: 'يعتمد على نمط عدم تطابق المفاصل الرسغية المشطية. جودة الرد التشريحي هي أقوى متنبئ بالنتيجة أياً كان التصنيف (StatPearls).' },
      grades: [
        ['A', 'Total incongruity: all five metatarsal bases displaced in the same direction (lateral or dorsoplantar; homolateral)', 'عدم تطابق كامل: قواعد المشط الخمسة كلها مزاحة في الاتجاه نفسه (وحشي أو ظهري أخمصي)'],
        ['B', 'Partial incongruity (StatPearls says isolated). BOFAS subdivides: B1 medial column (1st metatarsal) displaced; B2 lateral column (2nd to 5th) displaced', 'عدم تطابق جزئي (StatPearls: منعزل). يقسم BOFAS: B1 العمود الإنسي (المشط الأول)؛ B2 العمود الوحشي (الثاني إلى الخامس)'],
        ['C', 'Divergent incongruity. C1 partial (some joints), C2 total (all tarsometatarsal joints)', 'عدم تطابق متباعد. C1 جزئي (بعض المفاصل)، C2 كلي (جميع المفاصل الرسغية المشطية)']
      ],
      verify: V(2, 'Two sources agree on types A, B and C and the C1/C2 split: StatPearls (Lisfranc dislocation, NBK448147) and the BOFAS Hyperbook. The B1/B2 subdivision is from BOFAS only. Radiopaedia also illustrates this system. Original: Myerson et al., Foot Ankle 1986, modifying Hardcastle 1982 (not opened).', 'مصدران متفقان على الأنواع A وB وC وتقسيم C1/C2: StatPearls وBOFAS. تقسيم B1/B2 من BOFAS فقط. الأصل: Myerson وآخرون 1986 معدلًا عن Hardcastle 1982 (لم يُفتح).'),
      sources: [
        { t: 'StatPearls: Lisfranc dislocation (NBK448147)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK448147/' },
        { t: 'BOFAS Hyperbook: Lisfranc injury', u: 'https://www.bofas.org.uk/hyperbook/trauma/lisfranc-injury' }
      ]
    },
    {
      id: 'boydgriffin', region: 'hip',
      name: { en: 'Boyd and Griffin classification (trochanteric fracture)', ar: 'تصنيف بويد وغريفين (كسر المدور)' },
      note: { en: 'Covers fractures from the extracapsular neck to about 5 cm below the lesser trochanter. Types are by comminution and subtrochanteric extension.', ar: 'يشمل الكسور من العنق خارج المحفظة حتى نحو ٥ سم تحت المدور الصغير. الأنواع حسب التفتت وامتداد الكسر تحت المدور.' },
      grades: [
        ['I', 'Linear intertrochanteric fracture', 'كسر خطي بين المدورين'],
        ['II', 'Comminution of the trochanteric region', 'تفتت في منطقة المدور'],
        ['III', 'Comminution with a subtrochanteric component', 'تفتت مع مكوّن تحت المدور'],
        ['IV', 'Oblique fracture of the shaft with extension into the subtrochanteric region', 'كسر مائل في الجسم يمتد إلى منطقة تحت المدور']
      ],
      verify: V(2, 'Two sources agree: Radiopaedia (Trochanteric fracture) and the International Journal of Orthopaedic Surgery review (four groups, extracapsular neck to 5 cm below the lesser trochanter). Original: Boyd and Griffin, Arch Surg 1949 (not opened).', 'مصدران متفقان: Radiopaedia ومراجعة International Journal of Orthopaedic Surgery (أربع مجموعات، من العنق خارج المحفظة حتى ٥ سم تحت المدور الصغير). الأصل: Boyd وGriffin Arch Surg 1949 (لم يُفتح).'),
      sources: [
        { t: 'Radiopaedia: Trochanteric fracture', u: 'https://radiopaedia.org/articles/trochanteric-fracture' },
        { t: 'Intertrochanteric fracture: relevant anatomy and classification. Int J Orthop Surg (2022)', u: 'https://journals.lww.com/iots/fulltext/2022/30020/intertrochanteric_fracture__relevant_anatomy_and.4.aspx' },
        { t: 'Boyd HB, Griffin LL. Classification and treatment of trochanteric fractures. Arch Surg 1949;58:853-866', u: 'https://doi.org/10.1001/archsurg.1949.01240030864012' }
      ]
    },
    {
      id: 'evans', region: 'hip',
      name: { en: 'Evans classification (intertrochanteric fracture): stable versus unstable only', ar: 'تصنيف إيفانز (كسر بين المدورين): ثابت أو غير ثابت فقط' },
      note: { en: 'Only the basic split is listed here. The detailed Evans and Evans-Jensen types are not shown yet because the sources read did not agree clearly.', ar: 'يُعرض هنا التقسيم الأساسي فقط. أنواع إيفانز وإيفانز يانسن التفصيلية غير معروضة بعد لأن المصادر المقروءة لم تتفق بوضوح.' },
      grades: [
        ['Stable', 'Posteromedial cortex intact or minimally comminuted', 'القشرة الخلفية الإنسية سليمة أو تفتتها قليل'],
        ['Unstable', 'Greater comminution of the posteromedial cortex. After reduction, an unstable fracture can become stable if the posteromedial support is restored', 'تفتت أكبر في القشرة الخلفية الإنسية. بعد الرد قد يصبح الكسر غير الثابت ثابتًا إذا استُعيد الدعم الخلفي الإنسي']
      ],
      verify: V(2, 'Two sources agree on the stable versus unstable principle: the International Journal of Orthopaedic Surgery review (Evans 1949) and Acta Orthopaedica Scandinavica 1980 (Jensen). Detailed type lists are withheld. Original: Evans, J Bone Joint Surg Br 1949;31:190 (not opened).', 'مصدران متفقان على مبدأ ثابت وغير ثابت: مراجعة International Journal of Orthopaedic Surgery وActa Orthopaedica Scandinavica 1980. القوائم التفصيلية محجوبة. الأصل: Evans JBJS Br 1949 (لم يُفتح).'),
      sources: [
        { t: 'Intertrochanteric fracture: relevant anatomy and classification. Int J Orthop Surg (2022)', u: 'https://journals.lww.com/iots/fulltext/2022/30020/intertrochanteric_fracture__relevant_anatomy_and.4.aspx' },
        { t: 'Jensen JS. Classification of trochanteric fractures. Acta Orthop Scand 1980;51:803-810', u: 'https://doi.org/10.3109/17453678008990877' }
      ]
    },
    {
      id: 'aodistalhumerus', region: 'upper',
      name: { en: 'AO/OTA 13 (distal humerus fracture)', ar: 'AO/OTA 13 (كسر العضد السفلي)' },
      note: { en: 'Type and group level only. Subgroups (for example 13A2.1 spiral) exist in the compendium and are not listed here.', ar: 'مستوى النوع والمجموعة فقط. الأنواع الفرعية (مثل 13A2.1 حلزوني) موجودة في الدليل وغير مدرجة هنا.' },
      grades: [
        ['13A', 'Extra-articular. A1 avulsion (lateral or medial epicondyle); A2 simple (spiral, oblique, transverse); A3 wedge or multifragmentary', 'خارج المفصل. A1 قلع (اللقيمة الوحشية أو الإنسية)؛ A2 بسيط (حلزوني، مائل، مستعرض)؛ A3 إسفيني أو متعدد القطع'],
        ['13B', 'Partial articular (the rest of the joint stays attached to the shaft). B1 lateral sagittal; B2 medial sagittal; B3 frontal (coronal)', 'مفصلي جزئي (باقي المفصل متصل بالجسم). B1 سهمي وحشي؛ B2 سهمي إنسي؛ B3 أمامي (إكليلي)'],
        ['13C', 'Complete articular (articular surface separated from the shaft). C1 simple articular and metaphyseal; C2 simple articular with fragmentary metaphysis; C3 multifragmentary articular', 'مفصلي كامل (السطح المفصلي منفصل عن الجسم). C1 بسيط مفصلي ومشاشي؛ C2 مفصلي بسيط مع تفتت مشاشي؛ C3 مفصلي متعدد القطع']
      ],
      verify: V(2, 'Two sources agree: the AO/OTA Fracture and Dislocation Classification Compendium 2018 (J Orthop Trauma 2018;32:S1) and Radiopaedia (AO/OTA classification of distal humeral fractures). Group wording is shortened.', 'مصدران متفقان: دليل AO/OTA لعام 2018 وRadiopaedia. صياغة المجموعات مختصرة.'),
      sources: [
        { t: 'AO/OTA Fracture and Dislocation Classification Compendium 2018', u: 'https://online.ao-alliance.org/images/PDF/AO_OTA_Classification/AOOTA_Classification_2018_Compendium.pdf' },
        { t: 'Radiopaedia: AO/OTA classification of distal humeral fractures', u: 'https://radiopaedia.org/articles/aoota-classification-of-distal-humeral-fractures' }
      ]
    },
    {
      id: 'aodistalfemur', region: 'hip',
      name: { en: 'AO/OTA 33 (distal femur fracture)', ar: 'AO/OTA 33 (كسر الفخذ السفلي)' },
      note: { en: 'Type and group level only.', ar: 'مستوى النوع والمجموعة فقط.' },
      grades: [
        ['33A', 'Extra-articular. A1 avulsion; A2 simple; A3 wedge or multifragmentary (intact or fragmentary wedge)', 'خارج المفصل. A1 قلع؛ A2 بسيط؛ A3 إسفيني أو متعدد القطع (إسفين سليم أو مفتت)'],
        ['33B', 'Partial articular. B1 lateral sagittal; B2 medial sagittal; B3 frontal (coronal)', 'مفصلي جزئي. B1 سهمي وحشي؛ B2 سهمي إنسي؛ B3 أمامي (إكليلي)'],
        ['33C', 'Complete articular. C1 simple articular; C2 simple articular with wedge or multifragmentary metaphyseal component; C3 multifragmentary articular', 'مفصلي كامل. C1 مفصلي بسيط؛ C2 مفصلي بسيط مع تفتت مشاشي؛ C3 مفصلي متعدد القطع']
      ],
      verify: V(2, 'Types and groups agree between Radiopaedia and the AO Foundation Surgery Reference distal femur pages (which confirm extra-articular A3 wedge or multifragmentary, B1 lateral sagittal, B2 medial sagittal, B3 frontal/coronal, C2 simple articular with wedge or multifragmentary metaphysis, C3 multifragmentary articular). Both follow the AO/OTA 2018 revision (Meinberg et al., J Orthop Trauma 2018). Caution: older AO/ASIF tables label the type A groups differently (A1 simple, A2 metaphyseal butterfly, A3 comminution); the 2018 revision made A1 an avulsion group. The 2018 wording is shown. Group detail below type level is not listed.', 'الأنواع والمجموعات متفقة بين Radiopaedia وصفحات مرجع AO الجراحي للفخذ السفلي (تؤكد A3 الإسفيني أو متعدد القطع خارج المفصل، وB1 السهمي الوحشي، وB2 السهمي الإنسي، وB3 الأمامي/الإكليلي، وC2 المفصلي البسيط مع مشاش إسفيني أو متعدد القطع، وC3 المفصلي متعدد القطع). كلاهما يتبع مراجعة AO/OTA 2018 (Meinberg وآخرون). تنبيه: جداول AO/ASIF الأقدم تسمي مجموعات النوع A بشكل مختلف (A1 بسيط وA2 مشاشي فراشي وA3 متفتت)؛ فمراجعة 2018 جعلت A1 مجموعة القلع. المعروض صياغة 2018. تفاصيل دون مستوى المجموعة غير مدرجة.'),
      sources: [
        { t: 'Radiopaedia: AO/OTA classification of distal femur fractures', u: 'https://radiopaedia.org/articles/aoota-classification-of-distal-femur-fractures' },
        { t: 'AO Foundation Surgery Reference: distal femur classification', u: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-femur' },
        { t: 'AO/OTA Fracture and Dislocation Classification Compendium 2018 (Meinberg et al., J Orthop Trauma 2018)', u: 'https://online.ao-alliance.org/images/PDF/AO_OTA_Classification/AOOTA_Classification_2018_Compendium.pdf' }
      ]
    },
    {
      id: 'aohumshaft', region: 'upper',
      name: { en: 'AO/OTA 12 (humeral shaft fracture)', ar: 'AO/OTA 12 (كسر جسم العضد)' },
      note: { en: 'Type and the first-level groups only.', ar: 'مستوى النوع والمجموعات الأولى فقط.' },
      grades: [
        ['12A', 'Simple fracture: spiral (12A1), oblique 30 degrees or more (12A2), transverse under 30 degrees (12A3)', 'كسر بسيط: حلزوني (12A1)، مائل ٣٠ درجة أو أكثر (12A2)، مستعرض أقل من ٣٠ درجة (12A3)'],
        ['12B', 'Wedge fracture: intact wedge (12B2) or fragmentary wedge (12B3)', 'كسر إسفيني: إسفين سليم (12B2) أو إسفين مفتت (12B3)'],
        ['12C', 'Multifragmentary fracture: intact segmental (12C2) or fragmentary segmental (12C3)', 'كسر متعدد القطع: مقطعي سليم (12C2) أو مقطعي مفتت (12C3)']
      ],
      verify: V(2, 'Types and groups agree between the AO/OTA 2018 compendium and orthofracs (whose AO/ASIF diaphyseal schematics are drawn from Meinberg et al., J Orthop Trauma 2018): A1 spiral, A2 oblique 30 degrees or more, A3 transverse under 30 degrees; B2 intact wedge, B3 fragmentary wedge; C2 intact segmental, C3 fragmentary segmental. Neither source shows a B1 or C1 group at this level in the 2018 revision (older 2007 tables used B1 spiral wedge and C1 spiral multifragmentary); flagged, and the group list shown matches the 2018 figures. Subgroup detail below group level is not listed.', 'الأنواع والمجموعات متفقة بين دليل AO/OTA 2018 وorthofracs (الذي رسم مخططاته من Meinberg وآخرون 2018): A1 حلزوني وA2 مائل ٣٠ درجة أو أكثر وA3 مستعرض أقل من ٣٠ درجة؛ B2 إسفين سليم وB3 إسفين مفتت؛ C2 مقطعي سليم وC3 مقطعي مفتت. لا يعرض أيٌّ من المصدرين مجموعة B1 أو C1 في مراجعة 2018 (جداول 2007 الأقدم استخدمت B1 الإسفين الحلزوني وC1 المتعدد القطع الحلزوني)؛ وهذا موضح، والقائمة المعروضة تطابق أشكال 2018. تفاصيل دون مستوى المجموعة غير مدرجة.'),
      sources: [
        { t: 'AO/OTA Fracture and Dislocation Classification Compendium 2018', u: 'https://online.ao-alliance.org/images/PDF/AO_OTA_Classification/AOOTA_Classification_2018_Compendium.pdf' },
        { t: 'orthofracs: AO/ASIF classification of fractures (diaphyseal types, from Meinberg 2018)', u: 'https://www.orthofracs.com/adult-fractures/principles/fractures-ao-asif-classification/' }
      ]
    },
    {
      id: 'galeazzi', region: 'upper',
      name: { en: 'Galeazzi fracture-dislocation: Walsh and Rettig-Raskin groupings', ar: 'كسر غاليازي الخلعي: تصنيفا والش وريتيغ وراسكين' },
      note: { en: 'Fracture of the radial shaft with disruption of the distal radioulnar joint (DRUJ).', ar: 'كسر جسم الكعبرة مع اضطراب المفصل الكعبري الزندي السفلي.' },
      grades: [
        ['Walsh type 1', 'Dorsal displacement of the distal radius (apex volar), typically from an axial load with the forearm pronated, in children', 'إزاحة ظهرية للكعبرة السفلية (الرأس نحو الراحة)، بحمل محوري مع كب الساعد، عند الأطفال'],
        ['Walsh type 2', 'Volar displacement of the distal radius', 'إزاحة راحية للكعبرة السفلية'],
        ['Rettig-Raskin type I', 'Radial fracture within 7.5 cm of the distal radial articular surface (closer to the wrist): significant DRUJ instability in more than 50% of cases', 'كسر الكعبرة ضمن ٧٫٥ سم من السطح المفصلي السفلي (أقرب للرسغ): عدم ثبات مهم في المفصل الكعبري الزندي السفلي في أكثر من ٥٠٪'],
        ['Rettig-Raskin type II', 'Radial fracture more than 7.5 cm from the articular surface (further from the wrist): significant DRUJ instability in about 5%', 'كسر الكعبرة أبعد من ٧٫٥ سم من السطح المفصلي (أبعد عن الرسغ): عدم ثبات مهم في نحو ٥٪']
      ],
      verify: V(2, 'The Walsh dorsal versus volar split is in two sources (StatPearls Galeazzi fractures NBK470188, and the PMC illustrated review PMC7444983 that cites Walsh, McLaren and Owen, J Bone Joint Surg Br 1987). The Rettig-Raskin 7.5 cm rule and percentages are from StatPearls only (original: Rettig and Raskin, J Hand Surg Am 2001;26:228, abstract not read for the figures).', 'تقسيم والش (ظهري مقابل راحي) في مصدرين: StatPearls ومراجعة PMC المصورة. قاعدة ريتيغ وراسكين ٧٫٥ سم ونسبها من StatPearls فقط (الأصل: Rettig وRaskin 2001، لم تُقرأ الأرقام من الملخص).'),
      sources: [
        { t: 'StatPearls: Galeazzi fractures (NBK470188)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK470188/' },
        { t: 'Galeazzi fracture dislocations: an illustrated review (PMC7444983)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7444983/' },
        { t: 'Rettig ME, Raskin KB. Galeazzi fracture-dislocation: a new treatment-oriented classification. J Hand Surg Am 2001', u: 'https://pubmed.ncbi.nlm.nih.gov/11279568/' }
      ]
    },
    {
      id: 'meyerding', region: 'spine',
      name: { en: 'Meyerding classification (spondylolisthesis)', ar: 'تصنيف ميرديك (الانزلاق الفقاري)' },
      note: { en: 'Percentage of slip of one vertebral body on the one below, measured on a standing neutral lateral radiograph. Grades I and II are called low grade, III to V high grade. Grade alone has limited prognostic value.', ar: 'نسبة انزلاق الفقرة على التي تحتها، تُقاس على صورة جانبية واقفة محايدة. الدرجتان I وII منخفضتا الدرجة، و III إلى V عاليتها. الدرجة وحدها قيمتها التنبؤية محدودة.' },
      grades: [
        ['I', '0 to 25% slip', 'انزلاق ٠ إلى ٢٥٪'],
        ['II', '25 to 50% slip', 'انزلاق ٢٥ إلى ٥٠٪'],
        ['III', '50 to 75% slip', 'انزلاق ٥٠ إلى ٧٥٪'],
        ['IV', '75 to 100% slip', 'انزلاق ٧٥ إلى ١٠٠٪'],
        ['V', 'Over 100% (spondyloptosis)', 'أكثر من ١٠٠٪ (سقوط الفقرة)']
      ],
      verify: V(2, 'Two sources agree: Classifications in Brief (Clin Orthop Relat Res, PMC7170696) and Radiopaedia. Radiopaedia writes the boundaries as 0-25, 26-50, 51-75, 76-100; the paper writes 0-25, 25-50 and so on. Original: Meyerding, Surg Gynecol Obstet 1932.', 'مصدران متفقان: Classifications in Brief وRadiopaedia. يكتب Radiopaedia الحدود ٠-٢٥ و٢٦-٥٠ و٥١-٧٥ و٧٦-١٠٠ بينما الورقة ٠-٢٥ و٢٥-٥٠ وهكذا. الأصل: Meyerding 1932.'),
      sources: [
        { t: 'Classification in Brief: The Meyerding classification system of spondylolisthesis. Clin Orthop Relat Res 2020', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7170696/' },
        { t: 'Radiopaedia: Meyerding classification of spondylolisthesis', u: 'https://radiopaedia.org/articles/meyerding-classification-of-spondylolisthesis' }
      ]
    },
    {
      id: 'pfirrmann', region: 'spine',
      name: { en: 'Pfirrmann grading (lumbar disc degeneration on MRI)', ar: 'تصنيف فيرمان (تنكس القرص القطني بالرنين)' },
      note: { en: 'Graded on T2-weighted sagittal MRI by disc signal, structure and height.', ar: 'يُقيَّم على الرنين المغناطيسي T2 السهمي حسب إشارة القرص وبنيته وارتفاعه.' },
      grades: [
        ['I', 'Homogeneous, bright hyperintense signal, normal disc height', 'متجانس، إشارة ساطعة عالية، ارتفاع القرص طبيعي'],
        ['II', 'Inhomogeneous but keeps the hyperintense white signal; normal height', 'غير متجانس مع بقاء الإشارة العالية البيضاء؛ الارتفاع طبيعي'],
        ['III', 'Inhomogeneous, intermediate grey signal; height normal or slightly decreased', 'غير متجانس، إشارة رمادية متوسطة؛ الارتفاع طبيعي أو منخفض قليلًا'],
        ['IV', 'Inhomogeneous, hypointense dark grey signal; height slightly to moderately decreased', 'غير متجانس، إشارة رمادية داكنة منخفضة؛ الارتفاع منخفض قليلًا إلى متوسطًا'],
        ['V', 'Inhomogeneous, hypointense black signal (height description not read in the sources used)', 'غير متجانس، إشارة سوداء منخفضة (لم يُقرأ وصف الارتفاع في المصادر المستخدمة)']
      ],
      verify: V(2, 'Two sources agree on the five grades: Radiopaedia and a PMC imaging review (PMC8297484) that reproduces the grade table. Original: Pfirrmann et al., Spine 2001;26:1873 (PubMed abstract found, not read for the grade wording). The nucleus-annulus distinction column of the original table is not shown.', 'مصدران متفقان على الدرجات الخمس: Radiopaedia ومراجعة PMC. الأصل: Pfirrmann وآخرون Spine 2001 (وُجد الملخص ولم يُقرأ لصياغة الدرجات). عمود تمييز النواة والحلقة غير معروض.'),
      sources: [
        { t: 'Radiopaedia: Pfirrmann grading system (spine)', u: 'https://radiopaedia.org/articles/pfirrmann-grading-system-spine' },
        { t: 'Imaging features of the aging spine (PMC8297484)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8297484/' },
        { t: 'Pfirrmann CW et al. Magnetic resonance classification of lumbar intervertebral disc degeneration. Spine 2001;26:1873-1878', u: 'https://pubmed.ncbi.nlm.nih.gov/11568697/' }
      ]
    },
    {
      id: 'modic', region: 'spine',
      name: { en: 'Modic classification (vertebral endplate changes on MRI)', ar: 'تصنيف موديك (تغيرات الصفيحة النهائية بالرنين)' },
      note: { en: 'Signal changes in the bone marrow next to a degenerate endplate, in chronic low back pain. Type 1 has been discussed as possibly linked to low-grade infection; that link is not settled.', ar: 'تغيرات إشارة في نقي العظم بجوار صفيحة نهائية متنكسة، في ألم أسفل الظهر المزمن. نوقش ارتباط النوع 1 بعدوى خفيفة ولم يُحسم.' },
      grades: [
        ['1', 'Bone marrow oedema and inflammation: T1 low signal, T2 high signal, may enhance with gadolinium', 'وذمة والتهاب في نقي العظم: إشارة T1 منخفضة وT2 عالية، وقد يتعزز بالغادولينيوم'],
        ['2', 'Marrow conversion to fat (yellow marrow): T1 high signal, T2 iso to high signal', 'تحول النقي إلى دهني (أصفر): إشارة T1 عالية وT2 متساوية إلى عالية'],
        ['3', 'Subchondral sclerosis: low signal on T1', 'تصلب تحت الغضروف: إشارة منخفضة على T1']
      ],
      verify: V(2, 'Types 1 to 3 agree between the source already listed and Radiopaedia (Modic type endplate changes). Radiopaedia gives type 3 as low signal on both T1 and T2.', 'الأنواع 1 إلى 3 متفقة بين المصدر المدرج وRadiopaedia. يذكر Radiopaedia أن النوع 3 منخفض الإشارة في T1 وT2.'),
      sources: [
        { t: 'Radiopaedia: Modic type endplate changes', u: 'https://radiopaedia.org/articles/modic-type-endplate-changes' },
        { t: 'Measuring and reporting of vertebral endplate bone marrow lesions on MRI (Modic changes), ISSLS recommendations (PMC7205555)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7205555/' },
        { t: 'Radiopaedia: Modic type endplate changes', u: 'https://radiopaedia.org/articles/modic-type-endplate-changes' }
      ]
    },
    {
      id: 'crowe', region: 'hip',
      name: { en: 'Crowe classification (developmental dysplasia of the hip, for arthroplasty)', ar: 'تصنيف كرو (خلل تنسج الورك، لتبديل المفصل)' },
      note: { en: 'Measured on an AP pelvis radiograph: how far the femoral head has subluxed (or risen) relative to the height of the pelvis, using the teardrop reference line.', ar: 'يُقاس على صورة الحوض الأمامية الخلفية: مدى تحرك رأس الفخذ (أو ارتفاعه) نسبة إلى ارتفاع الحوض باستخدام خط مرجعي عند القطرة الدمعية.' },
      grades: [
        ['I', 'Subluxation under 50%', 'تحرك أقل من ٥٠٪'],
        ['II', 'Subluxation 50 to 75%', 'تحرك ٥٠ إلى ٧٥٪'],
        ['III', 'Subluxation 75 to 100%', 'تحرك ٧٥ إلى ١٠٠٪'],
        ['IV', 'Subluxation over 100% (high dislocation)', 'تحرك أكثر من ١٠٠٪ (خلع عالٍ)']
      ],
      verify: V(2, 'Two sources agree on the four groups and the subluxation percentages: In Brief: Crowe classification (Clin Orthop Relat Res, PMC3008893) and OrthopaedicsOne. The source also gives proximal-migration cut-offs as a fraction of pelvic height; they are not shown here because the figures could not be checked against a second source. Original: Crowe et al., J Bone Joint Surg Am 1979.', 'مصدران متفقان على المجموعات الأربع ونسب التحرك: In Brief في CORR وOrthopaedicsOne. يذكر المصدر أيضًا حدود الارتفاع كنسبة من ارتفاع الحوض ولم تُعرض لتعذر التحقق منها بمصدر ثانٍ. الأصل: Crowe وآخرون JBJS Am 1979.'),
      sources: [
        { t: 'In Brief: Crowe classification, arthroplasty in developmental dysplasia of the hip. Clin Orthop Relat Res', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3008893/' },
        { t: 'OrthopaedicsOne: Hip dysplasia', u: 'https://www.orthopaedicsone.com/orthopaedicsone-articles-hip-dysplasia/' }
      ]
    },
    {
      id: 'paproskyfemur', region: 'hip',
      name: { en: 'Paprosky classification (femoral bone loss in revision hip arthroplasty)', ar: 'تصنيف بابروسكي (فقد عظم الفخذ في مراجعة تبديل الورك)' },
      note: { en: 'Describes metaphyseal and diaphyseal bone loss and the isthmus support. It guides the choice of revision stem; no treatment is given here.', ar: 'يصف فقد العظم المشاشي والجسمي ودعم البرزخ. يُوجه اختيار ساق المراجعة؛ لا يُعطى علاج هنا.' },
      grades: [
        ['I', 'Minimal metaphyseal bone loss; proximal femoral geometry kept', 'فقد مشاشي قليل؛ هندسة الفخذ القريبة محفوظة'],
        ['II', 'Extensive metaphyseal bone loss, minimal diaphyseal bone loss', 'فقد مشاشي واسع، فقد جسمي قليل'],
        ['IIIA', 'Extensive metaphyseal and diaphyseal bone loss, 4 cm or more of intact diaphyseal bone', 'فقد مشاشي وجسمي واسع، ٤ سم أو أكثر من الجسم سليم'],
        ['IIIB', 'Extensive metaphyseal and diaphyseal bone loss, under 4 cm of intact diaphyseal bone', 'فقد مشاشي وجسمي واسع، أقل من ٤ سم من الجسم سليم'],
        ['IV', 'Extensive metaphyseal and diaphyseal bone loss with a nonsupportive isthmus (often marked canal widening)', 'فقد مشاشي وجسمي واسع مع برزخ غير داعم (غالبًا اتساع واضح للقناة)']
      ],
      verify: V(2, 'Types I, II, IIIA (4 cm or more of intact diaphysis), IIIB (under 4 cm) and IV (no supportive isthmus) agree between the source already listed, a PMC review (PMC5289194, which cites the Della Valle and Paprosky description) and a World J Orthop review (PMC4133469).', 'الأنواع I وII وIIIA (٤ سم أو أكثر من الجسل السليم) وIIIB (أقل من ٤ سم) وIV (لا برزخ داعم) متفقة بين المصدر المدرج ومراجعتين (PMC5289194 وPMC4133469).'),
      sources: [
        { t: 'Classifications in Brief: The Paprosky classification of femoral bone loss. Clin Orthop Relat Res 2017', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5289194/' },
        { t: 'Management of bone loss of the proximal femur in revision hip arthroplasty (PMC4133469), not read for the type table', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4133469/' },
        { t: 'PMC5289194: Paprosky classification of femoral bone loss review', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5289194/' },
        { t: 'PMC4133469: Proximal femoral defects, Paprosky classification', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4133469/' }
      ]
    },
    {
      id: 'rockwood', region: 'upper',
      name: { en: 'Rockwood classification (acromioclavicular joint injury)', ar: 'تصنيف روكوود (إصابة المفصل الأخرمي الترقوي)' },
      note: { en: 'Types I to III are a sequence of increasing displacement and ligament injury; types IV to VI add the direction of clavicle displacement. Reliability between observers is moderate to poor, mostly for low grades.', ar: 'الأنواع I إلى III تسلسل متزايد للإزاحة وإصابة الأربطة؛ والأنواع IV إلى VI تضيف اتجاه إزاحة الترقوة. الاتفاق بين الأطباء متوسط إلى ضعيف، خصوصًا للدرجات المنخفضة.' },
      grades: [
        ['I', 'Mild sprain of the AC ligament; radiographs normal, clavicle not elevated', 'التواء خفيف في الرباط الأخرمي الترقوي؛ الأشعة طبيعية والترقوة غير مرتفعة'],
        ['II', 'AC ligament and capsule torn, CC ligaments sprained; AC joint widened (over about 7 mm) with minimal clavicular elevation (under 25% of acromial height)', 'تمزق الرباط الأخرمي والمحفظة مع التواء الأربطة الغرابية الترقوية؛ المفصل متسع (أكثر من نحو ٧ مم) مع ارتفاع بسيط للترقوة (أقل من ٢٥٪ من ارتفاع الأخرم)'],
        ['III', 'AC ligament, CC ligaments and capsule torn; clavicle elevated above the acromion, CC distance increased by about 25 to 100% compared with the other side', 'تمزق الأربطة والمحفظة؛ الترقوة مرتفعة فوق الأخرم، والمسافة الغرابية الترقوية متزايدة نحو ٢٥ إلى ١٠٠٪ مقارنة بالجانب الآخر'],
        ['IV', 'Clavicle displaced posteriorly into the trapezius (best seen on the axillary view); rare', 'الترقوة مزاحة للخلف داخل العضلة شبه المنحرفة (تُرى أفضل على الصورة الإبطية)؛ نادر'],
        ['V', 'Clavicle markedly elevated, CC distance more than double the other side', 'الترقوة مرتفعة بوضوح والمسافة الغرابية الترقوية أكثر من ضعف الجانب الآخر'],
        ['VI', 'Clavicle displaced inferiorly, beneath the acromion (VIa) or the coracoid (VIb); rare', 'الترقوة مزاحة للأسفل تحت الأخرم (VIa) أو تحت الناتئ الغرابي (VIb)؛ نادر']
      ],
      verify: V(2, 'Two sources agree on all six types: Classifications in Brief (Clin Orthop Relat Res 2017, PMC5174051) and Radiopaedia. The millimetre and percentage cut-offs are from Radiopaedia only. The ISAKOS subdivision of type III (IIIA stable, IIIB unstable) is not shown. Original: Rockwood, 1984.', 'مصدران متفقان على الأنواع الستة: Classifications in Brief وRadiopaedia. حدود المليمترات والنسب من Radiopaedia فقط. تقسيم ISAKOS للنوع III غير معروض. الأصل: Rockwood 1984.'),
      sources: [
        { t: 'Classifications in Brief: Rockwood classification of acromioclavicular joint separations. Clin Orthop Relat Res 2017', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5174051/' },
        { t: 'Radiopaedia: Rockwood classification of acromioclavicular joint injury', u: 'https://radiopaedia.org/articles/rockwood-classification-of-acromioclavicular-joint-injury' }
      ]
    },
    {
      id: 'herring', region: 'paeds',
      name: { en: 'Herring lateral pillar classification (Perthes disease)', ar: 'تصنيف هيرينغ للعمود الوحشي (داء بيرثس)' },
      note: { en: 'Assessed on the AP radiograph during the fragmentation stage. The lateral pillar is the lateral part of the femoral head epiphysis (about the lateral third on the AP view). Group B/C was added in 2004.', ar: 'يُقيَّم على الصورة الأمامية الخلفية في مرحلة التفتت. العمود الوحشي هو الجزء الوحشي من مشاش رأس الفخذ (نحو الثلث الوحشي). أُضيفت المجموعة B/C عام ٢٠٠٤.' },
      grades: [
        ['A', 'Lateral pillar not involved; full height kept', 'العمود الوحشي غير مصاب؛ الارتفاع كامل'],
        ['B', 'Lucency in the lateral pillar with some height loss, more than 50% of original height kept', 'شفافية في العمود الوحشي مع فقد بسيط للارتفاع، مع بقاء أكثر من ٥٠٪ من الارتفاع الأصلي'],
        ['B/C border', 'Thin or poorly ossified lateral pillar, or about 50% of height kept (or 50% kept but depressed relative to the central pillar)', 'عمود وحشي رقيق أو ضعيف التعظم، أو بقاء نحو ٥٠٪ من الارتفاع (أو ٥٠٪ مع هبوط نسبة للعمود المركزي)'],
        ['C', 'Less than 50% of lateral pillar height kept', 'بقاء أقل من ٥٠٪ من ارتفاع العمود الوحشي']
      ],
      verify: V(2, 'Two sources agree: Classifications in Brief (Clin Orthop Relat Res 2013, PMC3676599) and Radiopaedia. Treatment advice and outcome percentages in the paper are not reproduced. Originals: Herring et al. J Pediatr Orthop 1992; J Bone Joint Surg Am 2004;86:2103 (not opened).', 'مصدران متفقان: Classifications in Brief وRadiopaedia. لم تُنقل توصيات العلاج ونسب النتائج. الأصل: Herring وآخرون 1992 و2004 (لم تُفتح).'),
      sources: [
        { t: 'Classifications in Brief: The Herring lateral pillar classification for Legg-Calve-Perthes disease. Clin Orthop Relat Res 2013', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3676599/' },
        { t: 'Radiopaedia: Herring classification of Perthes disease', u: 'https://radiopaedia.org/articles/herring-classification-of-perthes-disease' }
      ]
    },
    {
      id: 'goutallier', region: 'upper',
      name: { en: 'Goutallier classification (fatty infiltration of rotator cuff muscle)', ar: 'تصنيف غوتالييه (التسلل الدهني لعضلات الكفة المدورة)' },
      note: { en: 'Best assessed on non-fat-saturated oblique-sagittal T1 MRI. Grades 3 and 4 are linked to poorer function after repair.', ar: 'يُقيَّم الأفضل على الرنين T1 السهمي المائل دون كبت الدهن. الدرجتان 3 و4 ترتبطان بوظيفة أسوأ بعد الإصلاح.' },
      grades: [
        ['0', 'Normal muscle', 'عضلة طبيعية'],
        ['1', 'Some fatty streaks', 'بعض الخطوط الدهنية'],
        ['2', 'Less fat than muscle (fat under 50%)', 'الدهن أقل من العضل (أقل من ٥٠٪)'],
        ['3', 'Fat equals muscle (about 50%)', 'الدهن يساوي العضل (نحو ٥٠٪)'],
        ['4', 'More fat than muscle (over 50%)', 'الدهن أكثر من العضل (أكثر من ٥٠٪)']
      ],
      verify: V(2, 'Grades 0 to 4 agree between the source already listed and Radiopaedia (Goutallier classification). Both give the fat versus muscle comparison for grades 2 to 4.', 'الدرجات 0 إلى 4 متفقة بين المصدر المدرج وRadiopaedia.'),
      sources: [
        { t: 'Radiopaedia: Goutallier classification of rotator cuff muscle fatty degeneration', u: 'https://radiopaedia.org/articles/goutallier-classification-of-rotator-cuff-muscle-fatty-degeneration' },
        { t: 'Classifications in Brief: Goutallier classification (text not retrieved)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4814439/' },
        { t: 'Radiopaedia: Goutallier classification of rotator cuff muscle fatty degeneration', u: 'https://radiopaedia.org/articles/goutallier-classification-of-rotator-cuff-muscle-fatty-degeneration' }
      ]
    },
    {
      id: 'loder', region: 'paeds',
      name: { en: 'Loder classification (slipped capital femoral epiphysis, stability)', ar: 'تصنيف لودر (انزلاق مشاش رأس الفخذ، الثبات)' },
      note: { en: 'Based on whether the child can bear weight on the affected side. It predicts the risk of osteonecrosis. Other SCFE systems (Southwick slip angle, temporal) are not listed here.', ar: 'يعتمد على قدرة الطفل على تحميل الوزن على الجانب المصاب. يتنبأ بخطر النخر العظمي. أنظمة أخرى (زاوية الانزلاق لساوثويك، الزمني) غير مدرجة.' },
      grades: [
        ['Stable', 'Able to bear weight on the affected side, with or without crutches. Osteonecrosis risk under about 10%', 'قادر على تحميل الوزن على الجانب المصاب مع عكازات أو دونها. خطر النخر أقل من نحو ١٠٪'],
        ['Unstable', 'Unable to bear weight even with crutches. Osteonecrosis reported in up to about 50% in the sources, 47% in the original 1993 series', 'غير قادر على تحميل الوزن حتى بالعكازات. أُبلغ عن النخر حتى نحو ٥٠٪ في المصادر و٤٧٪ في سلسلة ١٩٩٣ الأصلية']
      ],
      verify: V(2, 'Two sources agree: StatPearls (Slipped capital femoral epiphysis, NBK538302) and PM&R KnowledgeNow. Original: Loder et al., J Bone Joint Surg Am 1993;75:1134 (listed, not opened; the 47% figure is as quoted by StatPearls).', 'مصدران متفقان: StatPearls وPM&R KnowledgeNow. الأصل: Loder وآخرون JBJS Am 1993 (مدرج ولم يُفتح؛ رقم ٤٧٪ كما ينقله StatPearls).'),
      sources: [
        { t: 'StatPearls: Slipped capital femoral epiphysis (NBK538302)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK538302/' },
        { t: 'PM&R KnowledgeNow: Slipped capital femoral epiphysis', u: 'https://now.aapmr.org/slipped-capital-femoral-epiphysis/' },
        { t: 'Loder RT et al. Acute slipped capital femoral epiphysis: the importance of physeal stability. J Bone Joint Surg Am 1993;75:1134-1140', u: 'https://journals.lww.com/jbjsjournal/abstract/1993/08000/acute_slipped_capital_femoral_epiphysis__the.2.aspx' }
      ]
    },
    {
      id: 'ciernymader', region: 'trauma',
      name: { en: 'Cierny-Mader classification (adult osteomyelitis)', ar: 'تصنيف سييرني وميدر (التهاب العظم والنقي عند البالغين)' },
      note: { en: 'Combines an anatomical stage (1 to 4) with a host class (A, B, C), for example 3B. Described in 1984.', ar: 'يجمع مرحلة تشريحية (١ إلى ٤) مع فئة المضيف (A أو B أو C)، مثل 3B. وُصف عام ١٩٨٤.' },
      grades: [
        ['Stage 1 Medullary', 'Infection restricted to the bone marrow', 'العدوى محصورة في نقي العظم'],
        ['Stage 2 Superficial', 'Infection restricted to cortical bone', 'العدوى محصورة في القشرة'],
        ['Stage 3 Localized', 'Infection with clearly defined edges and preserved bone stability', 'عدوى بحدود واضحة مع بقاء ثبات العظم'],
        ['Stage 4 Diffuse', 'Infection spread through the whole bone circumference, with instability before or after debridement', 'عدوى منتشرة في كامل محيط العظم مع عدم ثبات قبل التنضير أو بعده'],
        ['Host A', 'Healthy host, no comorbidity', 'مضيف سليم دون أمراض مرافقة'],
        ['Host B (Bl local, Bs systemic)', 'Local compromise (for example smoking, chronic lymphoedema, venous stasis, large scars, radiotherapy fibrosis) or systemic compromise (for example diabetes, malnutrition, renal or hepatic failure, chronic hypoxia, neoplasm, extremes of age)', 'ضعف موضعي (مثل التدخين والوذمة اللمفية المزمنة والركود الوريدي والندوب الكبيرة وتليف الأشعة) أو ضعف جهازي (مثل السكري وسوء التغذية والفشل الكلوي أو الكبدي ونقص الأكسجة المزمن والأورام وأقصى الأعمار)'],
        ['Host C', 'Poor clinical condition: treatment is a higher risk than the osteomyelitis itself', 'حالة سريرية سيئة: العلاج أخطر من التهاب العظم نفسه']
      ],
      verify: V(2, 'All four anatomical stages (medullary, superficial, localized, diffuse) and all host classes (A normal, Bl local, Bs systemic, Bsl both, C treatment worse than the disease) now agree between the osteomyelitis treatment recommendations (PMC9428226) and StatPearls (NBK532250). The detailed stage-3 wording (clear margins, preserved stability) comes from PMC9428226; StatPearls calls it only localized spread. The example compromising-factor lists differ slightly between sources (StatPearls adds vessel disease, arteritis and peripheral neuropathy and does not list large scars or radiotherapy fibrosis); both lists are examples, not definitions, so the PMC9428226 wording is shown. The chronic osteomyelitis review PMC5367612 confirmed stages 1, 2 and 4. Original: Cierny and Mader 1984, reprinted Clin Orthop Relat Res 2003.', 'المراحل التشريحية الأربع (لبّية وسطحية وموضعية ومنتشرة) وفئات المضيف كلها (A سليم وBl موضعي وBs جهازي وBsl كلاهما وC العلاج أسوأ من المرض) متفقة الآن بين توصيات علاج التهاب العظم (PMC9428226) وStatPearls. صياغة المرحلة 3 التفصيلية (حدود واضحة وثبات محفوظ) من PMC9428226؛ ويسميها StatPearls انتشارًا موضعيًا فقط. تختلف قوائم عوامل الضعف المثالية قليلًا بين المصدرين (يضيف StatPearls أمراض الأوعية والتهاب الشرايين والاعتلال العصبي المحيطي ولا يذكر الندوب الكبيرة أو تليف الأشعة)؛ وكلتاهما أمثلة لا تعريفات، لذا عُرضت صياغة PMC9428226. الأصل: Cierny وMader 1984، أعيد نشره في Clin Orthop Relat Res 2003.'),
      sources: [
        { t: 'Recommendations for the treatment of osteomyelitis (PMC9428226), Table 2', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9428226/' },
        { t: 'Cierny G, Mader JT, Penninck JJ. The classic: a clinical staging system for adult osteomyelitis. Clin Orthop Relat Res 2003 (text not retrieved)', u: 'https://doi.org/10.1097/01.blo.0000088564.81746.62' },
        { t: 'PMC5367612: Chronic osteomyelitis review, Cierny-Mader table', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5367612/' },
        { t: 'StatPearls: Osteomyelitis (NBK532250), Cierny-Mader staging and host classes', u: 'https://ncbi.nlm.nih.gov/books/NBK532250/' }
      ]
    },
    {
      id: 'outerbridge', region: 'knee',
      name: { en: 'Outerbridge classification (articular cartilage lesion)', ar: 'تصنيف أوتربريدج (آفة الغضروف المفصلي)' },
      note: { en: 'Graded on direct visualisation, at arthroscopy or open surgery. Grades III and IV are linked to worse results in the studies cited.', ar: 'يُقيَّم بالرؤية المباشرة بالتنظير أو الجراحة المفتوحة. الدرجتان III وIV ترتبطان بنتائج أسوأ في الدراسات المذكورة.' },
      grades: [
        ['0', 'Normal cartilage', 'غضروف طبيعي'],
        ['I', 'Cartilage softening', 'ليونة الغضروف'],
        ['II', 'Fragmentation and fissuring up to 0.5 inch (about 1.3 cm) in diameter', 'تفتت وتشقق بقطر حتى ٠٫٥ إنش (نحو ١٫٣ سم)'],
        ['III', 'Fragmentation and fissuring over 0.5 inch in diameter', 'تفتت وتشقق بقطر أكثر من ٠٫٥ إنش'],
        ['IV', 'Cartilage erosion down to exposed subchondral bone', 'تآكل الغضروف حتى انكشاف العظم تحت الغضروف']
      ],
      verify: V(2, 'Two sources agree on the grade scale 0 to IV: Classifications in Brief (Clin Orthop Relat Res 2018, PMC6259817) and a PMC review of chondral lesions of the knee (PMC10468252), which gives the grade table used here. The 0.5 inch cut-off is from the second source; the Classifications in Brief text read did not state it. Original: Outerbridge, J Bone Joint Surg Br 1961.', 'مصدران متفقان على سلم الدرجات 0 إلى IV: Classifications in Brief ومراجعة PMC للآفات الغضروفية في الركبة التي منها جدول الدرجات. حد ٠٫٥ إنش من المصدر الثاني؛ ولم يذكره النص المقروء من Classifications in Brief. الأصل: Outerbridge 1961.'),
      sources: [
        { t: 'Classifications in Brief: Outerbridge classification of chondral lesions. Clin Orthop Relat Res 2018', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6259817/' },
        { t: 'Treatment of chondral lesions in the knee (PMC10468252), Table 1', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10468252/' }
      ]
    },
    {
      id: 'risser', region: 'paeds',
      name: { en: 'Risser staging (skeletal maturity, US system)', ar: 'تقسيم ريسر (النضج الهيكلي، النظام الأمريكي)' },
      note: { en: 'Ossification and fusion of the iliac crest apophysis on a frontal radiograph, used to estimate remaining growth in adolescent idiopathic scoliosis. The French system divides the crest into thirds. Limits: peak height velocity occurs at stage 0, and trunk growth can continue through stage 4.', ar: 'تعظم والتحام مشاش العرف الحرقفي على صورة أمامية، لتقدير النمو المتبقي في الجنف مجهول السبب عند المراهقين. النظام الفرنسي يقسم العرف إلى أثلاث. المحدوديات: ذروة سرعة النمو تحدث عند المرحلة 0 والنمو الجذعي قد يستمر حتى المرحلة 4.' },
      grades: [
        ['0', 'No ossification centre at the iliac crest apophysis', 'لا مركز تعظم في مشاش العرف الحرقفي'],
        ['1', 'Ossification of under 25% of the iliac crest', 'تعظم أقل من ٢٥٪ من العرف الحرقفي'],
        ['2', 'Ossification of 25 to 50%', 'تعظم ٢٥ إلى ٥٠٪'],
        ['3', 'Ossification of 50 to 75%', 'تعظم ٥٠ إلى ٧٥٪'],
        ['4', 'Ossification of over 75%', 'تعظم أكثر من ٧٥٪'],
        ['5', 'Complete ossification and fusion of the apophysis', 'تعظم كامل والتحام المشاش']
      ],
      verify: V(2, 'Two sources agree on the six stages (0 to 5): Radiopaedia and In Brief: The Risser Classification (Clin Orthop Relat Res 2012, PMC3392381). The quarter percentages for the US system are from Radiopaedia; the second source states stage 0 and stage 5 and the French thirds. Original: Risser, 1958.', 'مصدران متفقان على المراحل الست: Radiopaedia وIn Brief في CORR. نسب الأرباع للنظام الأمريكي من Radiopaedia؛ والمصدر الثاني يذكر المرحلتين 0 و5 وأثلاث النظام الفرنسي. الأصل: Risser 1958.'),
      sources: [
        { t: 'Radiopaedia: Risser staging system for skeletal maturity', u: 'https://radiopaedia.org/articles/risser-staging-system-for-skeletal-maturity' },
        { t: 'In Brief: The Risser classification, a classic tool for the clinician treating adolescent idiopathic scoliosis. Clin Orthop Relat Res 2012', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3392381/' }
      ]
    },
    {
      id: 'eatonlittler', region: 'upper',
      name: { en: 'Eaton-Littler classification (thumb carpometacarpal arthritis)', ar: 'تصنيف إيتون وليتلر (التهاب مفصل الإبهام الرسغي المشطي)' },
      note: { en: 'Four radiographic stages on a true lateral view of the trapeziometacarpal joint. Stage IV is as modified by Eaton and Glickel.', ar: 'أربع مراحل شعاعية على صورة جانبية حقيقية للمفصل شبه المنحرف المشطي. المرحلة IV كما عدّلها Eaton وGlickel.' },
      grades: [
        ['I', 'Normal or subtly widened joint space (synovitis, effusion or laxity)', 'مسافة مفصلية طبيعية أو متسعة قليلًا (التهاب زليل أو انصباب أو رخاوة)'],
        ['II', 'Slight joint space narrowing, sclerosis or cysts; osteophytes or loose bodies under 2 mm; subluxation under one third', 'تضيق خفيف للمسافة المفصلية مع تصلب أو أكياس؛ نابتات أو أجسام سائبة أقل من ٢ مم؛ خلع جزئي أقل من الثلث'],
        ['III', 'Advanced narrowing, sclerosis and cysts; osteophytes or loose bodies over 2 mm; subluxation over one third', 'تضيق متقدم مع تصلب وأكياس؛ نابتات أو أجسام سائبة أكثر من ٢ مم؛ خلع جزئي أكثر من الثلث'],
        ['IV', 'Changes of stage III plus scaphotrapezial (triscaphe) arthritis', 'تغيرات المرحلة III مع التهاب مفصل الزورقي وشبه المنحرف']
      ],
      verify: V(2, 'Two sources agree on the four stages: Classifications in Brief (Clin Orthop Relat Res 2016, PMC5085928) and Radiopaedia. The 2 mm and one-third cut-offs for stages II and III are from Radiopaedia only. Originals: Eaton and Littler, J Bone Joint Surg Am 1973; Eaton and Glickel 1987.', 'مصدران متفقان على المراحل الأربع: Classifications in Brief وRadiopaedia. حدا ٢ مم والثلث للمرحلتين II وIII من Radiopaedia فقط. الأصل: Eaton وLittler 1973 وEaton وGlickel 1987.'),
      sources: [
        { t: 'Classifications in Brief: The Eaton-Littler classification of thumb carpometacarpal joint arthrosis. Clin Orthop Relat Res 2016', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5085928/' },
        { t: 'Radiopaedia: Eaton-Littler classification of thumb carpometacarpal joint osteoarthritis', u: 'https://radiopaedia.org/articles/eaton-littler-classification-of-thumb-carpometacarpal-joint-osteoarthritis' }
      ]
    },
    {
      id: 'pipkin', region: 'hip',
      name: { en: 'Pipkin classification (femoral head fracture with hip dislocation)', ar: 'تصنيف بيبكن (كسر رأس الفخذ مع خلع الورك)' },
      note: { en: 'The fovea capitis divides types I and II. Type III has the worst risk of avascular necrosis in the sources and is the rarest.', ar: 'الحفرة المركزية (fovea) تفصل النوعين I وII. النوع III أخطر على النخر اللاوعائي وهو الأندر.' },
      grades: [
        ['I', 'Fracture below (caudal to) the fovea capitis; small, outside the weight-bearing surface', 'كسر تحت الحفرة المركزية؛ صغير وخارج سطح تحميل الوزن'],
        ['II', 'Fracture above (cephalad to) the fovea capitis; large, involves the weight-bearing surface', 'كسر فوق الحفرة المركزية؛ كبير ويشمل سطح تحميل الوزن'],
        ['III', 'Type I or II fracture with a femoral neck fracture', 'كسر من النوع I أو II مع كسر عنق الفخذ'],
        ['IV', 'Type I or II fracture with an acetabular fracture (usually posterior wall)', 'كسر من النوع I أو II مع كسر الحُق (غالبًا الجدار الخلفي)']
      ],
      verify: V(2, 'Two sources agree: Classifications in Brief (Clin Orthop Relat Res 2018, PMC5916590) and Radiopaedia. Original: Pipkin, J Bone Joint Surg Am 1957. The Yoon modification is not listed.', 'مصدران متفقان: Classifications in Brief وRadiopaedia. الأصل: Pipkin 1957. تعديل Yoon غير مدرج.'),
      sources: [
        { t: 'Classifications in Brief: The Pipkin classification of femoral head fractures. Clin Orthop Relat Res 2018', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5916590/' },
        { t: 'Radiopaedia: Pipkin classification of femoral head fractures', u: 'https://radiopaedia.org/articles/pipkin-classification-of-femoral-head-fractures' }
      ]
    },
    {
      id: 'thompsonepstein', region: 'hip',
      name: { en: 'Thompson and Epstein classification (posterior hip dislocation)', ar: 'تصنيف تومسون وإبستين (الخلع الخلفي للورك)' },
      note: { en: 'Based on the associated fracture. Type V is sub-classified by Pipkin. Complications were more frequent in type IV in the series cited by StatPearls.', ar: 'يعتمد على الكسر المرافق. النوع V يُصنف فرعيًا حسب بيبكن. كانت المضاعفات أكثر في النوع IV في السلسلة التي يذكرها StatPearls.' },
      grades: [
        ['I', 'Dislocation with or without a minor fracture', 'خلع مع كسر صغير أو دونه'],
        ['II', 'Dislocation with a large single fracture of the posterior acetabular rim', 'خلع مع كسر كبير مفرد في الحافة الخلفية للحُق'],
        ['III', 'Dislocation with comminution of the acetabular rim, with or without a major fragment', 'خلع مع تفتت حافة الحُق مع قطعة كبيرة أو دونها'],
        ['IV', 'Dislocation with fracture of the acetabular floor', 'خلع مع كسر قاع الحُق'],
        ['V', 'Dislocation with fracture of the femoral head (sub-classified by Pipkin)', 'خلع مع كسر رأس الفخذ (يُصنف فرعيًا حسب بيبكن)']
      ],
      verify: V(2, 'Two sources agree: StatPearls (Posterior hip dislocation, NBK459319; confirms the classification, type V by Pipkin and the Pipkin III/IV wording) and OrthopaedicsOne (the type I to V wording used here). Original: Thompson and Epstein, J Bone Joint Surg Am 1951;33:746.', 'مصدران متفقان: StatPearls (يؤكد التصنيف والنوع V حسب بيبكن) وOrthopaedicsOne (صياغة الأنواع I إلى V). الأصل: Thompson وEpstein 1951.'),
      sources: [
        { t: 'StatPearls: Posterior hip dislocation (NBK459319)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK459319/' },
        { t: 'OrthopaedicsOne: Posterior hip dislocations, Thompson and Epstein classification', u: 'https://www.orthopaedicsone.com/orthopaedicsone-articles-posterior-hip-dislocations-thompson-and-epstein-classification/' }
      ]
    },
    {
      id: 'reganmorrey', region: 'upper',
      name: { en: 'Regan and Morrey classification (coronoid fracture)', ar: 'تصنيف ريغان ومورّي (كسر الناتئ الإكليلي)' },
      note: { en: 'Based on the proportion of the coronoid involved on the lateral radiograph. There are no precise cut-offs between types I and II. Coronoid fractures are often associated with ligament injury and persistent elbow instability.', ar: 'يعتمد على نسبة الناتئ الإكليلي المصابة على الصورة الجانبية. لا حدود دقيقة بين النوعين I وII. غالبًا ترافق كسور الإكليلي إصابة الأربطة وعدم ثبات مستمر في المرفق.' },
      grades: [
        ['I', 'Avulsion (shear) of the tip of the coronoid', 'قلع (قص) لرأس الناتئ الإكليلي'],
        ['II', 'Single or comminuted fragment involving 50% or less of the coronoid (original: less than 50%)', 'قطعة مفردة أو مفتتة تشمل ٥٠٪ أو أقل من الناتئ (الأصل: أقل من ٥٠٪)'],
        ['III', 'Fragment involving more than 50% of the coronoid', 'قطعة تشمل أكثر من ٥٠٪ من الناتئ الإكليلي']
      ],
      verify: V(2, 'Types I to III agree between Classifications in Brief (PMC6437590), Radiopaedia (Coronoid process fracture) and Orthobullets (Coronoid fractures). The sources differ slightly at the type II limit (less than 50% versus 50% or less). Original: Regan and Morrey, J Bone Joint Surg Am 1989;71:1348.', 'الأنواع I إلى III متفقة بين PMC6437590 وRadiopaedia وOrthobullets. يختلفان قليلًا عند حد النوع II (أقل من ٥٠٪ مقابل ٥٠٪ أو أقل). الأصل: Regan وMorrey 1989.'),
      sources: [
        { t: 'Classifications in Brief: Regan-Morrey classification of coronoid fractures. Clin Orthop Relat Res 2019', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6437590/' },
        { t: 'Regan W, Morrey B. Fractures of the coronoid process of the ulna. J Bone Joint Surg Am 1989;71:1348-1354 (abstract not retrieved)', u: 'https://pubmed.ncbi.nlm.nih.gov/2793888/' },
        { t: 'Radiopaedia: Coronoid process fracture', u: 'https://radiopaedia.org/articles/coronoid-process-fracture' },
        { t: 'Orthobullets: Coronoid fractures', u: 'https://www.orthobullets.com/trauma/1020/coronoid-fractures' }
      ]
    },
    {
      id: 'allman', region: 'upper',
      name: { en: 'Allman classification (clavicle fracture, by location)', ar: 'تصنيف ألمان (كسر الترقوة حسب الموقع)' },
      note: { en: 'Location only. Neer later divided group II (distal) by the coracoclavicular ligaments; that refinement is not listed here.', ar: 'حسب الموقع فقط. قسّم نير لاحقًا المجموعة II (البعيدة) حسب الأربطة الغرابية الترقوية، ولا يُدرج هذا التعديل هنا.' },
      grades: [
        ['I', 'Middle third (midshaft); the most common', 'الثلث الأوسط؛ الأكثر شيوعًا'],
        ['II', 'Distal (lateral) third', 'الثلث البعيد (الوحشي)'],
        ['III', 'Proximal (medial) third', 'الثلث القريب (الإنسي)']
      ],
      verify: V(2, 'Two sources agree on the three groups: StatPearls (Clavicle fracture, NBK507892) and Medscape (Clavicle fractures). Original: Allman, J Bone Joint Surg Am 1967;49:774.', 'مصدران متفقان على المجموعات الثلاث: StatPearls وMedscape. الأصل: Allman 1967.'),
      sources: [
        { t: 'StatPearls: Clavicle fracture (NBK507892)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK507892/' },
        { t: 'Medscape: Clavicle fractures', u: 'https://emedicine.medscape.com/article/92429-overview' }
      ]
    },
    {
      id: 'walch', region: 'upper',
      name: { en: 'Walch classification (glenoid morphology in shoulder arthritis)', ar: 'تصنيف والش (شكل الحُق في فصال الكتف)' },
      note: { en: 'Based on axial CT. Inter-observer reliability is reported as only fair to moderate, and the line between B and C is debated.', ar: 'يعتمد على الأشعة المقطعية المحورية. الاتفاق بين الأطباء متوسط إلى ضعيف في الدراسات، والحد بين B وC موضع جدل.' },
      grades: [
        ['A1', 'Centred (symmetric) arthritis, minor central wear, no posterior subluxation', 'فصال متناظر مركزي، تآكل مركزي بسيط، بلا خلع خلفي جزئي'],
        ['A2', 'Centred arthritis with severe central wear', 'فصال مركزي مع تآكل مركزي شديد'],
        ['B1', 'Posterior subluxation; posterior joint-space narrowing, sclerosis, osteophytes, no obvious glenoid erosion', 'خلع خلفي جزئي؛ تضيق المفصل الخلفي وتصلب وزوائد عظمية دون تآكل واضح'],
        ['B2', 'Posterior subluxation with obvious posterior glenoid erosion (biconcave glenoid)', 'خلع خلفي جزئي مع تآكل خلفي واضح (حُق ثنائي التقعر)'],
        ['C', 'Glenoid retroversion over 25 degrees (dysplastic), regardless of erosion or head position', 'انقلاب خلفي للحُق أكثر من ٢٥ درجة (خلل تنسج)، بغض النظر عن التآكل أو موضع الرأس']
      ],
      verify: V(2, 'Types A1, A2, B1, B2 and C agree between PMC5539019 and Radiopaedia (Walch classification of glenoid morphology). Radiopaedia also lists the later B3 (monoconcave, over 15 degrees retroversion or over 70% posterior subluxation) and splits C into C1 and C2; these are not shown here.', 'الأنواع A1 وA2 وB1 وB2 وC متفقة بين PMC5539019 وRadiopaedia. يذكر Radiopaedia أيضًا B3 اللاحق وتقسيم C إلى C1 وC2 وهي غير معروضة هنا.'),
      sources: [
        { t: 'Review of glenoid morphology classification, Walch (PMC5539019)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5539019/' },
        { t: 'Radiopaedia: Walch classification (not extracted)', u: 'https://radiopaedia.org/articles/walch-classification' },
        { t: 'Radiopaedia: Walch classification of glenoid morphology', u: 'https://radiopaedia.org/articles/walch-classification-of-glenoid-morphology-1' }
      ]
    },
    {
      id: 'catterall', region: 'paeds',
      name: { en: 'Catterall classification (Perthes disease)', ar: 'تصنيف كاتيرال (مرض بيرثس)' },
      note: { en: 'Based on how much of the femoral head epiphysis is involved on radiographs. Often used alongside Herring (lateral pillar).', ar: 'يعتمد على مقدار إصابة مشاش رأس الفخذ في الأشعة. يُستخدم غالبًا مع تصنيف هيرينغ (العمود الوحشي).' },
      grades: [
        ['I', 'Anterior epiphysis only', 'المشاش الأمامي فقط'],
        ['II', 'Anterior epiphysis with a clear sequestrum', 'المشاش الأمامي مع قطعة ميتة (sequestrum) واضحة'],
        ['III', 'Most of the head involved; only a small part of the epiphysis is spared (head-within-head appearance)', 'معظم الرأس مصاب ويبقى جزء صغير سليم (مظهر رأس داخل رأس)'],
        ['IV', 'Whole head involved, complete collapse and flattening', 'الرأس كله مصاب مع انهيار كامل وتسطح']
      ],
      verify: V(2, 'Two sources agree on the four groups: Radiopaedia (Catterall classification) and a Radiopaedia teaching case / POSNA study guide wording. Original: Catterall, J Bone Joint Surg Br 1971;53:37. Radiopaedia calls them stages, others groups.', 'مصدران متفقان على المجموعات الأربع: Radiopaedia وصفحة حالة تعليمية/دليل POSNA. الأصل: Catterall 1971. يسميها Radiopaedia مراحل وغيره مجموعات.'),
      sources: [
        { t: 'Radiopaedia: Catterall classification', u: 'https://radiopaedia.org/articles/catterall-classification' },
        { t: 'Radiopaedia case: Legg-Calve-Perthes disease, Catterall classification', u: 'https://radiopaedia.org/cases/legg-calve-perthes-disease-catterall-classification-1' },
        { t: 'POSNA study guide: Legg-Calve-Perthes disease', u: 'https://posna.org/physician-education/study-guide/legg-calve-perthes-disease' }
      ]
    },
    {
      id: 'capitellum', region: 'upper',
      name: { en: 'Bryan and Morrey classification (capitellum fracture)', ar: 'تصنيف براين ومورّي (كسر الكُندُلة / capitellum)' },
      note: { en: 'Fractures that look isolated to the capitellum are often more complex; look for associated injury. Type IV was added later (McKee modification, per Radiopaedia). The Dubberley classification is not listed.', ar: 'الكسور التي تبدو محصورة في الكُندُلة غالبًا أعقد؛ ابحث عن إصابات مرافقة. أُضيف النوع IV لاحقًا (تعديل McKee حسب Radiopaedia). تصنيف Dubberley غير مدرج.' },
      grades: [
        ['I', 'Hahn-Steinthal: large osteochondral fragment, the whole capitellum (trochlea may be involved)', 'هان-شتاينثال: قطعة عظمية غضروفية كبيرة تشمل الكُندُلة كاملة (قد تشمل المِدحلة)'],
        ['II', 'Kocher-Lorenz: shell of articular cartilage with minimal subchondral bone', 'كوخر-لورنز: قشرة غضروف مفصلي مع عظم تحت الغضروف قليل'],
        ['III', 'Comminuted or compressed fracture of the capitellum (named Grantham or Broberg-Morrey in different sources)', 'كسر مفتت أو منضغط في الكُندُلة (يُنسب إلى Grantham أو Broberg-Morrey حسب المصدر)'],
        ['IV', 'Coronal shear fracture of the capitellum extending into the trochlea (single source)', 'كسر قص إكليلي في الكُندُلة يمتد إلى المِدحلة (مصدر واحد)']
      ],
      verify: V(2, 'Types I to III agree between Cambridge Orthopaedics (Easy Trauma, capitellum) and Radiopaedia (Capitellum fracture); the name attached to type III differs. Type IV is from Radiopaedia only.', 'الأنواع I إلى III متفقة بين Cambridge Orthopaedics وRadiopaedia مع اختلاف اسم النوع III. النوع IV من Radiopaedia فقط.'),
      sources: [
        { t: 'Cambridge Orthopaedics: Capitellum fractures classification', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/elbow/capitellum.htm' },
        { t: 'Radiopaedia: Capitellum fracture', u: 'https://radiopaedia.org/articles/capitellum-fracture' }
      ]
    },
    {
      id: 'paproskyacet', region: 'hip',
      name: { en: 'Paprosky classification (acetabular bone loss in revision hip arthroplasty)', ar: 'تصنيف بابروسكي (فقد عظم الحُق في مراجعة الورك الاصطناعي)' },
      note: { en: 'Based on radiographic signs: superior migration of the hip centre, ischial lysis, teardrop lysis and the Kohler line. Figures below are summarised; check the original table.', ar: 'يعتمد على علامات شعاعية: هجرة مركز الورك للأعلى، وتآكل الإسك، وتآكل الدمعة (teardrop)، وخط كولر. الأرقام ملخصة؛ راجع الجدول الأصلي.' },
      grades: [
        ['1', 'Minimal deformity, intact rim, no migration', 'تشوه ضئيل، حافة سليمة، بلا هجرة'],
        ['2A', 'Superomedial migration under 2 cm, rim largely intact', 'هجرة علوية إنسية أقل من ٢ سم، الحافة سليمة غالبًا'],
        ['2B', 'Superolateral migration under 2 cm, superior rim deficient', 'هجرة علوية وحشية أقل من ٢ سم، الحافة العلوية ناقصة'],
        ['2C', 'Medial migration with medial wall (Kohler line) disrupted', 'هجرة إنسية مع انقطاع الجدار الإنسي (خط كولر)'],
        ['3A', 'Superolateral migration over 2 cm, moderate ischial lysis', 'هجرة علوية وحشية أكثر من ٢ سم مع تآكل إسك متوسط'],
        ['3B', 'Superomedial migration over 2 cm, severe lysis, Kohler line disrupted', 'هجرة علوية إنسية أكثر من ٢ سم مع تآكل شديد وانقطاع خط كولر']
      ],
      verify: V(2, 'The type pattern (1; 2A superior migration; 2B superolateral; 2C medial wall; 3A and 3B progressive superior rim deficiency) agrees between PMC3792247, a copy of the original Paprosky paper (J Arthroplasty 1994) and PMC3676616. The numeric migration cut-offs (2 cm) and the lysis wording come from PMC3792247 only; check them in the original table.', 'نمط الأنواع (1 وA2 وB2 وC2 و3A و3B) متفق بين PMC3792247 ونسخة من ورقة Paprosky الأصلية وPMC3676616. حدود الهجرة الرقمية (٢ سم) وصياغة التآكل من PMC3792247 فقط؛ راجع الجدول الأصلي.'),
      sources: [
        { t: 'Acetabular bone loss review table, Paprosky classification (PMC3792247)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3792247/' },
        { t: 'Paprosky WG et al. Acetabular defect classification and surgical reconstruction in revision arthroplasty (original description, copy)', u: 'https://rlhots.com/wp-content/uploads/2015/09/Acetabular-defect-classification-and-surgical-reconstruction-in-revision-arthroplasty.pdf' },
        { t: 'PMC3676616: Radiographic scoring guide based on the Paprosky system', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3676616/' }
      ]
    },
    {
      id: 'greenobrien', region: 'upper',
      name: { en: 'Green and O\'Brien classification (thumb metacarpal base fractures)', ar: 'تصنيف غرين وأوبراين (كسور قاعدة مشط الإبهام)' },
      note: { en: 'Most types are usually just called by their eponyms: Bennett and Rolando.', ar: 'غالبًا تُسمى الأنواع بأسمائها: بينيت ورولاندو.' },
      grades: [
        ['I', 'Simple intra-articular fracture (Bennett: partial articular fracture of the volar-ulnar base)', 'كسر مفصلي بسيط (بينيت: كسر مفصلي جزئي في القاعدة الراحية الزندية)'],
        ['II', 'Comminuted intra-articular fracture (Rolando)', 'كسر مفصلي مفتت (رولاندو)'],
        ['III', 'Extra-articular fracture at the base (pseudo-Bennett)', 'كسر خارج المفصل عند القاعدة (شبيه بينيت)'],
        ['IV', 'Epiphyseal (physeal) fracture', 'كسر مشاشي (في الأطفال)']
      ],
      verify: V(2, 'Two sources agree: Radiopaedia (Green and O\'Brien classification) for the four types, and StatPearls (Rolando fracture, NBK542207) for the Bennett and Rolando definitions.', 'مصدران متفقان: Radiopaedia للأنواع الأربعة وStatPearls لتعريف بينيت ورولاندو.'),
      sources: [
        { t: 'Radiopaedia: Green and O\'Brien classification of thumb metacarpal fractures', u: 'https://radiopaedia.org/articles/green-and-obrien-classification-of-thumb-metacarpal-fractures' },
        { t: 'StatPearls: Rolando fracture (NBK542207)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK542207/' }
      ]
    },
    {
      id: 'patella', region: 'knee',
      name: { en: 'Patellar fracture patterns (descriptive)', ar: 'أنماط كسر الرضفة (وصفي)' },
      note: { en: 'A descriptive pattern list, not a numbered score. A skyline view helps find vertical and marginal fractures. Check the extensor mechanism.', ar: 'قائمة أنماط وصفية وليست درجات مرقمة. تساعد الصورة المماسية (skyline) في كشف الكسور العمودية والحافية. افحص الجهاز الباسط.' },
      grades: [
        ['Transverse', 'Most common; often from indirect quadriceps loading', 'الأشيع؛ غالبًا من شد غير مباشر للعضلة رباعية الرؤوس'],
        ['Comminuted / stellate', 'Direct blow; often with cartilage damage', 'ضربة مباشرة؛ غالبًا مع أذى غضروفي'],
        ['Vertical / marginal', 'Least common; extensor mechanism usually intact', 'الأقل شيوعًا؛ الجهاز الباسط سليم غالبًا'],
        ['Osteochondral', 'After patellar dislocation, usually the medial facet', 'بعد خلع الرضفة، عادة من الوجه الإنسي']
      ],
      verify: V(2, 'Two sources agree on the patterns: Radiopaedia (Patellar fracture) and orthofracs (Patellar fractures).', 'مصدران متفقان على الأنماط: Radiopaedia وorthofracs.'),
      sources: [
        { t: 'Radiopaedia: Patellar fracture', u: 'https://radiopaedia.org/articles/patellar-fracture-2' },
        { t: 'orthofracs: Patellar fractures classification', u: 'https://www.orthofracs.com/adult-fractures/principles/classifications/patellar-fractures/' }
      ]
    },
    {
      id: 'meyersmckeever', region: 'paeds',
      name: { en: 'Meyers and McKeever classification (tibial spine / ACL avulsion fracture)', ar: 'تصنيف مايرز وماكيفر (كسر الشوكة الظنبوبية / قلع الرباط الصليبي الأمامي)' },
      note: { en: 'Mostly used in children and adolescents. Subtype IIIb and type IV come from later modifications; the orthofracs page lists them and POSNA names types I to III only.', ar: 'يُستخدم غالبًا عند الأطفال والمراهقين. النوع IIIb والنوع IV من تعديلات لاحقة تذكرها orthofracs، بينما تذكر POSNA الأنواع I إلى III فقط.' },
      grades: [
        ['I', 'Undisplaced or minimally displaced (partial elevation)', 'غير منزاح أو انزياح بسيط (ارتفاع جزئي)'],
        ['II', 'Anterior elevation with the posterior hinge intact', 'ارتفاع أمامي مع بقاء المفصلة الخلفية سليمة'],
        ['III', 'Completely displaced from the tibial bed (IIIa no contact; IIIb rotated)', 'انزياح كامل عن مكانه (IIIa بلا تماس؛ IIIb مع دوران)'],
        ['IV', 'Comminuted (added by Zaricznyj)', 'مفتت (أضافه Zaricznyj)']
      ],
      verify: V(2, 'Types I to III agree between POSNA (Tibial spine fractures study guide) and orthofracs (Tibial spine fractures). IIIa/IIIb and IV from orthofracs only. Original: Meyers and McKeever, J Bone Joint Surg Am 1959.', 'الأنواع I إلى III متفقة بين POSNA وorthofracs. IIIa/IIIb وIV من orthofracs فقط. الأصل: Meyers وMcKeever 1959.'),
      sources: [
        { t: 'POSNA: Tibial spine fractures study guide', u: 'https://posna.org/physician-education/study-guide/tibial-spine-fractures' },
        { t: 'orthofracs: Tibial spine fractures classification', u: 'https://www.orthofracs.com/adult-fractures/principles/classifications/tibial-spine-fractures/' }
      ]
    },
    {
      id: 'transitional', region: 'paeds',
      name: { en: 'Transitional ankle fractures (juvenile Tillaux and triplane)', ar: 'كسور الكاحل الانتقالية (تيلو اليافع والثلاثية المستويات)' },
      note: { en: 'Occur in adolescents as the distal tibial physis closes asymmetrically (about 14 years in girls and 16 in boys). Both are external rotation injuries. CT is often used to map the fragments. Dias-Tachdjian (the paediatric counterpart of Lauge-Hansen) is not detailed here.', ar: 'تحدث عند المراهقين مع الإغلاق غير المتناظر لصفيحة النمو الظنبوبية البعيدة (نحو ١٤ سنة للبنات و١٦ للأولاد). كلاهما إصابة دوران خارجي. كثيرًا ما تُستخدم الأشعة المقطعية لتحديد القطع. تصنيف Dias-Tachdjian (المقابل الطفلي لـ Lauge-Hansen) غير مفصل هنا.' },
      grades: [
        ['Juvenile Tillaux', 'Salter-Harris III fracture of the anterolateral distal tibial epiphysis (biplane); supinated foot, external rotation, avulsion by the anteroinferior tibiofibular ligament', 'كسر سالتر-هاريس III في المشاش الأمامي الوحشي للظنبوب البعيد (ثنائي المستوى)؛ قدم مقلوبة مع دوران خارجي وقلع بالرباط الظنبوبي الشظوي الأمامي السفلي'],
        ['Triplane', 'Multiple fracture lines in three planes (two-part or three-part); about 5 to 15% of paediatric ankle fractures', 'خطوط كسر متعددة في ثلاثة مستويات (جزءان أو ثلاثة)؛ نحو ٥ إلى ١٥٪ من كسور كاحل الأطفال']
      ],
      verify: V(2, 'Two sources agree: Musculoskeletal Key (Transitional ankle fractures) and a PMC review of paediatric ankle fractures (PMC7851308). Triplane description is the general definition only; detailed subtypes are not listed.', 'مصدران متفقان: Musculoskeletal Key ومراجعة PMC7851308. وصف الثلاثية المستويات عام فقط ولا تُدرج الأنواع الفرعية.'),
      sources: [
        { t: 'Musculoskeletal Key: Transitional ankle fractures, juvenile Tillaux and triplane', u: 'https://musculoskeletalkey.com/transitional-ankle-fractures-juvenile-tillaux-and-triplane-fractures/' },
        { t: 'PMC review: paediatric ankle fractures (PMC7851308)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7851308/' },
        { t: 'Cambridge Orthopaedics: Paediatric ankle fractures (Dias-Tachdjian)', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/paediatric/p%20ankle/paediatric_ankle_fractures.htm' }
      ]
    },
    {
      id: 'lenke', region: 'spine',
      name: { en: 'Lenke classification (adolescent idiopathic scoliosis)', ar: 'تصنيف لينكي (الجنف مجهول السبب عند المراهقين)' },
      note: { en: 'Three parts: curve type (1 to 6), lumbar modifier (A, B, C) and sagittal thoracic modifier (-, N, +). Needs AP, lateral and supine side-bending films. The classification is written like "1A-" or "5C+".', ar: 'ثلاثة أجزاء: نوع المنحنى (١ إلى ٦) ومعدّل قطني (A وB وC) ومعدّل سهمي صدري (- وN و+). يحتاج صورًا أمامية وجانبية وصور انحناء جانبي مستلقيًا. يُكتب مثل "1A-" أو "5C+".' },
      grades: [
        ['Type 1', 'Main thoracic curve (major); proximal thoracic and thoracolumbar/lumbar curves nonstructural', 'منحنى صدري رئيسي (الأكبر)؛ المنحنيان الصدري العلوي والقطني/الصدري القطني غير بنيويين'],
        ['Type 2', 'Double thoracic: structural proximal thoracic curve plus main thoracic major curve', 'صدري مزدوج: منحنى صدري علوي بنيوي مع صدري رئيسي أكبر'],
        ['Type 3', 'Double major: main thoracic major curve plus structural thoracolumbar/lumbar curve', 'مزدوج رئيسي: صدري رئيسي أكبر مع منحنى قطني/صدري قطني بنيوي'],
        ['Type 4', 'Triple major: structural proximal thoracic, main thoracic and thoracolumbar/lumbar curves; the main thoracic or thoracolumbar/lumbar curve is the largest', 'ثلاثي رئيسي: ثلاثة منحنيات بنيوية (صدري علوي وصدري رئيسي وقطني/صدري قطني)'],
        ['Type 5', 'Thoracolumbar/lumbar curve (major), structural, with nonstructural thoracic curves', 'منحنى قطني/صدري قطني بنيوي (الأكبر) مع منحنيات صدرية غير بنيوية'],
        ['Type 6', 'Thoracolumbar/lumbar major curve with a structural main thoracic curve', 'منحنى قطني/صدري قطني أكبر مع منحنى صدري رئيسي بنيوي'],
        ['Structural minor curve', 'Residual coronal curve 25 degrees or more on supine bending, or kyphosis 20 degrees or more (T2-T5 for the proximal thoracic curve; T10-L2 for the main thoracic and thoracolumbar/lumbar curves)', 'منحنى ثانوي بنيوي: انحناء متبقٍ ٢٥ درجة أو أكثر في الانحناء الجانبي، أو حدب ٢٠ درجة أو أكثر (T2-T5 للصدري العلوي؛ T10-L2 للصدري الرئيسي والقطني)'],
        ['Lumbar modifier A', 'Central sacral vertical line (CSVL) falls between the pedicles at the lumbar apex', 'الخط العمودي المركزي للعجز بين العُنيقات عند قمة المنحنى القطني'],
        ['Lumbar modifier B', 'CSVL touches the apical vertebral pedicle', 'الخط يلامس عُنيقة الفقرة القمية'],
        ['Lumbar modifier C', 'CSVL does not touch the apical vertebral body or pedicle', 'الخط لا يلامس جسم الفقرة القمية ولا عُنيقتها'],
        ['Sagittal modifier -', 'T5-T12 kyphosis under 10 degrees (hypokyphosis)', 'حدب T5-T12 أقل من ١٠ درجات'],
        ['Sagittal modifier N', 'T5-T12 kyphosis 10 to 40 degrees (normal)', 'حدب T5-T12 من ١٠ إلى ٤٠ درجة'],
        ['Sagittal modifier +', 'T5-T12 kyphosis over 40 degrees (hyperkyphosis)', 'حدب T5-T12 أكثر من ٤٠ درجة']
      ],
      verify: V(2, 'Two sources agree: AO Surgery Reference (Lenke classification: regions, structural criteria and modifiers) and a PMC review of AIS classification systems (PMC6259994: curve types 1 to 6). Original: Lenke et al., J Bone Joint Surg Am 2001;83:1169. The curve-type decision table itself is only summarised here.', 'مصدران متفقان: AO Surgery Reference (المعايير والمعدّلات) ومراجعة PMC6259994 (الأنواع 1 إلى 6). الأصل: Lenke وآخرون 2001. جدول القرار نفسه ملخص هنا فقط.'),
      sources: [
        { t: 'AO Surgery Reference: Lenke classification', u: 'https://surgeryreference.aofoundation.org/spine/deformities/adolescent-idiopathic-scoliosis/further-reading/lenke-classification' },
        { t: 'PMC review: adolescent idiopathic scoliosis classification systems (PMC6259994)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6259994/' }
      ]
    },
    {
      id: 'schenck', region: 'knee',
      name: { en: 'Schenck classification (knee dislocation, KD)', ar: 'تصنيف شينك (خلع الركبة، KD)' },
      note: { en: 'Based on which ligaments are torn. Vascular injury is reported in 5 to 15% of knee dislocations, highest in KD IV (StatPearls). The Kennedy classification (direction of tibial displacement) is not listed.', ar: 'يعتمد على الأربطة الممزقة. تُذكر إصابة الأوعية في ٥ إلى ١٥٪ من خلوع الركبة وهي الأعلى في KD IV (StatPearls). تصنيف كينيدي (اتجاه إزاحة الظنبوب) غير مدرج.' },
      grades: [
        ['KD I', 'Multiligament injury with either the ACL or the PCL', 'إصابة متعددة الأربطة مع الصليبي الأمامي أو الخلفي'],
        ['KD II', 'ACL and PCL both torn; both collaterals intact', 'تمزق الصليبيين الأمامي والخلفي مع سلامة الجانبيين'],
        ['KD III', 'ACL and PCL plus one collateral complex: KD IIIM (medial, MCL) or KD IIIL (lateral, LCL/posterolateral corner)', 'الصليبيان مع جانبي واحد: KD IIIM (الإنسي) أو KD IIIL (الوحشي)'],
        ['KD IV', 'ACL, PCL, and both collateral complexes torn', 'تمزق الصليبيين والجانبيين كليهما'],
        ['KD V', 'Multiligament injury with a periarticular fracture', 'إصابة متعددة الأربطة مع كسر حول المفصل']
      ],
      verify: V(2, 'Two sources agree on KD I to V: Radiopaedia (Schenck classification of knee dislocation) and StatPearls (Knee dislocation, NBK470595). Original: Schenck, J Knee Surg 1994 (not retrieved).', 'مصدران متفقان على KD I إلى V: Radiopaedia وStatPearls. الأصل: Schenck 1994 (لم يُسترجع).'),
      sources: [
        { t: 'Radiopaedia: Schenck classification of knee dislocation', u: 'https://radiopaedia.org/articles/schenck-classification-of-knee-dislocation' },
        { t: 'StatPearls: Knee dislocation (NBK470595)', u: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK470595/' }
      ]
    },
    {
      id: 'doyle', region: 'upper',
      name: { en: 'Doyle classification (mallet finger)', ar: 'تصنيف دويل (إصبع المطرقة)' },
      note: { en: 'Soft tissue (tendinous) versus bony mallet is the first useful split. Sub-types of type IV come from the Cambridge page and are not in StatPearls.', ar: 'التفريق بين النمط الوتري والعظمي هو أول تقسيم مفيد. الأنواع الفرعية للنوع IV من Cambridge وليست في StatPearls.' },
      grades: [
        ['I', 'Closed injury (blunt), loss of tendon continuity, with or without a small dorsal avulsion fracture', 'إصابة مغلقة مع فقد استمرارية الوتر، مع كسر قلعي صغير أو دونه'],
        ['II', 'Open injury: laceration at or proximal to the DIP joint with loss of tendon continuity', 'إصابة مفتوحة: جرح عند المفصل بين السلاميات البعيد أو قبله مع قطع الوتر'],
        ['III', 'Open injury: deep abrasion with loss of skin, subcutaneous cover and tendon substance', 'إصابة مفتوحة: سحجة عميقة مع فقد الجلد والنسيج تحت الجلد والوتر'],
        ['IV', 'Mallet fracture of the distal phalanx: (A) physeal fracture in children; (B) hyperflexion, articular surface 20 to 50%; (C) hyperextension, articular surface usually over 50%, with volar subluxation', 'كسر مطرقي في السلامية البعيدة: (A) كسر صفيحة النمو عند الأطفال؛ (B) انثناء مفرط، سطح مفصلي ٢٠ إلى ٥٠٪؛ (C) بسط مفرط، سطح مفصلي غالبًا أكثر من ٥٠٪ مع خلع جزئي راحي']
      ],
      verify: V(2, 'Two sources agree on types I to IV: StatPearls (Mallet finger, NBK459373) and Cambridge Orthopaedics EasyTrauma (Mallet finger). Original: Doyle, in Green, Operative Hand Surgery 1993.', 'مصدران متفقان على الأنواع I إلى IV: StatPearls وCambridge Orthopaedics. الأصل: Doyle 1993.'),
      sources: [
        { t: 'StatPearls: Mallet finger (NBK459373)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK459373/' },
        { t: 'Cambridge Orthopaedics: Mallet finger classification', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/hand/mallet.htm' }
      ]
    },
    {
      id: 'snyder', region: 'upper',
      name: { en: 'Snyder classification (SLAP lesions of the superior labrum)', ar: 'تصنيف سنايدر (آفات SLAP في الشفا العلوي)' },
      note: { en: 'Described at arthroscopy (1990). Reproducibility between surgeons is limited. Type II is the most common. Later extensions (Morgan type II subtypes, Maffet types V to VII) are not listed.', ar: 'وُصف بالتنظير (١٩٩٠). الاتفاق بين الجراحين محدود. النوع II هو الأشيع. التوسعات اللاحقة (Morgan وMaffet) غير مدرجة.' },
      grades: [
        ['I', 'Degenerative fraying of the superior labrum free edge; peripheral attachment intact; biceps anchor stable', 'تهرؤ تنكسي في الحافة الحرة للشفا العلوي مع سلامة الارتباط المحيطي وثبات مرساة الرأس الطويل للعضلة ذات الرأسين'],
        ['II', 'Detachment of the superior labrum and biceps from the glenoid; unstable labral-biceps anchor', 'انفصال الشفا العلوي والرأس الطويل عن الحُق مع عدم ثبات المرساة'],
        ['III', 'Bucket-handle tear of the superior labrum; biceps anchor intact', 'تمزق يد السطل في الشفا العلوي مع سلامة مرساة الرأس الطويل'],
        ['IV', 'Bucket-handle labral tear displaced into the joint, extending into the biceps tendon root', 'تمزق يد السطل منزاح داخل المفصل ويمتد إلى جذر وتر الرأس الطويل']
      ],
      verify: V(2, 'Two sources agree on types I to IV: Classifications in Brief (Snyder classification of SLAP lesions, PMC4965366) and a PMC review of SLAP lesions (PMC6110059). Original: Snyder et al., Arthroscopy 1990;6:274.', 'مصدران متفقان على الأنواع I إلى IV: PMC4965366 وPMC6110059. الأصل: Snyder وآخرون 1990.'),
      sources: [
        { t: 'Classifications in Brief: The Snyder classification of SLAP lesions. Clin Orthop Relat Res 2016', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4965366/' },
        { t: 'PMC review of SLAP lesions (PMC6110059)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6110059/' }
      ]
    },
    {
      id: 'rorabeck', region: 'knee',
      name: { en: 'Lewis and Rorabeck classification (periprosthetic distal femur fracture after total knee replacement)', ar: 'تصنيف لويس ورورابيك (كسر الفخذ البعيد حول مفصل الركبة الاصطناعي)' },
      note: { en: 'Based on displacement and whether the femoral component is stable. Alternative: Kim et al. (distal bone stock, component position and fixation, reducibility), not listed.', ar: 'يعتمد على الإزاحة وثبات المكوّن الفخذي. بديل: Kim وآخرون (غير مدرج).' },
      grades: [
        ['I', 'Undisplaced fracture; prosthesis well fixed', 'كسر غير منزاح؛ المفصل الاصطناعي ثابت'],
        ['II', 'Displaced fracture (more than 5 mm displacement or more than 5 degrees angulation); prosthesis well fixed', 'كسر منزاح (أكثر من ٥ مم أو زاوية أكثر من ٥ درجات)؛ المفصل ثابت'],
        ['III', 'Loose prosthesis, whether the fracture is displaced or not', 'مكوّن مرتخٍ سواء كان الكسر منزاحًا أم لا']
      ],
      verify: V(2, 'Two sources agree on types I to III: PMC2948125 (supracondylar femoral fractures after TKA) and PMC4092206 (which also gives the 5 mm / 5 degree cut-off for type II). Original: Rorabeck and Taylor, Orthop Clin North Am 1999;30:209.', 'مصدران متفقان على الأنواع I إلى III: PMC2948125 وPMC4092206 (الذي يعطي حد ٥ مم/٥ درجات للنوع II). الأصل: Rorabeck وTaylor 1999.'),
      sources: [
        { t: 'PMC2948125: Supracondylar femoral fractures after total knee arthroplasty', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2948125/' },
        { t: 'PMC4092206: Periprosthetic distal femur fractures, Lewis and Rorabeck', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4092206/' }
      ]
    },
    {
      id: 'letenneur', region: 'knee',
      name: { en: 'Letenneur classification (Hoffa fracture)', ar: 'تصنيف ليتونور (كسر هوفا)' },
      note: { en: 'Coronal-plane fracture of a femoral condyle (more often lateral), three types by fracture-line position relative to the posterior cortex and the ligament and tendon attachments.', ar: 'كسر في المستوى الإكليلي لأحد لقمتي الفخذ (الوحشية أكثر شيوعًا)، ثلاثة أنواع حسب موضع خط الكسر بالنسبة للقشرة الخلفية ومرفقات الأربطة والأوتار.' },
      grades: [
        ['I', 'Vertical fracture line parallel to the posterior femoral cortex involving the entire condyle; the line often lies where the anterior cruciate and lateral collateral ligaments attach, and the popliteus tendon and lateral head of gastrocnemius remain attached to the fragment. The most common type.', 'خط كسر عمودي موازٍ للقشرة الخلفية للفخذ يشمل اللقمة كاملة؛ وغالبًا ما يقع الخط حيث ترتبط الرباط الصليبي الأمامي والرباط الجانبي الوحشي، ويبقى وتر الرضفة (البوبليتيوس) والرأس الوحشي للعضلة التوأمية مرتبطين بالقطعة. النوع الأكثر شيوعًا.'],
        ['II', 'Fracture line posterior and parallel to the posterior femoral cortex line, behind the lateral collateral ligament attachment; subdivided a, b and c by fragment size as a percentage of condyle diameter (a = 75%, b = 50%, c = 25%). Least soft-tissue attachment and highest reported risk of nonunion or delayed healing.', 'خط الكسر خلفي وموازٍ لخط القشرة الخلفية للفخذ، خلف مرفق الرباط الجانبي الوحشي؛ ويُقسم إلى a وb وc حسب حجم القطعة كنسبة من قطر اللقمة (a = ٧٥٪ وb = ٥٠٪ وc = ٢٥٪). أقل الأنواع مرفقات رخوة وأعلاها خطرًا مذكورًا لعدم الالتحام أو التأخر.'],
        ['III', 'Oblique fracture of the femoral condyle with the fracture line anterior to the joint capsule, anterior cruciate ligament, lateral collateral ligament, popliteus tendon and lateral gastrocnemius head attachments.', 'كسر مائل في لقمة الفخذ وخط الكسر أمام مرفقات المحفظة المفصلية والرباط الصليبي الأمامي والرباط الجانبي الوحشي ووتر البوبليتيوس والرأس الوحشي للعضلة التوأمية.']
      ],
      verify: V(2, 'Two independent reviews agree on the three types and their core descriptions: Zhou et al. (Medicine 2019, systematic review) and a 2023 PMC review of distal femoral fractures, both describing the original Letenneur 1978 system. The type II subdivision is given as fragment-size percentages (75/50/25%) by the 2023 review; the Zhou figure legend ties the same a/b/c lines to remaining soft-tissue attachment, which is consistent with fragment size. Zhou reports types I and III have a better prognosis than II because of blood supply, while noting Gavaskar et al. found no evidence confirming that correlation; flagged here. Radiopaedia confirms the epidemiology (usually lateral condyle, high-energy) but does not describe the classification. AO/OTA classifies a Hoffa fracture as 33-B3.2.', 'مراجعتان مستقلتان تتفقان على الأنواع الثلاثة وأوصافها الأساسية: Zhou وآخرون (Medicine 2019، مراجعة منهجية) ومراجعة 2023 في PMC لكسور الفخذ السفلية، وكلتاهما تصف نظام Letenneur الأصلي لعام 1978. يُذكر تقسيم النوع II كنسب حجم القطعة (٧٥/٥٠/٢٥٪) في مراجعة 2023؛ ويربط شرح شكل Zhou الخطوط a/b/c نفسها بالمرفقات الرخوة المتبقية، وهو متسق مع حجم القطعة. يذكر Zhou أن النوعين I وIII إنذارهما أفضل من II بسبب التروية الدموية، مع الإشارة إلى أن Gavaskar وآخرين لم يجدوا دليلًا يؤكد هذه العلاقة؛ وهذا موضح هنا. يؤكد Radiopaedia الوبائيات (اللقمة الوحشية عادةً، وطأة عالية) دون وصف التصنيف. يصنف AO/OTA كسر هوفا بأنه 33-B3.2.'),
      sources: [
        { t: 'Zhou Y et al. Hoffa fracture of the femoral condyle: injury mechanism, classification, diagnosis, and treatment. Medicine (Baltimore) 2019;98(8):e14633', u: 'https://journals.lww.com/md-journal/fulltext/2019/02220/hoffa_fracture_of_the_femoral_condyle__injury.81.aspx' },
        { t: 'Management of distal femoral fractures: a review article (PMC10746499, 2023)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10746499/' },
        { t: 'Radiopaedia: Hoffa fracture (rID 16584)', u: 'https://radiopaedia.org/articles/hoffa-fracture' }
      ]
    },
    {
      id: 'bryanmorrey', region: 'upper',
      name: { en: 'Bryan and Morrey (modified) classification of capitellum fractures', ar: 'تصنيف برايان وموري (المعدّل) لكسور رأس العضد (الكابيتيلوم)' },
      note: { en: 'Coronal-shear fractures of the capitellum, four types; CT is usually warranted because plain films underestimate the extent. Eponyms: I Hahn-Steinthal, II Kocher-Lorenz, III Broberg-Morrey (Grantham), IV McKee.', ar: 'كسور قصّ إكليلية في الكابيتيلوم، أربعة أنواع؛ ويُحتاج عادةً للتصوير المقطعي لأن الأشعة البسيطة تُقلل من حجم الإصابة. الأسماء: I هان-شتاينتال، II كوخر-لورنز، III بروبرغ-موري (غرانثام)، IV ماكي.' },
      grades: [
        ['I (Hahn-Steinthal)', 'Complete osteochondral fracture of the capitellum with a substantial bony fragment; the trochlea can also be involved.', 'كسر عظمي غضروفي كامل للكابيتيلوم مع قطعة عظمية كبيرة؛ وقد يشمل البكرة أيضًا.'],
        ['II (Kocher-Lorenz)', 'Anterior osteochondral shear fracture with minimal subchondral bone: a shell of articular cartilage.', 'كسر قصّ عظمي غضروفي أمامي مع عظم تحت غضروفي ضئيل: قشرة من الغضروف المفصلي.'],
        ['III (Broberg-Morrey / Grantham)', 'Compressed or comminuted fracture of the capitellum.', 'كسر انضغاطي أو متفتت في الكابيتيلوم.'],
        ['IV (McKee)', 'Coronal shear fracture involving the capitellum and extending into the trochlea; may show the double-arc sign on the lateral radiograph.', 'كسر قصّ إكليلي يشمل الكابيتيلوم ويمتد إلى البكرة؛ وقد تظهر علامة القوسين على صورة الأشعة الجانبية.']
      ],
      verify: V(2, 'Two independent sources agree on all four types of the modified Bryan and Morrey system: Radiopaedia (capitellum fracture, citing Bryan and Morrey 1985 with the McKee type IV addition) and Cambridge Orthopaedics trauma teaching pages (Bryan and Morrey 1985, Grantham 1981, McKee). Cambridge notes that no universally accepted system exists and that apparent capitellum-only fractures are often more complex; flagged here. Ring and Jupiter 2003 proposed an alternative articular-fracture system, not included.', 'مصدران مستقلان يتفقان على الأنواع الأربعة لنظام برايان وموري المعدّل: Radiopaedia (كسر الكابيتيلوم، يستشهد بـ Bryan وMorrey 1985 مع إضافة النوع IV من McKee) وصفحات Cambridge Orthopaedics التعليمية للإصابات (Bryan وMorrey 1985، Grantham 1981، McKee). تذكر Cambridge أنه لا يوجد نظام مقبول عالميًا وأن الكسور التي تبدو مقتصرة على الكابيتيلوم غالبًا ما تكون أكثر تعقيدًا؛ وهذا موضح هنا. اقترح Ring وJupiter عام 2003 نظامًا بديلًا للكسور المفصلية، وهو غير مدرج.'),
      sources: [
        { t: 'Radiopaedia: Capitellum fracture', u: 'https://radiopaedia.org/articles/capitellum-fracture' },
        { t: 'Cambridge Orthopaedics: Capitellum classification', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/elbow/capitellum.htm' }
      ]
    },
    {
      id: 'tonnis', region: 'hip',
      name: { en: 'Tönnis classification (hip osteoarthritis)', ar: 'تصنيف تونيس (خشونة مفصل الورك)' },
      note: { en: 'Radiographic grade of hip osteoarthritis on an AP pelvis film. Grades 1 to 3 described in 1972; grade 0 added by Tönnis and Heinecke in 1999. Subjective: interobserver reliability is only slight to fair in several studies, especially between grades 0 and 1.', ar: 'درجة شعاعية لخشونة الورك على صورة أمامية خلفية للحوض. الأنواع 1 إلى 3 وصفت عام 1972؛ وأضيف النوع 0 عام 1999. تقييم شخصي: الثبات بين المقيّمين ضعيف إلى مقبول في عدة دراسات، خاصة بين النوعين 0 و1.' },
      grades: [
        ['0', 'No signs of osteoarthritis', 'لا علامات خشونة'],
        ['1', 'Slight joint space narrowing, slight lipping (osteophytes) at the joint margin, slight sclerosis of the femoral head or acetabulum', 'تضيق بسيط في المسافة المفصلية، ونتوءات عظمية بسيطة عند حافة المفصل، وتصلب بسيط تحت الغضروف في رأس الفخذ أو الحُق'],
        ['2', 'Small subchondral cysts, further (moderate) joint space narrowing, moderate loss of femoral head sphericity', 'كيسات صغيرة تحت الغضروف، وتضيق متوسط في المسافة المفصلية، وفقد متوسط لكروية رأس الفخذ'],
        ['3', 'Large cysts, severe joint space narrowing or obliteration, severe femoral head deformity (avascular necrosis in the original description)', 'كيسات كبيرة، وتضيق شديد أو محو للمسافة المفصلية، وتشوه شديد لرأس الفخذ (مع تنخر لاوعائي في الوصف الأصلي)']
      ],
      verify: V(2, 'Grades 0 to 3 agree between Radiopaedia (osteoarthritis of the hip grading) and the Classifications in Brief review by Kovalenko et al. (Clin Orthop Relat Res 2018, PMC6259761). Both note grade 0 was added in the 1999 Tönnis and Heinecke republication; the CIB review adds avascular necrosis to grade 3 and documents only slight to fair interobserver reliability, worst between grades 0 and 1. The original parameters have no quantitative definitions (small versus large cysts), flagged by the review.', 'الأنواع 0 إلى 3 متفقة بين Radiopaedia ومراجعة Kovalenko وآخرين (Clin Orthop Relat Res 2018). كلاهما يذكر أن النوع 0 أُضيف عام 1999؛ وتضيف المراجعة التنخر اللاوعائي إلى النوع 3 وتوثق ثباتًا ضعيفًا إلى مقبول بين المقيّمين، أسوأه بين النوعين 0 و1. لا توجد تعريفات كمية للمعايير الأصلية (الكيسات الصغيرة مقابل الكبيرة)، كما نوهت المراجعة.'),
      sources: [
        { t: 'Radiopaedia: Osteoarthritis of the hip (grading)', u: 'https://radiopaedia.org/articles/osteoarthritis-of-the-hip-grading-1' },
        { t: 'Kovalenko B et al. Classifications in Brief: Tonnis Classification of Hip Osteoarthritis. Clin Orthop Relat Res 2018;476:1680-4', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6259761/' }
      ]
    },
    {
      id: 'essexlopresti', region: 'ankle',
      name: { en: 'Essex-Lopresti classification (calcaneal fracture)', ar: 'تصنيف إسكس-لوبرستي (كسر عظم العقب)' },
      note: { en: 'Intra-articular calcaneal fractures, two types by where the secondary fracture line exits (1952). The primary line through the angle of Gissane separates the sustentacular (anteromedial) fragment from the tuberosity (posterolateral) fragment. The CT-based Sanders classification is now preferred for surgical planning.', ar: 'كسور العقب داخل المفصل، نوعان حسب مسار خط الكسر الثانوي (1952). الخط الأولي عبر زاوية جيسان يفصل القطعة المثبتية (الأمامية الإنسية) عن قطعة الحدبة (الخلفية الوحشية). أصبح تصنيف ساندرز المعتمد على المقطعي مفضلًا للتخطيط الجراحي.' },
      grades: [
        ['Tongue type', 'The secondary fracture line runs posteriorly through the tuberosity, creating a superior posterior fragment; the posterior facet and tuberosity stay together and rotate up as a tongue. Skin over the heel is at risk and needs urgent reduction if blanched.', 'يمتد خط الكسر الثانوي خلفيًا عبر الحدبة مكوّنًا قطعة خلفية علوية؛ تبقى الوجيهة الخلفية والحدبة معًا وتدوران لأعلى كاللسان. جلد العقب مهدد ويحتاج ردًا عاجلًا إذا ابيضّ.'],
        ['Joint depression type', 'The secondary line exits just behind the posterior facet, which is depressed as a separate fragment into the body, flattening Böhler angle.', 'يخرج الخط الثانوي خلف الوجيهة الخلفية مباشرة، فتنضغط الوجيهة كقطعة منفصلة داخل الجسم ممسّحةً زاوية بولر.']
      ],
      verify: V(2, 'Both types and the primary-line anatomy agree between StatPearls (Calcaneus fractures, NBK430861) and orthohomunculus (which walks through the mechanism and cites the original Essex-Lopresti, Br J Surg 1952). StatPearls describes the tongue type as the same vertical line plus a horizontal line running posteriorly; orthohomunculus describes the secondary line exiting through the tuberosity (tongue) or just behind the facet (depression) - the same geometry. The skin-risk and reduction pearls are from orthohomunculus clinical notes.', 'النوعان وتشريح الخط الأولي متفقان بين StatPearls (كسور العقب) وorthohomunculus (الذي يشرح الآلية ويستشهد بأصل Essex-Lopresti في Br J Surg 1952). يصف StatPearls النوع اللساني بنفس الخط الرأسي مع خط أفقي يمتد خلفيًا؛ ويصف orthohomunculus الخط الثانوي خارجًا عبر الحدبة (لساني) أو خلف الوجيهة مباشرة (انضغاطي) - وهي نفس الهندسة. ملاحظات خطر الجلد والرد من الملاحظات السريرية في orthohomunculus.'),
      sources: [
        { t: 'StatPearls: Calcaneus fractures (NBK430861), Essex-Lopresti section', u: 'https://ncbi.nlm.nih.gov/books/NBK430861/' },
        { t: 'orthohomunculus: Essex-Lopresti classification of calcaneal fractures', u: 'https://orthohomunculus.com/essex-lopresti-classification-of-calcaneal-fractures/' }
      ]
    },
    {
      id: 'ficat', region: 'hip',
      name: { en: 'Ficat and Arlet classification (osteonecrosis of the femoral head)', ar: 'تصنيف فيكا وأرليه (التنخر اللاوعائي لرأس الفخذ)' },
      note: { en: 'Oldest and most widely used staging of femoral head osteonecrosis (1964; stage 0 added by Hungerford, MRI added by later modification). Does not quantify lesion size; ARCO recommends its 2019 revised system as the universal one.', ar: 'أقدم وأكثر نظم التدريج استخدامًا للتنخر اللاوعائي لرأس الفخذ (1964؛ أضاف هانغرفورد المرحلة 0، وأضيف الرنين المغناطيسي لاحقًا). لا يقيس حجم الآفة؛ وتوصي ARCO بنظامها المعدّل لعام 2019 كنظام شامل.' },
      grades: [
        ['0', 'Preclinical "silent hip": normal radiograph and MRI, no symptoms; abnormal bone marrow pressure and histology if tested (Hungerford)', 'مرحلة ما قبل سريرية "ورك صامت": أشعة ورنين طبيعيان دون أعراض؛ ضغط نقي العظم والنسيج غير طبيعيان إن فُحصا (هانغرفورد)'],
        ['I', 'Radiograph normal or minor osteopenia; MRI shows oedema; pain typically in the groin', 'الأشعة طبيعية أو مع وهن عظمي طفيف؛ يظهر الرنين وذمة؛ وألم في الأربية عادةً'],
        ['II', 'Radiograph: mixed osteopenia, sclerosis and/or subchondral cysts with preserved head contour and no crescent sign; MRI: geographic defect; pain and stiffness', 'الأشعة: وهن وتصلب عظمي مختلطان و/أو كيسات تحت الغضروف مع بقاء محيط الرأس ودون علامة الهلال؛ الرنين: آفة جغرافية؛ ألم وتيبس'],
        ['III', 'Crescent sign (subchondral fracture) and eventual cortical collapse or flattening of the femoral head; pain, stiffness, limp', 'علامة الهلال (كسر تحت الغضروف) ثم انهيار القشرة أو تسطح رأس الفخذ؛ ألم وتيبس وعرج'],
        ['IV', 'End stage: joint space narrowing with secondary degenerative change in the acetabulum (cysts, osteophytes)', 'المرحلة النهائية: تضيق المسافة المفصلية مع تغيرات تنكسية ثانوية في الحُق (كيسات ونتوءات)']
      ],
      verify: V(2, 'Stages 0 to IV agree between Radiopaedia (Ficat and Arlet classification, reviewed November 2026) and a World Journal of Orthopedics review of femoral head osteonecrosis (2015). Both attribute stage 0 to Hungerford and agree stage III carries the crescent sign or collapse and stage IV secondary osteoarthritis. One structural variant: the WJO table splits stage II into IIa (no crescent) and IIb (crescent without flattening), whereas the modified form shown here (Radiopaedia) places the crescent sign in stage III; the Radiopaedia ordering is shown. Radiopaedia notes poor interobserver agreement and that ARCO recommends its 2019 system; the Steinberg system expands Ficat to six stages with lesion-size quantification (not listed).', 'المراحل 0 إلى IV متفقة بين Radiopaedia (رُوجع نوفمبر 2026) ومراجعة World Journal of Orthopedics لتنخر رأس الفخذ (2015). كلاهما ينسب المرحلة 0 إلى هانغرفورد ويتفقان على أن المرحلة III تحمل علامة الهلال أو الانهيار والمرحلة IV خشونة ثانوية. فرق بنيوي واحد: يقسم جدول WJO المرحلة II إلى IIa (دون هلال) وIIb (هلال دون تسطح)، بينما يضع النظام المعدّل المعروض هنا (Radiopaedia) علامة الهلال في المرحلة III؛ والمعروض ترتيب Radiopaedia. يشير Radiopaedia إلى ضعف الاتفاق بين المقيّمين وإلى توصية ARCO بنظامها لعام 2019؛ ويوسع نظام شتاينبرغ فيكا إلى ست مراحل مع قياس حجم الآفة (غير مدرج).'),
      sources: [
        { t: 'Radiopaedia: Ficat and Arlet classification of osteonecrosis of the femoral head', u: 'https://radiopaedia.org/articles/ficat-and-arlet-classification-of-osteonecrosis-of-the-femoral-head' },
        { t: 'Mont MA et al. Nontraumatic osteonecrosis of the femoral head: where do we stand today? World J Orthop 2015;6:590-606', u: 'https://www.wjgnet.com/2218-5836/full/v6/i8/590.htm' }
      ]
    },
    {
      id: 'tonnisddh', region: 'paeds',
      name: { en: 'Tönnis classification (developmental dysplasia of the hip)', ar: 'تصنيف تونيس (خلل التنسج التطوري للورك)' },
      note: { en: 'Grades paediatric DDH on an AP pelvis radiograph by the position of the femoral head ossific nucleus against the Perkin line (vertical from the superolateral acetabular margin) and the SMA line (between the superolateral acetabular margins). Needs a visible nucleus; before that, ultrasound is used, and the newer IHDI classification uses the metaphyseal midpoint instead. Distinct from the Tönnis osteoarthritis grades.', ar: 'يدرج خلل تنسج الورك عند الأطفال على صورة أمامية خلفية للحوض حسب موضع نواة تعظم رأس الفخذ بالنسبة لخط بيركن (عمودي من الحافة السفلية الوحشية للحُق) وخط SMA (بين الحافتين العلويتين الوحشيتين للحقين). يحتاج نواة ظاهرة؛ قبلها يُستخدم الموجات فوق الصوتية، ويستخدم تصنيف IHDI الأحدث نقطة منتصف المشاش بدلًا منها. يختلف عن درجات تونيس للخشونة.' },
      grades: [
        ['I', 'Ossific nucleus medial to the Perkin line', 'النواة التعظمية إنسية لخط بيركن'],
        ['II', 'Nucleus lateral to the Perkin line but below the SMA line', 'النواة وحشية لخط بيركن لكنها تحت خط SMA'],
        ['III', 'Nucleus at or near the SMA line', 'النواة عند خط SMA أو قريبة منه'],
        ['IV', 'Nucleus above the SMA line', 'النواة فوق خط SMA']
      ],
      verify: V(2, 'Grades I to IV agree between a 2023 Acta Orthopaedica Belgica study of 406 dysplastic hips (which defines the lines and grades and compares Tönnis with the IHDI system) and a reviewed radiology chart page. Both note the system needs the ossific nucleus (its presumed position is used when absent, a known limitation) and that the IHDI classification (H-point of the metaphysis against Hilgenreiner, Perkin and a 45-degree diagonal line) is a newer alternative with comparable or better group distribution. Higher grades carried more avascular necrosis and redislocation after closed reduction in the 406-hip series. Tönnis proposed the system in 1978.', 'الدرجات I إلى IV متفقة بين دراسة Acta Orthopaedica Belgica لعام 2023 على ٤٠٦ وركًا مصابًا (تعرّف الخطوط والدرجات وتقارن تونيس بنظام IHDI) وصفحة مخططات شعاعية مراجعة. كلاهما يذكر أن النظام يحتاج النواة التعظمية (يُفترض موضعها عند غيابها، وهو قيد معروف) وأن تصنيف IHDI (نقطة H للمشاش مقابل خطوط هيلغنراينر وبيركن وخط قطري ٤٥ درجة) بديل أحدث بتوزيع مجموعات مماثل أو أفضل. حملت الدرجات الأعلى مزيدًا من التنخر اللاوعائي وإعادة الخلع بعد الرد المغلق في سلسلة الـ ٤٠٦ وركًا. اقترح تونيس النظام عام 1978.'),
      sources: [
        { t: 'Yilar S, Topal M. Tonnis and the novel IHDI radiographic classification systems for DDH: evaluation of 406 hips. Acta Orthop Belg 2023;89:21-27', u: 'http://www.actaorthopaedica.be/assets/3325/ActaOrthopBelg-89-21.pdf' },
        { t: 'Miroteca: Tonnis classification of developmental dysplasia of the hip (reviewed chart)', u: 'https://miroteca.org/en/tonnis-classification/' }
      ]
    },
    {
      id: 'ihdi', region: 'paeds',
      name: { en: 'IHDI classification (developmental dysplasia of the hip)', ar: 'تصنيف IHDI (خلل التنسج التطوري للورك)' },
      note: { en: 'International Hip Dysplasia Institute grading on an AP pelvis radiograph. Uses the H-point (centre of the upper ossified border of the proximal femoral metaphysis), so it works before the ossific nucleus appears. Lines: Hilgenreiner (H, horizontal through both triradiate cartilages), Perkin (P, vertical from the superolateral acetabular margin) and a diagonal (D) at 45 degrees inferolateral from their crossing.', ar: 'تدريج المعهد الدولي لخلل تنسج الورك على صورة أمامية خلفية للحوض. يستخدم نقطة H (منتصف الحد العلوي المتعظم لمشاش الفخذ الداني) فيعمل قبل ظهور نواة التعظم. الخطوط: هيلغنراينر (H أفقي عبر الغضروفين ثلاثيي الأشعة)، وبيركن (P عمودي من الحافة العلوية الوحشية للحُق)، وخط قطري (D) بزاوية ٤٥ درجة نحو الأسفل والوحش من تقاطعهما.' },
      grades: [
        ['I', 'H-point at or medial to the P-line', 'نقطة H عند خط P أو إنسية له'],
        ['II', 'H-point lateral to the P-line, medial to or on the D-line', 'نقطة H وحشية لخط P، وإنسية لخط D أو عليه'],
        ['III', 'H-point lateral to the D-line and at or below the H-line', 'نقطة H وحشية لخط D وعند خط H أو تحته'],
        ['IV', 'H-point above the H-line', 'نقطة H فوق خط H']
      ],
      verify: V(2, 'Grades I to IV and all landmark definitions agree between Radiopaedia (IHDI classification, reviewed September 2026, citing the original Narayanan et al. J Pediatr Orthop 2015 paper) and a 2023 Acta Orthopaedica Belgica study of 406 dysplastic hips that applied both IHDI and Tönnis. Caveats from the sources: grade I does not exclude acetabular dysplasia (assess the socket separately), and the superolateral acetabular margin can be read differently between observers, moving the Perkin line. In the 406-hip series IHDI gave a better group distribution than Tönnis with comparable prognostic value for closed reduction.', 'الدرجات I إلى IV وتعريفات المعالم كلها متفقة بين Radiopaedia (رُوجع سبتمبر 2026، يستشهد بأصل Narayanan وآخرين في J Pediatr Orthop 2015) ودراسة Acta Orthopaedica Belgica لعام 2023 على ٤٠٦ وركًا طبقت IHDI وتونيس معًا. تحفظات من المصدرين: الدرجة I لا تنفي خلل تنسج الحُق (قيّم التجويف منفصلًا)، وقد تُقرأ الحافة العلوية الوحشية للحُق بشكل مختلف بين المقيّمين فيتحرك خط بيركن. أظهرت سلسلة الـ ٤٠٦ وركًا توزيع مجموعات أفضل لـ IHDI من تونيس مع قيمة تنبؤية مماثلة للرد المغلق.'),
      sources: [
        { t: 'Radiopaedia: International Hip Dysplasia Institute classification', u: 'https://radiopaedia.org/articles/international-hip-dysplasia-institute-classification' },
        { t: 'Yilar S, Topal M. Tonnis and the novel IHDI radiographic classification systems for DDH: evaluation of 406 hips. Acta Orthop Belg 2023;89:21-27', u: 'http://www.actaorthopaedica.be/assets/3325/ActaOrthopBelg-89-21.pdf' }
      ]
    },
    {
      id: 'hotchkiss', region: 'upper',
      name: { en: 'Hotchkiss modification of the Mason classification (radial head fracture)', ar: 'تعديل هوتشكس لتصنيف ماسون (كسر رأس الكعبرة)' },
      note: { en: 'Hotchkiss (1997) reworked the Mason types with displacement cut-offs and treatment implications, adding the mechanical-block criterion for type II. Types II and III are the ones usually seen in terrible triad injuries.', ar: 'أعاد هوتشكس (1997) صياغة أنواع ماسون بحدود إزاحة ودلالات علاجية، مضيفًا معيار العائق الميكانيكي للنوع II. النوعان II وIII هما الأكثر مشاهدة في إصابات الثالوث الرهيب.' },
      grades: [
        ['I', 'Non-displaced or minimally displaced fracture of the head or neck: intra-articular displacement under 2 mm or a marginal lip fracture. Non-operative.', 'كسر غير مزاح أو قليل الإزاحة في الرأس أو العنق: إزاحة داخل المفصل أقل من ٢ مم أو كسر حافي شفهي. علاج غير جراحي.'],
        ['II', 'Displaced (usually over 2 mm) fracture of the head or neck, angulated, with motion mechanically blocked or incongruous. Usually fixed surgically.', 'كسر مزاح (أكثر من ٢ مم عادةً) في الرأس أو العنق مع تعطّل ميكانيكي للحركة أو عدم توافق. يُثبَّت جراحيًا غالبًا.'],
        ['III', 'Severely comminuted fracture of the radial head and neck; not reconstructable, needs radial head excision or replacement.', 'كسر مفتت بشدة في رأس الكعبرة وعنقها؛ غير قابل للإصلاح ويحتاج استئصال الرأس أو استبداله.']
      ],
      verify: V(2, 'The three modified types agree between Xiao et al. (terrible triad review, PMC6583215, citing Hotchkiss J Am Acad Orthop Surg 1997) and StatPearls (terrible triad, NBK589675: type I non-operative, type II fixation, type III arthroplasty). The displacement cut-offs (under/over 2 mm) and the mechanical-block criterion are from the PMC review. The original Mason types and the Johnston type IV are in the separate Mason entry on this site; O Driscoll and Regan-Morrey cover coronoid fractures separately.', 'الأنواع الثلاثة المعدّلة متفقة بين Xiao وآخرين (مراجعة الثالوث الرهيب، يستشهد بـ Hotchkiss 1997) وStatPearls (النوع I غير جراحي، وII تثبيت، وIII استبدال). حدود الإزاحة (أقل/أكثر من ٢ مم) ومعيار العائق الميكانيكي من مراجعة PMC. أنواع ماسون الأصلية والنوع IV لجونستون في مدخلة ماسون المنفصلة في هذا الموقع؛ ويغطي O Driscoll وRegan-Morrey كسور الناتئ الغرابي منفصلين.'),
      sources: [
        { t: 'Xiao K et al. Advances in the treatment of terrible triad of the elbow (Hotchkiss modification section). PMC6583215', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6583215/' },
        { t: 'StatPearls: Terrible triad of the elbow (NBK589675)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK589675/' }
      ]
    },
    {
      id: 'odriscoll', region: 'upper',
      name: { en: "O'Driscoll classification (coronoid process fracture)", ar: 'تصنيف أودريسكول (كسر الناتئ الغرابي)' },
      note: { en: 'Coronoid fractures by location: tip, anteromedial facet, or base. Stability falls as the fracture involves more of the process; type II and III generally need surgical repair. Regan-Morrey (by fragment height) is the older system, listed separately.', ar: 'كسور الناتئ الغرابي حسب الموضع: القمة أو الوجيهة الأمامية الإنسية أو القاعدة. يقل الثبات كلما شمل الكسر أكثر من الناتئ؛ والنوعان II وIII يحتاجان إصلاحًا جراحيًا غالبًا. تصنيف Regan-Morrey (حسب ارتفاع القطعة) هو الأقدم ومدرج منفصلًا.' },
      grades: [
        ['I', 'Transverse tip fracture affecting about one-third of the process', 'كسر مستعرض في القمة يشمل نحو ثلث الناتئ'],
        ['II.1', 'Anteromedial facet: anteromedial portion only', 'الوجيهة الأمامية الإنسية: الجزء الأمامي الإنسي فقط'],
        ['II.2', 'Anteromedial portion and tip', 'الجزء الأمامي الإنسي والقمة'],
        ['II.3', 'Anteromedial portion, tip, and over half of the sublime tubercle', 'الجزء الأمامي الإنسي والقمة وأكثر من نصف الحديبة السامية'],
        ['III', 'Base of the coronoid: over half of the coronoid body disrupted (a StatPearls variant splits a subtype with an associated olecranon fracture)', 'قاعدة الناتئ: اضطراب أكثر من نصف جسم الناتئ (تقسم صياغة StatPearls نوعًا فرعيًا مصحوبًا بكسر الزندي الزجي)']
      ],
      verify: V(2, 'The three-type structure (tip, anteromedial facet with three subtypes, base over 50% of the body) agrees between Radiopaedia (O Driscoll classification, citing O Driscoll et al. Instr Course Lect 2003 and Wells and Ablove 2008) and StatPearls (terrible triad, NBK589675). Detail differences are flagged: StatPearls splits tip fractures by 2 mm of coronoid height while Radiopaedia uses one-third of the process; StatPearls words anteromedial subtype 3 as rim and sublime tubercle without the tip, Radiopaedia includes the tip and over 50% of the sublime tubercle. The Radiopaedia wording is shown. Treatment implications (type I non-operative if stable, II and III surgical) follow both sources.', 'البنية الثلاثية (قمة، ووجيهة أمامية إنسية بثلاثة أنواع فرعية، وقاعدة بأكثر من ٥٠٪ من الجسم) متفقة بين Radiopaedia (يستشهد بـ O Driscoll وآخرين 2003 وWells وAblove 2008) وStatPearls. تفاصيل مختلفة موضحة: يقسم StatPearls كسور القمة بحد ٢ مم من ارتفاع الناتئ بينما يستخدم Radiopaedia ثلث الناتئ؛ ويصوغ StatPearls النوع الفرعي ٣ الأمامي الإنسي كحافة وحديبة سامية دون القمة، بينما يشمل Radiopaedia القمة وأكثر من ٥٠٪ من الحديبة السامية. المعروض صياغة Radiopaedia. الدلالات العلاجية (النوع I غير جراحي إن كان مستقرًا، وII وIII جراحيان) من المصدرين معًا.'),
      sources: [
        { t: "Radiopaedia: O'Driscoll classification of coronoid process fractures", u: 'https://radiopaedia.org/articles/odriscoll-classification-of-coronoid-process-fractures' },
        { t: 'StatPearls: Terrible triad of the elbow (NBK589675), coronoid subclassification', u: 'https://www.ncbi.nlm.nih.gov/books/NBK589675/' }
      ]
    },
    {
      id: 'berndtharty', region: 'ankle',
      name: { en: 'Berndt and Harty classification (osteochondral lesion of the talus)', ar: 'تصنيف بيرنت وهارتي (الآفة العظمية الغضروفية في عظمة القحب)' },
      note: { en: 'Plain-radiograph staging from 1959; stage V was added by Loomer et al. (1993) for a lesion with a subchondral cyst (CT-based). MRI- and arthroscopy-based systems (Anderson, Hepple, Ferkel) exist and MRI correlates better with arthroscopic findings.',
              ar: 'تدريج على الأشعة السينية البسيطة منذ ١٩٥٩؛ وأضيفت المرحلة V بواسطة Loomer وآخرين (١٩٩٣) لآفة مع كيس تحت الغضروف (بناءً على المقطعية). توجد أنظمة قائمة على الرنين والتنظير (Anderson وHepple وFerkel) والرنين يتطابق أكثر مع نتائج التنظير.' },
      grades: [
        ['I', 'Subchondral impaction (compression) fracture with intact cartilage', 'كسر انضغاطي تحت الغضروف مع غضروف سليم'],
        ['II', 'Partially detached osteochondral fragment', 'جزء عظمي غضروفي منفصل جزئيًا'],
        ['III', 'Completely detached osteochondral fragment, not displaced', 'جزء عظمي غضروفي منفصل تمامًا دون إزاحة'],
        ['IV', 'Detached and displaced osteochondral fragment', 'جزء عظمي غضروفي منفصل ومزاح'],
        ['V', 'Stage III lesion with a subchondral cyst (Loomer modification, CT-based)', 'آفة المرحلة III مع كيس تحت الغضروف (تعديل Loomer، قائم على المقطعية)']
      ],
      verify: V(2, 'Stages I to IV agree between Radiopaedia (Berndt and Harty classification of talar osteochondral lesions) and the PMC review table of the Berndt and Harty radiographic classification. Stage V (subchondral cyst, Loomer 1993 modification) is stated by Radiopaedia; the PMC review notes cyst-based stages in the MRI systems (Anderson 2a, Hepple V).', 'المراحل I إلى IV متفقة بين Radiopaedia وجدول مراجعة PMC لتصنيف بيرنت وهارتي الشعاعي. المرحلة V (كيس تحت الغضروف، تعديل Loomer ١٩٩٣) مذكورة في Radiopaedia؛ وتذكر مراجعة PMC مراحل الأكياس في أنظمة الرنين.'),
      sources: [
        { t: 'Radiopaedia: Berndt and Harty classification of talar osteochondral lesions', u: 'https://radiopaedia.org/articles/berndt-and-harty-classification-of-talar-osteochondral-lesions' },
        { t: 'Current treatment concepts for osteochondral lesions of the talus (World J Orthop 2021, Tables 1-3)', u: PMC('PMC8323653') }
      ]
    },
    {
      id: 'arco', region: 'hip',
      name: { en: 'ARCO classification, 2019 revision (osteonecrosis of the femoral head)', ar: 'تصنيف ARCO بمراجعة ٢٠١٩ (تنخر رأس عظمة الفخذ)' },
      note: { en: 'The 2019 revision removed stage 0 and subclassifications of lesion size and location. Stages I and II are pre-collapse; stage III marks subchondral or necrotic fracture (head depression 2 mm or less is IIIA, more than 2 mm is IIIB); stage IV adds acetabular osteoarthritis. A separate 2021 ARCO system classifies lesion size and location on CT.',
              ar: 'ألغت مراجعة ٢٠١٩ المرحلة 0 والتقسيمات الفرعية لحجم الآفة وموقعها. المرحلتان I وII قبل الانهيار؛ والمرحلة III تعني كسرًا تحت الغضروف أو في الجزء المنخر (انخساف الرأس ٢ مم أو أقل IIIA وأكثر من ٢ مم IIIB)؛ والمرحلة IV تضيف خشونة الحُق. يوجد نظام ARCO منفصل من ٢٠٢١ لحجم الآفة وموقعها على المقطعية.' },
      grades: [
        ['I', 'Normal radiograph; abnormal bone scan or MRI (typically a low-signal band on T1)', 'أشعة سينية طبيعية؛ مسح عظمي أو رنين غير طبيعي (عادة شريط منخفض الإشارة في T1)'],
        ['II', 'Abnormal radiograph (sclerosis, cystic or osteolytic change, focal osteoporosis) without subchondral or necrotic fracture and without head flattening', 'أشعة غير طبيعية (تصلب أو تغير كيسي أو حل عظمي أو هشاشة بؤرية) دون كسر تحت الغضروف أو في المنخر ودون تسطح الرأس'],
        ['IIIA', 'Subchondral or necrotic fracture with femoral head depression of 2 mm or less (early)', 'كسر تحت الغضروف أو في المنخر مع انخساف رأس الفخذ ٢ مم أو أقل (مبكر)'],
        ['IIIB', 'Subchondral or necrotic fracture with femoral head depression of more than 2 mm (late)', 'كسر تحت الغضروف أو في المنخر مع انخساف رأس الفخذ أكثر من ٢ مم (متأخر)'],
        ['IV', 'Osteoarthritis: joint space narrowing and degenerative acetabular change', 'خشونة: تضيق المسافة المفصلية وتغيرات تنكسية في الحُق']
      ],
      verify: V(2, 'The 2019 revised stages agree between Radiopaedia (ARCO classification of femoral head osteonecrosis) and Table II of the JBJS review "Nontraumatic Osteonecrosis of the Femoral Head: Where Do We Stand Today?" (PMC), including the 2 mm split of stage III and stage IV acetabular involvement.', 'مراحل مراجعة ٢٠١٩ متفقة بين Radiopaedia والجدول II من مراجعة JBJS لتنخر رأس الفخذ غير الرضي، بما في ذلك فصل المرحلة III عند ٢ مم وإشراك الحُق في المرحلة IV.'),
      sources: [
        { t: 'Radiopaedia: ARCO classification of femoral head osteonecrosis', u: 'https://radiopaedia.org/articles/arco-classification-of-femoral-head-osteonecrosis' },
        { t: 'Nontraumatic Osteonecrosis of the Femoral Head: Where Do We Stand Today? JBJS 2020 (Table II)', u: PMC('PMC7508290') }
      ]
    },
    {
      id: 'leddypacker', region: 'upper',
      name: { en: 'Leddy and Packer classification (jersey finger, FDP avulsion)', ar: 'تصنيف ليدي وباكر (إصبع الجيرسي، اقتلاع الوتر السطحي العميق FDP)' },
      note: { en: 'Based on the level of tendon retraction and presence of fracture. The original 1977 paper described three types; type IV (Robins and Dobyns) and type V (Al-Qattan) were added later. Type I retracts into the palm and loses its blood supply from both vincula, so it needs repair within about 7 to 10 days.',
              ar: 'قائم على مستوى ارتداد الوتر ووجود كسر. وصفت الورقة الأصلية عام ١٩٧٧ ثلاثة أنواع؛ وأضيف النوع IV (Robins وDobyns) والنوع V (Al-Qattan) لاحقًا. النوع I يرتد إلى الراحة ويفقد ترويته من الحبلين الوعائيين، لذا يحتاج إصلاحًا خلال نحو ٧ إلى ١٠ أيام.' },
      grades: [
        ['I', 'Tendon avulsed without fracture and retracted to the palm; both vincula ruptured', 'اقتلاع الوتر دون كسر مع ارتداده إلى الراحة؛ وتمزق الحبلين الوعائيين'],
        ['II', 'Tendon retracts to the PIP joint level (held at the A2 pulley); a small bony avulsion may be present; long vinculum intact', 'ارتداد الوتر إلى مستوى المفصل بين السلاميات الداني (محجوز عند البكرة A2)؛ وقد يوجد اقتلاع عظمي صغير؛ والحبل الوعائي الطويل سليم'],
        ['III', 'Large avulsion fracture limits retraction to the DIP joint (fragment caught at the A4 pulley)', 'كسر اقتلاعي كبير يحد الارتداد عند المفصل بين السلاميات القاصي (الجزء محجوز عند البكرة A4)'],
        ['IV', 'Double avulsion: bony fragment at the DIP joint plus tendon avulsed from the fragment, retracting to the palm', 'اقتلاع مزدوج: جزء عظمي عند المفصل القاصي مع اقتلاع الوتر من الجزء وارتداده إلى الراحة'],
        ['V', 'Bony avulsion with additional fracture of the distal phalanx (Va extra-articular, Vb intra-articular)', 'اقتلاع عظمي مع كسر إضافي في السلامى القاصية (Va خارج المفصل، Vb داخل المفصل)']
      ],
      verify: V(2, 'Types I to V agree between Radiopaedia (Leddy and Packer classification of jersey finger injuries) and Hand Surgery Resource (flexor tendon avulsion), including the retraction levels, the A2 and A4 pulley anatomy, and the Va/Vb split.', 'الأنواع I إلى V متفقة بين Radiopaedia وHand Surgery Resource، بما في ذلك مستويات الارتداد وتشريح البكرتين A2 وA4 والتقسيم Va/Vb.'),
      sources: [
        { t: 'Radiopaedia: Leddy and Packer classification of jersey finger injuries', u: 'https://radiopaedia.org/articles/leddy-and-packer-classification-of-jersey-finger-injuries' },
        { t: 'Hand Surgery Resource: Flexor tendon avulsion (jersey finger)', u: 'https://www.handsurgeryresource.net/flexor-tendon-avulsion' }
      ]
    },
    {
      id: 'fernandez', region: 'upper',
      name: { en: 'Fernandez classification (distal radius fracture)', ar: 'تصنيف فرناندز (كسر النصف القاصي من الكعبرة)' },
      note: { en: 'Mechanism-based (1987) rather than anatomy-based, so it pairs with treatment thinking: bending fractures may need buttress support, shearing fractures need articular reduction and buttress, compression (die-punch) fragments need lifting, avulsions need ligament attention, and combinations are high-energy injuries.',
              ar: 'قائم على آلية الإصابة (١٩٨٧) لا على التشريح، لذا يرتبط بتفكير العلاج: كسور الانحناء قد تحتاج دعمًا سنديًا، وكسور القص تحتاج إعادة تطبيع المفصل ودعمًا، وأجزاء الانضغاط (die-punch) تحتاج رفعًا، والاقتلاعات تحتاج انتباهًا للأربطة، والأنواع المركبة إصابات عالية الطاقة.' },
      grades: [
        ['I', 'Bending: one cortex of the metaphysis fails under tensile stress (Colles and Smith fractures), the opposite cortex comminutes', 'انحناء: قشرة واحدة من المشاش تفشل تحت الشد (كسور Colles وSmith) مع تفتت القشرة المقابلة'],
        ['II', 'Shearing: fracture of the joint surface (Barton, reversed Barton, radial styloid, simple articular fractures)', 'قص: كسر في سطح المفصل (Barton وBarton المعكوس والناتئ الإبري للكعبرة والكسور المفصلية البسيطة)'],
        ['III', 'Compression: impaction of subchondral and metaphyseal bone (die-punch), intra-articular comminuted fractures', 'انضغاط: انطماس العظم تحت الغضروف والمشاش (die-punch) والكسور المفصلية المتفتتة'],
        ['IV', 'Avulsion: fracture at ligament attachments (ulnar and radial styloid), radiocarpal fracture-dislocation', 'اقتلاع: كسر عند مناشئ الأربطة (ناتئا الزند والكعبرة) وكسر خلع رسغي سنعي'],
        ['V', 'Combination of types I-IV, high-velocity injuries', 'تركيبة من الأنواع I-IV، إصابات عالية السرعة']
      ],
      verify: V(2, 'The five mechanism-based types agree between the e-Hand classification library (eatonhand) and the IFSSH distal radius classification document on eRadius, which both order type II as shearing and type III as compression. A newer teaching page (orthofracs) lists types II and III in the opposite order; the e-Hand and IFSSH order is kept here as the two agreeing sources.', 'الأنواع الخمسة القائمة على الآلية متفقة بين مكتبة e-Hand ووثيقة تصنيف IFSSH على eRadius، وكلاهما يجعل النوع II قصًا والنوع III انضغاطًا. صفحة تعليمية أحدث (orthofracs) تعكس ترتيب النوعين II وIII؛ اعتُمد هنا ترتيب المصدرين المتفقين.'),
      sources: [
        { t: 'e-Hand (Eaton Hand): Fernandez classification of distal radius fractures', u: 'https://www.eatonhand.com/clf/clf521.htm' },
        { t: 'eRadius: IFSSH committee report, how to classify distal radius fractures (Table 7, Fernandez)', u: 'https://www.eradius.com/IFSSH_Classification_D1.htm' }
      ]
    },
    {
      id: 'seinsheimer', region: 'hip',
      name: { en: 'Seinsheimer classification (subtrochanteric femoral fracture)', ar: 'تصنيف ساينسهايمر (كسر عظمة الفخذ تحت المدورين)' },
      note: { en: 'Based on the number of fragments and the fracture pattern. Loss of the posteromedial cortical buttress (types IIIA and IV in particular) is what drives implant failure and nonunion, so those patterns matter when planning fixation.',
              ar: 'قائم على عدد الأجزاء ونمط الكسر. فقدان الدعامة القشرية الخلفية الإنسية (خاصة في النوعين IIIA وIV) هو ما يقود إلى فشل الغرسة والانعدام الاتحاد، لذا تهم هذه الأنماط عند تخطيط التثبيت.' },
      grades: [
        ['I', 'Undisplaced fracture, less than 2 mm displacement', 'كسر غير مزاح، إزاحة أقل من ٢ مم'],
        ['IIA', 'Two-part transverse fracture', 'كسر مستعرض من جزأين'],
        ['IIB', 'Two-part spiral fracture; lesser trochanter attached to the proximal fragment', 'كسر حلزوني من جزأين؛ المدور الأصغر ملتصق بالجزء الداني'],
        ['IIC', 'Two-part spiral fracture; lesser trochanter attached to the distal fragment', 'كسر حلزوني من جزأين؛ المدور الأصغر ملتصق بالجزء القاصي'],
        ['IIIA', 'Three-part spiral fracture; the lesser trochanter is part of the third fragment, which has an inferior spike of varying length', 'كسر حلزوني من ثلاثة أجزاء؛ المدور الأصغر ضمن الجزء الثالث ذي النتوء السفلي متفاوت الطول'],
        ['IIIB', 'Three-part spiral fracture of the proximal third of the femur; the third part is a butterfly fragment', 'كسر حلزوني من ثلاثة أجزاء في الثلث الداني من الفخذ؛ الجزء الثالث قطعة فراشة'],
        ['IV', 'Comminuted fracture with four or more fragments', 'كسر متفتت بأربعة أجزاء أو أكثر'],
        ['V', 'Subtrochanteric-intertrochanteric fracture, including any subtrochanteric fracture extending through the greater trochanter', 'كسر تحت المدورين وبينهما، ويشمل أي كسر تحت المدورين يمتد عبر المدور الأكبر']
      ],
      verify: V(2, 'All five types and their subtypes agree between OrthopaedicsOne (subtrochanteric fractures, Seinsheimer classification) and Wheeless Textbook of Orthopaedics (Seinsheimer classification of subtrochanteric fractures), including the 2 mm cutoff for type I and the greater-trochanter extension in type V.', 'الأنواع الخمسة وتقسيماتها الفرعية متفقة بين OrthopaedicsOne وWheeless Textbook of Orthopaedics، بما في ذلك حد ٢ مم للنوع I وامتداد المدور الأكبر في النوع V.'),
      sources: [
        { t: 'OrthopaedicsOne: Subtrochanteric fractures - Seinsheimer classification', u: 'https://www.orthopaedicsone.com/orthopaedicsone-articles-subtrochanteric-fractures-seinsheimer-classification/' },
        { t: "Wheeless' Textbook of Orthopaedics: Seinsheimer's classification of subtrochanteric fractures", u: 'https://www.wheelessonline.com/bones/seinsheimers-classification-of-subtrochanteric-frxs/' }
      ]
    },
    {
      id: 'ideberg', region: 'upper',
      name: { en: 'Ideberg classification (glenoid fossa fracture)', ar: 'تصنيف أيدبرغ (كسر الحفرة الحقابية للوح الكتف)' },
      note: { en: 'Descriptive system from 1984 (plain films), now assessed on CT and expanded by Goss and Mayo. It does not directly direct treatment or prognosis; associated head, brachial plexus, thoracic and humeral injuries are common and should be looked for.',
              ar: 'نظام وصفي من ١٩٨٤ (أشعة بسيطة)، يُقيَّم الآن بالمقطعية ووسّعه Goss وMayo. لا يوجه العلاج أو الإنذار مباشرة؛ وتكثر الإصابات المصاحبة في الرأس والضفيرة العضدية والصدر والعضد ويجب البحث عنها.' },
      grades: [
        ['Ia', 'Avulsion fracture of the anterior glenoid rim', 'كسر اقتلاعي في الحافة الأمامية للحفرة الحقابية'],
        ['Ib', 'Avulsion fracture of the posterior glenoid rim', 'كسر اقتلاعي في الحافة الخلفية للحفرة الحقابية'],
        ['II', 'Fracture line through the glenoid fossa exiting the scapula laterally', 'خط الكسر يعبر الحفرة الحقابية ويخرج من لوح الكتف وحشيًا'],
        ['III', 'Fracture line through the glenoid fossa exiting the scapula superiorly', 'خط الكسر يعبر الحفرة الحقابية ويخرج من لوح الكتف علويًا'],
        ['IV', 'Fracture line through the glenoid fossa exiting the scapula medially', 'خط الكسر يعبر الحفرة الحقابية ويخرج من لوح الكتف إنسيًا'],
        ['V', 'Combinations: Va = II + IV, Vb = III + IV, Vc = II + III + IV', 'تراكيب: Va = II + IV، وVb = III + IV، وVc = II + III + IV'],
        ['VI', 'Severe comminution of the articular surface', 'تفتت شديد في السطح المفصلي']
      ],
      verify: V(2, 'The six types and their subdivisions agree between Radiopaedia (Ideberg classification of glenoid fractures) and StatPearls (Glenoid Fractures), including the rim avulsions of type I and the combinations of type V.', 'الأنواع الستة وتقسيماتها الفرعية متفقة بين Radiopaedia وStatPearls، بما في ذلك اقتلاعات الحافة في النوع I وتراكيب النوع V.'),
      sources: [
        { t: 'Radiopaedia: Ideberg classification of glenoid fractures', u: 'https://radiopaedia.org/articles/ideberg-classification-of-glenoid-fractures' },
        { t: 'StatPearls: Glenoid Fractures', u: 'https://www.ncbi.nlm.nih.gov/books/NBK544326/' }
      ]
    },
    {
      id: 'russelltaylor', region: 'hip',
      name: { en: 'Russell-Taylor classification (subtrochanteric femoral fracture)', ar: 'تصنيف راسل-تايلور (كسر عظمة الفخذ تحت المدورين)' },
      note: { en: 'Built around two questions: is the piriformis fossa intact (type 1) or breached (type 2), and is the lesser trochanter and medial buttress intact (A) or not (B). It was designed when piriformis-entry nailing was the concern; with modern trochanteric-entry nails the implant choice matters less, but the stability questions still drive the plan.',
              ar: 'مبني على سؤالين: هل حفرة الكمثرى سليمة (النوع 1) أم مخترقة (النوع 2)، وهل المدور الأصغر والدعامة الإنسية سليمان (A) أم لا (B). صُمم عندما كان دخول المسمار من حفرة الكمثرى هو الشاغل؛ ومع مسامير الدخول المدورية الحديثة قلّت أهمية اختيار الغرسة، لكن أسئلة الثبات ما زالت توجه الخطة.' },
      grades: [
        ['1A', 'Fracture below the lesser trochanter; piriformis fossa and lesser trochanter not involved', 'كسر دون المدور الأصغر؛ حفرة الكمثرى والمدور الأصغر غير متأثرين'],
        ['1B', 'Piriformis fossa intact but the lesser trochanter is involved', 'حفرة الكمثرى سليمة مع إصابة المدور الأصغر'],
        ['2A', 'Fracture extends into the piriformis fossa; the medial buttress (lesser trochanter region) is stable', 'امتداد الكسر إلى حفرة الكمثرى؛ والدعامة الإنسية (منطقة المدور الأصغر) مستقرة'],
        ['2B', 'Fracture involves both the piriformis fossa and the lesser trochanter; no medial cortical stability', 'إصابة حفرة الكمثرى والمدور الأصغر معًا؛ ولا ثبات للقشرة الإنسية']
      ],
      verify: V(2, 'The core split (type 1 spares the piriformis fossa, type 2 breaches it) and the four subtypes agree between Classifications in Brief (Clin Orthop Relat Res 2019, PMC) and The Bone School subtrochanteric fracture page. The B subtype criterion is worded as lesser trochanter involvement and loss of medial buttress stability in the CIB and as comminution in The Bone School; the CIB wording is used here.', 'الانقسام الأساسي (النوع 1 لا يصيب حفرة الكمثرى والنوع 2 يخترقها) والأنواع الفرعية الأربعة متفقة بين Classifications in Brief (PMC) وصفحة The Bone School. معيار النوع الفرعي B مذكور بإصابة المدور الأصغر وفقدان ثبات الدعامة الإنسية في CIB وبالتفتت في The Bone School؛ واعتُمدت صياغة CIB هنا.'),
      sources: [
        { t: 'Russell-Taylor Classification of Subtrochanteric Hip Fracture. ' + CIB + ' 2019', u: PMC('PMC6345285') },
        { t: 'The Bone School: Subtrochanteric fractures (Russell-Taylor)', u: 'https://www.boneschool.com/hip/hip-fractures/subtrochanteric-fractures' }
      ]
    },
    {
      id: 'allenferguson', region: 'spine',
      name: { en: 'Allen and Ferguson classification (subaxial cervical spine injury)', ar: 'تصنيف ألين وفرغسون (إصابات العمود الرقبي تحت المحوري)' },
      note: { en: 'Mechanistic (1982): injuries group into six phylogenies by the dominant force vector and neck position, each with a spectrum of severity. The probability of a neurologic lesion rises with injury severity within each group. Superseded in practice by SLIC and the AO Spine subaxial system (both on this site).',
              ar: 'قائم على الآلية (١٩٨٢): تتجمع الإصابات في ست مجموعات بحسب متجه القوة الغالب ووضعية الرقبة، ولكل منها طيف من الشدة. ويزداد احتمال الإصابة العصبية مع شدة الإصابة داخل كل مجموعة. حل محلها عمليًا نظاما SLIC وAO Spine تحت المحوري (موجودان في هذا الموقع).' },
      grades: [
        ['CF', 'Compressive flexion (flexion with axial load)', 'انضغاط مع انحناء (انحناء مع حمل محوري)'],
        ['VC', 'Vertical compression (axial load with the neck neutral)', 'انضغاط عمودي (حمل محوري مع رقبة محايدة)'],
        ['DF', 'Distractive flexion (flexion-distraction; includes facet joint dislocation)', 'شد مع انحناء (انحناء-شد؛ ويشمل خلع المفاصل الوجهية)'],
        ['CE', 'Compressive extension (extension with axial load)', 'انضغاط مع بسط (بسط مع حمل محوري)'],
        ['DE', 'Distractive extension (extension-distraction)', 'شد مع بسط (بسط-شد)'],
        ['LF', 'Lateral flexion', 'انحناء وحشي']
      ],
      verify: V(2, 'The six mechanistic groups agree between Radiopaedia (Allen and Ferguson classification of subaxial cervical spine injuries, which also names facet dislocation under distractive flexion) and the abstract of the original 1982 Spine paper on Europe PMC. Naming order differs slightly (Radiopaedia says "flexion and compression", the original "compressive flexion"); the groups are the same.', 'المجموعات الآلية الست متفقة بين Radiopaedia (الذي يذكر خلع المفاصل الوجهية ضمن الشد مع الانحناء) وملخص الورقة الأصلية عام ١٩٨٢ في Spine على Europe PMC. يختلف ترتيب التسمية قليلًا والمجموعات نفسها.'),
      sources: [
        { t: 'Radiopaedia: Allen and Ferguson classification of subaxial cervical spine injuries', u: 'https://radiopaedia.org/articles/allen-and-ferguson-classification-of-subaxial-cervical-spine-injuries' },
        { t: 'Allen BL Jr et al. Spine 1982;7(1):1-27 (original paper abstract)', u: 'https://europepmc.org/article/MED/7071658' }
      ]
    },
    {
      id: 'severin', region: 'paeds',
      name: { en: 'Severin classification (radiographic outcome after DDH treatment)', ar: 'تصنيف سيفرين (النتيجة الشعاعية بعد علاج خلل التنسج الوركي)' },
      note: { en: 'Radiographic outcome at maturity after treatment for developmental dysplasia of the hip (1941), based on congruency and the center-edge angle (CEA) for age. Classes I and II are concentric hips and usually do well; class III and worse correlate with earlier osteoarthritis. The CEA cutoffs differ between children (6 to 13 years) and those 14 and older.',
              ar: 'النتيجة الشعاعية عند اكتمال النمو بعد علاج خلل التنسج الوركي (١٩٤١)، بناءً على تطابق المفصل وزاوية الحافة المركزية (CEA) للعمر. الفئتان I وII وركان متطابقان وعادة ما يكون مسارهما جيدًا؛ والفئة III فأسوأ ترتبط بخشونة أبكر. تختلف قيم CEA الحدية بين الأطفال (٦ إلى ١٣ سنة) ومن هم في ١٤ فأكبر.' },
      grades: [
        ['I', 'Normal or nearly normal hip; normal CEA for age (Ia fully normal, Ib slightly below the normal cutoff)', 'ورك طبيعي أو شبه طبيعي؛ CEA طبيعية للعمر (Ia طبيعي تمامًا وIb أقل قليلًا من الحد الطبيعي)'],
        ['II', 'Concentric hip with moderate deformity of the femoral head, neck or acetabulum; CEA slightly reduced', 'ورك متطابق مع تشوه متوسط في رأس الفخذ أو عنقه أو الحُق؛ وCEA منخفضة قليلًا'],
        ['III', 'Dysplastic hip without subluxation; low CEA', 'ورك خلي التنسج دون تحت خلع؛ وCEA منخفضة'],
        ['IV', 'Subluxated hip, not concentric (IVa moderate, CEA about 0; IVb severe, CEA negative)', 'ورك تحت مخلوع غير متطابق (IVa متوسط وCEA نحو الصفر؛ وIVb شديد وCEA سالبة)'],
        ['V', 'Femoral head articulates with a secondary (false) acetabulum in the superior part of the original acetabulum', 'رأس الفخذ يتمفصل مع حُق ثانوي (كاذب) في الجزء العلوي من الحُق الأصلي'],
        ['VI', 'Redislocation (complete dislocation)', 'إعادة الخلع (خلع كامل)']
      ],
      verify: V(2, 'The six classes agree between the Severin classification reference page (sophiewell) and the Severin results table in Vandergugten et al. (Acta Orthopaedica Belgica), including the class IV split by CEA and the pseudoacetabulum definition of class V. A PJMHS series table matches the same definitions. The original is Severin, Acta Chir Scand 1941.', 'الفئات الست متفقة بين صفحة مرجع تصنيف سيفرين (sophiewell) وجدول نتائج سيفرين في Vandergugten وآخرين (Acta Orthopaedica Belgica)، بما في ذلك تقسيم الفئة IV حسب CEA وتعريف الحُق الكاذب للفئة V. وجدول سلسلة PJMHS يطابق التعريفات نفسها. الأصل لسيفرين Acta Chir Scand 1941.'),
      sources: [
        { t: 'Severin classification (DDH radiographic outcome) reference', u: 'https://sophiewell.com/tools/severin-ddh/' },
        { t: 'Vandergugten et al. Acta Orthop Belg (Severin classification table)', u: 'http://actaorthopaedica.be/assets/2457/16-Vandergugten.pdf' }
      ]
    },
    {
      id: 'kalamchi', region: 'paeds',
      name: { en: 'Kalamchi and MacEwen classification (avascular necrosis after DDH treatment)', ar: 'تصنيف كالامتشي وماكوين (النخر اللاوعائي بعد علاج خلل التنسج الوركي)' },
      note: { en: 'Grades AVN of the femoral head after treatment of developmental dysplasia by where the damage sits: the ossific nucleus alone (I), the lateral physis (II), the central physis (III), or the whole head and physis (IV). Physeal involvement drives the late deformity: lateral damage tends to valgus, central damage to a short neck with trochanteric overgrowth and limb length difference, and total damage to the worst outcome. Bucholz-Ogden and Kruczynski are alternatives.',
              ar: 'يدرج النخر اللاوعائي لرأس الفخذ بعد علاج خلل التنسج الوركي بحسب موضع الضرر: النوية العظمية وحدها (I)، أو الصفيحة النموية الوحشية (II)، أو المركزية (III)، أو الرأس والصفيحة كاملين (IV). إصابة الصفيحة النموية هي ما يقود التشوه المتأخر: الضرر الوحشي يميل إلى الرَوَح، والمركزي إلى عنق قصير مع فرط نمو المدور الأكبر وتفاوت طول الطرف، والضرر الكلي إلى أسوأ نتيجة. Bucholz-Ogden وKruczynski بدائل.' },
      grades: [
        ['I', 'Changes in the ossific nucleus only: delayed appearance or mottling; usually regains a spherical shape; occasional coxa magna; best prognosis', 'تغيرات في النوية العظمية فقط: تأخر الظهور أو تنقّع؛ تستعيد الشكل الكروي عادة؛ وأحيانًا coxa magna؛ وأفضل إنذار'],
        ['II', 'Ossific nucleus changes plus lateral physeal damage (lateral ossification, irregularity or bridging, notching, lateral metaphyseal defect); valgus deformity develops by about age ten', 'تغيرات النوية مع ضرر وحشي في الصفيحة النموية (تعظم وحشي أو عدم انتظام أو جسور أو تنتوء أو عيب مشاشي وحشي)؛ ويتطور تشوه رَوَحي نحو سن العاشرة'],
        ['III', 'Ossific nucleus changes plus central physeal damage; short femoral neck without varus or valgus, relative overgrowth of the greater trochanter and limb length discrepancy', 'تغيرات النوية مع ضرر مركزي في الصفيحة النموية؛ وعنق فخذ قصير دون رَوَح أو حَدَب، مع فرط نمو نسبي للمدور الأكبر وتفاوت طول الطرف'],
        ['IV', 'Total damage to the femoral head and physis: early irregular head with varus, flattening and coxa magna; trochanteric overgrowth, limb length discrepancy and early arthritis', 'ضرر كامل في رأس الفخذ والصفيحة النموية: رأس غير منتظم مبكر مع حَدَب وتسطح وcoxa magna؛ وفرط نمو المدور وتفاوت الطول وخشونة مبكرة']
      ],
      verify: V(2, 'The four groups agree between Table 4 of the University of Pennsylvania Orthopaedic Journal review of AVN in DDH and the AIDI (Alfred I duPont) gait laboratory page, including the lateral-versus-central physeal split and the total-damage group IV.', 'المجموعات الأربع متفقة بين الجدول 4 من مراجعة University of Pennsylvania Orthopaedic Journal للنخر اللاوعائي في خلل التنسج الوركي وصفحة مختبر المشية في AIDI، بما في ذلك الفصل الوحشي مقابل المركزي والمجموعة IV للضرر الكلي.'),
      sources: [
        { t: 'A Review of Avascular Necrosis in Developmental Dysplasia of the Hip (Univ Penn Orthop J, Table 4)', u: 'https://www.upoj.org/wp-content/uploads/v13/v13_07.pdf' },
        { t: 'AIDI: Avascular Necrosis and Growth Arrest after DDH', u: 'http://gait.aidi.udel.edu/educate/avn.htm' }
      ]
    },
    {
      id: 'enneking', region: 'general',
      name: { en: 'Enneking surgical staging (musculoskeletal tumours)', ar: 'التدريج الجراحي لإنكينغ (أورام الجهاز العضلي الهيكلي)' },
      note: { en: 'The 1980 Musculoskeletal Tumour Society system: grade (G1 low, G2 high), compartment (T1 intra, T2 extra) and metastasis (M0, M1) combine into stages IA, IB, IIA, IIB and III. It links stage to the required surgical margin. It does not cover marrow-origin tumours (lymphoma, myeloma, Ewing) or skull tumours. Benign tumours are staged separately as latent (1), active (2) and aggressive (3).',
              ar: 'نظام جمعية أورام الجهاز العضلي الهيكلي لعام ١٩٨٠: الدرجة (G1 منخفضة، G2 عالية) والحيز (T1 داخله، T2 خارجه) والنقائل (M0، M1) تتجمع في مراحل IA وIB وIIA وIIB وIII. ويربط المرحلة بهامش الاستئصال المطلوب. لا يشمل أورام نخاع العظم (اللمفوما والورم النقوي وEwing) أو أورام الجمجمة. الأورام الحميدة تُدرج منفصلة: كامنة (1) ونشطة (2) وعدوانية (3).' },
      grades: [
        ['IA', 'Low-grade (G1), intracompartmental (T1), no metastases', 'منخفضة الدرجة (G1)، داخل الحيز (T1)، بلا نقائل'],
        ['IB', 'Low-grade (G1), extracompartmental (T2), no metastases', 'منخفضة الدرجة (G1)، خارج الحيز (T2)، بلا نقائل'],
        ['IIA', 'High-grade (G2), intracompartmental (T1), no metastases', 'عالية الدرجة (G2)، داخل الحيز (T1)، بلا نقائل'],
        ['IIB', 'High-grade (G2), extracompartmental (T2), no metastases', 'عالية الدرجة (G2)، خارج الحيز (T2)، بلا نقائل'],
        ['III', 'Any grade, any site, with regional or distant metastases (M1)', 'أي درجة وأي موضع مع نقائل موضعية أو بعيدة (M1)'],
        ['B1', 'Benign, latent: well-demarcated margin, inactive', 'حميدة كامنة: حدود واضحة، غير نشطة'],
        ['B2', 'Benign, active: growing, may expand the cortex', 'حميدة نشطة: نامية، قد توسع القشرة'],
        ['B3', 'Benign, aggressive: breaches the cortex into soft tissue', 'حميدة عدوانية: تخترق القشرة إلى الأنسجة الرخوة']
      ],
      verify: V(2, 'Stages IA to III with the G, T and M components agree between the original 1980 paper (Enneking, Spanier and Goodman, Clin Orthop Relat Res 153:106-120, Table 3) and Radiopaedia (Enneking surgical staging system). The benign latent/active/aggressive categories are from the same 1980 paper and the Classifications in Brief review (PMC2882012).', 'المراحل IA إلى III بمكوناتها G وT وM متفقة بين الورقة الأصلية لعام ١٩٨٠ (الجدول 3) وRadiopaedia. فئات الحميدة كامنة/نشطة/عدوانية من الورقة نفسها ومن مراجعة Classifications in Brief.'),
      sources: [
        { t: 'Enneking WF et al. A system for the surgical staging of musculoskeletal sarcoma. Clin Orthop Relat Res 1980;153:106-20', u: 'https://www.ortho.ufl.edu/sites/default/files/2023-10/Enneking-Staging-1980.pdf' },
        { t: 'Radiopaedia: Enneking surgical staging system', u: 'https://radiopaedia.org/articles/enneking-surgical-staging-system' }
      ]
    },
    {
      id: 'seddonsunderland', region: 'general',
      name: { en: 'Seddon and Sunderland classification (peripheral nerve injury)', ar: 'تصنيف سيدون وسندرلاند (إصابات الأعصاب الطرفية)' },
      note: { en: 'Seddon (1943) gives three grades; Sunderland (1951) refines them into five degrees by which connective tissue layers are injured, and that layering drives the prognosis and the timing of repair. Grade I and II injuries recover spontaneously; grade IV and V do not and need surgery. MacKinnon and Dellon later added a grade VI for mixed injuries along the same nerve.',
              ar: 'يذكر سيدون (١٩٤٣) ثلاث درجات؛ ويفصلها سندرلاند (١٩٥١) إلى خمس درجات بحسب طبقات النسيج الضام المصابة، وتلك الطبقات توجه الإنذار وتوقيت الإصلاح. الدرجتان I وII تشفيان تلقائيًا؛ والدرجتان IV وV لا تشفيان وتحتاجان جراحة. أضاف MacKinnon وDellon لاحقًا درجة VI للإصابات المختلطة على طول العصب نفسه.' },
      grades: [
        ['I', 'Neurapraxia: focal demyelination, conduction block, connective tissues intact; recovery in days to 12 weeks', 'خدار عصبي: إزالة ميالين بؤرية وحصار توصيل مع سلامة النسيج الضام؛ يشفى خلال أيام إلى ١٢ أسبوعًا'],
        ['II', 'Axonotmesis: axon damaged, endoneurium intact; Wallerian degeneration but orderly regrowth, usually good recovery', 'انقطاع المحور: المحور مصاب والغلاف العصبي الداخلي سليم؛ تنكس والري مع إعادة نمو منتظمة وشفاء جيد عادة'],
        ['III', 'Axon and endoneurium damaged, perineurium intact; misdirected regrowth, incomplete recovery; may need surgery', 'المحور والغلاف الداخلي مصابان والغلاف الحزمي سليم؛ إعادة نمو موجهة خطأ وشفاء ناقص؛ وقد تحتاج جراحة'],
        ['IV', 'Axon, endoneurium and perineurium damaged, epineurium intact (in-continuity neuroma); no useful recovery without surgery', 'المحور والغلافان الداخلي والحزمي مصابة والغلاف الخارجي سليم (ورم عصبي متصل)؛ لا شفاء نافع دون جراحة'],
        ['V', 'Neurotmesis: complete nerve transection; no recovery without repair', 'انقطاع العصب التام: لا شفاء دون إصلاح'],
        ['VI', 'Mixed grades along the same nerve (MacKinnon-Dellon addition)', 'درجات مختلطة على طول العصب نفسه (إضافة MacKinnon-Dellon)']
      ],
      verify: V(2, 'The Seddon-to-Sunderland mapping and all five degrees plus the MacKinnon-Dellon grade VI agree between PMC4408553 (Peripheral Nerve Trauma: Mechanisms of Injury and Recovery, Table 2) and PMC4126136 (Peripheral nerve injury grading on MR neurography), including which connective tissue layer is lost at each degree.', 'المقابلة بين سيدون وسندرلاند والدرجات الخمس ودرجة MacKinnon-Dellon VI متفقة بين PMC4408553 (الجدول 2) وPMC4126136، بما في ذلك طبقة النسيج الضام المفقودة في كل درجة.'),
      sources: [
        { t: 'Peripheral Nerve Trauma: Mechanisms of Injury and Recovery (Table 2)', u: PMC('PMC4408553') },
        { t: 'Peripheral nerve injury grading simplified on MR neurography (Indian J Radiol Imaging 2014)', u: PMC('PMC4126136') }
      ]
    },
    {
      id: 'asia', region: 'spine',
      name: { en: 'ASIA Impairment Scale (spinal cord injury)', ar: 'مقياس ASIA للقصور (إصابة الحبل الشوكي)' },
      note: { en: 'AIS A to E from the International Standards for Neurological Classification of Spinal Cord Injury. The sacral segments S4-S5 decide complete versus incomplete: any sacral sensory sparing (light touch, pin prick, deep anal pressure) or voluntary anal contraction makes the injury incomplete. Grade C versus D hinges on whether half the key muscles below the level reach grade 3 power.',
              ar: 'AIS من A إلى E من المعايير الدولية للتصنيف العصبي لإصابة الحبل الشوكي. المقاطع العجزية S4-S5 هي ما يفصل الكامل عن الناقص: أي إحساس عجزي محفوظ (لمس خفيف أو وخز دبوس أو ضغط شرجي عميق) أو انقباض شرجي إرادي يجعل الإصابة ناقصة. الفرق بين C وD يقوم على بلوغ نصف العضلات المفتاحية تحت المستوى قوة درجة ٣.' },
      grades: [
        ['A', 'Complete: no motor or sensory function in the sacral segments S4-S5', 'كاملة: لا وظيفة حركية أو حسية في المقاطع العجزية S4-S5'],
        ['B', 'Incomplete: sensory but not motor function preserved below the neurological level, including S4-S5', 'ناقصة: وظيفة حسية دون حركية محفوظة تحت المستوى العصبي بما فيها S4-S5'],
        ['C', 'Incomplete: motor function preserved below the level; more than half of key muscles below the level grade under 3', 'ناقصة: وظيفة حركية محفوظة تحت المستوى؛ وأكثر من نصف العضلات المفتاحية تحت المستوى أقل من درجة ٣'],
        ['D', 'Incomplete: motor function preserved below the level; at least half of key muscles below the level grade 3 or more', 'ناقصة: وظيفة حركية محفوظة تحت المستوى؛ ونصف العضلات المفتاحية تحت المستوى على الأقل درجة ٣ فأكثر'],
        ['E', 'Normal: motor and sensory function normal', 'طبيعية: الوظيفة الحركية والحسية طبيعية']
      ],
      verify: V(2, 'The five AIS grades and their definitions agree between the MSD Manual spinal injury impairment scale table and the NICHD spinal cord injury page; both follow the ASIA/ISCoS International Standards (2019 revision, PMC8152171).', 'درجات AIS الخمس وتعريفاتها متفقة بين جدول MSD Manual وصفحة NICHD؛ وكلاهما يتبع المعايير الدولية ASIA/ISCoS (مراجعة ٢٠١٩).'),
      sources: [
        { t: 'MSD Manual Professional: Spinal Injury Impairment Scale (ASIA/ISCoS)', u: 'https://www.msdmanuals.com/professional/multimedia/table/spinal-injury-impairment-scale' },
        { t: 'NICHD: How is spinal cord injury diagnosed (AIS grades)', u: 'https://www.nichd.nih.gov/health/topics/spinalinjury/conditioninfo/diagnosed' }
      ]
    },
    {
      id: 'steinberg', region: 'hip',
      name: { en: 'Steinberg (University of Pennsylvania) staging (osteonecrosis of the femoral head)', ar: 'تدريج ستاينبرغ (جامعة بنسلفانيا) لتنخر رأس عظمة الفخذ' },
      note: { en: 'Adds extent to stage: stages I to V are subclassified A (mild, under 15 percent head involvement), B (moderate, 15 to 30 percent) and C (severe, over 30 percent); stage IV uses surface collapse and depression depth (under 2 mm mild, 2 to 4 moderate, over 4 severe). More detail than Ficat or ARCO, at the cost of more measurement work.',
              ar: 'يضيف الامتداد إلى المرحلة: المراحل I إلى V تُقسم A (خفيف، إصابة أقل من ١٥٪ من الرأس) وB (متوسط، ١٥ إلى ٣٠٪) وC (شديد، أكثر من ٣٠٪)؛ والمرحلة IV تستخدم انهيار السطح وعمق الانخساف (أقل من ٢ ملم خفيف، ٢ إلى ٤ متوسط، أكثر من ٤ شديد). أدق من Ficat وARCO على حساب جهد قياس أكبر.' },
      grades: [
        ['0', 'Normal or non-diagnostic radiograph, MRI and bone scan in an at-risk hip', 'أشعة ورنين ومسح عظمي طبيعية أو غير مميزة في ورك معرض للخطر'],
        ['I', 'Normal radiograph; abnormal bone scan or MRI', 'أشعة طبيعية؛ مسح عظمي أو رنين غير طبيعي'],
        ['II', 'Cystic and sclerotic changes in the femoral head', 'تغيرات كيسية وتصلبية في رأس الفخذ'],
        ['III', 'Subchondral lucency or crescent sign (subchondral collapse)', 'صفاء تحت الغضروف أو علامة الهلال (انهيار تحت الغضروف)'],
        ['IV', 'Flattening of the femoral head (depression: mild under 2 mm, moderate 2 to 4 mm, severe over 4 mm)', 'تسطح رأس الفخذ (الانخساف: خفيف أقل من ٢ ملم، متوسط ٢ إلى ٤، شديد أكثر من ٤)'],
        ['V', 'Joint space narrowing with or without acetabular involvement', 'تضيق المسافة المفصلية مع إصابة الحُق أو دونها'],
        ['VI', 'Advanced degenerative changes', 'تغيرات تنكسية متقدمة']
      ],
      verify: V(2, 'Stages 0 to VI agree between Radiopaedia (Steinberg staging of osteonecrosis of the femoral head) and StatPearls Table 3 (Steinberg staging system, Osteonecrosis Imaging). The A/B/C extent subclassification is detailed by Radiopaedia from the Steinberg system; StatPearls lists the stages without the subclassification and does not contradict it.', 'المراحل 0 إلى VI متفقة بين Radiopaedia والجدول 3 في StatPearls. التقسيم الفرعي A/B/C مفصل في Radiopaedia عن نظام ستاينبرغ؛ ويسرد StatPearls المراحل دون التقسيم الفرعي دون أن يناقضه.'),
      sources: [
        { t: 'Radiopaedia: Steinberg staging of osteonecrosis of the femoral head', u: 'https://radiopaedia.org/articles/steinberg-staging-of-osteonecrosis-of-the-femoral-head' },
        { t: 'StatPearls: Osteonecrosis Imaging, Table 3 (Steinberg staging)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK604199/table/article-155093.table2/' }
      ]
    },
    {
      id: 'icrs', region: 'knee',
      name: { en: 'ICRS classification (articular cartilage lesions)', ar: 'تصنيف ICRS (آفات الغضروف المفصلي)' },
      note: { en: 'Arthroscopic depth grading from the International Cartilage Repair Society; grade the deepest part of the lesion with a probe. The MRI adaptation reports the same grades by signal and depth. Used in research and repair decisions alongside the lesion size and location map.',
              ar: 'تدريب تنظيري للعمق من الجمعية الدولية لإصلاح الغضاريف؛ تُدرج الآفة بأعمق جزء فيها باستخدام المسبار. التكيّف الرنيني يبلغ الدرجات نفسها بالإشارة والعمق. يُستخدم في الأبحاث وقرارات الإصلاح مع خريطة حجم الآفة وموقعها.' },
      grades: [
        ['0', 'Normal cartilage', 'غضروف طبيعي'],
        ['1a', 'Nearly normal: soft indentation (softening, intact surface)', 'شبه طبيعي: انطباع لين (تليّن مع سطح سليم)'],
        ['1b', 'Nearly normal: superficial fissures and cracks', 'شبه طبيعي: شقوق وتشققات سطحية'],
        ['2', 'Abnormal: lesion extending less than half the cartilage depth', 'غير طبيعي: آفة تمتد لأقل من نصف سماكة الغضروف'],
        ['3a', 'Severely abnormal: more than half the depth but not to the calcified layer', 'شديد الشذوذ: أكثر من نصف العمق دون بلوغ الطبقة المتكلسة'],
        ['3b', 'Severely abnormal: down to the calcified layer', 'شديد الشذوذ: نزولًا إلى الطبقة المتكلسة'],
        ['3c', 'Severely abnormal: down to but not through the subchondral plate', 'شديد الشذوذ: نزولًا إلى الصفيحة تحت الغضروف دون اختراقها'],
        ['3d', 'Severely abnormal: blistering (delamination)', 'شديد الشذوذ: فقاعات (انفصام الطبقات)'],
        ['4', 'Severely abnormal: through the subchondral bone', 'شديد الشذوذ: مخترق للعظم تحت الغضروف']
      ],
      verify: V(2, 'Grades 0 to 4 with the subdivisions agree between the ICRS-based reference (Arcane Physio clinical tool, citing the ICRS evaluation package) and the PMC imaging review (Imaging update on cartilage, ICRS grading section), including the 50 percent depth split and the subchondral-bone threshold of grade 4.', 'الدرجات 0 إلى 4 بتقسيماتها الفرعية متفقة بين المرجع القائم على ICRS (أداة Arcane Physio) ومراجعة التصوير في PMC، بما في ذلك فصل ٥٠٪ من العمق وحد العظم تحت الغضروف للدرجة 4.'),
      sources: [
        { t: 'ICRS Cartilage Injury Evaluation Package (official)', u: 'https://cartilage.org/wp-content/uploads/2024/07/ICRS_evaluation1-1.pdf' },
        { t: 'Imaging update on cartilage (J Clin Orthop Trauma, ICRS grading)', u: PMC('PMC8531853') }
      ]
    },
    {
      id: 'bigliani', region: 'upper',
      name: { en: 'Bigliani classification (acromial morphology)', ar: 'تصنيف بيغلياني (شكل الأخرم)' },
      note: { en: 'Acromion shape on the supraspinatus outlet view or sagittal oblique MRI (best slice just lateral to the AC joint). Type III was linked to impingement and cuff tears in the original work, but the correlation is contested and the classification does not direct treatment by itself. Type IV (convex) was added later.',
              ar: 'شكل الأخرم في صورة مخرج فوق الشوكة أو المقطعية الرنينية السهمية المائلة (أفضل مقطع مجاور وحشيًا للمفصل الأخرمي الترقوي). ارتبط النوع III بالمنعكس ودموع الكفة في العمل الأصلي، لكن الارتباط محل خلاف والتصنيف لا يوجه العلاج وحده. أضيف النوع IV (المحدب) لاحقًا.' },
      grades: [
        ['I', 'Flat undersurface', 'سطح سفلي مستوٍ'],
        ['II', 'Curved: concave undersurface parallel to the humeral head, down-sloping in the middle third; the most common type', 'منحنٍ: سطح سفلي مقعر موازٍ لرأس العضد مع ميلان للأسفل في الثلث الأوسط؛ وهو الأكثر شيوعًا'],
        ['III', 'Hooked: anterior down-sloping hook of the anterior third', 'معقوف: خطاف مائل للأسفل في الثلث الأمامي'],
        ['IV', 'Convex (upturned) undersurface near the distal end; later addition', 'سطح سفلي محدب (منقلب للأعلى) قرب الطرف القاصي؛ إضافة لاحقة']
      ],
      verify: V(2, 'Types I to III and the later type IV agree between Classifications in Brief (Bigliani classification of acromial morphology, PMC7000014) and Radiopaedia (Bigliani classification of acromial types), including the best MRI slice position.', 'الأنواع I إلى III والنوع IV اللاحق متفقة بين Classifications in Brief وRadiopaedia، بما في ذلك موضع أفضل مقطع رنيني.'),
      sources: [
        { t: 'Bigliani Classification of Acromial Morphology. ' + CIB + ' 2019', u: PMC('PMC7000014') },
        { t: 'Radiopaedia: Bigliani classification of acromial types', u: 'https://radiopaedia.org/articles/bigliani-classification-of-acromial-types' }
      ]
    },
    {
      id: 'patte', region: 'upper',
      name: { en: 'Patte classification (rotator cuff tendon retraction)', ar: 'تصنيف باتي (ارتداد وتر الكفة المدورة)' },
      note: { en: 'Grades retraction of the torn supraspinatus stump on frontal-plane (coronal) images. The wider Patte system also scores tear extent in both planes, tendon quality and biceps involvement; retraction staging is the part in common use. Retraction does not by itself predict repairability: combine with Goutallier fatty infiltration and chronicity.',
              ar: 'يدرج ارتداد جذع فوق الشوكة المقطوع في المقاطع الجبهية (الإكليلية). نظام باتي الأوسع يسجل امتداد الدمع في المستويين ونوعية الوتر وإصابة العضلة ذات الرأسين؛ وتدريج الارتداد هو الجزء الشائع الاستخدام. الارتداد وحده لا يتنبأ بقابلية الإصلاح: اجمعه مع الارتشاح الدهني لـ Goutallier ومزمنة الدمع.' },
      grades: [
        ['1', 'Proximal stump remains near the bony insertion', 'الجذع الداني قريب من منشأ العظم'],
        ['2', 'Proximal stump retracted to the level of the humeral head', 'ارتداد الجذع الداني إلى مستوى رأس العضد'],
        ['3', 'Proximal stump retracted to the level of the glenoid or further', 'ارتداد الجذع الداني إلى مستوى الحفرة الحقابية أو أبعد']
      ],
      verify: V(2, 'The three retraction stages agree between Radiopaedia (Patte classification of rotator cuff tendon retraction) and the Annals of Joint review of rotator cuff tears in elderly patients (Patte section), including the coronal-plane application and the humeral-head and glenoid landmarks.', 'مراحل الارتداد الثلاث متفقة بين Radiopaedia ومراجعة Annals of Joint لدموع الكفة عند المسنين، بما في ذلك التطبيق في المستوى الإكليلي ومعالم رأس العضد والحفرة الحقابية.'),
      sources: [
        { t: 'Radiopaedia: Patte classification of rotator cuff tendon retraction', u: 'https://radiopaedia.org/articles/patte-classification-of-rotator-cuff-tendon-retraction' },
        { t: 'Rotator cuff tears in elderly patients (Annals of Joint, Patte section)', u: 'https://aoj.amegroups.org/article/view/5864/html' }
      ]
    },
    {
      id: 'milch', region: 'paeds',
      name: { en: 'Milch classification (lateral humeral condyle fracture, children)', ar: 'تصنيف ميلش (كسر اللقمة الوحشية للعضد عند الأطفال)' },
      note: { en: 'Anatomic classification by where the fracture line crosses the trochlea. It guides stability thinking but correlates poorly with displacement on plain films, so pair it with the Jakob displacement stages (I articular surface intact, II disrupted, III rotated), which drive treatment.',
              ar: 'تصنيف تشريحي حسب موضع عبور خط الكسر للبكرة. يوجه التفكير في الثبات لكنه يتطابق ضعيفًا مع الإزاحة على الأشعة البسيطة، لذا اقترنه بمراحل الإزاحة لجاكوب (I سطح مفصلي سليم، II مضطرب، III مدوَّر)، وهي التي توجه العلاج.' },
      grades: [
        ['I', 'Fracture line passes lateral to the trochlear groove into the capitellotrochlear groove; a Salter-Harris IV pattern; the elbow is usually stable', 'خط الكسر يمر وحشيًا عن أخدود البكرة إلى الأخدود اللقمي البكري؛ نمط Salter-Harris IV؛ والمرفق مستقر عادة'],
        ['II', 'Fracture line enters the trochlear groove (may appear Salter-Harris II on radiographs because cartilage is not visible); the elbow can be unstable; the more common type', 'خط الكسر يدخل أخدود البكرة (قد يبدو Salter-Harris II شعاعيًا لأن الغضروف غير مرئي)؛ وقد يكون المرفق غير مستقر؛ وهو الأكثر شيوعًا']
      ],
      verify: V(2, 'Both types agree between Radiopaedia (Milch classification of lateral humeral condyle fractures) and the Shoulder and Elbow review of lateral condyle fractures (PMC5851120), including the trochlear-groove landmark and the stability implications.', 'النوعان متفقان بين Radiopaedia ومراجعة Shoulder and Elbow لكسور اللقمة الوحشية، بما في ذلك معلم أخدود البكرة ودلالات الثبات.'),
      sources: [
        { t: 'Radiopaedia: Milch classification of lateral humeral condyle fractures', u: 'https://radiopaedia.org/articles/milch-classification-of-lateral-humeral-condyle-fractures' },
        { t: 'Diagnosis, management and complications of distal humerus lateral condyle fractures in children (Shoulder Elbow 2018)', u: PMC('PMC5851120') }
      ]
    },
    {
      id: 'waldenstrom', region: 'paeds',
      name: { en: 'Waldenström staging (Perthes disease)', ar: 'تدريب فالدنشتروم (داء بيرثيس)' },
      note: { en: 'Radiographic staging of the temporal evolution of Legg-Calve-Perthes disease. The original 1922 numbering differed (IA initial, IB fragmentation, II healing, III growing, IV definite); the widely used form shown here follows Canale. It stages where the disease is in its course; severity and prognosis come from Catterall or Herring (lateral pillar), and residual deformity from Stulberg.',
              ar: 'تدريب شعاعي للتطور الزمني لداء ليغ-كالفيه-بيرثيس. اختلف ترقيم 1922 الأصلي (IA بداية، IB تفتت، II التئام، III نمو، IV نهائي)؛ والشكل الشائع المعروض هنا يتبع Canale. يدرج موضع المرض في مساره؛ أما الشدة والإنذار فيؤخذان من Catterall أو Herring (العمود الوحشي)، والتشوه المتبقي من Stulberg.' },
      grades: [
        ['I', 'Initial (necrosis): increased epiphyseal density, smaller epiphysis on the affected side, widened medial joint space, blurred physis, metaphyseal radiolucency', 'البداية (النخر): زيادة كثافة النوى المشاشية، وصغر حجمها في الجهة المصابة، واتساع المسافة المفصلية الإنسية، وضبابية الصفيحة المشاشية، ورقاوة شعاعية في المشاش الداني'],
        ['II', 'Fragmentation: subchondral lucency (crescent sign), epiphysis fragments, mottled density, head outline hard to make out, variable collapse', 'التفتت: رقاوة تحت الغضروف (علامة الهلال)، وتفتت المشاشة، وكثافة مرقطة، ويصعب تمييز محيط الرأس، مع انهيار متفاوت'],
        ['III', 'Reossification (reparative): new bone forms, the head outline becomes better defined, bone density returns', 'إعادة التعظم (الإصلاحي): تكوّن عظم جديد، ويتضح محيط الرأس، وتعود كثافة العظم'],
        ['IV', 'Healed: the head may be nearly normal or show residual flattening superiorly with widening of the head and neck', 'الالتئام: قد يكون الرأس شبه طبيعي أو يظهر تسطحًا متبقيًا في الأعلى مع توسع الرأس والعنق']
      ],
      verify: V(2, 'The four stages agree between Radiopaedia (Waldenström classification of Perthes disease, including the radiographic signs of each stage) and StatPearls (Legg-Calve-Perthes Disease, NBK513230: initial, fragmentation, re-ossification, healed). Radiopaedia also notes the 1922 original numbering differed; the Canale-form numbering is shown.', 'المراحل الأربع متفقة بين Radiopaedia (مع علامات كل مرحلة الشعاعية) وStatPearls (البداية والتفتت وإعادة التعظم والالتئام). ويذكر Radiopaedia أن ترقيم 1922 الأصلي اختلف؛ والمعروض ترقيم صيغة Canale.'),
      sources: [
        { t: 'Radiopaedia: Waldenström classification of Perthes disease', u: 'https://radiopaedia.org/articles/waldenstrom-classification-of-perthes-disease' },
        { t: 'StatPearls: Legg-Calve-Perthes Disease', u: 'https://www.ncbi.nlm.nih.gov/books/NBK513230/' }
      ]
    },
    {
      id: 'campanacci', region: 'general',
      name: { en: 'Campanacci classification (giant cell tumour of bone)', ar: 'تصنيف كامباناتشي (الورم العرطلي العملاق الخلوي في العظم)' },
      note: { en: 'Radiographic grading of giant cell tumour aggressiveness, derived from Enneking staging of benign bone tumours. Correlates with local aggressiveness and recurrence risk and helps choose between intralesional curettage and wider resection, but grading from radiographs alone is unreliable; combine with MRI and biopsy.',
              ar: 'تدريب شعاعي لعدوانية الورم العرطلي العملاق الخلوي، مشتق من تدريب Enneking للأورام العظمية الحميدة. يترابط مع العدوانية الموضعية وخطر النكس ويساعد في الاختيار بين التجريف داخل الآفة والاستئصال الأوسع، لكن التدريج من الأشعة وحدها غير موثوق؛ اجمعه مع الرنين والخزعة.' },
      grades: [
        ['I', 'Latent: well-marginated border with a thin rim of mature bone; cortex intact or slightly thinned, not deformed', 'كامنة: حدود واضحة مع حافة رقيقة من العظم الناضج؛ والقشرة سليمة أو رقيقة قليلًا دون تشوه'],
        ['II', 'Active: relatively well-defined margins but no sclerotic rim; cortex thin and moderately expanded but present; lesions with a fracture are graded separately', 'نشطة: حدود واضحة نسبيًا دون حافة متصلبة؛ والقشرة رقيقة ومتوسعة باعتدال لكنها موجودة؛ والآفات المصحوبة بكسر تدرج على حدة'],
        ['III', 'Aggressive: fuzzy borders suggesting rapid permeative growth; tumour bulges into soft tissues without a reactive bone shell', 'عدوانية: حدود غير واضحة توحي بنمو سريع مخترق؛ ويبرز الورم إلى الأنسجة الرخوة دون غلاف عظمي تفاعلي']
      ],
      verify: V(2, 'The three radiographic grades agree between the giant cell tumour overview (PMC4733230, including the thin mature-bone rim of grade I and the separately graded grade II with fracture) and GCT Support (giantcelltumor.org, grades of GCT), which follows the Campanacci description.', 'الدرجات الشعاعية الثلاث متفقة بين مراجعة الورم العرطلي العملاق الخلوي (PMC4733230، بما فيها حافة العظم الناضج الرقيقة للدرجة I وتدريج الدرجة II مع كسر على حدة) وموقع GCT Support.'),
      sources: [
        { t: 'Giant Cell Tumor of Bone: An Overview (PMC4733230)', u: PMC('PMC4733230') },
        { t: 'GCT Support: Grades of GCT', u: 'https://www.giantcelltumor.org/grades-of-gct.html' }
      ]
    },
    {
      id: 'lodwick', region: 'general',
      name: { en: 'Lodwick classification (margin of lytic bone lesions)', ar: 'تصنيف لودويك (حواف الآفات العظمية الحالّة)' },
      note: { en: 'Grades the margin of a lytic lesion on plain radiographs as a proxy for growth rate. Only vaguely ordinal: a higher number suggests more aggressive behaviour but does not diagnose malignancy (osteomyelitis can look permeative, treated metastases can look sclerotic). A 2016 modified Lodwick-Madewell system refined the malignancy risk weighting.',
              ar: 'يدرج حافة الآفة الحالّة على الأشعة البسيطة كبديل عن سرعة النمو. الترتيب تقريبي فقط: الرقم الأعلى يوحي بسلوك أكثر عدوانية لكنه لا يشخص الخباثة (قد يبدو التهاب العظم والنقي مخترقًا، وقد تبدو النقائل المعالجة متصلبة). طُوّر نظام Lodwick-Madewell المعدل في 2016 لتحسين وزن خطر الخباثة.' },
      grades: [
        ['IA', 'Geographic with a thin sclerotic margin; usually slow-growing, benign kinetics', 'جغرافية بحافة متصلبة رقيقة؛ نمو بطيء حميد عادة'],
        ['IB', 'Geographic with a distinct, well-marginated but non-sclerotic border', 'جغرافية بحدود واضحة محددة لكن غير متصلبة'],
        ['IC', 'Geographic with an indistinct, ill-defined border', 'جغرافية بحدود غير واضحة المعالم'],
        ['II', 'Moth-eaten pattern', 'نمط مثقوب (مثل أكل العث)'],
        ['III', 'Permeative pattern; the most aggressive appearance', 'نمط مخترق؛ أكثر المظاهر عدوانية']
      ],
      verify: V(2, 'The margin grades agree between Radiopaedia (Lodwick classification of lytic bone lesions: 1A, 1B, 1C, 2, 3 with the caveat that the scheme is vaguely ordinal) and the decision-tree paper on the Lodwick growth-rate grading (PMC8854272), which presents the same geographic, moth-eaten and permeative descriptors with the IA to III growth grades.', 'درجات الحواف متفقة بين Radiopaedia (1A و1B و1C و2 و3 مع التنبيه أن النظام تقريبي الترتيب) وورقة شجرة القرار لتدريج معدل نمو لودويك (PMC8854272) التي تعرض الوصفات نفسها.'),
      sources: [
        { t: 'Radiopaedia: Lodwick classification of lytic bone lesions', u: 'https://radiopaedia.org/articles/lodwick-classification-of-lytic-bone-lesions' },
        { t: 'Lodwick classification for grading growth rate of lytic bone tumors: a decision tree approach (Skeletal Radiol 2021)', u: PMC('PMC8854272') }
      ]
    },
    {
      id: 'tsukayama', region: 'general',
      name: { en: 'Tsukayama classification (periprosthetic joint infection)', ar: 'تصنيف تسوكاياما (العدوى المحيطة بالمفصل الاصطناعي)' },
      note: { en: 'Four categories of prosthetic joint infection by timing and presumed route; guides management (early postoperative and acute hematogenous infections may suit debridement with implant retention; late chronic infection usually needs staged exchange). Reviews number the categories inconsistently, so identify them by name rather than number; the numbering shown follows the original paper. The 1-month cutoff between early and late is the original one; other cutoffs (6 weeks, 3 months) are used by other systems.',
              ar: 'أربع فئات لعدوى المفصل الاصطناعي حسب التوقيت والطريق المفترض؛ توجه التدبير (العدوى المبكرة بعد الجراحة والدموية الحادة قد تصلحان للتنضير مع الاحتفاظ بالغرسة؛ والمتأخرة المزمنة تحتاج عادة لاستبدال مدرج). ترقّم المراجع الفئات بشكل غير متسق، لذا حددها بالاسم لا بالرقم؛ والترقيم المعروض يتبع الورقة الأصلية. حد الشهر الواحد بين المبكرة والمتأخرة هو الأصلي؛ وتستخدم أنظمة أخرى حدودًا مختلفة (6 أسابيع، 3 أشهر).' },
      grades: [
        ['I', 'Positive intraoperative cultures: unexpected growth during revision for presumed aseptic failure (2 or more positive cultures)', 'مزارع داخل الجراحة إيجابية: نمو غير متوقع أثناء مراجعة لقصور يُظن أنه لا إنتاني (مزرعتان إيجابيتان أو أكثر)'],
        ['II', 'Early postoperative infection: onset within one month of the index operation', 'عدوى مبكرة بعد الجراحة: بداية خلال شهر من العملية الأصلية'],
        ['III', 'Acute hematogenous infection: sudden onset in a previously well-functioning joint after hematogenous seeding', 'عدوى دموية حادة: بداية مفاجئة في مفصل كان يعمل جيدًا بعد بذر دموي'],
        ['IV', 'Late (chronic) infection: indolent course, symptoms present for more than one month', 'عدوى متأخرة (مزمنة): مسار خامل، أعراض لأكثر من شهر']
      ],
      verify: V(2, 'The four categories and the one-month cutoff agree between the Clinical Microbiology Reviews PJI review (Tande and Patel 2014, citing the original 1996 paper, in the order shown) and the Annals of Joint PJI classification review (PMC6348918, Table 2). Numbering caveat: the Annals of Joint table numbers acute hematogenous III and late chronic IV, the Open Orthopaedics Journal review (2013) numbers early postoperative I and positive cultures IV, and the Tande and Patel review orders late chronic third and acute hematogenous last; the category names are shown with the original-paper numbering.', 'الفئات الأربع وحد الشهر الواحد متفقة بين مراجعة Clinical Microbiology Reviews (Tande وPatel 2014، مستشهدة بالورقة الأصلية لعام 1996 بالترتيب المعروض) ومراجعة Annals of Joint لتصنيفات العدوى حول المفصل (PMC6348918). تنبيه الترقيم: ترقّم مراجعة Annals of Joint الدموية الحادة III والمتأخرة المزمنة IV، بينما ترقّم مراجعة Open Orthopaedics Journal (2013) المبكرة I والمزارع الإيجابية IV؛ لذا تُعرض أسماء الفئات مع ترقيم الورقة الأصلية.'),
      sources: [
        { t: 'Tande AJ, Patel R. Prosthetic Joint Infection. Clin Microbiol Rev 2014', u: 'https://journals.asm.org/doi/10.1128/cmr.00111-13' },
        { t: 'Annals of Joint: Classification of prosthetic joint infection (Table 2)', u: PMC('PMC6348918') }
      ]
    },
    {
      id: 'samilson-prieto', region: 'upper',
      name: { en: 'Samilson-Prieto classification (glenohumeral osteoarthritis)', ar: 'تصنيف ساميلسون-برييتو (خشونة المفصل الحقاني العضدي)' },
      note: { en: 'Grades glenohumeral osteoarthritis by the size of the inferior humeral or glenoid osteophyte on a true AP shoulder radiograph. Developed for arthritis after instability; simple and reproducible, but it does not capture glenoid morphology, head subluxation or the posterior wear pattern, so combine it with Walch when planning arthroplasty.',
              ar: 'يدرج خشونة المفصل الحقاني العضدي بحجم الناتئ العظمي السفلي للعضد أو الحق في صورة الكتف الأمامية الخلفية الحقيقية. طُوّر لخشونة ما بعد عدم الاستقرار؛ وهو بسيط وقابل للتكرار، لكنه لا يلتقط تشكل الحق أو انزياح الرأس أو نمط التآكل الخلفي، لذا اجمعه مع Walch عند تخطيط الاستبدال.' },
      grades: [
        ['I', 'Mild: inferior exostosis less than 3 mm', 'خفيفة: ناتئ سفلي أقل من 3 ملم'],
        ['II', 'Moderate: inferior exostosis 3 to 7 mm, with or without slight joint irregularity', 'متوسطة: ناتئ سفلي من 3 إلى 7 ملم، مع أو دون عدم انتظام مفصلي طفيف'],
        ['III', 'Severe: inferior exostosis over 7 mm, with joint narrowing and sclerosis', 'شديدة: ناتئ سفلي أكثر من 7 ملم، مع تضيق مفصلي وتصلب']
      ],
      verify: V(2, 'The three grades and the 3 mm and 7 mm osteophyte cutoffs agree between the Shoulder and Elbow Society classification summary (including the joint narrowing and sclerosis of grade III) and EMET Education (Samilson-Prieto classification, with the same 3 and 7 mm separators and the 1983 JBJS origin).', 'الدرجات الثلاث وحدّا الناتئ 3 و7 ملم متفقان بين ملخص Shoulder and Elbow Society (بما فيه التضيق والتصلب في الدرجة III) وEMET Education (مع نفس الفاصلين 3 و7 ملم وأصل JBJS لعام 1983).'),
      sources: [
        { t: 'Shoulder and Elbow Society: Glenohumeral Joint Osteoarthritis Classifications', u: 'https://www.shoulderelbowsociety.org/blog/Glenohumeral%20Joint%20Osteoarthritis%20Classifications' },
        { t: 'EMET Education: Samilson-Prieto classification', u: 'https://www.emet-education.com/en/classifications/samilson-prieto/' }
      ]
    },
    {
      id: 'mrc-power', region: 'general',
      name: { en: 'MRC scale for muscle power', ar: 'مقياس MRC للقوة العضلية' },
      note: { en: 'The Medical Research Council scale grades muscle power from 0 to 5 against the maximum expected for that muscle, testing key muscle groups against the examiner\u0027s resistance. Most reliable for weak muscles (grades 0 to 3); distinguishing 4 from 5 is subjective. The MRC sum score adds six bilateral muscle groups (shoulder abduction, elbow flexion, wrist extension, hip flexion, knee extension, ankle dorsiflexion) for ICU-acquired weakness screening. First published 1943; reproduced with the permission of the Medical Research Council.',
              ar: 'يدرج مقياس مجلس البحوث الطبية القوة العضلية من 0 إلى 5 بالنسبة للحد الأقصى المتوقع لتلك العضلة، باختبار مجموعات عضلية رئيسية ضد مقاومة الفاحص. أكثر موثوقية للعضلات الضعيفة (الدرجات 0 إلى 3)؛ والتمييز بين 4 و5 ذاتي. مجموع MRC يجمع ست مجموعات عضلية ثنائية (تبعيد الكتف، وثني المرفق، بسط الرسغ، وثني الورك، بسط الركبة، وثني الكاحل الظهري) لكشف الضعف المكتسب في العناية المركزة. نُشر أول مرة عام 1943؛ وأعيد إنتاجه بإذن من مجلس البحوث الطبية.' },
      grades: [
        ['0', 'No contraction', 'لا انقباض'],
        ['1', 'Flicker or trace of contraction', 'ومضة أو أثر انقباض'],
        ['2', 'Active movement with gravity eliminated', 'حركة فعالة مع إلغاء الجاذبية'],
        ['3', 'Active movement against gravity', 'حركة فعالة ضد الجاذبية'],
        ['4', 'Active movement against gravity and resistance', 'حركة فعالة ضد الجاذبية والمقاومة'],
        ['5', 'Normal power', 'قوة طبيعية']
      ],
      verify: V(2, 'The six grades agree word for word between StatPearls (Muscle Strength Grading, NBK436008) and the structured manual muscle testing review (PMC10624435). The MRC\u0027s own page (UKRI) confirms the 0 to 5 scale, its 1943 origin and its reuse terms under the Open Government Licence, which are honoured by the attribution in the note.', 'الدرجات الست متفقة حرفيًا بين StatPearls ومراجعة الاختبار العضلي اليدوي المنهجي (PMC10624435). وتؤكد صفحة MRC الرسمية (UKRI) المقياس من 0 إلى 5 وأصله في 1943 وشروط إعادة الاستخدام بموجب رخصة الحكومة المفتوحة، وهي مرعية في الإسناد داخل الملاحظة.'),
      sources: [
        { t: 'StatPearls: Muscle Strength Grading', u: 'https://www.ncbi.nlm.nih.gov/books/NBK436008/' },
        { t: 'Structured Manual Muscle Testing of the Lower Limbs (Cureus 2023)', u: PMC('PMC10624435') },
        { t: 'MRC Muscle Scale (official, UKRI)', u: 'https://www.ukri.org/councils/mrc/facilities-and-resources/find-an-mrc-facility-or-resource/mrc-muscle-scale/' }
      ]
    },
    {
      id: 'weiss', region: 'paeds',
      name: { en: 'Weiss classification (lateral humeral condyle fracture, children)', ar: 'تصنيف فايس (كسر اللقمة الوحشية للعضد عند الأطفال)' },
      note: { en: 'Adds articular cartilage status (on arthrogram or MRI) to the displacement threshold of the Song classification, measured on an internal oblique view. It predicts complications in surgically treated fractures and guides treatment: type 1 nonoperative, type 2 closed reduction and pinning, type 3 open reduction. Combine with Milch for the fracture line anatomy.',
              ar: 'يضيف حالة الغضروف المفصلي (بالتصوير المفصلي أو الرنين) إلى عتبة الإزاحة في تصنيف Song، مقاسة في صورة مائلة إنسية للمرفق. يتنبأ بالمضاعفات في الكسور المعالجة جراحيًا ويوجه العلاج: النوع 1 غير جراحي، والنوع 2 رد مغلق وتثبيت بأسلاك، والنوع 3 رد مفتوح. اجمعه مع Milch لتشريح خط الكسر.' },
      grades: [
        ['1', 'Displacement under 2 mm with an intact articular surface', 'إزاحة أقل من 2 ملم مع سطح مفصلي سليم'],
        ['2', 'Displacement of 2 mm or more with an intact articular cartilage', 'إزاحة 2 ملم أو أكثر مع غضروف مفصلي سليم'],
        ['3', 'Displacement of 2 mm or more with a disrupted articular surface', 'إزاحة 2 ملم أو أكثر مع سطح مفصلي مضطرب']
      ],
      verify: V(2, 'The three types agree between Radiopaedia (Weiss classification of lateral humeral condyle fractures, including the internal oblique view and the treatment implications) and the JPOSNA review of pediatric lateral condyle fractures (PMC10296871: type 1 intact surface with less than 2 mm, type 2 intact surface with over 2 mm, type 3 articular incongruity with over 2 mm).', 'الأنواع الثلاثة متفقة بين Radiopaedia (بما فيها الصورة المائلة الإنسية ودلالات العلاج) ومراجعة JPOSNA لكسور اللقمة الوحشية عند الأطفال (PMC10296871).'),
      sources: [
        { t: 'Radiopaedia: Weiss classification of lateral humeral condyle fractures', u: 'https://radiopaedia.org/articles/weiss-classification-of-lateral-humeral-condyle-fractures' },
        { t: 'Pediatric Lateral Humeral Condyle Fractures (JPOSNA 2020 review)', u: PMC('PMC10296871') }
      ]
    },
    {
      id: 'stulberg', region: 'paeds',
      name: { en: 'Stulberg classification (Perthes disease, healed outcome)', ar: 'تصنيف ستولبرغ (داء بيرثيس، النتيجة بعد الالتئام)' },
      note: { en: 'Classifies the healed hip after Perthes disease by femoral head shape and congruence with the acetabulum; it predicts the lifetime risk of secondary osteoarthritis (StatPearls quotes 0, 16, 58, 75 and 78 percent for classes I to V). Apply it only in the healed (stage IV) phase; during the disease use Waldenström for staging and Herring or Catterall for prognosis.',
              ar: 'يصنف الورك الملتئم بعد داء بيرثيس حسب شكل رأس الفخذ وتطابقه مع الحق؛ ويتنبأ بخطر الخشونة الثانوية مدى الحياة (تذكر StatPearls النسب ٠٪ و١٦٪ و٥٨٪ و٧٥٪ و٧٨٪ للفئات I إلى V). يُطبق فقط في طور الالتئام (المرحلة IV)؛ وأثناء المرض استخدم Waldenström للتدريج وHerring أو Catterall للإنذار.' },
      grades: [
        ['I', 'Spherical congruence: completely normal, spherical femoral head and normal acetabulum', 'تطابق كروي: رأس فخذ طبيعي كروي تمامًا وحق طبيعي'],
        ['II', 'Spherical congruence: nearly spherical head with at least one deformity (coxa magna, short neck, steep acetabulum); contour deviates no more than 2 mm from the Mose circle', 'تطابق كروي: رأس شبه كروي مع تشوه واحد على الأقل (تضخم الرأس أو عنق قصير أو حق شديد الميل)؛ ولا ينحرف المحيط أكثر من 2 ملم عن دائرة Mose'],
        ['III', 'Aspherical congruence: ovoid (non-spherical) head with a matching ovoid acetabulum and neck', 'تطابق غير كروي: رأس بيضاوي مع حق وعنق بيضاويين مطابقين'],
        ['IV', 'Aspherical congruence: flat head with a congruently flat acetabulum and neck', 'تطابق غير كروي: رأس مفطح مع حق وعنق مفطحين متطابقين'],
        ['V', 'Aspherical incongruence: flat head with a normal (non-matching) acetabulum and neck; the worst prognosis', 'عدم تطابق غير كروي: رأس مفطح مع حق وعنق طبيعيين غير مطابقين؛ وهو الأسوأ إنذارًا']
      ],
      verify: V(2, 'The five classes and their congruence logic agree between StatPearls (Legg-Calve-Perthes Disease, NBK513230, which also gives the arthritis risk figures quoted in the note) and Orthopaedic Principles (Stulberg classification in Perthes disease, including the 2 mm Mose circle threshold and the good, moderate and poor prognosis grouping).', 'الفئات الخمس ومنطق التطابق متفقان بين StatPearls (التي تذكر أيضًا أرقام خطر الخشونة المقتبسة في الملاحظة) وOrthopaedic Principles (بما في ذلك عتبة دائرة Mose 2 ملم وتجميع الإنذار الجيد والمتوسط والسيئ).'),
      sources: [
        { t: 'StatPearls: Legg-Calve-Perthes Disease', u: 'https://www.ncbi.nlm.nih.gov/books/NBK513230/' },
        { t: 'Orthopaedic Principles: Stulberg classification in Perthes disease', u: 'https://orthopaedicprinciples.com/stulberg-classification-in-perthes-disease/' }
      ]
    },
    {
      id: 'salterthompson', region: 'paeds',
      name: { en: 'Salter-Thompson classification (Perthes disease)', ar: 'تصنيف سالتر-طومسون (داء بيرثيس)' },
      note: { en: 'Two-group prognostic classification based on the extent of the subchondral fracture (crescent sign), visible in the late initial or early fragmentation stage, so it can be applied months before Catterall or Herring become reliable. It does not grade the whole course: group A roughly matches Catterall I and II, group B matches Catterall III and IV.',
              ar: 'تصنيف إنذاري بفئتين يعتمد على امتداد الكسر تحت الغضروف (علامة الهلال) الظاهر في أواخر مرحلة البداية أو بداية التفتت، فيمكن تطبيقه قبل أن يصبح Catterall أو Herring موثوقين بأشهر. لا يدرج المسار كله: الفئة A تطابق تقريبًا Catterall I وII، والفئة B تطابق Catterall III وIV.' },
      grades: [
        ['A', 'Subchondral fracture involves less than half of the femoral head; better prognosis', 'الكسر تحت الغضروف يشمل أقل من نصف رأس الفخذ؛ إنذار أفضل'],
        ['B', 'Subchondral fracture involves more than half of the femoral head; worse prognosis', 'الكسر تحت الغضروف يشمل أكثر من نصف رأس الفخذ؛ إنذار أسوأ']
      ],
      verify: V(2, 'The two groups, the 50 percent threshold and the subchondral-fracture basis agree between Radiopaedia (Salter-Thompson classification of Perthes disease, including the Catterall group mapping) and StatPearls (Legg-Calve-Perthes Disease, NBK513230).', 'الفئتان وعتبة ٥٠٪ وأساس الكسر تحت الغضروف متفقة بين Radiopaedia (بما في ذلك مطابقة فئات Catterall) وStatPearls.'),
      sources: [
        { t: 'Radiopaedia: Salter-Thompson classification of Perthes disease', u: 'https://radiopaedia.org/articles/salter-thompson-classification-of-perthes-disease' },
        { t: 'StatPearls: Legg-Calve-Perthes Disease', u: 'https://www.ncbi.nlm.nih.gov/books/NBK513230/' }
      ]
    },
    {
      id: 'song', region: 'paeds',
      name: { en: 'Song classification (lateral humeral condyle fracture, children)', ar: 'تصنيف سونغ (كسر اللقمة الوحشية للعضد عند الأطفال)' },
      note: { en: 'Five stages based on fracture extension into the joint surface and displacement, judged on the internal oblique view. Stages 1 and 2 keep an intact cartilage hinge and can be tried nonoperatively with weekly out-of-cast radiographs; stages 3 to 5 are intra-articular and unstable and generally need arthrogram and fixation. Validated by Ramo et al.',
              ar: 'خمس مراحل تعتمد على امتداد الكسر إلى سطح المفصل والإزاحة، وتُقيَّم في الصورة المائلة الإنسية. المرحلتان 1 و2 تحتفظان بمفصلة غضروفية سليمة ويمكن تدبيرهما غير جراحي مع أشعة أسبوعية خارج الجبيرة؛ والمراحل 3 إلى 5 داخل مفصلية غير مستقرة وتحتاج عادة تصويرًا مفصليًا وتثبيتًا. صادق عليها Ramo وآخرون.' },
      grades: [
        ['1', 'Stable: fracture confined to the metaphysis on all views, displacement under 2 mm', 'مستقر: الكسر محصور في المشاش في كل الصور، إزاحة أقل من 2 ملم'],
        ['2', 'Potentially unstable: displacement under 2 mm, fracture reaches but does not cross the cartilage (no intra-articular breach)', 'يحتمل عدم الاستقرار: إزاحة أقل من 2 ملم، الكسر يبلغ الغضروف دون اختراقه (لا خرق داخل المفصل)'],
        ['3', 'Unstable: intra-articular fracture with displacement under 2 mm', 'غير مستقر: كسر داخل المفصل بإزاحة أقل من 2 ملم'],
        ['4', 'Unstable: intra-articular fracture with lateral displacement over 2 mm', 'غير مستقر: كسر داخل المفصل بإزاحة وحشية أكثر من 2 ملم'],
        ['5', 'Unstable: intra-articular fracture with rotational displacement over 2 mm', 'غير مستقر: كسر داخل المفصل بإزاحة دورانية أكثر من 2 ملم']
      ],
      verify: V(2, 'The five stages, the 2 mm thresholds and the stable versus unstable grouping agree between the JPOSNA review of pediatric lateral condyle fractures (PMC10296871) and the Alder Hey Orthopaedics lateral condyle fracture guide, which also confirms the cartilage-hinge logic and the treatment implications in the note.', 'المراحل الخمس وعتبتا 2 ملم وتجميع مستقر مقابل غير مستقر متفقة بين مراجعة JPOSNA لكسور اللقمة الوحشية عند الأطفال (PMC10296871) ودليل Alder Hey Orthopaedics، الذي يؤكد أيضًا منطق المفصلة الغضروفية ودلالات العلاج.'),
      sources: [
        { t: 'Pediatric Lateral Humeral Condyle Fractures (JPOSNA 2020 review)', u: PMC('PMC10296871') },
        { t: 'Alder Hey Orthopaedics: Lateral condyle fracture', u: 'https://www.alderheyorthopaedics.com/lat-cond-frac' }
      ]
    },
    {
      id: 'langenskiold', region: 'paeds',
      name: { en: 'Langenskiöld classification (Blount disease)', ar: 'تصنيف لانغنسكيولد (داء بلونت)' },
      note: { en: 'Six radiographic stages of infantile tibia vara, following the medial proximal tibial physis from irregular ossification to medial growth arrest. Staging guides timing: surgery is generally recommended by age 4 and stage IV at the latest to reduce recurrence. Reliability is good in published studies, but recurrence risk also depends on age and BMI.',
              ar: 'ست مراحل شعاعية لتقوس الظنبوب الوردي الرضعي، تتبع مشاش الظنبوب الداني الإنسي من التعظم غير المنتظم إلى توقف النمو الإنسي. يوجه التدريج التوقيت: يُنصح بالجراحة عادة بحلول عمر 4 سنوات والمرحلة IV كحد أقصى لتقليل النكس. الموثوقية جيدة في الدراسات المنشورة، لكن خطر النكس يعتمد أيضًا على العمر ومؤشر كتلة الجسم.' },
      grades: [
        ['I', 'Age 2 to 3: irregular metaphyseal ossification, medial beaking of the metaphysis, delayed medial epiphyseal development', 'عمر 2 إلى 3: تعظم مشاشي غير منتظم، ومنقار إنسي في المشاش، وتأخر نمو المشاشة الإنسية'],
        ['II', 'Age 2.5 to 4: sharp medial depression of the physeal line (saucer-shaped defect), more wedge-shaped underdeveloped medial epiphysis', 'عمر 2.5 إلى 4: انخساف حاد إنسي في خط المشاش (عيب صحني الشكل)، ومشاشة إنسية إسفينية ناقصة النمو أكثر'],
        ['III', 'Age 4 to 6: the saucer deepens into a step in the metaphysis, increasing epiphyseal wedging', 'عمر 4 إلى 6: يتعمق الصحن إلى درجة في المشاش، مع ازدياد تإسفين المشاشة'],
        ['IV', 'Age 5 to 10: physis narrows, epiphysis enlarges and bends down into the metaphyseal depression', 'عمر 5 إلى 10: تضيق المشاشة النامية، وتكبر المشاشة وتنحني نازلة في انخساف المشاش'],
        ['V', 'Age 9 to 11: epiphysis split into two portions by a clear band (double epiphyseal plate), sloping medial articular surface', 'عمر 9 إلى 11: انقسام المشاشة إلى جزأين بشريط واضح (صفيحة مشاشية مزدوجة)، وميلان السطح المفصلي الإنسي'],
        ['VI', 'Age 10 to 13: medial physeal bar forms; medial growth arrest with continued lateral growth', 'عمر 10 إلى 13: تتكون قضيبة عظمية إنسية في المشاشة؛ توقف النمو الإنسي مع استمرار النمو الوحشي']
      ],
      verify: V(2, 'The six stages and their progression from medial beaking to a medial physeal bar agree between Radiopaedia (Langenskiöld classification of Blount disease, including the age bands) and the BMJ Case Reports review (PMC4885452: beaking, saucer defect, step, epiphysis bent over the beak, double epiphysis, medial bar). The reliability study (PMC6699207) confirms the six-stage structure with excellent observer agreement.', 'المراحل الست وتدرجها من المنقار الإنسي إلى القضيبة المشاشية الإنسية متفقة بين Radiopaedia (بما في ذلك شرائح العمر) ومراجعة BMJ Case Reports (PMC4885452). وتؤكد دراسة الموثوقية (PMC6699207) البنية السداسية باتفاق ممتاز بين الفاحصين.'),
      sources: [
        { t: 'Radiopaedia: Langenskiöld classification of Blount disease', u: 'https://radiopaedia.org/articles/langenskiold-classification-of-blount-disease' },
        { t: 'Blount disease: a rickets mimicker (BMJ Case Rep 2016)', u: PMC('PMC4885452') }
      ]
    },
    {
      id: 'mcpherson', region: 'general',
      name: { en: 'McPherson staging (periprosthetic joint infection)', ar: 'تدريج ماكفرسون (العدوى المحيطة بالمفصل الاصطناعي)' },
      note: { en: 'Stages PJI on three axes: infection type, systemic host grade and local extremity grade. Healthier hosts with uncompromised local tissues have better reimplantation success after staged exchange. It complements rather than replaces the Tsukayama timing categories and the ICM diagnostic criteria.',
              ar: 'يدرج العدوى حول المفصل الاصطناعي على ثلاثة محاور: نوع العدوى، ودرجة المضيف الجهازية، ودرجة الطرف الموضعية. المضيفون الأصحاء مع أنسجة موضعية سليمة ينجح إعادة الزرع لديهم أكثر بعد الاستبدال المدرج. يكمل فئات توقيت تسوكاياما ومعايير ICM التشخيصية ولا يحل محلها.' },
      grades: [
        ['Infection type I', 'Early postoperative infection (within about 4 weeks of the index operation)', 'نوع العدوى I: عدوى مبكرة بعد الجراحة (خلال نحو 4 أسابيع من العملية الأصلية)'],
        ['Infection type II', 'Acute hematogenous infection in a previously well-functioning joint', 'نوع العدوى II: عدوى دموية حادة في مفصل كان يعمل جيدًا'],
        ['Infection type III', 'Late chronic infection (more than 4 weeks, indolent course)', 'نوع العدوى III: عدوى متأخرة مزمنة (أكثر من 4 أسابيع، مسار خامل)'],
        ['Host grade A', 'Systemically uncompromised', 'درجة المضيف A: سليم جهازيًا'],
        ['Host grade B', 'Systemically compromised (for example neutropenia, low CD4 count, age over 80)', 'درجة المضيف B: منقوص جهازيًا (مثل قلة العدلات أو انخفاض CD4 أو عمر فوق 80)'],
        ['Host grade C', 'Significant systemic compromise; treatment morbidity may outweigh benefit', 'درجة المضيف C: نقص جهازي كبير؛ قد يفوق عبء العلاج فائدته'],
        ['Local grade 1', 'Local extremity uncompromised', 'الدرجة الموضعية 1: طرف سليم موضعيًا'],
        ['Local grade 2', 'Local compromise (soft tissue loss, chronic active infection)', 'الدرجة الموضعية 2: نقص موضعي (فقد نسيج رخو، عدوى نشطة مزمنة)'],
        ['Local grade 3', 'Significant local compromise (fistula, subcutaneous abscess)', 'الدرجة الموضعية 3: نقص موضعي كبير (ناسور، خراج تحت الجلد)']
      ],
      verify: V(2, 'The three-axis structure (infection type I to III, host grade A to C, local grade 1 to 3) agrees between Classifications in Brief (The McPherson Classification of Periprosthetic Infection, PMC7282566) and the Clinical Microbiology Reviews PJI review (PMC3993098), including the comorbidity examples and the reimplantation correlation.', 'البنية الثلاثية المحاور (نوع العدوى I إلى III، ودرجة المضيف A إلى C، والدرجة الموضعية 1 إلى 3) متفقة بين Classifications in Brief (PMC7282566) ومراجعة Clinical Microbiology Reviews (PMC3993098)، بما في ذلك أمثلة الأمراض المرافقة والارتباط بنجاح إعادة الزرع.'),
      sources: [
        { t: 'The McPherson Classification of Periprosthetic Infection. ' + CIB + ' 2020', u: PMC('PMC7282566') },
        { t: 'Tande AJ, Patel R. Prosthetic Joint Infection. Clin Microbiol Rev 2014', u: PMC('PMC3993098') }
      ]
    },
    {
      id: 'bilsky', region: 'spine',
      name: { en: 'Bilsky ESCC scale (epidural spinal cord compression)', ar: 'مقياس بيلسكي ESCC (ضغط النخاع الشوكي فوق الجافية الورمي)' },
      note: { en: 'Six-point MRI scale (axial T2 at the worst level) for metastatic epidural spinal cord compression; grade 1 is subdivided 1a to 1c. Low grades (0, 1a, 1b) usually suit radiotherapy first when the spine is stable; high grades (2, 3) generally need surgical decompression before radiation unless the tumour is highly radiosensitive; 1c is contested. Complements the CT-based SINS instability score.',
              ar: 'مقياس رنيني سداسي (مقطع T2 محوري عند أسوأ مستوى) لضغط النخاع فوق الجافية بالنقائل؛ وتقسم الدرجة 1 إلى 1a-1c. الدرجات المنخفضة (0، 1a، 1b) تناسب العلاج الشعاعي أولًا عند ثبات العمود؛ والعالية (2، 3) تحتاج عادة تخفيف ضغط جراحي قبل الشعاع ما لم يكن الورم شديد الحساسية الشعاعية؛ و1c محل خلاف. يكمل مقياس SINS المقطعي لعدم الثبات.' },
      grades: [
        ['0', 'Bone-only disease, no epidural extension', 'مرض عظمي فقط دون امتداد فوق الجافية'],
        ['1a', 'Epidural extension without deformation of the thecal sac', 'امتداد فوق الجافية دون تشوه الكيس الثيكالي'],
        ['1b', 'Deformation of the thecal sac without cord contact', 'تشوه الكيس الثيكالي دون ملامسة النخاع'],
        ['1c', 'Deformation of the thecal sac with cord contact (abutment) but no compression', 'تشوه الكيس الثيكالي مع ملامسة النخاع دون ضغطه'],
        ['2', 'Cord compression with cerebrospinal fluid still visible around the cord', 'ضغط النخاع مع بقاء السائل الدماغي الشوكي ظاهرًا حوله'],
        ['3', 'Cord compression with complete effacement of cerebrospinal fluid', 'ضغط النخاع مع محو كامل للسائل الدماغي الشوكي']
      ],
      verify: V(2, 'All six grades and their definitions agree between Radiopaedia (epidural spinal cord compression scale) and the imaging review of metastatic epidural spinal cord compression (PMC10365281, Table 1), including the axial T2 basis and the low versus high grade treatment split.', 'الدرجات الست وتعريفاتها كلها متفقة بين Radiopaedia ومراجعة تصوير ضغط النخاع فوق الجافية الورمي (PMC10365281، جدول 1)، بما في ذلك أساس المقطع T2 المحوري وفصل العلاج بين الدرجات المنخفضة والعالية.'),
      sources: [
        { t: 'Radiopaedia: Epidural spinal cord compression scale', u: 'https://radiopaedia.org/articles/epidural-spinal-cord-compression-scale' },
        { t: 'Imaging of metastatic epidural spinal cord compression (Front Oncol 2022)', u: PMC('PMC10365281') }
      ]
    },
    {
      id: 'frankel', region: 'spine',
      name: { en: 'Frankel grade (spinal cord injury)', ar: 'درجة فرانكل (إصابة النخاع الشوكي)' },
      note: { en: 'Five-grade severity scale from 1969, now largely replaced by the more precise ASIA Impairment Scale but still quoted in the literature and in trauma series. It does not record the injury level, and the boundary between motor useless (C) and motor useful (D) is subjective.',
              ar: 'مقياس شدة خماسي من عام 1969، حلّ محله إلى حد كبير مقياس ASIA الأدق لكنه لا يزال مذكورًا في الأدبيات وسلاسل الرضوض. لا يسجل مستوى الإصابة، والحد بين الحركة غير النافعة (C) والنافعة (D) ذاتي.' },
      grades: [
        ['A', 'Complete: no motor or sensory function below the level of the lesion', 'كاملة: لا وظيفة حركية أو حسية تحت مستوى الآفة'],
        ['B', 'Sensory only: sensation preserved below the lesion, no motor function', 'حسية فقط: حاسة محفوظة تحت الآفة دون وظيفة حركية'],
        ['C', 'Motor useless: some motor function below the lesion, not of practical use', 'حركية غير نافعة: بعض الوظيفة الحركية تحت الآفة دون نفع عملي'],
        ['D', 'Motor useful: useful motor function below the lesion; many can walk with or without aids', 'حركية نافعة: وظيفة حركية نافعة تحت الآفة؛ وكثيرون يمشون بمساعدة أو بدونها'],
        ['E', 'Neurologically intact: no deficit, though reflexes may be abnormal', 'سليمة عصبيًا: لا عجز، وقد تكون المنعكسات شاذة']
      ],
      verify: V(2, 'The five grades agree between the spinal cord injury diagnosis and prognosis review (PMC3864437, Table 1: complete, sensory only, motor useless, motor useful, no deficit) and the Ars Neurochirurgica Frankel classification article, including the 1969 origin and the limitations noted.', 'الدرجات الخمس متفقة بين مراجعة تشخيص وإنذار إصابة النخاع الشوكي (PMC3864437، جدول 1) ومقال Frankel في Ars Neurochirurgica، بما في ذلك أصل 1969 والمحدوديات المذكورة.'),
      sources: [
        { t: 'Diagnosis and Prognosis of Traumatic Spinal Cord Injury (Global Spine J 2016)', u: PMC('PMC3864437') },
        { t: 'Ars Neurochirurgica: Frankel classification', u: 'https://www.ars-neurochirurgica.com/en/scores-and-classifications/frankel-classification' }
      ]
    },
    {
      id: 'diastachdjian', region: 'paeds',
      name: { en: 'Dias-Tachdjian classification (paediatric ankle fracture)', ar: 'تصنيف دياس-تاتشدجيان (كسر الكاحل عند الأطفال)' },
      note: { en: 'Applies the Lauge-Hansen mechanism logic to the growing ankle: the first word is the foot position, the second the direction of the force. Each mechanism produces a characteristic Salter-Harris pattern and stage sequence, which predicts which physis is at risk. Axial compression and adolescent transitional fractures (Tillaux, triplane) sit outside the four core patterns; see the transitional-fracture entry for those.',
              ar: 'يطبق منطق Lauge-Hansen الآلي على كاحل النمو: الكلمة الأولى هي وضع القدم والثانية اتجاه القوة. كل آلية تنتج نمط Salter-Harris مميزًا وتسلسل مراحل، فيتنبأ بأي مشاشة معرضة للخطر. كسور الانضغاط المحوري والكسور الانتقالية عند المراهقين (Tillaux والمستوى الثلاثي) خارج الأنماط الأربعة الأساسية؛ راجع مدخل الكسور الانتقالية.' },
      grades: [
        ['Supination-inversion', 'The most common pattern with the highest complication rate. Stage 1: avulsion of the distal fibular epiphysis (Salter-Harris I or II). Stage 2: adds a distal tibial fracture, usually Salter-Harris III or IV', 'النمط الأكثر شيوعًا والأعلى مضاعفات. المرحلة 1: قلع مشاشة الشظية القاصية (Salter-Harris I أو II). المرحلة 2: يضيف كسرًا في الظنبوب القاصي، عادة Salter-Harris III أو IV'],
        ['Supination-plantarflexion', 'Salter-Harris II of the distal tibia with a posterior metaphyseal fragment; fibular fracture rare; easily missed on the AP view', 'Salter-Harris II للظنبوب القاصي مع قطعة مشاشية خلفية؛ وكسر الشظية نادر؛ ويسهل تفويته في الصورة الأمامية الخلفية'],
        ['Supination-external rotation', 'Stage 1: Salter-Harris II of the distal tibia with the metaphyseal fragment displaced posteriorly. Stage 2: adds a spiral fibular fracture', 'المرحلة 1: Salter-Harris II للظنبوب القاصي مع إزاحة القطعة المشاشية خلفيًا. المرحلة 2: تضيف كسرًا لولبيًا في الشظية'],
        ['Pronation-eversion-external rotation', 'Salter-Harris I or II of the distal tibia with a transverse fibular fracture and marked valgus deformity; the tibial fragment displaces laterally; about 15 to 20 percent of paediatric ankle fractures', 'Salter-Harris I أو II للظنبوب القاصي مع كسر شظية مستعرض وتشوه روحان واضح؛ وتنزاح القطعة الظنبوبية وحشيًا؛ ويشكل نحو ١٥-٢٠٪ من كسور كاحل الأطفال']
      ],
      verify: V(2, 'The four mechanisms and their stage-by-stage Salter-Harris patterns agree between orthofracs (Dias-Tachdjian classification of ankle fractures) and the Cambridge Orthopaedics paediatric ankle fractures page, including the most-common status of supination-inversion and the 15 to 20 percent share of pronation-eversion-external rotation.', 'الآليات الأربع وأنماط Salter-Harris مرحلة بمرحلة متفقة بين orthofracs وصفحة Cambridge Orthopaedics لكسور كاحل الأطفال، بما في ذلك كون الانقلاب مع الانبطاح هو الأكثر شيوعًا وحصة النطاق مع البسط والدوران الخارجي ١٥-٢٠٪.'),
      sources: [
        { t: 'orthofracs: Dias-Tachdjian classification of ankle fractures', u: 'https://www.orthofracs.com/fracs/orthopaedic-classifications/classifications-of-paediatric-trauma-fractures/dias-tachdijian-classification-of-ankle-fractures/' },
        { t: 'Cambridge Orthopaedics: Paediatric ankle fractures', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/paediatric/p%20ankle/paediatric_ankle_fractures.htm' }
      ]
    },
    {
      id: 'ogden', region: 'paeds',
      name: { en: 'Ogden classification (physeal injury, extended)', ar: 'تصنيف أوغدن (إصابة المشاشة، الموسع)' },
      note: { en: 'Extends Salter-Harris: types I to V mirror the five Salter-Harris patterns (each with subtypes that stratify growth-arrest risk), type VI is the Rang perichondral-ring injury, and types VII to IX cover injuries to the bone\u0027s other growth mechanisms. Salter-Harris remains the system in everyday use; Ogden adds the injuries it misses.',
              ar: 'يوسع Salter-Harris: الأنواع I إلى V تطابق أنماط Salter-Harris الخمسة (لكل منها أنواع فرعية تدرج خطر توقف النمو)، والنوع VI هو إصابة الحلقة المحيطة بالغضروف لـ Rang، والأنواع VII إلى IX تغطي إصابات آليات النمو الأخرى في العظم. يبقى Salter-Harris النظام المستخدم يوميًا؛ ويضيف أوغدن الإصابات التي يفوتها.' },
      grades: [
        ['I-V', 'The five Salter-Harris patterns, with Ogden subtypes (for example IB is a fracture through the ossifying germinal layer)', 'أنماط Salter-Harris الخمسة، مع أنواع أوغدن الفرعية (مثل IB كسر عبر الطبقة الإنباتية المتعظمة)'],
        ['VI', 'Injury to the perichondral ring of Ranvier (Rang type VI); high risk of peripheral growth arrest and angular deformity', 'إصابة الحلقة المحيطة بالغضروف (Ranvier) (النوع VI لـ Rang)؛ خطر عالٍ لتوقف النمو المحيطي والتشوه الزاوي'],
        ['VII', 'Intraepiphyseal (osteochondral) fracture that does not involve the physis itself', 'كسر داخل المشاشة (عظمي غضروفي) لا يشمل المشاشة النامية نفسها'],
        ['VIII', 'Metaphyseal fracture that injures the metaphyseal growth and remodelling mechanism', 'كسر مشاشي يصيب آلية النمو وإعادة التشكيل في المشاش'],
        ['IX', 'Injury to the diaphyseal periosteal (appositional) growth mechanism, for example after burns or degloving', 'إصابة آلية النمو السمحاقي (الإضافي) للجسم العظمي، كما بعد الحروق أو سلخ الأنسجة']
      ],
      verify: V(2, 'The nine-type structure agrees between the physeal-fracture emergency review (PMC8780638: Ogden VII epiphyseal, VIII metaphyseal, IX periosteal, added to Salter-Harris) and Classifications in Brief (Salter-Harris classification, PMC5052189: nine types, subclassifications of the five Salter-Harris patterns plus new types covering metaphyseal, diaphyseal, periosteal, zone of Ranvier and epiphyseal perichondrium). Wording nuance: the Classifications in Brief text counts four new growth mechanisms within the three added types; the three-type presentation of PMC8780638 is shown.', 'بنية الأنواع التسعة متفقة بين مراجعة كسور المشاشة في الطوارئ (PMC8780638) وClassifications in Brief (PMC5052189). فارق صياغة: تعد الأخيرة أربع آليات نمو جديدة ضمن الأنواع الثلاثة المضافة؛ والمعروض عرض الأنواع الثلاثة من PMC8780638.'),
      sources: [
        { t: 'Approach to Suspected Physeal Fractures in the Emergency Department (Open Access Emerg Med 2021)', u: PMC('PMC8780638') },
        { t: 'Salter-Harris Classification of Pediatric Physeal Fractures. ' + CIB + ' 2016', u: PMC('PMC5052189') }
      ]
    },
    {
      id: 'andersonmontesano', region: 'spine',
      name: { en: 'Anderson-Montesano classification (occipital condyle fracture)', ar: 'تصنيف أندرسون-مونتيسانو (كسر اللقمة القفوية)' },
      note: { en: 'Descriptive CT-based system for occipital condyle fractures, grouped by morphology and implied craniocervical stability. Because it is purely descriptive, the Tuli classification (which adds MRI ligament findings and management) is often used alongside it. Any condyle fracture mandates evaluation for craniocervical dissociation.',
              ar: 'نظام وصفي مقطعي لكسور اللقمة القفوية، مجمع حسب الشكل والثبات القفوي الرقبي المستنتج. ولأنه وصفي بحت، يُستخدم تصنيف Tuli (الذي يضيف نتائج الأربطة بالرنين والتدبير) إلى جانبه غالبًا. أي كسر في اللقمة يستلزم تقييم انفصال المفصل القفوي الرقبي.' },
      grades: [
        ['I', 'Impaction: comminution of the condyle with minimal or no displacement into the foramen magnum; axial-loading mechanism; stable (tectorial membrane and contralateral alar ligament intact)', 'انضغاطي: سحق اللقمة مع إزاحة قليلة أو معدومة نحو الثقبة العظمى؛ آلية التحميل المحوري؛ مستقر (الغشاء السقفي والرباط الجناحي المقابل سليمان)'],
        ['II', 'Basilar skull type: the condyle fracture is part of a fracture extending into the posterior skull base; direct blow mechanism; stable', 'نمط قاعدة الجمجمة: كسر اللقمة جزء من كسر ممتد إلى قاعدة الجمجمة الخلفية؛ آلية الضربة المباشرة؛ مستقر'],
        ['III', 'Avulsion: a small inferomedial fragment pulled toward the odontoid tip by the alar ligament; rotation and/or lateral bending mechanism; potentially unstable', 'قلعي: قطعة صغيرة سفلية إنسية منجذبة نحو ذروة النتوء السني بالرباط الجناحي؛ آلية الدوران و/أو الانحناء الجانبي؛ يحتمل عدم الاستقرار']
      ],
      verify: V(2, 'The three types with their morphology, mechanism and stability agree between Radiopaedia (Anderson and Montesano classification of occipital condyle fractures) and the clinical relevance review of occipital condyle fractures (PMC7546049, which quotes the type definitions in its methods, including the inferomedial alar-ligament avulsion of type III).', 'الأنواع الثلاثة بشكلها وآليتها وثباتها متفقة بين Radiopaedia ومراجعة الأهمية السريرية لكسور اللقمة القفوية (PMC7546049، التي تقتبس تعريفات الأنواع في منهجيتها، بما في ذلك قلع الرباط الجناحي السفلي الإنسي في النوع III).'),
      sources: [
        { t: 'Radiopaedia: Anderson and Montesano classification of occipital condyle fractures', u: 'https://radiopaedia.org/articles/anderson-and-montesano-classification-of-occipital-condyle-fractures' },
        { t: 'Clinical relevance of occipital condyle fractures (J Craniovertebr Junction Spine 2020)', u: PMC('PMC7546049') }
      ]
    },
    {
      id: 'fieldinghawkins', region: 'spine',
      name: { en: 'Fielding-Hawkins classification (atlanto-axial rotatory fixation)', ar: 'تصنيف فيلدينغ-هوكينز (التثبيت الدوراني للمفصل الأطلسي المحوري)' },
      note: { en: 'Four types of fixed atlanto-axial rotatory subluxation, graded by anterior displacement of the atlas on CT. An atlanto-dens interval over 3 mm in an adult or 4 to 5 mm in a child is abnormal. Type I is by far the most common; types II to IV imply progressive ligament failure and worse prognosis.',
              ar: 'أربعة أنواع لتثبيت تحت الخلع الدوراني الأطلسي المحوري، مدرجة بإزاحة الأطلس الأمامية في المقطعية. المسافة الأطلسية السنية فوق 3 ملم عند البالغ أو 4-5 ملم عند الطفل غير طبيعية. النوع I هو الأكثر شيوعًا بفارق كبير؛ والأنواع II إلى IV توحي بفشل رباطي متدرج وإنذار أسوأ.' },
      grades: [
        ['I', 'Simple rotatory fixation without anterior displacement; the dens acts as the pivot; transverse ligament intact; the most common type', 'تثبيت دوراني بسيط دون إزاحة أمامية؛ يعمل النتوء السني محورًا؛ والرباط المستعرض سليم؛ وهو الأكثر شيوعًا'],
        ['II', 'Rotatory fixation with 3 to 5 mm anterior displacement; the opposite facet acts as the pivot; transverse ligament injured', 'تثبيت دوراني مع إزاحة أمامية 3 إلى 5 ملم؛ يعمل الوجيه المقابل محورًا؛ والرباط المستعرض مصاب'],
        ['III', 'Rotatory fixation with more than 5 mm anterior displacement; both lateral atlanto-axial joints subluxed anteriorly; transverse and alar ligaments (and facet capsules) injured', 'تثبيت دوراني مع إزاحة أمامية أكثر من 5 ملم؛ كلا المفصلين الأطلسيين المحوريين الوحشيين تحت مخلوعين أماميًا؛ والرباطان المستعرض والجناحي (وأمحفظة الوجيهين) مصابة'],
        ['IV', 'Rotatory fixation with posterior displacement of the atlas; both joints subluxed posteriorly; rare', 'تثبيت دوراني مع إزاحة الأطلس خلفيًا؛ كلا المفصلين تحت مخلوعين خلفيًا؛ نادر']
      ],
      verify: V(2, 'The four types, the 3 to 5 mm and over 5 mm displacement thresholds and the ligament-injury sequence agree between Radiopaedia (atlantoaxial rotatory fixation, Fielding and Hawkins section) and the RadClass Fielding classification page (including the intact transverse ligament pivot of type I and the abnormal atlanto-dens intervals).', 'الأنواع الأربعة وعتبتا الإزاحة 3-5 ملم وأكثر من 5 ملم وتسلسل إصابة الأربطة متفقة بين Radiopaedia وصفحة RadClass لتصنيف Fielding، بما في ذلك محورية الرباط المستعرض السليم في النوع I والمسافات الأطلسية السنية غير الطبيعية.'),
      sources: [
        { t: 'Radiopaedia: Atlantoaxial rotatory fixation', u: 'https://radiopaedia.org/articles/atlantoaxial-rotatory-fixation-1' },
        { t: 'RadClass: Fielding classification of atlanto-axial rotatory fixation', u: 'http://radclass.mudr.org/content/fielding-classification-atlanto-axial-rotatory-fixation' }
      ]
    },
    {
      id: 'gedda', region: 'upper',
      name: { en: 'Gedda classification (Bennett fracture)', ar: 'تصنيف جيدا (كسر بينيت)' },
      note: { en: 'Three types of intra-articular fracture at the base of the thumb metacarpal, from Gedda and Moberg 1952 to 1954. The volar-ulnar fragment stays attached to the trapezium by the anterior oblique (beak) ligament while the metacarpal shaft subluxes dorsally, proximally and radially. A Rolando fracture (comminuted base, often Y or T shaped) is a different injury and is not covered by this system.',
              ar: 'ثلاثة أنواع لكسر قاعدة مشاش الإبهام داخل المفصل، من جيدا وموبرغ 1952-1954. تبقى القطعة الراحية الزندية متصلة بشبه المنحرف بالرباط المائل الأمامي (رباط المنقار) بينما يتحرك جذع المشاشة ظهريًا ودانيًا وكعبريًا. كسر رولاندو (سحق قاعدة المشاشة، غالبًا بشكل Y أو T) إصابة مختلفة لا يشملها هذا النظام.' },
      grades: [
        ['1', 'Large single ulnar fragment with subluxation of the metacarpal base', 'قطعة زندية مفردة كبيرة مع تحت خلع في قاعدة المشاشة'],
        ['2', 'Impaction fracture without subluxation of the thumb metacarpal', 'كسر انضغاطي دون تحت خلع في مشاشة الإبهام'],
        ['3', 'Small ulnar avulsion fragment with dislocation of the metacarpal', 'قطعة قلعية زندية صغيرة مع خلع المشاشة']
      ],
      verify: V(3, 'The three types agree across StatPearls (Bennett Fracture, NBK500035), the Bulletin of the Hospital for Joint Diseases review of Bennett fracture management (Table 1), and Hand Clinics (Intra-articular fractures of the hand); the ISSH monthly update from Ganga Hospital gives the same three types. StatPearls misspells the eponym (Gredda); the original citation is Gedda and Moberg, Acta Orthop Scand 1952, and Gedda, Acta Chir Scand Suppl 1954.', 'الأنواع الثلاثة متفقة بين StatPearls ومراجعة نشرة مستشفى أمراض المفاصل (الجدول 1) وHand Clinics؛ وتحديث ISSH الشهري من مستشفى جانجا يعطي الأنواع نفسها. StatPearls يخطئ في تهجئة الاسم (Gredda)؛ والاستشهاد الأصلي Gedda وMoberg في Acta Orthop Scand 1952 وGedda في Acta Chir Scand Suppl 1954.'),
      sources: [
        { t: 'StatPearls: Bennett Fracture (NBK500035)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK500035/' },
        { t: 'Bulletin of the Hospital for Joint Diseases: Bennett fractures, a review of management', u: 'https://www.ovid.com/jnls/bhjd/fulltext/01745195-201674030-00003~bennett-fractures-a-review-of-management' },
        { t: 'Hand Clinics: Intra-articular fractures of the hand', u: 'https://www.hand.theclinics.com/article/S0749-0712(13)00062-0/fulltext' },
        { t: 'ISSH monthly update: Bennett fracture (Ganga Hospital)', u: 'https://www.issh.org/assets/pdf/monthly_updates/2018-04-Bennetts-fracture.pdf' }
      ]
    },
    {
      id: 'tuli', region: 'spine',
      name: { en: 'Tuli classification (occipital condyle fracture)', ar: 'تصنيف تولي (كسر اللقمة القفوية)' },
      note: { en: 'Management-oriented CT and MRI system from Tuli 1997, based on displacement and O-C1-C2 stability. Proposed instability criteria include over 8 degrees axial rotation of O-C1, over 1 mm O-C1 translation, over 7 mm overhang of C1 lateral masses on C2, over 45 degrees axial rotation of C1-C2, over 4 mm C1-C2 translation, under 13 mm posterior C2 body to posterior C1 ring distance, or MRI evidence of ligament disruption. Suggested management: type 1 no immobilisation, 2A hard collar, 2B halo vest or surgical fixation. The Anderson-Montesano system describes morphology and is often used alongside it.',
              ar: 'نظام علاجي التوجه بالمقطعية والرنين من تولي 1997، مبني على الإزاحة وثبات المفصل O-C1-C2. تشمل معايير عدم الاستقرار المقترحة: دوران محوري لـO-C1 أكثر من 8 درجات، أو إزاحة O-C1 أكثر من 1 ملم، أو بروز كتل C1 الوحشية على C2 أكثر من 7 ملم، أو دوران محوري C1-C2 أكثر من 45 درجة، أو إزاحة C1-C2 أكثر من 4 ملم، أو مسافة خلف جسم C2 إلى حلقة C1 الخلفية أقل من 13 ملم، أو دليل رنيني على تمزق رباطي. التدبير المقترح: النوع 1 بلا تثبيت، و2A طوق صلب، و2B هالة أو تثبيت جراحي. نظام أندرسون-مونتيسانو وصفي ويُستخدم غالبًا إلى جانبه.' },
      grades: [
        ['1', 'Undisplaced fracture; stable', 'كسر غير منزاح؛ مستقر'],
        ['2A', 'Displaced fracture without ligamentous instability of the O-C1-C2 complex', 'كسر منزاح دون عدم استقرار رباطي في مجمع O-C1-C2'],
        ['2B', 'Displaced fracture with ligamentous instability (radiographic, CT or MRI criteria); unstable', 'كسر منزاح مع عدم استقرار رباطي (معايير شعاعية أو مقطعية أو رنينية)؛ غير مستقر']
      ],
      verify: V(3, 'The three types and their stability meaning agree across the original paper abstract (Tuli et al, Neurosurgery 1997, PMID 9257304), Radiopaedia (which also lists the proposed instability criteria and management), and a conservatively-treated occipital condyle fracture series (PMC5763588) applying the system. Radiopaedia adds epidemiology (type 1 about 56 to 58%, 2A 23 to 34%, 2B 11 to 19%). A limitation named by a 76-patient imaging study: no defined displacement threshold separates type 1 from 2A.', 'الأنواع الثلاثة ومعنى الثبات متفقة بين ملخص الورقة الأصلية (Tuli وآخرون، Neurosurgery 1997، PMID 9257304) وRadiopaedia (التي تسرد أيضًا معايير عدم الاستقرار المقترحة والتدبير) وسلسلة كسور دبرت تحفظيًا (PMC5763588). تضيف Radiopaedia وبائيات (النوع 1 نحو 56-58٪، و2A نحو 23-34٪، و2B نحو 11-19٪). قيد ذكرته دراسة تصويرية لـ76 مريضًا: لا يوجد حد إزاحة معرف يفصل النوع 1 عن 2A.'),
      sources: [
        { t: 'Tuli S et al. Occipital condyle fractures. Neurosurgery 1997 (PMID 9257304)', u: 'https://pubmed.ncbi.nlm.nih.gov/9257304/' },
        { t: 'Radiopaedia: Tuli classification of occipital condyle fractures', u: 'https://radiopaedia.org/articles/tuli-classification-of-occipital-condyle-fractures' },
        { t: 'Outcome of conservatively treated occipital condylar fractures (PMC5763588)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5763588/' }
      ]
    },
    {
      id: 'brumback', region: 'hip',
      name: { en: 'Brumback classification (femoral head fracture with dislocation)', ar: 'تصنيف برمباك (كسر رأس الفخذ مع الخلع)' },
      note: { en: 'More complete than Pipkin: it incorporates the direction of the dislocation, the size and location of the head fragment, acetabular injury and stability. Type 3B and type 5 injuries fare the worst in the EFORT review; type 2B had the best physical outcomes in the cited series. Pipkin remains more widely used in practice.',
              ar: 'أشمل من تصنيف بيبكن: يدمج اتجاه الخلع وحجم قطعة الرأس وموضعها وإصابة الحق والثبات. إصابات النوع 3B والنوع 5 هي الأسوأ في مراجعة EFORT؛ وكان للنوع 2B أفضل نتائج وظيفية في السلسلة المذكورة. يبقى تصنيف بيبكن الأوسع استخدامًا سريريًا.' },
      grades: [
        ['1A', 'Posterior dislocation with head fracture of the inferomedial (non-weight-bearing) part; minimal or no acetabular rim fracture; stable after reduction', 'خلع خلفي مع كسر في الجزء السفلي الإنسي (غير الحامل للوزن) من الرأس؛ كسر حافة الحق قليل أو معدوم؛ مستقر بعد الرد'],
        ['1B', 'As 1A but with significant acetabular fracture and hip instability', 'كالنوع 1A لكن مع كسر حقي كبير وعدم استقرار الورك'],
        ['2A', 'Posterior dislocation with head fracture of the superomedial (weight-bearing) part; minimal or no acetabular rim fracture; stable after reduction', 'خلع خلفي مع كسر في الجزء العلوي الإنسي (الحامل للوزن) من الرأس؛ كسر حافة الحق قليل أو معدوم؛ مستقر بعد الرد'],
        ['2B', 'As 2A but with significant acetabular fracture and hip instability', 'كالنوع 2A لكن مع كسر حقي كبير وعدم استقرار الورك'],
        ['3A', 'Dislocation of the hip (either direction) with an associated femoral neck fracture, without head fracture', 'خلع الورك (بأي اتجاه) مع كسر مرافق في عنق الفخذ دون كسر الرأس'],
        ['3B', 'Dislocation with femoral neck fracture and femoral head fracture', 'خلع مع كسر عنق الفخذ وكسر رأس الفخذ'],
        ['4A', 'Anterior dislocation with indentation-type depression of the superolateral weight-bearing surface', 'خلع أمامي مع انخساف من النمط الانطباعي في السطح العلوي الوحشي الحامل للوزن'],
        ['4B', 'Anterior dislocation with transchondral shear fracture of the weight-bearing surface', 'خلع أمامي مع كسر قصّي عبر الغضروف في السطح الحامل للوزن'],
        ['5', 'Central fracture-dislocation of the hip with femoral head fracture', 'خلع-كسر مركزي للورك مع كسر رأس الفخذ']
      ],
      verify: V(3, 'All nine categories agree across the Rockwood and Green chapter table reproduced at Musculoskeletal Key, the EFORT Open Reviews narrative review of femoral head fractures (PMC8631236, Table 1), and OrthopaedicPrinciples; a Jaypee text gives the same types. Minor wording differences only (for example whether type 3 dislocation is called unspecified or anterior or dorsal; the original is unspecified direction, shown here). Original: Brumback et al, Proceedings of the Hip Society 1986, Mosby 1987.', 'الفئات التسع كلها متفقة بين جدول فصل Rockwood and Green المعاد نشره في Musculoskeletal Key ومراجعة EFORT Open Reviews (PMC8631236، الجدول 1) وOrthopaedicPrinciples؛ ونص Jaypee يعطي الأنواع نفسها. اختلافات صياغة طفيفة فقط (مثل تسمية خلع النوع 3 غير محدد الاتجاه أو أمامي/خلفي؛ الأصل غير محدد الاتجاه كما يظهر هنا). الأصل: Brumback وآخرون، Proceedings of the Hip Society 1986.'),
      sources: [
        { t: 'Musculoskeletal Key: Intracapsular hip fractures (Brumback table from Rockwood and Green)', u: 'https://musculoskeletalkey.com/intracapsular-hip-fractures/' },
        { t: 'EFORT Open Reviews: Fractures of the femoral head, a narrative review (PMC8631236)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8631236/' },
        { t: 'OrthopaedicPrinciples: Brumback classification of femoral head fractures', u: 'https://orthopaedicprinciples.com/brumback-classification-of-femoral-head-fractures/' }
      ]
    },
    {
      id: 'peterson', region: 'paeds',
      name: { en: 'Peterson classification (physeal injury)', ar: 'تصنيف بيترسون (إصابة المشاشة)' },
      note: { en: 'Six types from Peterson 1994, arranged from best (type I) to worst (type VI) prognosis. Peterson removed Salter-Harris type V (crush) because he questioned its existence, and added type I (transmetaphyseal fracture reaching the physis, common in the distal radius and often misread as Salter-Harris II) and type VI (partial physeal loss, usually an open lawnmower-type injury). Salter-Harris I to IV correspond to Peterson II to V.',
              ar: 'ستة أنواع من بيترسون 1994، مرتبة من أفضل إنذار (النوع I) إلى أسوئه (النوع VI). حذف بيترسون النوع V من سالتر-هاريس (السحقي) لشكه في وجوده، وأضاف النوع I (كسر عبر الكتف يصل إلى المشاشة، شائع في الكعبرة القاصية ويُقرأ خطأً كسالتر-هاريس II) والنوع VI (فقد جزء من المشاشة، غالبًا إصابة مفتوحة من نمط جزازة العشب). تقابل أنواع سالتر-هاريس I إلى IV الأنواع II إلى V عند بيترسون.' },
      grades: [
        ['I', 'Transverse metaphyseal fracture with extension to the physis (may be a torus fracture); about 15%; best prognosis', 'كسر عرضاني في الكتف يمتد إلى المشاشة (قد يكون كسر حلقة torus)؛ نحو 15٪؛ أفضل إنذار'],
        ['II', 'Fracture from the metaphysis to the growth plate (Salter-Harris II equivalent); the most common type, about 54%', 'كسر من الكتف إلى لوحة النمو (يعادل سالتر-هاريس II)؛ النوع الأكثر شيوعًا نحو 54٪'],
        ['III', 'Transphyseal fracture (Salter-Harris I equivalent); may look normal if undisplaced; about 13%', 'كسر عبر المشاشة (يعادل سالتر-هاريس I)؛ قد يبدو طبيعيًا إذا لم يكن منزاحًا؛ نحو 13٪'],
        ['IV', 'Fracture from the epiphysis to the growth plate (Salter-Harris III equivalent); about 11%', 'كسر من المشاش إلى لوحة النمو (يعادل سالتر-هاريس III)؛ نحو 11٪'],
        ['V', 'Fracture through metaphysis, physis and epiphysis (Salter-Harris IV equivalent); about 7%', 'كسر يعبر الكتف والمشاشة والمشاش (يعادل سالتر-هاريس IV)؛ نحو 7٪'],
        ['VI', 'Partial loss of the physis, usually an open injury; under 1%; worst prognosis, nearly all develop growth disturbance', 'فقد جزئي للمشاشة، غالبًا إصابة مفتوحة؛ أقل من 1٪؛ أسوأ إنذار، تقريبًا كل الحالات تتطور إلى اضطراب نمو']
      ],
      verify: V(2, 'The six types, the ordering by prognosis and the percentages agree between Radiopaedia (Peterson classification of physeal injuries) and Classifications in Brief: Salter-Harris (PMC5052189), which also documents the addition of types I and VI and the disputed removal of Salter-Harris V. The physeal-fracture emergency review (PMC8780638) gives the same Peterson I and VI additions. A 2026 Injury study found Peterson and Salter-Harris comparably reliable. Original: Peterson HA, J Pediatr Orthop 1994.', 'الأنواع الستة وترتيبها حسب الإنذار والنسب متفقة بين Radiopaedia وClassifications in Brief لسالتر-هاريس (PMC5052189) الذي يوثق أيضًا إضافة النوعين I وVI وحذف سالتر-هاريس V المثير للخلاف. ومراجعة كسور المشاشة في الطوارئ (PMC8780638) تعطي الإضافتين نفسيهما. دراسة Injury 2026 وجدت موثوقية متقاربة بين بيترسون وسالتر-هاريس. الأصل: Peterson HA، J Pediatr Orthop 1994.'),
      sources: [
        { t: 'Radiopaedia: Peterson classification of physeal injuries', u: 'https://radiopaedia.org/articles/peterson-classification-of-physeal-injuries' },
        { t: 'Classifications in Brief: Salter-Harris Classification of Pediatric Physeal Fractures', u: PMC('PMC5052189') },
        { t: 'Approach to Suspected Physeal Fractures in the Emergency Department', u: PMC('PMC8780638') }
      ]
    },
    {
      id: 'mayfield', region: 'upper',
      name: { en: 'Mayfield classification (progressive perilunar instability)', ar: 'تصنيف مايفيلد (عدم الاستقرار حول الهلالي المتدرج)' },
      note: { en: 'Four stages of progressive ligament injury around the lunate, from 32 cadaveric wrists loaded in extension, ulnar deviation and intercarpal supination (Mayfield 1980). Greater-arc injuries (fractures taking the place of ligament tears, for example transscaphoid perilunate dislocation) follow the same sequence. Describing which articulations have failed is more reliable than the names perilunate versus lunate dislocation, because authors use those names at different stages.',
              ar: 'أربع مراحل لإصابة رباطية متدرجة حول العظم الهلالي، من تحميل 32 رسغًا جثثيًا حتى الفشل بوضعية البسط والانحراف الزندي والكب البينرسغي (Mayfield 1980). إصابات القوس الكبير (كسور تحل محل تمزقات الأربطة، مثل الخلع حول الهلالي عبر الزورقي) تتبع التسلسل نفسه. وصف المفاصل المصابة أدق من اسمي الخلع حول الهلالي وخلع الهلالي، لأن المؤلفين يستخدمون الاسمين عند مراحل مختلفة.' },
      grades: [
        ['I', 'Scapholunate dissociation: radioscaphoid, radiocapitate and scapholunate interosseous ligament injury; scapholunate diastasis and a foreshortened scaphoid on the frontal view', 'انفصال الزورقي الهلالي: إصابة الأربطة الكعبري الزورقي والكعبري الرأسي والزورقي الهلالي البيني؛ اتساع زورقي هلالي وقصر ظاهر للزورقي في الصورة الأمامية'],
        ['II', 'Capitolunate disruption: the space of Poirier opens (radiocapitate failure or radial styloid avulsion); the capitate dislocates dorsally from the lunate, which stays aligned with the radius', 'تفكك الرأسي الهلالي: انفتاح مسافة بوارييه (فشل الرباط الكعبري الرأسي أو قلع الناتئ الكعبري)؛ خلع العظم الرأسي ظهريًا عن الهلالي الذي يبقى مصطفًا مع الكعبرة'],
        ['III', 'Triquetrolunate disruption (perilunate dislocation): palmar radiotriquetral and ulnotriquetral failure; triquetrolunate diastasis, malrotated triquetrum or volar triquetral avulsion, in addition to stage II', 'تفكك الهرمي الهلالي (الخلع حول الهلالي): فشل الرباطين الكعبري الهرمي والزندي الهرمي الراحيين؛ اتساع هرمي هلالي أو سوء دوران الهرمي أو قلع راحي للهرمي، إضافة إلى المرحلة الثانية'],
        ['IV', 'Lunate dislocation: dorsal radiocarpal ligament disruption frees the lunate, which rotates volarly into the carpal tunnel; triangular lunate on the frontal view (piece of pie sign)', 'خلع الهلالي: تمزق الرباط الكعبري الرسغي الظهري يحرر الهلالي فيدور راحيًا نحو قناة الرسغ؛ هلالي مثلث الشكل في الصورة الأمامية (علامة قطعة الفطيرة)']
      ],
      verify: V(3, 'The four stages, their radiographic signs and the injured-ligament sequence agree across the original paper abstract (Mayfield et al, J Hand Surg Am 1980, PMID 7400560), the Classifications in Brief review (PMC3293970, Table 1) and Radiopaedia. The terminology caveat (perilunate dislocation used at stage II by some authors and stage III by others) is from Radiopaedia and is reflected in the note.', 'المراحل الأربع وعلاماتها الشعاعية وتسلسل الأربطة المصابة متفقة بين ملخص الورقة الأصلية (PMID 7400560) ومراجعة Classifications in Brief (PMC3293970، الجدول 1) وRadiopaedia. تنبيه المصطلحات (استخدام "الخلع حول الهلالي" عند المرحلة II عند بعض المؤلفين وIII عند آخرين) من Radiopaedia ومنعكس في الملاحظة.'),
      sources: [
        { t: 'Mayfield JK et al. Carpal dislocations: pathomechanics and progressive perilunar instability. J Hand Surg Am 1980', u: 'https://pubmed.ncbi.nlm.nih.gov/7400560/' },
        { t: 'In Brief: Mayfield et al. Classification: Carpal Dislocations and Progressive Perilunar Instability (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3293970/' },
        { t: 'Radiopaedia: Mayfield classification of perilunate instability', u: 'https://radiopaedia.org/articles/mayfield-classification-of-perilunate-instability' }
      ]
    },
    {
      id: 'palmer', region: 'upper',
      name: { en: 'Palmer classification (TFCC injury)', ar: 'تصنيف بالمر (إصابة مجمع الغضروف الليفي المثلث)' },
      note: { en: 'Class 1 is traumatic (subdivided by tear location), class 2 is degenerative (the ulnocarpal abutment spectrum, worsening from 2A to 2E). The system does not say whether the distal radioulnar joint is unstable; class 1B in particular covers both stable peripheral tears and foveal avulsions that destabilise the DRUJ, so stability needs its own assessment.',
              ar: 'الصنف 1 رضّي (مقسم بموضع التمزق)، والصنف 2 تنكسي (طيف اصطدام الزند بالرسغ، يتفاقم من 2A إلى 2E). النظام لا يحدد استقرار المفصل الكعبري الزندي القاصي؛ فالصنف 1B خصوصًا يشمل تمزقات محيطية مستقرة وقلعًا حفريًا يزعزع الاستقرار، لذا يحتاج الاستقرار تقييمًا مستقلًا.' },
      grades: [
        ['1A', 'Central perforation of the articular disc (avascular zone; stable; typically debrided)', 'ثقب مركزي في القرص المفصلي (منطقة عديمة التروية؛ مستقر؛ يُنظّف عادةً)'],
        ['1B', 'Ulnar-sided peripheral tear or avulsion, with or without ulnar styloid fracture (vascular zone; may destabilise the DRUJ; repair favoured)', 'تمزق أو قلع محيطي زندي الجانب مع أو بدون كسر الناتئ الزندي (منطقة مروّاة؛ قد يزعزع المفصل الكعبري الزندي القاصي؛ يُفضل الإصلاح)'],
        ['1C', 'Distal disruption: avulsion of the ulnolunate and ulnotriquetral ligaments from the carpus (uncommon, high-energy)', 'تفكك قاصٍ: قلع الرباطين الزندي الهلالي والزندي الهرمي عن الرسغ (غير شائع، عالي الطاقة)'],
        ['1D', 'Radial avulsion of the disc from the sigmoid notch, with or without a sigmoid notch fracture', 'قلع كعبري للقرص عن الثلمة السينية، مع أو بدون كسر في الثلمة'],
        ['2A', 'Degenerative: TFCC wear and thinning without perforation', 'تنكسي: تآكل ورقّة في المجمع دون ثقب'],
        ['2B', '2A with chondromalacia of the lunate, triquetrum or ulnar head', '2A مع تلين غضروف الهلالي أو الهرمي أو رأس الزند'],
        ['2C', 'TFCC perforation, with or without the 2B chondromalacia', 'ثقب المجمع، مع أو بدون تلين الغضروف في 2B'],
        ['2D', '2C with lunotriquetral ligament perforation', '2C مع ثقب الرباط الهلالي الهرمي'],
        ['2E', '2D with ulnocarpal arthritis', '2D مع التهاب مفصل زندي رسغي']
      ],
      verify: V(3, 'All nine subtypes agree across StatPearls (Triangular Fibrocartilage Complex, NBK537055), Radiopaedia (Palmer classification of TFCC abnormalities) and the JOCMR review TFCC injuries: how we treat (PMC7384326, Table 1). The DRUJ instability caveat is from the arthroscopic grading review (PMC4796527) and reflected in the note. Original: Palmer AK, J Hand Surg Am 1989.', 'الأنواع الفرعية التسعة متفقة بين StatPearls وRadiopaedia ومراجعة JOCMR (PMC7384326، الجدول 1). تنبيه استقرار المفصل الكعبري الزندي القاصي من مراجعة التدريج بالمنظار (PMC4796527) ومنعكس في الملاحظة. الأصل: Palmer AK، J Hand Surg Am 1989.'),
      sources: [
        { t: 'StatPearls: Triangular Fibrocartilage Complex (NBK537055)', u: 'https://ncbi.nlm.nih.gov/books/NBK537055/' },
        { t: 'Radiopaedia: Palmer classification of TFCC abnormalities', u: 'https://radiopaedia.org/articles/palmer-classification-of-tfcc-abnormalities' },
        { t: 'TFCC injuries: how we treat (J Clin Orthop Trauma)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7384326/' }
      ]
    },
    {
      id: 'brooker', region: 'hip',
      name: { en: 'Brooker classification (heterotopic ossification after THA)', ar: 'تصنيف بروكر (التعظم الهجين بعد استبدال الورك)' },
      note: { en: 'Four grades on a single AP pelvis radiograph, from Brooker 1973. A class 0 (no radiographic ossification) was added by later authors. Reliability is only moderate (interobserver kappa 0.43 in the Della Valle study), and the grade correlates poorly with the Harris hip score; Della Valle grades A to C and other modifications exist, but the original remains the most used.',
              ar: 'أربع درجات على صورة أمامية خلفية مفردة للحوض، من بروكر 1973. أضاف مؤلفون لاحقون الصنف 0 (لا تعظم شعاعي). الموثوقية متوسطة فقط (كابا بين الفاحصين 0.43 في دراسة Della Valle)، والدرجة ترتبط ضعفًا بدرجة هاريس للورك؛ وتوجد تعديلات مثل درجات Della Valle من A إلى C، لكن الأصل يبقى الأكثر استخدامًا.' },
      grades: [
        ['0', 'No radiographic heterotopic ossification (added by later authors, not in the original paper)', 'لا تعظم هجين شعاعي (أضيف لاحقًا، ليس في الورقة الأصلية)'],
        ['1', 'Islands of bone within the soft tissues about the hip', 'جزر عظمية ضمن الأنسجة الرخوة حول الورك'],
        ['2', 'Bone spurs from the pelvis or proximal femur with at least 1 cm between the opposing bone surfaces', 'نتوءات عظمية من الحوض أو الفخذ الداني مع سنتيمتر واحد على الأقل بين السطحين العظميين المتقابلين'],
        ['3', 'Bone spurs from the pelvis or proximal femur with less than 1 cm between the opposing bone surfaces', 'نتوءات عظمية من الحوض أو الفخذ الداني مع أقل من سنتيمتر واحد بين السطحين المتقابلين'],
        ['4', 'Apparent bony ankylosis of the hip', 'تيبّس عظمي ظاهر للورك']
      ],
      verify: V(3, 'The four classes and the 1 cm threshold agree across the Classifications in Brief review (PMC4419015), the basic-science review of heterotopic ossification (PMC6948799, table) and Radiopaedia. Class 0 as a later addition, the reliability figures and the poor Harris hip score correlation are from the Classifications in Brief review. Original: Brooker et al, J Bone Joint Surg Am 1973.', 'الأصناف الأربعة وعتبة السنتيمتر الواحد متفقة بين مراجعة Classifications in Brief (PMC4419015) ومراجعة العلوم الأساسية للتعظم الهجين (PMC6948799، الجدول) وRadiopaedia. الصنف 0 كإضافة لاحقة وأرقام الموثوقية وضعف الارتباط بدرجة هاريس من مراجعة Classifications in Brief. الأصل: Brooker وآخرون، JBJS Am 1973.'),
      sources: [
        { t: 'In Brief: Brooker Classification of Heterotopic Ossification After Total Hip Arthroplasty (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4419015/' },
        { t: 'Heterotopic Ossification: Basic-Science Principles and Clinical Correlates', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6948799/' },
        { t: 'Radiopaedia: Heterotopic ossification', u: 'https://radiopaedia.org/articles/heterotopic-ossification' }
      ]
    },
    {
      id: 'eichenholtz', region: 'ankle',
      name: { en: 'Eichenholtz classification (Charcot arthropathy)', ar: 'تصنيف آيكنهولتز (اعتلال شاركو المفصلي)' },
      note: { en: 'Temporal stages of Charcot neuroarthropathy, from Eichenholtz 1966. Stage 0 (clinical signs with normal radiographs) was added by Shibata 1990; MRI can show marrow oedema at that stage. The stages carry treatment implications: off-loading with total contact casting in stages 0 to 1 until temperature and fragmentation settle (usually 2 to 4 months). The system ignores anatomic location; Brodsky and Sanders-Frykberg classifications cover that.',
              ar: 'مراحل زمنية لاعتلال شاركو العصبي المفصلي، من آيكنهولتز 1966. أضاف شيباتا 1990 المرحلة 0 (علامات سريرية مع أشعة طبيعية)؛ ويمكن للرنين إظهار وذمة نخاع في تلك المرحلة. تحمل المراحل دلالات علاجية: تفريغ الوزن بجبيرة التماس الكامل في المرحلتين 0 و1 حتى تستقر الحرارة والتفتت (عادة 2-4 أشهر). النظام يتجاهل الموقع التشريحي؛ ويغطيه تصنيفا برودسكي وساندرز-فرايكبرغ.' },
      grades: [
        ['0', 'Prodromal: swelling, warmth and erythema with normal radiographs (Shibata addition); MRI may show marrow oedema', 'تمهيدية: تورم وحرارة واحمرار مع أشعة طبيعية (إضافة شيباتا)؛ قد يُظهر الرنين وذمة نخاعية'],
        ['I', 'Development (fragmentation): osteopenia, periarticular debris and fragmentation, subluxation or dislocation; swelling, warmth, ligamentous laxity', 'التطور (التفتت): قلة معدن العظم وحطام حول المفصل وتفتت، مع تحت خلع أو خلع؛ تورم وحرارة وارتخاء رباطي'],
        ['II', 'Coalescence: absorption of debris, early sclerosis, fusion of larger fragments; warmth and swelling decrease', 'الالتحام: امتصاص الحطام وتصلب مبكر والتحام القطع الأكبر؛ نقصان الحرارة والتورم'],
        ['III', 'Reconstruction: consolidation and remodelling, arthrosis, fibrous ankylosis, rounding of fragments; a stable joint, often with fixed deformity', 'إعادة البناء: تماسك وإعادة تشكل والتهاب مفصل تنكسي وتيبس ليفي وتدوير القطع؛ مفصل مستقر غالبًا مع تشوه ثابت']
      ],
      verify: V(3, 'The stages, their radiographic and clinical features and the Shibata stage 0 addition agree across the Classifications in Brief review (PMC4317422, Table 1), the diabetic Charcot foot etiology review (PMC3661901) and Radiopaedia (classification systems of Charcot arthropathy). The treatment implications quoted are from the Classifications in Brief table. Original: Eichenholtz SN, Charcot Joints (monograph), 1966.', 'المراحل وملامحها الشعاعية والسريرية وإضافة شيباتا للمرحلة 0 متفقة بين مراجعة Classifications in Brief (PMC4317422، الجدول 1) ومراجعة أسباب قدم شاركو السكرية (PMC3661901) وRadiopaedia. الدلالات العلاجية المقتبسة من جدول مراجعة Classifications in Brief. الأصل: Eichenholtz SN، Charcot Joints (كتاب)، 1966.'),
      sources: [
        { t: 'Classifications in Brief: Eichenholtz Classification of Charcot Arthropathy (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4317422/' },
        { t: 'Etiology, pathophysiology and classifications of the diabetic Charcot foot', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3661901/' },
        { t: 'Radiopaedia: Classification systems of Charcot arthropathy', u: 'https://radiopaedia.org/articles/classification-systems-of-charcot-arthropathy' }
      ]
    },
    {
      id: 'wiltse', region: 'spine',
      name: { en: 'Wiltse-Newman classification (spondylolisthesis)', ar: 'تصنيف ويلتسي-نيومان (الانزلاق الفقاري)' },
      note: { en: 'Etiological system from Wiltse 1976. Isthmic (type II) is the most common in children and adolescents, degenerative (type III) the most common in adults (over 50, L4-L5, more frequent in women). A type VI (iatrogenic, after surgery such as laminectomy) was added later. The Marchetti-Bartolozzi classification splits developmental from acquired and is increasingly favoured.',
              ar: 'نظام مسبباتي من ويلتسي 1976. النوع البرزخي (II) هو الأكثر شيوعًا عند الأطفال والمراهقين، والتنكسي (III) الأكثر عند البالغين (فوق الخمسين، L4-L5، وأكثر عند النساء). أُضيف لاحقًا النوع VI (الإطباقي، بعد جراحة كاستئصال الصفيحة). تصنيف ماركيتي-بارتولوتزي يفصل النمائي عن المكتسب ويزداد تفضيله.' },
      grades: [
        ['I', 'Dysplastic: congenital failure or abnormal formation of the posterior neural arch (upper sacrum or L5 arch), usually at L5-S1; high risk of progression', 'خلل التكوين: فشل خلقي أو تشوه في تكوين القوس العصبي الخلفي (العجز العلوي أو قوس L5)، عادة عند L5-S1؛ خطر تقدم عالٍ'],
        ['IIA', 'Isthmic, lytic: stress (fatigue) fracture of the pars interarticularis; the most common type in the young; L5-S1', 'برزخي انحلالي: كسر إجهادي في البرزخ بين المفصلين؛ الأكثر شيوعًا عند الصغار؛ L5-S1'],
        ['IIB', 'Isthmic, elongated: repeated healed microfractures elongate the pars, which remains intact', 'برزخي مُستطال: كسور مجهرية متكررة ملتئمة تُطيل البرزخ الذي يبقى متصلًا'],
        ['IIC', 'Isthmic, acute fracture through the pars', 'برزخي حاد: كسر حاد عبر البرزخ'],
        ['III', 'Degenerative: intact neural arch; long-standing facet and disc degeneration, usually L4-L5, over age 50, more common in women', 'تنكسي: قوس عصبي سليم؛ تنكس مزمن في الوجيهات والقرص، عادة L4-L5، فوق الخمسين، أكثر عند النساء'],
        ['IV', 'Traumatic: high-energy fracture-dislocation through posterior elements other than the pars', 'رضّي: خلع-كسر عالي الطاقة عبر العناصر الخلفية بعيدًا عن البرزخ'],
        ['V', 'Pathologic: local (tumour) or systemic (metabolic bone disease, for example osteoporosis or Paget disease) bone destruction', 'مرضي: تخرب عظم موضعي (ورم) أو جهازي (مرض عظمي استقلابي كهشاشة العظام أو داء باجيت)'],
        ['VI', 'Iatrogenic: destabilisation after surgery, for example excessive resection of the posterior elements at laminectomy (later addition)', 'إطباقي: زعزعة بعد الجراحة، مثل الاستئصال المفرط للعناصر الخلفية أثناء استئصال الصفيحة (إضافة لاحقة)']
      ],
      verify: V(3, 'The five types, the isthmic subtypes A to C and the epidemiology agree across the Scoliosis Research Society education page (Wiltse-Newman table), the review of spondylolysis and spondylolisthesis (PMC5990218, which also documents the later type VI) and the Spinal Deformity Study Group Classifications in Brief (PMC7145059). Original: Wiltse et al, Clin Orthop 1976.', 'الأنواع الخمسة والأنواع الفرعية البرزخية A-C والوبائيات متفقة بين صفحة جمعية انحراف العمود التعليمية ومراجعة الانحلال والانزلاق الفقاري (PMC5990218 التي توثق النوع VI اللاحق) ومراجعة Classifications in Brief لمجموعة دراسة التشوه (PMC7145059). الأصل: Wiltse وآخرون، Clin Orthop 1976.'),
      sources: [
        { t: 'Scoliosis Research Society: Spondylolisthesis (Wiltse-Newman table)', u: 'https://educationresources.srs.org/spondylolisthesis/spondylolisthesis' },
        { t: 'Spondylolysis and spondylolisthesis: a review of the literature', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5990218/' },
        { t: 'Classifications in Brief: SDSG classification of lumbosacral spondylolisthesis', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7145059/' }
      ]
    },
    {
      id: 'schizas', region: 'spine',
      name: { en: 'Schizas classification (lumbar spinal stenosis, MRI)', ar: 'تصنيف شيزاس (تضيق القناة القطنية بالرنين)' },
      note: { en: 'Seven grades from the dural sac morphology and the CSF-to-rootlet ratio on axial T2 MRI (Schizas 2010), ignoring the absolute cross-sectional area. A is no or minor, B moderate, C severe, D extreme. Prognostic: C and D grades were much more likely to fail conservative treatment (odds ratio 29.8 with an area under 75 mm2), A and B less likely to need surgery. Interobserver reliability was moderate (kappa 0.44).',
              ar: 'سبع درجات من شكل الكيس الثقلي ونسبة السائل الدماغي الشوكي إلى الجذيرات في المقاطع المحورية T2 (شيزاس 2010)، متجاهلةً المساحة المقطعية المطلقة. A لا تضيق أو طفيف، وB متوسط، وC شديد، وD أقصى. لها قيمة إنذارية: الدرجتان C وD أكثر إخفاقًا للعلاج التحفظي بكثير (نسبة أرجحية 29.8 مع مساحة أقل من 75 ملم2)، وA وB أقل احتياجًا للجراحة. الاتفاق بين الفاحصين متوسط (كابا 0.44).' },
      grades: [
        ['A1', 'Rootlets lie dorsally and occupy less than half of the dural sac area', 'الجذيرات ظهرية الوضع وتشغل أقل من نصف مساحة الكيس الثقلي'],
        ['A2', 'Rootlets lie dorsally, in contact with the dura, in a horseshoe configuration', 'الجذيرات ظهرية ملامسة للأم الجافية بترتيب حدوة الحصان'],
        ['A3', 'Rootlets lie dorsally and occupy more than half of the dural sac area', 'الجذيرات ظهرية وتشغل أكثر من نصف مساحة الكيس'],
        ['A4', 'Rootlets lie centrally and occupy the majority of the dural sac area', 'الجذيرات مركزية وتشغل معظم مساحة الكيس'],
        ['B', 'Rootlets occupy the whole dural sac but remain individualised; some CSF gives a grainy appearance; moderate stenosis', 'الجذيرات تشغل كامل الكيس لكنها تبقى مميزة؛ يبقى سائل شوكي بمظهر محبب؛ تضيق متوسط'],
        ['C', 'No rootlets recognisable; homogeneous grey sac with no CSF signal; epidural fat still present posteriorly; severe stenosis', 'لا تُميز الجذيرات؛ كيس رمادي متجانس بلا إشارة سائل؛ الدهن فوق الجافية موجود خلفيًا؛ تضيق شديد'],
        ['D', 'As C plus no epidural fat posteriorly; extreme stenosis', 'كالدرجة C مع غياب الدهن فوق الجافية خلفيًا؛ تضيق أقصى']
      ],
      verify: V(3, 'All seven grade definitions agree across the original paper (Schizas et al, Spine 2010, full text on the author\'s site), Radiopaedia (lumbar spinal stenosis grading) and the Ars Neurochirurgica classification page; the prognostic statement (C/D fail conservative treatment, OR 29.8) is from the original paper and the JBJS decision-making review by the same group.', 'تعريفات الدرجات السبع متفقة بين الورقة الأصلية (Schizas وآخرون، Spine 2010، النص الكامل على موقع المؤلف) وRadiopaedia وصفحة Ars Neurochirurgica؛ والعبارة الإنذارية (C/D تخفق مع العلاج التحفظي، نسبة أرجحية 29.8) من الورقة الأصلية ومراجعة JBJS لاتخاذ القرار من المجموعة نفسها.'),
      sources: [
        { t: 'Schizas C et al. Qualitative grading of severity of lumbar spinal stenosis. Spine 2010 (full text)', u: 'https://profschizas.com/resources/qualitative_grading.pdf' },
        { t: 'Radiopaedia: Lumbar spinal stenosis (grading)', u: 'https://radiopaedia.org/articles/lumbar-spinal-stenosis-grading' },
        { t: 'Ars Neurochirurgica: Schizas classification', u: 'https://www.ars-neurochirurgica.com/en/scores-and-classifications/schizas-classification' }
      ]
    },
    {
      id: 'genant', region: 'spine',
      name: { en: 'Genant semiquantitative grading (osteoporotic vertebral fracture)', ar: 'التدريج شبه الكمي لجينانت (كسر الفقرة الهشاشي)' },
      note: { en: 'Visual semiquantitative grading of thoracic and lumbar vertebral fractures (T4 to L4) on lateral radiographs, from Genant 1993. The deformity shape is reported separately: wedge (anterior height loss), biconcave (endplate) or crush (whole body). Shape does not change the grade. A spinal fracture index (sum of grades divided by vertebrae assessed) can follow a patient over time.',
              ar: 'تدريج بصري شبه كمي لكسور الفقرات الصدرية والقطنية (T4 إلى L4) في الصور الجانبية، من جينانت 1993. يُذكر شكل التشوه منفصلًا: إسفيني (نقص الارتفاع الأمامي) أو مقعر الوجهين (الصفيحة الطرفية) أو سحقي (الجسم كله). الشكل لا يغير الدرجة. يمكن حساب مؤشر كسور العمود (مجموع الدرجات مقسومًا على عدد الفقرات) لمتابعة المريض.' },
      grades: [
        ['0', 'Normal', 'طبيعي'],
        ['1', 'Mild: about 20 to 25% loss of vertebral height (10 to 20% loss of projected area)', 'خفيف: نقص ارتفاع الفقرة نحو ٢٠ إلى ٢٥٪ (نقص المساحة المسقطة ١٠ إلى ٢٠٪)'],
        ['2', 'Moderate: about 25 to 40% loss of height (20 to 40% loss of area)', 'متوسط: نقص الارتفاع نحو ٢٥ إلى ٤٠٪ (نقص المساحة ٢٠ إلى ٤٠٪)'],
        ['3', 'Severe: more than 40% loss of height (and of area)', 'شديد: نقص الارتفاع أكثر من ٤٠٪ (والمساحة كذلك)']
      ],
      verify: V(3, 'The grades and area ranges agree across the International Osteoporosis Foundation vertebral fracture page, the imaging review of vertebral fractures (PMC4056125, which gives the area figures for every grade) and StatPearls (Vertebral Fracture); Radiopaedia agrees on grades 2 and 3 but words grade 1 as under 25% height loss, so the grade 1 lower bound (20% versus any loss under 25%) is not identical between sources and is shown as 20 to 25. High observer agreement (93 to 99% intra, 90 to 99% inter) per Radiopaedia. Original: Genant et al, J Bone Miner Res 1993.', 'الدرجات ومديات المساحة متفقة بين صفحة المؤسسة الدولية لهشاشة العظام ومراجعة تصوير كسور الفقرات (PMC4056125 التي تعطي أرقام المساحة لكل درجة) وStatPearls؛ ويوافق Radiopaedia على الدرجتين 2 و3 لكنه يصيغ الدرجة 1 كنقص أقل من ٢٥٪، فالحد الأدنى للدرجة 1 ليس مطابقًا بين المصادر ويُعرض كـ٢٠ إلى ٢٥. اتفاق فاحصين عالٍ (٩٣-٩٩٪ ضمن الفاحص و٩٠-٩٩٪ بينهم) حسب Radiopaedia. الأصل: Genant وآخرون، J Bone Miner Res 1993.'),
      sources: [
        { t: 'International Osteoporosis Foundation: Assessing vertebral fractures', u: 'https://www.osteoporosis.foundation/health-professionals/fragility-fractures/assessing-vertebral-fractures' },
        { t: 'Imaging of vertebral fractures (Indian J Endocrinol Metab)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4056125/' },
        { t: 'Radiopaedia: Genant classification of vertebral fractures', u: 'https://radiopaedia.org/articles/genant-classification-of-vertebral-fractures' }
      ]
    },
    {
      id: 'graf', region: 'paeds',
      name: { en: 'Graf classification (infant hip ultrasound, DDH)', ar: 'تصنيف غراف (موجات فوق صوتية لورك الرضيع، خلع الورك التطوري)' },
      note: { en: 'Coronal static ultrasound of the infant hip. The alpha angle (bony roof depth) sets the type, the beta angle (cartilaginous roof) refines the subtype. Decentred hips (types III and IV) are described, not measured, because a dislocated hip cannot be placed in the standard plane. Treatment: type IIa is observed with rescanning, IIb and IIc need treatment at any age, and III and IV need immediate treatment.',
              ar: 'موجات فوق صوتية إكليلية ساكنة لورك الرضيع. زاوية ألفا (عمق السقف العظمي) تحدد النوع، وزاوية بيتا (السقف الغضروفي) تدقق النوع الفرعي. الوراك اللامركزية (النوعان III وIV) توصف ولا تقاس لأن الورك المخلوع لا يوضع في المستوى القياسي. التدبير: النوع IIa يراقب بإعادة التصوير، وIIb وIIc يحتاجان علاجًا في أي عمر، وIII وIV يحتاجان علاجًا فوريًا.' },
      grades: [
        ['Ia', 'Mature centred hip: alpha 60 degrees or more, beta under 55; normal', 'ورك مركزي ناضج: ألفا ٦٠ درجة أو أكثر، بيتا أقل من ٥٥؛ طبيعي'],
        ['Ib', 'Mature centred hip: alpha 60 degrees or more, beta over 55; normal, no follow-up needed', 'ورك مركزي ناضج: ألفا ٦٠ أو أكثر، بيتا أكثر من ٥٥؛ طبيعي بلا متابعة'],
        ['IIa', 'Physiologically immature, centred: alpha 50 to 59 in an infant under 3 months (IIa+ maturing adequately for age, IIa- lagging, before 12 weeks); observe and rescan', 'غير ناضج فيزيولوجيًا مركزي: ألفا ٥٠ إلى ٥٩ لرضيع دون ٣ أشهر (IIa+ نضج ملائم للعمر، IIa- متأخر، قبل ١٢ أسبوعًا)؛ يراقب ويعاد تصويره'],
        ['IIb', 'Alpha 50 to 59 in an infant over 3 months: pathologically dysplastic, needs treatment', 'ألفا ٥٠ إلى ٥٩ لرضيع فوق ٣ أشهر: خلل تنسج مرضي، يحتاج علاجًا'],
        ['IIc', 'Critical range, centred: alpha 43 to 49, beta under 77; severely deficient bony roof; needs treatment at any age', 'المدى الحرج مركزي: ألفا ٤٣ إلى ٤٩، بيتا أقل من ٧٧؛ سقف عظمي ناقص بشدة؛ يحتاج علاجًا في أي عمر'],
        ['IId (D)', 'Decentering: alpha 43 to 49, beta over 77; the femoral head is displacing and the cartilaginous roof is displaced', 'لامركز: ألفا ٤٣ إلى ٤٩، بيتا أكثر من ٧٧؛ رأس الفخذ يتزحزح والسقف الغضروفي منزاح'],
        ['IIIa', 'Decentred (dislocated) hip, alpha under 43; cartilage roof pressed upwards without structural change (no echoes in the cartilaginous roof)', 'ورك لامركزي (مخلوع)، ألفا أقل من ٤٣؛ السقف الغضروفي مضغوط للأعلى دون تغير بنيوي (لا أصداء في السقف الغضروفي)'],
        ['IIIb', 'Decentred hip, alpha under 43; cartilage roof pressed upwards with structural alteration (echoes in the cartilaginous roof)', 'ورك لامركزي، ألفا أقل من ٤٣؛ السقف الغضروفي مضغوط للأعلى مع تغير بنيوي (أصداء في السقف الغضروفي)'],
        ['IV', 'Decentred hip, alpha under 43; cartilage roof pressed entirely downwards, labrum interposed between the femoral head and the acetabulum', 'ورك لامركزي، ألفا أقل من ٤٣؛ السقف الغضروفي مضغوط للأسفل تمامًا، والشفا منحشر بين رأس الفخذ والحق']
      ],
      verify: V(3, 'The types, alpha and beta thresholds and the age rules agree across Radiopaedia (Graf method for ultrasound classification of DDH, which includes the IIIa/IIIb split by roof echogenicity), the Graf practical notes review (Med Ultrason 2023, doi 10.11152/mu-4194, Table II) and the early DDH imaging review (PMC8688607). The practical notes use week-based ages (0 to 12 weeks for IIa) matching the 3-month rule. Descentred hips are diagnosed by description, not angles, per both reviews.', 'الأنواع وعتبتا ألفا وبيتا وقواعد العمر متفقة بين Radiopaedia (الذي يشمل تقسيم IIIa/IIIb بصدى السقف) ومراجعة الملاحظات العملية لغراف (Med Ultrason 2023، الجدول II) ومراجعة التصوير المبكر لخلع الورك التطوري (PMC8688607). الملاحظات العملية تستخدم أعمارًا بالأسابيع (٠-١٢ أسبوعًا لـIIa) مطابقة لقاعدة الثلاثة أشهر. الوراك اللامركزية تشخص وصفًا لا بالزوايا حسب المراجعتين.'),
      sources: [
        { t: 'Radiopaedia: Graf method for ultrasound classification of DDH', u: 'https://radiopaedia.org/articles/graf-method-for-ultrasound-classification-of-developmental-dysplasia-of-the-hip' },
        { t: 'Hip sonography according to Graf: practical notes (Med Ultrason 2023)', u: 'https://doi.org/10.11152/mu-4194' },
        { t: 'Practice Essentials of Imaging in Early Diagnosis of DDH', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8688607/' }
      ]
    },
    {
      id: 'wagner', region: 'ankle',
      name: { en: 'Wagner-Meggitt classification (diabetic foot ulcer)', ar: 'تصنيف فاغنر-ميغيت (قرحة القدم السكرية)' },
      note: { en: 'The oldest diabetic foot ulcer system (Meggitt, modified by Wagner 1979), grading mainly by depth. It ignores area, neuropathy, infection and ischaemia separately, and most patients cluster at grades 2 to 3, so the 2023 IWGDF guideline recommends SINBAD (or WIfI) for communication and audit, and IDSA/IWGDF for infection, with Wagner kept because it is so widely reported.',
              ar: 'أقدم نظام لقرحة القدم السكرية (ميغيت، عدله فاغنر 1979)، يدرج حسب العمق أساسًا. يتجاهل المساحة والاعتلال العصبي والعدوى والإقفار كل على حدة، ويتجمع معظم المرضى في الدرجتين 2-3، لذا توصي إرشادات IWGDF 2023 باستخدام SINBAD (أو WIfI) للتواصل والتدقيق وIDSA/IWGDF للعدوى، مع الإبقاء على فاغنر لكثرة استخدامه في الأدبيات.' },
      grades: [
        ['0', 'Pre- or post-ulcerative site; skin intact', 'موضع قبل تقرحي أو بعد تقرحي؛ الجلد سليم'],
        ['1', 'Superficial ulcer', 'قرحة سطحية'],
        ['2', 'Deep ulcer reaching tendon, bone or joint capsule', 'قرحة عميقة تبلغ الوتر أو العظم أو محفظة المفصل'],
        ['3', 'Deep ulcer with abscess or osteomyelitis', 'قرحة عميقة مع خراج أو التهاب عظم ونقي'],
        ['4', 'Gangrene of the forefoot', 'غنغرينة مقدمة القدم'],
        ['5', 'Gangrene of the whole foot', 'غنغرينة القدم كاملة']
      ],
      verify: V(3, 'All six grades agree across the IWGDF 2023 classification guideline (which cites the original Meggitt-Wagner wording and supplies the limitations in the note), the diabetic foot treatment review (PMC4218993, Table 1) and the five-system comparison study (PMC7949506). The IWGDF recommendations quoted are from the 2023 guideline itself.', 'الدرجات الست متفقة بين إرشاد IWGDF 2023 للتصنيف (الذي يستشهد بصياغة ميغيت-فاغنر الأصلية ويورد القيود المذكورة في الملاحظة) ومراجعة علاج القدم السكرية (PMC4218993، الجدول 1) ودراسة مقارنة الأنظمة الخمسة (PMC7949506). توصيات IWGDF المقتبسة من إرشاد 2023 نفسه.'),
      sources: [
        { t: 'IWGDF 2023: Guidelines on the classification of foot ulcers in people with diabetes', u: 'https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-03-Classification-Guideline.pdf' },
        { t: 'Treatment of the diabetic foot - to amputate or not?', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4218993/' },
        { t: 'Comparison of five systems of classification of diabetic foot ulcers (Int Wound J)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7949506/' }
      ]
    },
    {
      id: 'wbb', region: 'spine',
      name: { en: 'Weinstein-Boriani-Biagini staging (primary spine tumour)', ar: 'تدريج واينشتاين-بورياني-بياجيني (ورم العمود الفقري الأولي)' },
      note: { en: 'Surgical staging for en-bloc resection of primary spinal tumours (Boriani 1997), used with the oncological Enneking staging. In the axial plane the vertebra is a clock face of 12 radiating zones (zone 1 at the left spinous process and lamina, zone 6 at the left anterior vertebral body, zone 12 at the right spinous process). Depth is five concentric layers A to E centred on the thecal sac, plus F for vertebral artery involvement. Typical procedures: vertebrectomy for zones 4 to 8 with at least one pedicle free, sagittal resection for unilateral zones 2 to 5 or 8 to 11, posterior arch resection for zones 10 to 3. Reliability moderate between observers (Spine Oncology Study Group).',
              ar: 'تدريج جراحي للاستئصال الكتلي لأورام العمود الأولية (بورياني 1997)، يُستخدم مع تدريج إنكينغ الأورامي. في المستوى المحوري تُقسم الفقرة إلى 12 منطقة شعاعية كوجه ساعة (المنطقة 1 عند الناتئ الشوكي والصفيحة الأيسرين، والمنطقة 6 عند الجسم الفقري الأمامي الأيسر، والمنطقة 12 عند الناتئ الشوكي الأيمن). والعمق خمس طبقات متحدة المركز A إلى E حول كيس الأم الجافية، مع F لإصابة الشريان الفقري. الإجراءات المعتادة: استئصال الفقرة للمناطق 4-8 مع خلو عنيق واحد على الأقل، والاستئصال السهمي للمناطق الوحشية 2-5 أو 8-11، واستئصال القوس الخلفية للمناطق 10-3. الاتفاق بين الفاحصين متوسط (مجموعة دراسة أورام العمود).' },
      grades: [
        ['A', 'Extraosseous soft tissue (paraspinal) involvement', 'إصابة الأنسجة الرخوة خارج العظم (جانب الفقرة)'],
        ['B', 'Intraosseous, superficial', 'داخل العظم، سطحي'],
        ['C', 'Intraosseous, deep', 'داخل العظم، عميق'],
        ['D', 'Extraosseous, extradural (epidural)', 'خارج العظم، خارج الجافية (فوق الجافية)'],
        ['E', 'Extraosseous, intradural', 'خارج العظم، داخل الجافية'],
        ['F', 'Vertebral artery involvement', 'إصابة الشريان الفقري']
      ],
      verify: V(3, 'The 12-zone clock-face layout, the five layers A to E, the F addition for the vertebral artery and the three typical resections agree across the AO Foundation surgery reference (oncological and surgical staging), the Stellenbosch overview of primary spinal tumours (SA Orthopaedic Journal, via SciELO) and the IDKD Springer chapter Masses in and Around the Spine (2024); the clock numbering (zone 1 left spinous process, zone 6 left anterior body) is from the Spine Surgery and Related Research figure legend. Original: Boriani S, Weinstein JN, Biagini R, Spine 1997.', 'تخطيط الـ12 منطقة كوجه ساعة والطبقات الخمس A-E وإضافة F للشريان الفقري والاستئصالات الثلاثة النموذجية متفقة بين مرجع مؤسسة AO الجراحي ونظرة أورام العمود الأولية من ستيلينبوش وفصل IDKD من Springer (2024)؛ وترقيم الساعة من وسيلة شرح الشكل في Spine Surgery and Related Research. الأصل: Boriani S، Weinstein JN، Biagini R، Spine 1997.'),
      sources: [
        { t: 'AO Foundation Surgery Reference: Oncological and surgical staging', u: 'https://surgeryreference.aofoundation.org/spine/tumors/primary-tumors/further-reading/oncological-and-surgical-staging' },
        { t: 'Anatomical classification and surgical considerations: primary spinal tumours (SA Orthop J)', u: 'http://www.scielo.org.za/scielo.php?pid=S1681-150X2011000300003&script=sci_arttext' },
        { t: 'IDKD: Masses in and Around the Spine (Diseases of the Brain, Head and Neck, Spine 2024-2027)', u: 'https://doi.org/10.1007/978-3-031-50675-8_20' }
      ]
    },
    {
      id: 'hamada', region: 'upper',
      name: { en: 'Hamada classification (massive rotator cuff tear / cuff tear arthropathy)', ar: 'تصنيف هامادا (تمزق الكفة المدورة الضخم واعتلالها المفصلي)' },
      note: { en: 'Radiographic progression of chronic massive rotator cuff tears on AP shoulder views, from Hamada 1990. Grades 4 and 5 show glenohumeral disease and are generally termed cuff tear arthropathy; they tend to lead surgeons toward reverse shoulder arthroplasty, while grades 1 and 2 may suit joint-preserving surgery. The classification ignores glenoid bone erosion, so it does not by itself plan arthroplasty.',
              ar: 'تدرج شعاعي لتمزقات الكفة المدورة الضخمة المزمنة في الصور الأمامية للكتف، من هامادا 1990. الدرجتان 4 و5 تُظهران مرضًا مفصليًا حُقانيًا عضديًا وتُسميان عمومًا اعتلال مفصل تمزق الكفة؛ وهما تميلان لتوجيه الجراح نحو الاستبدال العكسي، بينما قد تناسب الدرجتان 1 و2 الجراحة المحافظة على المفصل. التصنيف يتجاهل تآكل عظم الحُق، فلا يخطط وحده للاستبدال.' },
      grades: [
        ['1', 'Acromiohumeral interval 6 mm or more; normal glenohumeral joint', 'المسافة الأخرمية العضدية ٦ ملم أو أكثر؛ مفصل حُقاني عضدي طبيعي'],
        ['2', 'Acromiohumeral interval 5 mm or less; normal glenohumeral joint', 'المسافة الأخرمية العضدية ٥ ملم أو أقل؛ مفصل طبيعي'],
        ['3', 'Grade 2 plus acetabulization (concave deformity) of the acromial undersurface', 'الدرجة 2 مع تحقب (تشوه مقعر) للسطح السفلي للأخرم'],
        ['4a', 'Glenohumeral joint space narrowing without acetabulization (Walch modification)', 'تضيق المسافة المفصلية الحُقانية العضدية دون تحقب (تعديل والش)'],
        ['4b', 'Glenohumeral narrowing with acetabulization (the original grade 4)', 'تضيق حُقاني عضدي مع تحقب (الدرجة 4 الأصلية)'],
        ['5', 'Grade 4 features plus humeral head collapse; established cuff tear arthropathy', 'ملامح الدرجة 4 مع انهيار رأس العضد؛ اعتلال مفصل تمزق الكفة المثبت']
      ],
      verify: V(3, 'The five grades, the acromiohumeral interval thresholds and the Walch 4A/4B split agree across the Classifications in Brief review (PMC5638727, Table 1), Radiopaedia (Hamada classification of massive rotator cuff tears) and the CORR radiographic classification study (PMC3148384). Original: Hamada et al, Clin Orthop 1990; Walch modification 2005.', 'الدرجات الخمس وعتبتا المسافة الأخرمية العضدية وتقسيم والش 4A/4B متفقة بين مراجعة Classifications in Brief (PMC5638727، الجدول 1) وRadiopaedia ودراسة CORR للتصنيف الشعاعي (PMC3148384). الأصل: Hamada وآخرون، Clin Orthop 1990؛ تعديل Walch 2005.'),
      sources: [
        { t: 'Classifications in Brief: Hamada Classification of Massive Rotator Cuff Tears (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5638727/' },
        { t: 'Radiopaedia: Hamada classification of massive rotator cuff tears', u: 'https://radiopaedia.org/articles/hamada-classification-of-massive-rotator-cuff-tears' },
        { t: 'A Radiographic Classification of Massive Rotator Cuff Tear Arthritis (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3148384/' }
      ]
    },
    {
      id: 'marchettibartolozzi', region: 'spine',
      name: { en: 'Marchetti-Bartolozzi classification (spondylolisthesis)', ar: 'تصنيف ماركيتي-بارتولوتزي (الانزلاق الفقاري)' },
      note: { en: 'Etiology-based system that splits spondylolisthesis into developmental and acquired forms. Developmental slips are graded by dysplasia severity: low dysplastic (near-normal lumbosacral profile, rectangular L5, low progression risk, up to 50% slip) versus high dysplastic (trapezoidal L5, domed vertical sacrum, lumbosacral kyphosis, pelvic retroversion, risk to spondyloptosis). A fracture through dysplastic posterior elements counts as developmental, not acquired. The term isthmic is discouraged because a pars defect occurs in both categories.',
              ar: 'نظام مسبباتي يفصل الانزلاق الفقاري إلى نمائي ومكتسب. الانزلاقات النمائية تُدرج بشدة خلل التنسج: منخفض الخلل (ملمح قطني عجزي شبه طبيعي، L5 مستطيلة، خطر تقدم منخفض حتى ٥٠٪ انزلاق) مقابل عالي الخلل (L5 شبه منحرفة، عجز مقبب عمودي، حداب قطني عجزي، ارتداد حوضي، خطر حتى السقوط الفقاري). الكسر عبر عناصر خلفية مشوهة التنسج يُعد نمائيًا لا مكتسبًا. يُنصح بتجنب مصطلح "برزخي" لأن عيب البرزخ يوجد في الفئتين.' },
      grades: [
        ['Developmental, low dysplastic', 'Near-normal lumbosacral profile; rectangular L5; spina bifida occulta common; translation without kyphosis; limited progression', 'خلل منخفض: ملمح قطني عجزي شبه طبيعي؛ L5 مستطيلة؛ انشقاق فقري خفي شائع؛ إزاحة بلا حداب؛ تقدم محدود'],
        ['Developmental, high dysplastic', 'Trapezoidal L5; domed and vertical sacrum; dysplastic posterior elements; lumbosacral kyphosis with pelvic retroversion; high progression risk to spondyloptosis', 'خلل عالٍ: L5 شبه منحرفة؛ عجز مقبب عمودي؛ عناصر خلفية مشوهة؛ حداب قطني عجزي مع ارتداد حوضي؛ خطر تقدم عالٍ حتى السقوط الفقاري'],
        ['Acquired, traumatic acute', 'High-energy fracture-dislocation through posterior elements other than the pars', 'رضّي حاد: خلع-كسر عالي الطاقة عبر عناصر خلفية غير البرزخ'],
        ['Acquired, traumatic stress (spondylolytic)', 'Stress or fatigue fracture through a normal pars interarticularis, usually L5, in young active adults; normal lumbosacral morphology', 'إجهادي (انحلالي): كسر إجهاد عبر برزخ طبيعي التنسج، عادة L5، عند شبان نشطين؛ شكل قطني عجزي طبيعي'],
        ['Acquired, postsurgical', 'Slip after excessive resection or insufficiency of the posterior arch at surgery', 'بعد الجراحة: انزلاق بعد استئصال مفرط أو قصور القوس الخلفية'],
        ['Acquired, pathologic', 'Local (tumour, infection) or systemic (metabolic bone disease) bone weakening', 'مرضي: إضعاف عظمي موضعي (ورم، عدوى) أو جهازي (مرض استقلابي)'],
        ['Acquired, degenerative', 'Facet arthrosis and segmental degeneration with an intact pars, typically L4-L5 in older adults', 'تنكسي: التهاب وجيهات تنكسي وتنكس قطعة مع برزخ سليم، عادة L4-L5 عند كبار السن']
      ],
      verify: V(3, 'The developmental versus acquired split, the acquired subtypes and the high versus low dysplastic features agree across the Hammerberg Spine 2005 concepts paper (Marchetti-Bartolozzi table and text), the high-dysplastic evaluation review (PMC2899600) and the SDSG Classifications in Brief (PMC7145059). A 2026 Turkish Spine Society review table renumbers the subtypes (Ia, Ib, IIa to IVb); the original wording is descriptive and is kept here, with the numbering variant noted.', 'انقسام النمائي مقابل المكتسب والأنواع الفرعية المكتسبة وملامح الخلل العالي مقابل المنخفض متفقة بين ورقة Hammerberg في Spine 2005 ومراجعة تقييم الخلل العالي (PMC2899600) ومراجعة SDSG (PMC7145059). جدول مراجعة الجمعية التركية للعمود 2026 يعيد ترقيم الأنواع الفرعية (Ia وIb وIIa إلى IVb)؛ والصياغة الأصلية وصفية وأُبقي عليها مع ذكر بديل الترقيم.'),
      sources: [
        { t: 'Hammerberg KW. New Concepts on the Pathogenesis and Classification of Spondylolisthesis. Spine 2005', u: 'https://journals.lww.com/spinejournal/fulltext/2005/03151/new_concepts_on_the_pathogenesis_and.4.aspx' },
        { t: 'Novel concepts in the evaluation and treatment of high-dysplastic spondylolisthesis', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2899600/' },
        { t: 'Classifications in Brief: SDSG classification of lumbosacral spondylolisthesis', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7145059/' }
      ]
    },
    {
      id: 'torg', region: 'ankle',
      name: { en: 'Torg classification (proximal fifth metatarsal fracture)', ar: 'تصنيف تورغ (كسر المشط الخامس الداني)' },
      note: { en: 'Healing-stage classification for fractures distal to the tuberosity (Lawrence-Botte zones 2 and 3, the Jones and proximal shaft region), based on the fracture line and medullary sclerosis. Suggested management: type I non-operative (non-weight-bearing cast), type II non-operative or operative by functional demand, type III operative.',
              ar: 'تصنيف لمرحلة الالتئام للكسور القاصية عن الحديبة (منطقتا لورانس-بوتي 2 و3، أي كسر جونز وجذع العظم الداني)، مبني على خط الكسر والتصلب النقوي. التدبير المقترح: النوع I غير جراحي (جبيرة مع عدم تحميل)، والنوع II جراحي أو غير جراحي حسب المتطلبات الوظيفية، والنوع III جراحي.' },
      grades: [
        ['I', 'Acute: narrow fracture line with sharp margins, minimal cortical hypertrophy, no intramedullary sclerosis', 'حاد: خط كسر ضيق بحواف حادة، ضخامة قشرية قليلة، لا تصلب داخل النقي'],
        ['II', 'Delayed union: widened fracture line with adjacent lucency involving both cortices, partial obliteration of the medullary canal by sclerosis', 'التئام متأخر: خط كسر متسع مع صفاوة مجاورة يشمل القشرتين، وطمس جزئي للقناة النقوية بالتصلب'],
        ['III', 'Nonunion: wide fracture line with periosteal new bone, complete obliteration of the medullary canal by sclerosis', 'عدم التئام: خط كسر واسع مع عظم جديد تحت السمحاق، وطمس كامل للقناة النقوية بالتصلب']
      ],
      verify: V(3, 'The three types and their radiographic features agree across Radiopaedia (Torg classification of proximal 5th metatarsal fractures, including the management suggestions in the note), the Archives of Trauma Research review (PMC5251206, section 3.2.2) and the AAFP metatarsal fracture review (Table 4, reproduced from Strayer 1999).', 'الأنواع الثلاثة وملامحها الشعاعية متفقة بين Radiopaedia (بما فيه اقتراحات التدبير في الملاحظة) ومراجعة أرشيف أبحاث الرضوح (PMC5251206) ومراجعة AAFP لكسور المشط (الجدول 4).'),
      sources: [
        { t: 'Radiopaedia: Torg classification of proximal 5th metatarsal fractures', u: 'https://radiopaedia.org/articles/torg-classification-of-proximal-5th-metatarsal-fractures' },
        { t: 'Proximal Fifth Metatarsal Fractures: Anatomy, Classification, Treatment and Complications', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5251206/' },
        { t: 'AAFP: Diagnosis and Management of Metatarsal Fractures', u: 'https://www.aafp.org/afp/2007/0915/p817' }
      ]
    },
    {
      id: 'ffp', region: 'pelvis',
      name: { en: 'Rommens-Hofmann classification (fragility fractures of the pelvis, FFP)', ar: 'تصنيف رومنس-هوفمان (كسور الهشاشة في الحوض)' },
      note: { en: 'For low-energy pelvic ring fractures in older adults, from a 245-patient series (Rommens and Hofmann 2013). First criterion is instability, second is location. Types I and II are treated conservatively (percutaneous fixation if conservative treatment fails in type II), types III and IV operatively. A CT is recommended for every pubic ramus fracture because over 80% of patients in the series had a posterior lesion. Validation studies found substantial reliability, with displacement judgement the main difficulty.',
              ar: 'لكسور حلقة الحوض منخفضة الطاقة عند كبار السن، من سلسلة 245 مريضًا (رومنس وهوفمان 2013). المعيار الأول عدم الاستقرار والثاني الموقع. النوعان I وII يعالجان تحفظيًا (تثبيت عن طريق الجلد عند إخفاق التحفظ في النوع II)، والنوعان III وIV جراحيًا. يُوصى بمقطعية لكل كسر في فرع العانة لأن أكثر من ٨٠٪ من مرضى السلسلة كانت لديهم آفة خلفية. دراسات التحقق وجدت موثوقية جوهرية، مع صعوبة الحكم على الإزاحة.' },
      grades: [
        ['Ia', 'Unilateral anterior ring (pubic ramus) fracture only', 'كسر أمامي وحيد الجانب في الحلقة (فرع العانة) فقط'],
        ['Ib', 'Bilateral anterior ring fractures only', 'كسور أمامية ثنائية الجانب في الحلقة فقط'],
        ['IIa', 'Non-displaced posterior ring fracture without an anterior lesion', 'كسر خلفي غير منزاح في الحلقة دون آفة أمامية'],
        ['IIb', 'Sacral ala crush with an anterior ring fracture', 'سحق جناح العجز مع كسر أمامي في الحلقة'],
        ['IIc', 'Non-displaced sacral, sacroiliac or posterior ilium fracture with an anterior lesion', 'كسر عجزي أو عجزي حرقفي أو حرقفي خلفي غير منزاح مع آفة أمامية'],
        ['IIIa', 'Displaced unilateral posterior ilium fracture with an anterior lesion', 'كسر حرقفي خلفي وحيد الجانب منزاح مع آفة أمامية'],
        ['IIIb', 'Displaced unilateral sacroiliac disruption with an anterior lesion', 'انفصال عجزي حرقفي وحيد الجانب منزاح مع آفة أمامية'],
        ['IIIc', 'Displaced unilateral sacral fracture with an anterior lesion', 'كسر عجزي وحيد الجانب منزاح مع آفة أمامية'],
        ['IVa', 'Bilateral displaced posterior ilium fractures or sacroiliac disruptions', 'كسور حرقفية خلفية ثنائية منزاحة أو انفصالات عجزية حرقفية'],
        ['IVb', 'Bilateral sacral (U or H type) fracture with spinopelvic dissociation', 'كسر عجزي ثنائي (شكل U أو H) مع انفصال فقري حوضي'],
        ['IVc', 'Combination of different posterior instabilities', 'توليفة من عدم استقرارات خلفية مختلفة']
      ],
      verify: V(3, 'All eleven subtypes and the treatment protocol agree across the authors\' own clinical pathways review (PMC4306730, with per-subtype definitions and the CT recommendation), their operative indications review (PMC6394185, Table 1) and the 2023 update review (Journal of Musculoskeletal Surgery and Research). Original: Rommens and Hofmann, Injury 2013.', 'الأنواع الفرعية الأحد عشر وبروتوكول العلاج متفقة بين مراجعة المؤلفين للمسارات السريرية (PMC4306730، بتعريفات الأنواع وتوصية المقطعية) ومراجعتهم لدواعي الجراحة (PMC6394185، الجدول 1) ومراجعة التحديث 2023. الأصل: Rommens وHofmann، Injury 2013.'),
      sources: [
        { t: 'Clinical pathways for fragility fractures of the pelvic ring (PMC4306730)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4306730/' },
        { t: 'When and How to Operate Fragility Fractures of the Pelvis? (PMC6394185)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6394185/' },
        { t: 'Fragility fractures of the pelvis: an update (J Musculoskelet Surg Res)', u: 'https://journalmsr.com/fragility-fractures-of-the-pelvis-an-update/' }
      ]
    },
    {
      id: 'watsonballet', region: 'upper',
      name: { en: 'Watson-Ballet classification (SLAC wrist)', ar: 'تصنيف واطسون-باليه (انهيار الزورقي الهلالي المتقدم في الرسغ)' },
      note: { en: 'Progressive arthrosis pattern of the SLAC wrist (Watson and Ballet 1984). Stages 1 to 3 are original; stage 4 (pancarpal arthritis, allowing radiolunate involvement) was added later by Peterson and Szabo and by Weiss and Rodner. The same staging describes SNAC wrist, where the proximal radioscaphoid joint is preserved. Reliability is only moderate (kappa about 0.6), so it should not alone decide treatment.',
              ar: 'نمط تدرج التهاب المفاصل التنكسي في رسغ SLAC (واطسون وباليه 1984). المراحل 1-3 أصلية؛ وأضيفت المرحلة 4 (التهاب مفاصل شامل الرسغ يسمح بإصابة المفصل الكعبري الهلالي) لاحقًا من بيترسون وزابو ومن فايس ورودنر. التدريج نفسه يصف رسغ SNAC حيث يُحفظ المفصل الكعبري الزورقي الداني. الموثوقية متوسطة فقط (كابا نحو 0.6) فلا يقرر وحده العلاج.' },
      grades: [
        ['1', 'Arthrosis between the radial styloid tip and the distal scaphoid', 'التهاب مفصل تنكسي بين ذروة الناتئ الكعبري والزورقي القاصي'],
        ['2', 'Arthrosis of the whole radioscaphoid articulation', 'التهاب المفصل الكعبري الزورقي كاملاً'],
        ['3', 'Arthrosis of the radioscaphoid and capitolunate joints; the capitate migrates proximally', 'التهاب المفصلين الكعبري الزورقي والرأسي الهلالي؛ يهاجر الرأسي دانيًا'],
        ['4', 'Pancarpal arthrosis, with or without the distal radioulnar joint (later addition)', 'التهاب مفاصل شامل الرسغ مع أو بدون المفصل الكعبري الزندي القاصي (إضافة لاحقة)']
      ],
      verify: V(3, 'The four stages agree across the Classifications in Brief review (PMC6382201, including the attribution of stage 4 to Peterson-Szabo and Weiss-Rodner and the reliability figures in the note), Radiopaedia (scapholunate advanced collapse) and StatPearls (SLAC wrist, NBK537124). Original: Watson and Ballet, J Hand Surg Am 1984.', 'المراحل الأربع متفقة بين مراجعة Classifications in Brief (PMC6382201، بما فيها نسبة المرحلة 4 وأرقام الموثوقية في الملاحظة) وRadiopaedia وStatPearls (NBK537124). الأصل: Watson وBallet، J Hand Surg Am 1984.'),
      sources: [
        { t: 'Classifications in Brief: Watson and Ballet Classification of SLAC Wrist Arthritis (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6382201/' },
        { t: 'Radiopaedia: Scapholunate advanced collapse', u: 'https://radiopaedia.org/articles/scapholunate-advanced-collapse' },
        { t: 'StatPearls: Scapholunate Advanced Collapse (NBK537124)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK537124/' }
      ]
    },
    {
      id: 'hertel', region: 'upper',
      name: { en: 'Hertel binary (LEGO) classification (proximal humerus fracture)', ar: 'تصنيف هيرتل الثنائي (ليغو) (كسر العضد الداني)' },
      note: { en: 'Built from five fracture planes, asked as five yes-or-no questions: is there a fracture (1) between the greater tuberosity and the head, (2) between the greater tuberosity and the shaft, (3) between the lesser tuberosity and the head, (4) between the lesser tuberosity and the shaft, (5) between the two tuberosities. The answers give 12 basic patterns: six two-fragment, five three-fragment and one four-fragment. Predictors of humeral head ischaemia (Hertel criteria): calcar (medial metaphyseal) extension under 8 mm, medial hinge disruption over 2 mm, anatomic neck or head-split pattern, head angulation over 45 degrees, three- or four-part fracture, tuberosity displacement over 1 cm, glenohumeral dislocation; an anatomic neck fracture with a disrupted medial hinge and a calcar under 8 mm carried a 97% risk of avascular necrosis.',
              ar: 'مبني على خمسة مستويات كسر، تُسأل كخمسة أسئلة بنعم أو لا: هل يوجد كسر (1) بين الحديبة الكبرى والرأس، (2) بين الحديبة الكبرى والجذع، (3) بين الحديبة الصغرى والرأس، (4) بين الحديبة الصغرى والجذع، (5) بين الحديبتين. تعطي الإجابات 12 نمطًا أساسيًا: ستة بقطعتين وخمسة بثلاث قطع وواحد بأربع قطع. عوامل تنبؤ إقفار رأس العضد (معايير هيرتل): امتداد الكالكار (الأنسجة المجاورة الإنسية) أقل من 8 مم، انقطاع المفصلة الإنسية أكثر من 2 مم، نمط العنق التشريحي أو انشقاق الرأس، تعظم الرأس بزاوية أكثر من 45 درجة، كسر بثلاث أو أربع قطع، إزاحة الحديبة أكثر من 1 سم، خلع مفصلي حقاني عضدي؛ وكان كسر العنق التشريحي مع مفصلة إنسية منقطعة وكالكار أقل من 8 مم يحمل خطر نخر لاوعائي ٩٧٪.' },
      grades: [
        ['2-fragment', 'Six basic patterns (including anatomic neck, surgical neck, isolated greater or lesser tuberosity)', 'ستة أنماط أساسية (منها العنق التشريحي والعنق الجراحي والحديبة الكبرى أو الصغرى المعزولة)'],
        ['3-fragment', 'Five basic patterns (head or shaft separated with one or both tuberosities)', 'خمسة أنماط أساسية (انفصال الرأس أو الجذع مع إحدى الحديبتين أو كلتيهما)'],
        ['4-fragment', 'One pattern: head, both tuberosities and shaft all separated', 'نمط واحد: انفصال الرأس والحديبتين والجذع جميعًا']
      ],
      verify: V(3, 'The five-question binary structure and the 6+5+1 pattern counts agree across the Musculoskeletal Key chapter, the Acta Biomedica AVN study (which also gives the Hertel ischaemia criteria and the 97% figure) and the Hertel-Sandow HGLS description (woc.com.au, which also lists the matching fracture patterns). Original: Hertel et al., J Shoulder Elbow Surg 2004.', 'بنية الأسئلة الخمسة وأعداد الأنماط (6+5+1) متفقة بين فصل Musculoskeletal Key ودراسة النخر في Acta Biomedica (التي تعطي أيضًا معايير الإقفار ورقم ٩٧٪) ووصف Hertel-Sandow HGLS. الأصل: Hertel وزملاؤه، J Shoulder Elbow Surg 2004.'),
      sources: [
        { t: 'Impacted valgus fractures of the proximal humerus (PMC4811991)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4811991/' },
        { t: 'HGLS classification for proximal humeral fracture (Hertel and Sandow)', u: 'https://www.woc.com.au/pdf/hgls.pdf' },
        { t: 'AVN of humeral head after proximal humerus fracture: comparison of classification systems (Acta Biomed 2023)', u: 'https://arts.units.it/retrieve/d61f991c-3b45-4e5b-a7ba-4ccd97d06d3c/abm-13871.pdf' }
      ]
    },
    {
      id: 'sangeorzan', region: 'ankle',
      name: { en: 'Sangeorzan classification (navicular body fracture)', ar: 'تصنيف سانغيورزان (كسر جسم العظم الزورقي)' },
      note: { en: 'Based on the direction of the fracture line, the disruption of the surrounding joints and the direction of forefoot displacement (Sangeorzan et al., JBJS 1989, 21 fractures treated with ORIF). Type 3 carries the worst prognosis. Displaced navicular body fractures (1 mm or more) generally need open reduction and internal fixation; both the fracture type and the accuracy of reduction correlate with outcome.',
              ar: 'مبني على اتجاه خط الكسر واضطراب المفاصل المجاورة واتجاه إزاحة مقدم القدم (سانغيورزان وزملاؤه، JBJS 1989، 21 كسرًا عولجت بالتثبيت الجراحي). النوع 3 يحمل أسوأ إنذار. كسور جسم الزورقي المنزاحة (1 مم أو أكثر) تحتاج عمومًا إلى إعادة تموضع مكشوفة وتثبيت داخلي؛ ويرتبط كل من نوع الكسر ودقة التموضع بالنتيجة.' },
      grades: [
        ['1', 'Coronal fracture line with no forefoot angulation or dislocation', 'خط كسر إكليلي دون تعظم أو خلع في مقدم القدم'],
        ['2', 'Dorsolateral to plantar-medial fracture line with medial displacement of the major fragment and the forefoot', 'خط كسر من ظهري وحشي إلى أخمصي إنسي مع إزاحة إنسية للقطعة الرئيسة ومقدم القدم'],
        ['3', 'Comminuted sagittal fracture with lateral displacement of the forefoot; worst prognosis', 'كسر سهمي مسحوق مع إزاحة وحشية لمقدم القدم؛ أسوأ إنذارًا']
      ],
      verify: V(3, 'All three types agree across the original JBJS 1989 abstract, Medscape (navicular fracture overview, including the 1 mm displacement threshold) and the NSW Agency for Clinical Innovation foot injury guidance. Reduction rates from the original series: 100% type 1, 67% type 2, 50% type 3.', 'الأنواع الثلاثة متفقة بين ملخص JBJS 1989 الأصلي وMedscape (بما فيه حد الإزاحة 1 مم) وإرشادات وكالة الابتكار السريري في نيو ساوث ويلز. معدلات التموضع من السلسلة الأصلية: ١٠٠٪ للنوع 1 و٦٧٪ للنوع 2 و٥٠٪ للنوع 3.'),
      sources: [
        { t: 'Displaced intra-articular fractures of the tarsal navicular (JBJS 1989)', u: 'https://journals.lww.com/jbjsjournal/abstract/1989/71100/displaced_intra_articular_fractures_of_the_tarsal.8.aspx' },
        { t: 'Medscape: Navicular Fracture', u: 'https://emedicine.medscape.com/article/85973-overview' },
        { t: 'NSW Agency for Clinical Innovation: Foot and ankle injuries', u: 'https://aci.health.nsw.gov.au/networks/eci/clinical/tools/orthopaedic-and-musculoskeletal/foot-and-ankle-injuries' }
      ]
    },
    {
      id: 'sdsg', region: 'spine',
      name: { en: 'SDSG classification (lumbosacral spondylolisthesis)', ar: 'تصنيف مجموعة دراسة التشوه الفقري (الانزلاق الفقري القطني العجزي)' },
      note: { en: 'Spinal Deformity Study Group classification for developmental lumbosacral spondylolisthesis (not for degenerative or L4-L5 slips). Step 1: slip grade by Meyerding, low-grade under 50% or high-grade 50% or more. Step 2: sacropelvic balance from pelvic incidence, pelvic tilt and sacral slope. Step 3: for an unbalanced (retroverted) pelvis, global balance from the C7 plumb line against the femoral heads. Interobserver reliability is good overall but only moderate between the low-grade types 1 to 3 (kappa about 0.6).',
              ar: 'تصنيف مجموعة دراسة التشوه الفقري للانزلاق القطني العجزي النمائي (وليس للتنكسي أو انزلاق L4-L5). الخطوة 1: درجة الانزلاق حسب مايردينغ، منخفضة أقل من ٥٠٪ أو عالية ٥٠٪ فأكثر. الخطوة 2: التوازن العجزي الحوضي من وقوع الحوض وإمالته وميل العجز. الخطوة 3: عند حوض غير متوازن (متراجع)، التوازن العام بخط الشاقول C7 قياسًا برؤوس عظم الفخذ. الموثوقية بين المراقبين جيدة عمومًا لكنها متوسطة فقط بين الأنواع منخفضة الدرجة 1-3 (كابا نحو 0.6).' },
      grades: [
        ['1', 'Low-grade slip, low pelvic incidence (under 45 degrees)', 'انزلاق منخفض الدرجة، وقوع حوضي منخفض (أقل من 45 درجة)'],
        ['2', 'Low-grade slip, normal pelvic incidence (45 to 60 degrees)', 'انزلاق منخفض الدرجة، وقوع حوضي طبيعي (45-60 درجة)'],
        ['3', 'Low-grade slip, high pelvic incidence (over 60 degrees)', 'انزلاق منخفض الدرجة، وقوع حوضي مرتفع (أكثر من 60 درجة)'],
        ['4', 'High-grade slip, balanced sacropelvis (low pelvic tilt, high sacral slope)', 'انزلاق عالي الدرجة، حوض عجزي متوازن (إمالة منخفضة وميل عجزي مرتفع)'],
        ['5', 'High-grade slip, unbalanced retroverted sacropelvis (high pelvic tilt, low sacral slope) with a balanced spine (C7 plumb line at or behind the femoral heads)', 'انزلاق عالي الدرجة، حوض عجزي غير متوازن متراجع مع عمود فقري متوازن (شاقول C7 عند أو خلف رؤوس الفخذ)'],
        ['6', 'High-grade slip, unbalanced retroverted sacropelvis with an unbalanced spine (C7 plumb line anterior to the femoral heads)', 'انزلاق عالي الدرجة، حوض عجزي غير متوازن متراجع مع عمود فقري غير متوازن (شاقول C7 أمام رؤوس الفخذ)']
      ],
      verify: V(3, 'All six types and their thresholds agree across the Classifications in Brief review (PMC7145059, including the reliability figures in the note), the SDSG review and classification paper (PMC3175928) and the AO Foundation surgery reference. Original: Mac-Thiong et al., 2009.', 'الأنواع الستة وعتباتها متفقة بين مراجعة Classifications in Brief (PMC7145059، بما فيها أرقام الموثوقية) وورقة المراجعة والتصنيف لمجموعة SDSG (PMC3175928) ومرجع مؤسسة AO الجراحي. الأصل: Mac-Thiong وزملاؤه، 2009.'),
      sources: [
        { t: 'Classifications in Brief: SDSG Classification of Lumbosacral Spondylolisthesis (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7145059/' },
        { t: 'Spino-pelvic sagittal balance of spondylolisthesis: a review and classification', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3175928/' },
        { t: 'AO Foundation surgery reference: Spondylolisthesis classification', u: 'https://surgeryreference.aofoundation.org/spine/deformities/spondylolisthesis/further-reading/classification' }
      ]
    },
    {
      id: 'webercech', region: 'general',
      name: { en: 'Weber-Cech classification (fracture nonunion)', ar: 'تصنيف فيبر-تشيخ (عدم التئام الكسور)' },
      note: { en: 'Radiographic classification of nonunions (Weber and Cech 1976). Hypertrophic types are hypervascular with preserved healing potential and a mechanical problem (instability); atrophic types were traditionally considered avascular with a biological problem. Treatment principle: a mechanical problem gets a mechanical solution, a biological problem a biological one. Note: recent histological and transcriptomic studies question the link between radiographic type and actual vascularity, so use it as a morphological description rather than a proven biological one.',
              ar: 'تصنيف شعاعي لحالات عدم الالتئام (فيبر وتشيخ 1976). الأنواع الضخامية مفرطة التوعية مع قدرة التئام محفوظة ومشكلة ميكانيكية (عدم ثبات)؛ والأنواع الضمورية عُدت تقليديًا لاوعائية بمشكلة حيوية. مبدأ العلاج: المشكلة الميكانيكية تحل ميكانيكيًا والحيوية تحل حيويًا. ملاحظة: دراسات نسيجية حديثة تشكك في الربط بين النمط الشعاعي والتوعية الفعلية، فاستخدمه وصفًا مورفولوجيًا لا إثباتًا حيويًا.' },
      grades: [
        ['Hypertrophic: elephant foot', 'Abundant callus, stiff, insufficient stability', 'ضخامي (قدم الفيل): ندبات عظمية وفيرة، قاسٍ، ثبات غير كافٍ'],
        ['Hypertrophic: horse hoof', 'Moderate callus, somewhat unstable', 'ضخامي (حافر الحصان): ندبات متوسطة، عدم ثبات نسبي'],
        ['Oligotrophic', 'No callus, rounded bone ends from inadequate reduction; viable fragments', 'قليل التغذية: لا ندبات، نهايات عظمية مستديرة من تموضع غير كافٍ؛ قطع حيوية'],
        ['Atrophic: torsion wedge', 'Intermediate fragment with poor blood supply', 'ضموري (إسفين التوائي): قطعة وسطى ضعيفة التوعية'],
        ['Atrophic: comminuted', 'Sequestered intermediate fragments', 'ضموري (مسحوق): قطع وسطى متنخرة'],
        ['Atrophic: defect', 'Loss of a fragment of the diaphysis', 'ضموري (عيب): فقدان قطعة من الجذع'],
        ['Atrophic', 'No callus, atrophied avascular bone ends', 'ضموري: لا ندبات، نهايات عظمية ضامرة لاوعائية']
      ],
      verify: V(3, 'The type names and descriptions agree across the Bone Joint Research comparison table (PMC5108351, Table VI), the EFORT Open Reviews Danish consensus (PMC7017598, including the mechanical/biological treatment principle) and the 2024 Bioengineering review (which also raises the vascularity caveat in the note). Original: Weber and Cech, Pseudarthrosis, 1976.', 'أسماء الأنواع وأوصافها متفقة بين جدول المقارنة في Bone Joint Research (PMC5108351، الجدول VI) وتوافق الجمعية الدنماركية في EFORT Open Reviews (PMC7017598، بما فيه مبدأ العلاج الميكانيكي/الحيوي) ومراجعة Bioengineering 2024 (التي تثير تحفظ التوعية في الملاحظة). الأصل: Weber وCech، 1976.'),
      sources: [
        { t: 'Bone Joint Research: viable nonunion definitions compared (Table VI)', u: 'https://ncbi.nlm.nih.gov/pmc/articles/PMC5108351/table/table6-2046-3758.510.BJR-2016-0138/' },
        { t: 'Nonunion: consensus from the Danish Orthopaedic Trauma Society (EFORT Open Rev)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7017598/' },
        { t: 'Delayed Union and Nonunion: Current Concepts, Prevention, and Correction (Bioengineering 2024)', u: 'https://doi.org/10.3390/bioengineering11060525' }
      ]
    },
    {
      id: 'ratliff', region: 'paeds',
      name: { en: 'Ratliff classification (avascular necrosis after paediatric femoral neck fracture)', ar: 'تصنيف راتليف (النخر اللاوعائي بعد كسر عنق الفخذ عند الأطفال)' },
      note: { en: 'Describes the pattern of avascular necrosis after a femoral neck fracture in a child (Ratliff 1962). Type I is the most common and carries the worst prognosis, type III the best. Ratliff also described outcome criteria (good, fair, poor) for these injuries. The fracture itself is classified by Delbet-Colonna.',
              ar: 'يصف نمط النخر اللاوعائي بعد كسر عنق الفخذ عند الطفل (راتليف 1962). النوع I هو الأشيع ويحمل أسوأ إنذار، والنوع III أفضلها. وصف راتليف أيضًا معايير النتائج (جيد، مقبول، سيئ) لهذه الإصابات. أما الكسر نفسه فيُصنف حسب ديلبي-كولونا.' },
      grades: [
        ['I', 'Diffuse necrosis of the whole femoral head with total collapse of the epiphysis, after proximal injury to the lateral epiphyseal vessels', 'نخر منتشر لكامل رأس الفخذ مع انهيار كلي للمشاشة، بعد أذية دانية للأوعية المشاشية الوحشية'],
        ['II', 'Partial head necrosis with minimal collapse, from injury to the lateral epiphyseal vessels just before entering the epiphysis', 'نخر جزئي للرأس مع انهيار قليل، من أذية الأوعية المشاشية الوحشية قبيل دخولها المشاشة'],
        ['III', 'Necrosis confined to the femoral neck from the fracture line to the physis, after injury to the superior metaphyseal vessels', 'نخر محصور في عنق الفخذ من خط الكسر إلى الغضروف المشاشي، بعد أذية الأوعية المشاشية العلوية']
      ],
      verify: V(3, 'The three types agree across the Journal of Orthopaedic Trauma review (Figure 4 and its description of the vessel injuries), the Archives of Orthopaedic and Trauma Surgery outcome study (PMC3103964) and the Journal of Children\'s Orthopaedics nonunion study (which also confirms the outcome criteria in the note). Original: Ratliff, J Bone Joint Surg Br 1962.', 'الأنواع الثلاثة متفقة بين مراجعة Journal of Orthopaedic Trauma (الشكل 4 ووصف أذيات الأوعية) ودراسة النتائج في Archives of Orthopaedic and Trauma Surgery (PMC3103964) ودراسة عدم الالتئام في Journal of Children\'s Orthopaedics. الأصل: Ratliff، J Bone Joint Surg Br 1962.'),
      sources: [
        { t: 'Femoral Neck Fractures in Children: Issues, Challenges, and Solutions (J Orthop Trauma)', u: 'https://journals.lww.com/jorthotrauma/fulltext/2019/12008/femoral_neck_fractures_in_children__issues,.6.aspx' },
        { t: 'Fractures of the head and neck of the femur in children: an outcome study (PMC3103964)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3103964/' },
        { t: 'Nonunion of fractures of the femoral neck in children (J Child Orthop)', u: 'https://doi.org/10.1007/s11832-008-0078-0' }
      ]
    },
    {
      id: 'larsen', region: 'general',
      name: { en: 'Larsen grading (rheumatoid arthritis radiographs)', ar: 'تدريج لارسن (صور التهاب المفاصل الرثياني الشعاعية)' },
      note: { en: 'Global radiographic grading of joint damage in rheumatoid arthritis, 0 to 5 (Larsen 1974, applied per joint against standard reference films). Shown here is the widely used 1977 version. The 1995 modification (Larsen-Dale) drops soft tissue swelling and osteoporosis, divides the wrist into quadrants, and grades only erosions and joint space narrowing: 0 intact, 1 erosion under 1 mm or narrowing, 2 small erosions, 3 marked erosions, 4 severe erosions with partly preserved outlines, 5 mutilating destruction.',
              ar: 'تدريج شعاعي شامل لأذية المفصل في التهاب المفاصل الرثياني، من 0 إلى 5 (لارسن 1974، يطبق على كل مفصل مقابل صور مرجعية معيارية). المعروض هنا نسخة 1977 الشائعة. أما تعديل 1995 (لارسن-دايل) فيحذف الوذمة الرخوية وهشاشة العظم حول المفصل، ويقسم الرسغ إلى أرباع، ويدرج فقط التآكلات وتضيق المفصل: 0 سليم، 1 تآكل أقل من 1 مم أو تضيق، 2 تآكلات صغيرة، 3 تآكلات واضحة، 4 تآكلات شديدة مع معالم عظمية محفوظة جزئيًا، 5 تخريب مشوه.' },
      grades: [
        ['0', 'Normal', 'طبيعي'],
        ['1', 'Slight abnormality: periarticular soft tissue swelling, periarticular osteoporosis, slight joint space narrowing', 'شذوذ طفيف: وذمة رخوة حول المفصل، هشاشة عظمية حول المفصل، تضيق مفصلي طفيف'],
        ['2', 'Definite early abnormality: one or more small erosions (typically under 1 mm)', 'شذوذ مبكر مؤكد: تآكل صغير أو أكثر (نمطيًا أقل من 1 مم)'],
        ['3', 'Medium destructive abnormality: large erosions', 'شذوذ تخريبي متوسط: تآكلات كبيرة'],
        ['4', 'Severe destructive abnormality', 'شذوذ تخريبي شديد'],
        ['5', 'Mutilating abnormality: loss of articular cartilage and destruction of the original bony outline', 'شذوذ مشوه: فقدان الغضروف المفصلي وتخريب المعالم العظمية الأصلية']
      ],
      verify: V(3, 'The six grades of the 1977 version agree across the Romanian Journal of Rheumatology review (which also details the 1995 modification in the note), the rheumatoid elbow review (PMC4896871, Table 1) and Larsen\'s own interobserver study (Scand J Rheumatol 1973).', 'الدرجات الست لنسخة 1977 متفقة بين مراجعة المجلة الرومانية للروماتيزم (التي تفصّل أيضًا تعديل 1995 في الملاحظة) ومراجعة المرفق الرثياني (PMC4896871، الجدول 1) ودراسة لارسن بين المراقبين (Scand J Rheumatol 1973).'),
      sources: [
        { t: 'Radiographic assessment in rheumatoid arthritis (Ro J Rheumatol 2021)', u: 'https://rjr.com.ro/articles/2021.1/RJR_2021_1_Art-01.pdf' },
        { t: 'Rheumatoid elbow: surgical treatment options (PMC4896871, Table 1)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4896871/' },
        { t: 'Larsen: Radiological grading of rheumatoid arthritis (Scand J Rheumatol 1973)', u: 'https://www.tandfonline.com/doi/abs/10.3109/03009747309098833' }
      ]
    },
    {
      id: 'gehweiler', region: 'spine',
      name: { en: 'Gehweiler classification (atlas, C1 fracture)', ar: 'تصنيف غيفايلر (كسر الفهقة، الفقرة الرقبية الأولى)' },
      note: { en: 'Describes five fracture patterns of the atlas (Gehweiler et al., 1976; order changed in later publications). Modified by incorporating the Dickman assessment of transverse atlantal ligament (TAL) integrity on MRI: type 3a intact TAL, type 3b disrupted TAL complex (Dickman type 1 ligamentous disruption, type 2 bony avulsion with intact TAL, considered stable). The classical Jefferson fracture is a four-part burst of both arches. A Level I trauma centre study found the modified system could not categorise 44% of C1 fractures, so read it with the AO Spine upper cervical classification.',
              ar: 'يصف خمسة أنماط لكسور الفهقة (غيفايلر وزملاؤه، 1976؛ تغير الترتيب في المنشورات اللاحقة). عُدل بدمج تقييم ديكمان لسلامة الرباط الأطلسي المستعرض بالرنين: النوع 3a رباط سليم، و3b مجمع رباطي منقطع (ديكمان 1 انقطاع رباطي، وديكمان 2 قلع عظمي مع رباط سليم ويُعد مستقرًا). كسر جيفرسون النمطي انفجاري رباعي القطع للقوسين. وجدت دراسة مركز رضوح أن النظام المعدل عجز عن تصنيف ٤٤٪ من كسور الفهقة، فاقرؤه مع تصنيف AO Spine للرقبة العلوية.' },
      grades: [
        ['1', 'Fracture of the anterior arch', 'كسر القوس الأمامية'],
        ['2', 'Fracture of the posterior arch (usually bilateral)', 'كسر القوس الخلفية (ثنائي الجانب عادة)'],
        ['3', 'Fractures of both the anterior and posterior arch (Jefferson burst); 3a intact TAL, 3b disrupted TAL', 'كسر القوسين الأمامية والخلفية معًا (جيفرسون الانفجاري)؛ 3a رباط مستعرض سليم، 3b منقطع'],
        ['4', 'Fracture of the lateral mass', 'كسر الكتلة الوحشية'],
        ['5', 'Isolated fracture of the transverse process (rare)', 'كسر معزول في الناتئ المستعرض (نادر)']
      ],
      verify: V(3, 'The five types and the Dickman TAL subdivision agree across Radiopaedia (Gehweiler classification of atlas fractures, including the rarity of type 5 and the 44% categorisation failure), radclass.mudr.org and the Journal of Craniovertebral Junction and Spine review (PMC9910133). Original: Gehweiler et al., Skeletal Radiology 1976.', 'الأنواع الخمسة وتقسيم ديكمان للرباط المستعرض متفقة بين Radiopaedia (بما فيه ندرة النوع 5 ونسبة الإخفاق ٤٤٪) وradclass.mudr.org ومراجعة مجلة الوصلة القحفية الفقرية (PMC9910133). الأصل: Gehweiler وزملاؤه، Skeletal Radiology 1976.'),
      sources: [
        { t: 'Radiopaedia: Gehweiler classification of atlas fractures', u: 'https://radiopaedia.org/articles/gehweiler-classification-of-atlas-fractures' },
        { t: 'Radiologic utility of the Gehweiler and AO spine classification systems for C1 trauma (PMC9910133)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9910133/' },
        { t: 'Fracture of atlas (C1) - Gehweiler classification (radclass.mudr.org)', u: 'http://radclass.mudr.org/content/fracture-atlas-c1-gehweiler-classification' }
      ]
    },
    {
      id: 'stewartmilford', region: 'hip',
      name: { en: 'Stewart-Milford classification (hip fracture-dislocation)', ar: 'تصنيف ستيوارت-ميلفورد (الخلع الكسري للورك)' },
      note: { en: 'Grades fracture-dislocations of the hip by the associated acetabular or femoral fracture (Stewart and Milford, JBJS 1954). Grade IV injuries were later subclassified by Pipkin. The same four grades are applied to central dislocations, with the addition of femoral head protrusion into the pelvis in higher grades.',
              ar: 'يدرج الخلوع الكسرية للورك حسب الكسر الحقي أو الفخذي المرافق (ستيوارت وميلفورد، JBJS 1954). الإصابات من الدرجة IV قُسمت لاحقًا فرعيًا حسب بيبكين. الدرجات الأربع نفسها تطبق على الخلوع المركزية، مع إضافة بروز رأس الفخذ داخل الحوض في الدرجات الأعلى.' },
      grades: [
        ['I', 'Simple dislocation without fracture, or with an acetabular chip too small to matter', 'خلع بسيط دون كسر، أو مع قشيرة حقية صغيرة لا أهمية لها'],
        ['II', 'Dislocation with one or more large rim fragments but enough socket remains for stability after reduction', 'خلع مع قطعة حافية كبيرة أو أكثر مع بقاء حُق كافٍ للثبات بعد التموضع'],
        ['III', 'Explosive or blast fracture with disintegration of the acetabular rim and gross instability', 'كسر انفجاري مع تفكك حافة الحُق وعدم ثبات جسيم'],
        ['IV', 'Dislocation with a fracture of the head or neck of the femur (subclassified by Pipkin)', 'خلع مع كسر في رأس أو عنق الفخذ (يُقسم فرعيًا حسب بيبكين)']
      ],
      verify: V(3, 'The four grades agree across OrthopaedicsOne (which also gives the central dislocation extension in the note), the Classifications in Brief Pipkin review (PMC5916590, confirming grade IV as the basis for Pipkin) and the UK government traumatic hip dislocation synopsis (which repeats the grade definitions verbatim). Original: Stewart and Milford, JBJS Am 1954.', 'الدرجات الأربع متفقة بين OrthopaedicsOne (الذي يعطي أيضًا امتداد الخلع المركزي في الملاحظة) ومراجعة بيبكين في Classifications in Brief (PMC5916590) وملخص الحكومة البريطانية للخلع الرضي للورك. الأصل: Stewart وMilford، JBJS Am 1954.'),
      sources: [
        { t: 'OrthopaedicsOne: Stewart classification of fracture dislocation of the hip', u: 'https://www.orthopaedicsone.com/orthopaedicsone-articles-stewart-classification-of-fracture-dislocation-of-the-hip/' },
        { t: 'Classifications in Brief: The Pipkin Classification of Femoral Head Fractures (CORR)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5916590/' },
        { t: 'Traumatic Hip Dislocation (UK government synopsis of causation)', u: 'https://assets.publishing.service.gov.uk/media/5a7d965aed915d3fb9594a3d/traumatic_hip_dislocation.pdf' }
      ]
    },
    {
      id: 'weishaupt', region: 'spine',
      name: { en: 'Weishaupt grading (lumbar facet joint osteoarthritis)', ar: 'تدريج فايسهاوبت (خشونة المفاصل الوجيهية القطنية)' },
      note: { en: 'Radiological grading of lumbar facet joint degeneration on CT or MRI, 0 to 3 (Weishaupt et al., 1999). Facet osteoarthritis is common in asymptomatic people, so grade the images, not the pain; consider severity especially before non-fusion spinal surgery. Reliability in community CT studies is fair to excellent (kappa about 0.6 to 0.9).',
              ar: 'تدريج شعاعي لتنكس المفاصل الوجيهية القطنية بالمقطعية أو الرنين، من 0 إلى 3 (فايسهاوبت وزملاؤه، 1999). خشونة الوجيهيات شائعة عند غير المصابين بأعراض، فدرّج الصور لا الألم؛ ويُنظر إلى الشدة خاصة قبل جراحات العمود غير المدمجة. الموثوقية في دراسات المقطعية مقبولة إلى ممتازة (كابا نحو 0.6-0.9).' },
      grades: [
        ['0', 'Normal facet joint (width about 2 to 4 mm)', 'مفصل وجيهي طبيعي (عرض نحو 2-4 مم)'],
        ['1', 'Mild: joint space narrowing (under 2 mm), small osteophytes, mild articular process hypertrophy', 'خفيف: تضيق مفصلي (أقل من 2 مم)، نواتئ عظمية صغيرة، ضخامة خفيفة في الناتئ المفصلي'],
        ['2', 'Moderate: narrowing with moderate osteophytes, moderate hypertrophy, mild subarticular bone erosions', 'متوسط: تضيق مع نواتئ متوسطة وضخامة متوسطة وتآكلات عظمية تحت المفصل خفيفة'],
        ['3', 'Severe: large osteophytes, severe hypertrophy, severe subarticular erosions, subchondral cysts', 'شديد: نواتئ كبيرة وضخامة شديدة وتآكلات تحت مفصلية شديدة وكيسات تحت الغضروف']
      ],
      verify: V(3, 'The four grades agree across Radiopaedia (Weishaupt grading system of lumbar facet joint degeneration, including the practical points in the note), StatPearls (spinal osteoarthritis) and the Framingham CT study (PMC3021980, including the reliability figures and the asymptomatic-prevalence caveat). Original: Weishaupt et al., Skeletal Radiol 1999.', 'الدرجات الأربع متفقة بين Radiopaedia (بما فيها النقاط العملية في الملاحظة) وStatPearls ودراسة فرامينغهام المقطعية (PMC3021980، بما فيها أرقام الموثوقية وتحفظ الانتشار اللاعرضي). الأصل: Weishaupt وزملاؤه، Skeletal Radiol 1999.'),
      sources: [
        { t: 'Radiopaedia: Weishaupt grading system of lumbar facet joint degeneration', u: 'https://radiopaedia.org/articles/weishaupt-grading-system-of-lumbar-facet-joint-degeneration' },
        { t: 'StatPearls: Spinal Osteoarthritis', u: 'https://www.statpearls.com/point-of-care/38675' },
        { t: 'Facet joint osteoarthritis and low back pain in the community (PMC3021980)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3021980/' }
      ]
    },
    {
      id: 'harrington', region: 'hip',
      name: { en: 'Harrington classification (peri-acetabular metastatic destruction)', ar: 'تصنيف هارينغتون (التخريب النقيلي حول الحُق)' },
      note: { en: 'Grades metastatic bone loss around the acetabulum to guide reconstruction (Harrington 1981, based on coronal radiographs; it does not capture 3D anatomy). Reconstruction by class: I conventional cemented total hip (curettage and cement, pins if needed), II adds a reinforcement ring or cage because the medial wall is deficient, III threaded pins into intact hemipelvis plus cement and cup (the classic Harrington procedure), IV resection and reconstruction as class I when the lesion is a solitary resectable metastasis.',
              ar: 'يدرج فقدان العظم النقيلي حول الحُق لتوجيه إعادة البناء (هارينغتون 1981، مبني على صور إكليلية ولا يلتقط التشريح ثلاثي الأبعاد). إعادة البناء حسب الصنف: I استبدال ورك مسمّت تقليدي (حت وتسميت مع دعامات عند الحاجة)، II مع حلقة تقوية لنقص الجدار الإنسي، III دعامات ملولبة في نصف الحوض السليم مع إسمنت وكوب (إجراء هارينغتون التقليدي)، IV استئصال وإعادة بناء كالصنف I عندما تكون الآفة نقيلة وحيدة قابلة للاستئصال.' },
      grades: [
        ['I', 'Lateral cortices and the superior and medial walls intact (contained cavitary defect)', 'القشور الوحشية والجداران العلوي والإنسي سليمة (عيب تجويفي محتوى)'],
        ['II', 'Deficient medial wall; roof and lateral rim preserved', 'نقص الجدار الإنسي؛ السقف والحافة الوحشية محفوظان'],
        ['III', 'Deficient medial wall, superior roof and lateral rim', 'نقص الجدار الإنسي والسقف العلوي والحافة الوحشية'],
        ['IV', 'Solitary lesion resectable en bloc in an attempted curative procedure', 'آفة وحيدة قابلة للاستئصال بكتلة واحدة في محاولة علاج شافٍ']
      ],
      verify: V(3, 'Classes I to III agree across all three sources. For class IV, the modified Harrington series (PMC3779553, Table 1) and the minimally invasive management review (PMC11236455) define it as a solitary resectable lesion, matching the 1981 original, while the pelvic metastases surgery review (PMC4355119) describes a completely collapsed acetabulum requiring resection; the resectable-lesion definition is followed here and the reconstruction guidance is from PMC4355119.', 'الأصناف I-III متفقة بين المصادر الثلاثة. أما الصنف IV فتعرفه سلسلة هارينغتون المعدلة (PMC3779553) ومراجعة التدبير طفيف التوغل (PMC11236455) بأنه آفة وحيدة قابلة للاستئصال بما يطابق أصل 1981، بينما تصفه مراجعة جراحة نقائل الحوض (PMC4355119) بأنه حُق منهار كاملًا يحتاج استئصالًا؛ اعتُمد تعريف الآفة القابلة للاستئصال هنا وإرشاد إعادة البناء من PMC4355119.'),
      sources: [
        { t: 'The modified Harrington procedure for metastatic peri-acetabular bone destruction (PMC3779553)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3779553/' },
        { t: 'The Surgical Treatment of Pelvic Bone Metastases (PMC4355119)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4355119/' },
        { t: 'Minimally Invasive Management of Osteolytic Periacetabular Skeletal Metastases (PMC11236455)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11236455/' }
      ]
    },
    {
      id: 'sandersfrykberg', region: 'ankle',
      name: { en: 'Sanders-Frykberg classification (Charcot foot, anatomic patterns)', ar: 'تصنيف ساندرز-فرايكبرغ (قدم شاركو، الأنماط التشريحية)' },
      note: { en: 'Anatomic classification of Charcot neuroarthropathy by the joints involved (Sanders and Frykberg 1991). Patterns II and III carry the greatest complication rates. Use together with the Eichenholtz staging, which describes the temporal stage of the process.',
              ar: 'تصنيف تشريحي للاعتلال المفصلي العصبي (شاركو) حسب المفاصل المصابة (ساندرز وفرايكبرغ 1991). النمطان II وIII يحملان أعلى معدلات الاختلاطات. يُستخدم مع تدريج أيشن هولتز الذي يصف المرحلة الزمنية للعملية.' },
      grades: [
        ['I', 'Forefoot: metatarsophalangeal and interphalangeal joints', 'مقدم القدم: المفاصل المشطية السلامية وبين السلاميات'],
        ['II', 'Tarsometatarsal (Lisfranc) joints', 'المفاصل المشطية السلمانية (ليسفرانك)'],
        ['III', 'Midtarsal (Chopart) and naviculocuneiform joints', 'المفاصل السلمانية الوسطى (شوبار) والزورقية الوتدية'],
        ['IV', 'Ankle and subtalar joints', 'مفصلا الكاحل وتحت الكاحل'],
        ['V', 'Calcaneus', 'عظم العقب']
      ],
      verify: V(3, 'The five patterns agree across the Charcot controversies review (PMC10123890, Table 2, which also maps them to Brodsky types), the Orthopaedic Surgery review (PMC6583154, including the complication-rate note) and the Journal of Clinical Medicine hot topics review (PMC12986205, Table 2). Original: Sanders and Frykberg, The High Risk Foot in Diabetes Mellitus, 1991.', 'الأنماط الخمسة متفقة بين مراجعة جدالات شاركو (PMC10123890، الجدول 2، الذي يقابلها أيضًا بأنواع برودسكي) ومراجعة الجراحة العظمية (PMC6583154، بما فيها ملاحظة معدل الاختلاطات) ومراجعة المواضيع الساخنة في J Clin Med (PMC12986205، الجدول 2). الأصل: Sanders وFrykberg، 1991.'),
      sources: [
        { t: 'Controversies in the management of active Charcot neuroarthropathy (PMC10123890)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10123890/' },
        { t: 'Charcot Neuroarthropathy of the Foot and Ankle (PMC6583154)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6583154/' },
        { t: 'Burning Issues/Hot Topics: The Charcot Foot (J Clin Med 2026)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12986205/' }
      ]
    },
    {
      id: 'brodskytrepman', region: 'ankle',
      name: { en: 'Brodsky-Trepman classification (Charcot foot, anatomic types)', ar: 'تصنيف برودسكي-تريبمان (قدم شاركو، الأنواع التشريحية)' },
      note: { en: 'Anatomic classification of Charcot neuroarthropathy by region (Brodsky 1999; types 4 and 5 added by Trepman). Type 1 (midfoot) is the commonest. Use together with the Eichenholtz staging; reliability of both anatomic systems has been questioned in a 2021 study.',
              ar: 'تصنيف تشريحي للاعتلال المفصلي العصبي (شاركو) حسب المنطقة (برودسكي 1999؛ أضاف تريبمان النوعين 4 و5). النوع 1 (وسط القدم) هو الأشيع. يُستخدم مع تدريج أيشن هولتز؛ وشككت دراسة 2021 في موثوقية النظامين التشريحيين معًا.' },
      grades: [
        ['1', 'Midfoot: tarsometatarsal and naviculocuneiform joints', 'وسط القدم: المفاصل المشطية السلمانية والزورقية الوتدية'],
        ['2', 'Hindfoot: subtalar, talonavicular and calcaneocuboid joints', 'مؤخر القدم: المفاصل تحت الكاحلية والكاحلية الزورقية والعقبية المكعبة'],
        ['3A', 'Ankle (tibiotalar) joint', 'مفصل الكاحل (الظنبوبي الكاحلي)'],
        ['3B', 'Posterior calcaneus (tuberosity)', 'مؤخر العقب (الحديبة)'],
        ['4', 'Multiple regions (combined)', 'مناطق متعددة (مشتركة)'],
        ['5', 'Forefoot (metatarsophalangeal joints)', 'مقدم القدم (المفاصل المشطية السلامية)']
      ],
      verify: V(3, 'The six types agree across Radiopaedia (classification systems of Charcot arthropathy, including the Trepman addition of types 4 and 5), the Orthopaedic Surgery review (PMC6583154, including type 1 being the commonest) and the Charcot controversies review (PMC10123890, Table 2). The 2021 reliability study is Wukich et al., J Foot Ankle Surg.', 'الأنواع الستة متفقة بين Radiopaedia (بما فيها إضافة تريبمان للنوعين 4 و5) ومراجعة الجراحة العظمية (PMC6583154، بما فيها أن النوع 1 الأشيع) ومراجعة جدالات شاركو (PMC10123890، الجدول 2). دراسة الموثوقية 2021 هي Wukich وزملاؤه، J Foot Ankle Surg.'),
      sources: [
        { t: 'Radiopaedia: Classification systems of Charcot arthropathy', u: 'https://radiopaedia.org/articles/classification-systems-of-charcot-arthropathy' },
        { t: 'Charcot Neuroarthropathy of the Foot and Ankle (PMC6583154)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6583154/' },
        { t: 'Controversies in the management of active Charcot neuroarthropathy (PMC10123890)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10123890/' }
      ]
    },
    {
      id: 'sneppen', region: 'ankle',
      name: { en: 'Sneppen classification (talar body fracture)', ar: 'تصنيف سنيبن (كسر جسم عظم الكاحل)' },
      note: { en: 'Classifies fractures of the talar body (Sneppen et al., Acta Orthop Scand 1977). A talar body fracture is one whose fracture line on the inferior surface extends into the subtalar joint (Inokuchi); it differs from talar neck fractures in management and prognosis. These classifications guide recognition of the injury pattern rather than directly choosing treatment. Preoperative CT is recommended to define the fracture planes and comminution.',
              ar: 'يصنف كسور جسم عظم الكاحل (سنيبن وزملاؤه، Acta Orthop Scand 1977). كسر جسم الكاحل هو ما يمتد خط كسره على السطح السفلي إلى المفصل تحت الكاحلي (إينوكوتشي)؛ ويختلف عن كسور العنق في التدبير والإنذار. هذه التصنيفات توجه التعرف على نمط الإصابة أكثر من اختيار العلاج مباشرة. يُوصى بمقطعية قبل الجراحة لتحديد مستويات الكسر والسحق.' },
      grades: [
        ['I', 'Osteochondral or transchondral fracture of the talar dome', 'كسر غضروفي عظمي أو عبر الغضروف في قبة الكاحل'],
        ['II', 'Shear fracture (coronal, sagittal or horizontal)', 'كسر قصّي (إكليلي أو سهمي أو أفقي)'],
        ['III', 'Posterior tubercle fracture', 'كسر الحديبة الخلفية'],
        ['IV', 'Lateral process fracture', 'كسر الناتئ الوحشي'],
        ['V', 'Crush fracture of the whole talar body', 'كسر سحقي لكامل جسم الكاحل']
      ],
      verify: V(3, 'The five types agree across the Indian Journal of Orthopaedics talar body review (PMC5961263, including the Inokuchi distinction in the note), the BMJ Case Reports variant report (PMC4543932) and the IntechOpen talus fractures chapter. Original: Sneppen et al., Acta Orthop Scand 1977.', 'الأنواع الخمسة متفقة بين مراجعة كسور جسم الكاحل في المجلة الهندية للجراحة العظمية (PMC5961263، بما فيها تمييز إينوكوتشي في الملاحظة) وتقرير الحالة في BMJ (PMC4543932) وفصل IntechOpen لكسور الكاحل. الأصل: Sneppen وزملاؤه، Acta Orthop Scand 1977.'),
      sources: [
        { t: 'Management of Talar Body Fractures (PMC5961263)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5961263/' },
        { t: 'Posterior talar fracture with dislocation: a variant type II of Sneppen (BMJ Case Rep)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4543932/' },
        { t: 'Fractures of the Talus: Diagnosis, Management Strategies, and Clinical Outcomes (IntechOpen)', u: 'https://www.intechopen.com/chapters/1226885' }
      ]
    },
    {
      id: 'jic', region: 'hip',
      name: { en: 'JIC classification (osteonecrosis of the femoral head, lesion type)', ar: 'تصنيف لجنة التحقيق اليابانية (تنخر رأس الفخذ، نمط الآفة)' },
      note: { en: 'Japanese Investigation Committee typing of the necrotic lesion by its extent on the weight-bearing surface, on the central coronal T1-weighted MRI slice or on radiographs (2001 revision). Used with the JIC stage (1 normal radiograph with abnormal MRI or scintigraphy, 2 demarcating sclerosis without collapse, 3A collapse under 3 mm, 3B collapse 3 mm or more, 4 secondary osteoarthritis). In a 505-hip series the two-year and five-year collapse rates in precollapse hips were 0% and 0% for type A, 7.9% and 7.9% for type B, 23.2% and 36.6% for type C1, and 57.8% and 84.8% for type C2; precollapse type C2 warrants early joint-preserving treatment.',
              ar: 'تصنيف لجنة التحقيق اليابانية للآفة المنخرة حسب امتدادها على السطح الحامل للوزن، في القطعة الإكليلية المركزية بالرنين الموزون T1 أو على الأشعة (مراجعة 2001). يُستخدم مع مرحلة JIC (1 أشعة طبيعية مع رنين أو مسح شاذ، 2 تصلب حدودي دون انهيار، 3A انهيار أقل من 3 مم، 3B انهيار 3 مم أو أكثر، 4 خشونة ثانوية). في سلسلة 505 وركًا كانت معدلات الانهيار في الأوراك ما قبل الانهيار عند سنتين وخمس سنوات: ٠٪ و٠٪ للنوع A، و٧.٩٪ و٧.٩٪ للنوع B، و٢٣.٢٪ و٣٦.٦٪ للنوع C1، و٥٧.٨٪ و٨٤.٨٪ للنوع C2؛ والنوع C2 قبل الانهيار يستدعي علاجًا مبكرًا محافظًا على المفصل.' },
      grades: [
        ['A', 'Lesion in the medial one-third or less of the weight-bearing surface', 'آفة في الثلث الإنسي أو أقل من السطح الحامل للوزن'],
        ['B', 'Lesion in the medial two-thirds or less of the weight-bearing surface', 'آفة في الثلثين الإنسيين أو أقل من السطح الحامل للوزن'],
        ['C1', 'Lesion in more than the medial two-thirds, not extending lateral to the acetabular edge', 'آفة في أكثر من الثلثين الإنسيين دون امتداد وحشيًا لحافة الحُق'],
        ['C2', 'Lesion in more than the medial two-thirds, extending lateral to the acetabular edge', 'آفة في أكثر من الثلثين الإنسيين تمتد وحشيًا لحافة الحُق']
      ],
      verify: V(3, 'The four types and the JIC staging in the note agree across the Bone and Joint Research 505-hip study (PMC6825048, which also supplies the collapse rates), the Journal of Orthopaedic Surgery and Research pre-collapse analysis (PMC5971499, Table 1) and the collapse-mechanism review (PMC9087473, Table 2). Original: 2001 revised JIC guidelines (Sugano et al.).', 'الأنواع الأربعة ومراحل JIC في الملاحظة متفقة بين دراسة Bone and Joint Research لـ 505 وركًا (PMC6825048، وهي مصدر معدلات الانهيار) وتحليل ما قبل الانهيار في Journal of Orthopaedic Surgery and Research (PMC5971499، الجدول 1) ومراجعة آالية الانهيار (PMC9087473، الجدول 2). الأصل: إرشادات JIC المعدلة 2001 (Sugano وزملاؤه).'),
      sources: [
        { t: 'Classification of osteonecrosis of the femoral head: who should have surgery? (Bone Joint Res, PMC6825048)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6825048/' },
        { t: 'Analysis of damage in relation to classifications of pre-collapse ONFH (PMC5971499)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5971499/' },
        { t: 'Structural deterioration and biomechanical changes in collapse of ONFH (PMC9087473)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9087473/' }
      ]
    },
    {
      id: 'mitchell', region: 'hip',
      name: { en: 'Mitchell classification (MRI signal in osteonecrosis of the femoral head)', ar: 'تصنيف ميتشل (إشارة الرنين في تنخر رأس الفخذ)' },
      note: { en: 'Classifies the MRI signal in the centre of the necrotic lesion on T1- and T2-weighted images (Mitchell et al., Radiology 1987). Class A is early, class D late; more than one class can coexist in one lesion, and the signal pattern does not always track the radiographic stage. Now mainly of historical interest: the 2019 revised ARCO classification is the recommended universal staging system.',
              ar: 'يصنف إشارة الرنين في مركز الآفة المنخرة على الصور الموزونة T1 وT2 (ميتشل وزملاؤه، Radiology 1987). الصنف A مبكر وD متأخر؛ وقد يتعايش أكثر من صنف في آفة واحدة، ولا يتتبع نمط الإشارة دائمًا المرحلة الشعاعية. أصبح ذا أهمية تاريخية غالبًا: تصنيف ARCO المعدل 2019 هو نظام التدريج الموصى به عالميًا.' },
      grades: [
        ['A', 'T1 bright, T2 intermediate: fat-like signal (early)', 'A: ‏T1 ساطعة وT2 متوسطة: إشارة تشبه الدهن (مبكر)'],
        ['B', 'T1 bright, T2 bright: subacute blood-like signal', 'B: ‏T1 وT2 ساطعتان: إشارة تشبه الدم تحت الحاد'],
        ['C', 'T1 dark, T2 bright: fluid or edema-like signal', 'C: ‏T1 معتمة وT2 ساطعة: إشارة تشبه السائل أو الوذمة'],
        ['D', 'T1 dark, T2 dark: fibrosis-like signal (late)', 'D: ‏T1 وT2 معتمتان: إشارة تشبه التليف (متأخر)']
      ],
      verify: V(3, 'The four classes agree across Radiopaedia (Mitchell classification of ONFH, including the historical-interest note), Radsource (AVN MRI web clinic, Table 1) and the Current Health Sciences Journal imaging review (PMC3945237). Radiopaedia and PMC3945237 describe class C as T1-dark while the Radsource table prints T1-intermediate; the dark T1 reading, matching the original description of low signal on short TR/TE, is shown. Original: Mitchell et al., Radiology 1987.', 'الأصناف الأربعة متفقة بين Radiopaedia (بما فيها ملاحظة الأهمية التاريخية) وRadsource (الجدول 1) ومراجعة التصوير في Current Health Sciences Journal (PMC3945237). يصف Radiopaedia وPMC3945237 الصنف C بأنه معتم في T1 بينما يطبع جدول Radsource إشارة متوسطة في T1؛ اعتُمدت قراءة T1 المعتمة المطابقة للوصف الأصلي (إشارة منخفضة مع TR/TE قصير). الأصل: Mitchell وزملاؤه، Radiology 1987.'),
      sources: [
        { t: 'Radiopaedia: Mitchell classification of osteonecrosis of the femoral head', u: 'https://radiopaedia.org/articles/mitchell-classification-of-osteonecrosis-of-the-femoral-head' },
        { t: 'Radsource: AVN of the Hip (MRI web clinic)', u: 'https://radsource.us/avn-of-the-hip/' },
        { t: 'Imaging of Avascular Necrosis of Femoral Head: Familiar Methods and Newer Trends (PMC3945237)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3945237/' }
      ]
    },
    {
      id: 'ohzono', region: 'hip',
      name: { en: 'Ohzono classification (osteonecrosis of the femoral head)', ar: 'تصنيف أوزونو (تنخر رأس الفخذ)' },
      note: { en: 'Radiologic typing of non-traumatic ONFH by the size and location of the necrotic area against the weight-bearing surface on standing AP films (Ohzono et al., 1992, 115 hips). In that series the collapse incidences were: type 1A 0%, 1B 19%, 1C 94%, 2 100%, 3A 12%, 3B 100%. The 2001 JIC revision simplified the location types to A, B, C1 and C2 (listed separately on this site).',
              ar: 'تصنيف شعاعي للتنخر غير الرضي لرأس الفخذ حسب حجم المنطقة المنخرة وموضعها قياسًا بالسطح الحامل للوزن على صورة أمامية خلفية واقفة (أوزونو وزملاؤه، 1992، 115 وركًا). في تلك السلسلة كانت معدلات الانهيار: النوع 1A ‏٠٪، و1B ‏١٩٪، و1C ‏٩٤٪، و2 ‏١٠٠٪، و3A ‏١٢٪، و3B ‏١٠٠٪. بسّطت مراجعة JIC لعام 2001 أنواع الموضع إلى A وB وC1 وC2 (مدرجة منفصلة في هذا الموقع).' },
      grades: [
        ['1A', 'Small lesion: medial one-third or less of the weight-bearing surface', 'آفة صغيرة: الثلث الإنسي أو أقل من السطح الحامل للوزن'],
        ['1B', 'Medium lesion: medial two-thirds or less of the weight-bearing surface', 'آفة متوسطة: الثلثان الإنسيان أو أقل من السطح الحامل للوزن'],
        ['1C', 'Large lesion: more than the medial two-thirds of the weight-bearing surface', 'آفة كبيرة: أكثر من الثلثين الإنسيين من السطح الحامل للوزن'],
        ['2', 'Sclerotic band pattern without collapse', 'نمط الشريط المتصلب دون انهيار'],
        ['3A', 'Collapse under 3 mm', 'انهيار أقل من 3 مم'],
        ['3B', 'Collapse 3 mm or more', 'انهيار 3 مم أو أكثر']
      ],
      verify: V(2, 'The six types and their collapse incidences are from the original 1992 paper (PubMed 1555359, 115 hips followed 2 to 18 years). The same location grouping is described in the steroid-osteonecrosis review (doi 10.4236/crcm.2012.12008) and the types are used as prognostic strata in Mont et al. (CORR 1998). The relationship to the 2001 JIC types in the note follows the 2001 revised criteria (J Orthop Sci 2002, DOI 10.1007/s007760200108).', 'الأنواع الستة ومعدلات انهيارها من الورقة الأصلية 1992 (PubMed 1555359، 115 وركًا توبعت 2-18 سنة). يصف مراجعة تنخر الستيرويدات تجميع المواضع نفسه، وتُستخدم الأنواع طبقات إنذارية في Mont وزملاؤه (CORR 1998). العلاقة بأنواع JIC 2001 في الملاحظة من المعايير المعدلة 2001 (J Orthop Sci 2002).'),
      sources: [
        { t: 'Ohzono et al: The fate of nontraumatic avascular necrosis of the femoral head (1992, PubMed 1555359)', u: 'https://pubmed.ncbi.nlm.nih.gov/1555359' },
        { t: 'The 2001 revised criteria for diagnosis, classification, and staging of idiopathic ONFH (J Orthop Sci)', u: 'https://cir.nii.ac.jp/crid/1363951794400638720' },
        { t: 'Osteonecrosis: the perils of steroids (Case Rep Clin Med 2012)', u: 'https://doi.org/10.4236/crcm.2012.12008' }
      ]
    },
    {
      id: 'hartofilakidis', region: 'hip',
      name: { en: 'Hartofilakidis classification (adult congenital hip disease)', ar: 'تصنيف هارتوفيلاكيديس (المرض الوركي الخلقي عند البالغين)' },
      note: { en: 'For developmental dysplasia of the hip presenting in adults (Hartofilakidis 1988), describing the acetabular deformity found at surgery and predicting bone deficiency for total hip replacement. Later subtypes: B1 when the false acetabulum overlaps the true acetabulum by more than half, B2 when by less; C1 with a false acetabulum, C2 without one (free-floating head, higher revision risk). Validated in 158 hips: substantial to excellent interobserver agreement and 87% agreement with intraoperative findings. An alternative to Crowe (also on this site) that describes anatomy rather than only leg-length inequality.',
              ar: 'لخلع الورك التطوري الظاهر عند البالغين (هارتوفيلاكيديس 1988)، يصف تشوه الحُق الجراحي ويتنبأ بنقص العظم لاستبدال الورك. الأنواع الفرعية اللاحقة: B1 إذا تداخل الحُق الكاذب مع الحقيقي بأكثر من النصف، وB2 بأقل؛ وC1 بوجود حُق كاذب وC2 بدونه (رأس حر، خطر مراجعة أعلى). مُحقق في 158 وركًا: اتفاق ممتاز بين المقيمين واتفاق 87% مع المشاهدات الجراحية. بديل لتصنيف كرو (موجود هنا أيضًا) يصف التشريح لا قِصَر الطرف فقط.' },
      grades: [
        ['A (dysplasia)', 'Femoral head contained within the original true acetabulum despite subluxation; superior wall segmental deficiency', 'رأس الفخذ ضمن الحُق الحقيقي الأصلي رغم شبه الخلع؛ نقص مقطعي في الجدار العلوي'],
        ['B (low dislocation)', 'Femoral head articulates with a false acetabulum that partially overlaps the true acetabulum (B1 more than half, B2 less)', 'رأس الفخذ يرتكز على حُق كاذب يتداخل جزئيًا مع الحقيقي (B1 أكثر من النصف، B2 أقل)'],
        ['C (high dislocation)', 'Femoral head completely out of the true acetabulum, migrated superoposteriorly (C1 false acetabulum present, C2 absent)', 'رأس الفخذ خارج الحُق الحقيقي تمامًا ومهاجر علويًا وخلفيًا (C1 بوجود حُق كاذب، C2 بدونه)']
      ],
      verify: V(3, 'The three types, their acetabular deficiencies and the later B1/B2 and C1/C2 subtypes agree across the reliability and validity study (PMC2899050, Table 1, 158 hips, supplying the agreement figures in the note), Classifications in Brief in Clinical Orthopaedics (PMC7000062) and the original Hartofilakidis 1996 JBJS Am abstract (PubMed 8642024).', 'الأنواع الثلاثة وأوجه قصور الحُق والأنواع الفرعية اللاحقة B1/B2 وC1/C2 متفقة بين دراسة الموثوقية والصدق (PMC2899050، الجدول 1، 158 وركًا، ومنها أرقام الاتفاق) ومقال Classifications in Brief (PMC7000062) وملخص الورقة الأصلية 1996 (PubMed 8642024).'),
      sources: [
        { t: 'Reliability and validity of the Hartofilakidis classification (PMC2899050)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2899050/' },
        { t: 'Classifications in Brief: Hartofilakidis classification of DDH (PMC7000062)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7000062/' },
        { t: 'Hartofilakidis et al., JBJS Am 1996 (PubMed 8642024)', u: 'https://pubmed.ncbi.nlm.nih.gov/8642024/' }
      ]
    },
    {
      id: 'tomita', region: 'spine',
      name: { en: 'Tomita surgical classification (spinal tumour)', ar: 'التصنيف الجراحي لتوميتا (ورم العمود الفقري)' },
      note: { en: 'Tomita 2001: classifies a spinal tumour by the compartment pattern to plan resection, particularly total en bloc spondylectomy. Types 1-3 are intracompartmental (wide or marginal margin achievable), 4-6 extracompartmental (marginal margin possible only when well encapsulated), and 7 multiple skip lesions (surgery not recommended; systemic or palliative care). TES is recommended for types 3-5, relatively indicated for 1, 2 and 6. Complements the WBB clock-face classification (also on this site).',
              ar: 'توميتا 2001: يصنف ورم العمود الفقري حسب نمط الحيز لتخطيط الاستئصال، خاصة استئصال الفقرة الكامل القطعة الواحدة. الأنواع 1-3 داخل الحيز (هامش واسع ممكن)، و4-6 خارج الحيز (هامش ممكن فقط إذا كان الورم مغلفًا جيدًا)، و7 آفات قافزة متعددة (لا يُنصح بالجراحة؛ علاج جهازي أو تلطيفي). يُنصح باستئصال الفقرة للأنواع 3-5. مكمّل لتصنيف WBB الساعي (موجود هنا أيضًا).' },
      grades: [
        ['1', 'Intracompartmental: vertebral body, pedicle or lamina alone', 'داخل الحيز: جسم فقري أو عنيق أو صفيحة وحده'],
        ['2', 'Intracompartmental: pedicle extension (body + pedicle or lamina + pedicle)', 'داخل الحيز: امتداد إلى العنيق'],
        ['3', 'Intracompartmental: whole-vertebra involvement (body + pedicle + lamina)', 'داخل الحيز: إصابة الفقرة كاملة'],
        ['4', 'Extracompartmental: epidural extension', 'خارج الحيز: امتداد فوق الجافية'],
        ['5', 'Extracompartmental: paravertebral extension', 'خارج الحيز: امتداد مجاور للفقرات'],
        ['6', 'Extracompartmental: adjacent vertebral extension', 'خارج الحيز: امتداد إلى فقرة مجاورة'],
        ['7', 'Multiple skip lesions (two or more non-contiguous vertebrae)', 'آفات قافزة متعددة (فقرتان غير متجاورتين أو أكثر)']
      ],
      verify: V(3, 'The seven types and their compartment grouping agree across Tomita\'s own J Orthop Sci 2006 review (including the TES indications quoted in the note), the Tokuhashi review of metastatic spine classifications (PMC6698555, Figure 2) and OrthopaedicsOne PORTNotes (which supplies the anatomic-site numbering).', 'الأنواع السبعة وتجميعها الحيزي متفقة بين مراجعة توميتا نفسه 2006 (ومنها استطبابات الاستئصال المذكورة) ومراجعة توكوهاشي (PMC6698555، الشكل 2) وOrthopaedicsOne PORTNotes.'),
      sources: [
        { t: 'Tomita et al.: Total en bloc spondylectomy (J Orthop Sci 2006)', u: 'https://www.journaloforthopaedicscience.com/article/S0949-2658(15)32604-X/pdf' },
        { t: 'Classification and scoring systems for metastatic spine tumors (PMC6698555)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6698555/' },
        { t: 'OrthopaedicsOne PORTNotes: surgical classification of vertebral tumors', u: 'https://www.orthopaedicsone.com/port/portnotes-surgical-classification-of-vertebral-tumors/' }
      ]
    },
    {
      id: 'jensenevans', region: 'hip',
      name: { en: 'Jensen modification of Evans (intertrochanteric fracture)', ar: 'تعديل جنسن لتصنيف إيفانز (الكسر بين المدورين)' },
      note: { en: 'Jensen and Michaelsen 1975 modified Evans 1949 into five types based on the number of fragments and loss of medial or posterolateral support; types 1-2 are stable, 3-5 unstable. In Jensen\'s 1980 series of 234 sliding screw-plate fixations, anatomical reduction in both planes was achieved in 94% of types 1-2, 33% of type 3, 21% of type 4 and 8% of type 5, and secondary dislocation followed in 9% of types 1-2, 58% of type 3 and 61% of type 4. Reproducibility is limited: a 1992 study found all four observers agreed on the five-type class in only 23 of 52 fractures, improving when only stable versus unstable was judged. Complements the original Evans entry on this site.',
              ar: 'عدّل جنسن وميكايلسن 1975 تصنيف إيفانز 1949 إلى خمسة أنواع حسب عدد القطع وفقدان الدعم الإنسي أو الخلفي الوحشي؛ النوعان 1-2 مستقران و3-5 غير مستقرة. في سلسلة جنسن 1980 (234 تثبيتًا ببرغي منزلق)، تحقق الرد التشريحي في المستويين في 94% للنوعين 1-2 و33% للنوع 3 و21% للنوع 4 و8% للنوع 5، وحدث انخلاع ثانوي في 9% و58% و61% على التوالي. القابلية للتكرار محدودة: اتفق المقيمون الأربعة كلهم على النوع في 23 من 52 كسرًا فقط، وتحسن الاتفاق عند الحكم على الاستقرار فقط. مكمّل لمدخل إيفانز الأصلي هنا.' },
      grades: [
        ['1', 'Two-fragment fracture, undisplaced (stable)', 'كسر من قطعتين غير منزاح (مستقر)'],
        ['2', 'Two-fragment fracture, displaced (stable)', 'كسر من قطعتين منزاح (مستقر)'],
        ['3', 'Three-fragment fracture without posterolateral support (displaced greater trochanter)', 'كسر من ثلاث قطع دون دعم خلفي وحشي (مدور أكبر منزاح)'],
        ['4', 'Three-fragment fracture without medial support (displaced lesser trochanter or femoral arch fragment)', 'كسر من ثلاث قطع دون دعم إنسي (مدور أصغر أو قوس فخذي منزاح)'],
        ['5', 'Four-fragment fracture without medial and posterolateral support', 'كسر من أربع قطع دون دعم إنسي ولا خلفي وحشي']
      ],
      verify: V(3, 'The five types and the reduction and secondary-dislocation figures agree across Jensen\'s own 1980 Acta Orthop Scand analysis (doi 10.3109/17453678008990877), the IJOS review of intertrochanteric fracture classifications and the reproducibility study (actaorthop.org article 21702, which supplies the observer-agreement caveat).', 'الأنواع الخمسة وأرقام الرد والانخلاع الثانوي متفقة بين تحليل جنسن نفسه 1980 ومراجعة IJOS لتصنيفات الكسر بين المدورين ودراسة قابلية التكرار (وهي مصدر تحفظ الاتفاق بين المقيمين).'),
      sources: [
        { t: 'Jensen: Classification of trochanteric fractures (Acta Orthop Scand 1980)', u: 'https://doi.org/10.3109/17453678008990877' },
        { t: 'Intertrochanteric fracture: relevant anatomy and classifications (IJOS)', u: 'https://www.ovid.com/jnls/iots/fulltext/10.4103/ijors.ijors_19_22~intertrochanteric-fracture-relevant-anatomy-and' },
        { t: 'Poor reproducibility of Evans classification (Acta Orthop Scand)', u: 'https://actaorthop.org/actao/article/download/21702/25631/70131' }
      ]
    },
    {
      id: 'hohlmoore', region: 'knee',
      name: { en: 'Hohl-Moore classification (tibial plateau fracture-dislocation)', ar: 'تصنيف هول-مور (كسر-خلع هضبة الظنبوب)' },
      note: { en: 'For true tibial plateau fracture-dislocations (Moore 1981, from 132 fractures among over 1,000 proximal tibia fractures): high-energy injuries where the plateau fracture is part of a knee dislocation, with high rates of ligament, vascular and nerve injury. Use it for the roughly 10% of plateau fractures that do not fit Schatzker (also on this site) and for fractures with knee instability. Vascular injury rose from about 2% in type I to about 50% in type V in the original series; check pulses and ankle-brachial index (CT angiography if under 0.9) and examine the peroneal nerve.',
              ar: 'لكسور-خلع هضبة الظنبوب الحقيقية (مور 1981، من 132 كسرًا بين أكثر من 1000 كسر ظنبوبي داني): إصابات عالية الطاقة يكون فيها كسر الهضبة جزءًا من خلع ركبة، مع معدلات عالية لإصابة الأربطة والأوعية والأعصاب. يُستخدم لنحو 10% من كسور الهضبة التي لا يسعها تصنيف شاتزكر (موجود هنا) وللكسور المصحوبة بعدم ثبات الركبة. ارتفعت الإصابة الوعائية من نحو 2% في النوع I إلى نحو 50% في النوع V في السلسلة الأصلية؛ افحص النبضات ومؤشر الكاحل-الذراع (تصوير مقطعي وعائي إذا كان دون 0.9) وافحص العصب الشظوي.' },
      grades: [
        ['I', 'Coronal split fracture of the medial plateau (posteromedial fragment)', 'كسر انشقاقي إكليلي للهضبة الإنسية (قطعة خلفية إنسية)'],
        ['II', 'Entire condyle fracture, the line crossing the eminence into the opposite compartment', 'كسر اللقمة كاملة، يعبر الخط الناتئ إلى المقصورة المقابلة'],
        ['III', 'Rim avulsion fracture (usually lateral plateau, by capsule and ligaments)', 'كسر قلع الحافة (للهضبة الوحشية عادة، بشد المحفظة والأربطة)'],
        ['IV', 'Rim compression fracture (impaction by the femoral condyle)', 'كسر انضغاط الحافة (انطباع بلقمة الفخذ)'],
        ['V', 'Four-part fracture (both condyles split from the shaft with a separate eminence fragment)', 'كسر من أربع قطع (اللقمتان منفصلتان عن الجذع مع قطعة ناتئ مستقلة)']
      ],
      verify: V(3, 'The five types agree across Moore\'s original 1981 Clin Orthop Relat Res paper (PubMed 7226641), StatPearls tibial plateau fractures (NBK470593, also the 10%-unclassifiable figure) and Orthobullets; the type-I-to-V vascular injury gradient and the neurovascular work-up in the note are from Orthopedic Homunculus\'s annotated summary of the original series.', 'الأنواع الخمسة متفقة بين ورقة مور الأصلية 1981 (PubMed 7226641) وStatPearls (ومنها نسبة الـ 10%) وOrthobullets؛ وتدرج الإصابة الوعائية وفحص الأعصاب والأوعية في الملاحظة من ملخص Orthopedic Homunculus الموثق للسلسلة الأصلية.'),
      sources: [
        { t: 'Moore: Fracture-dislocation of the knee (Clin Orthop 1981, PubMed 7226641)', u: 'https://pubmed.ncbi.nlm.nih.gov/7226641/' },
        { t: 'StatPearls: Tibial plateau fractures (NBK470593)', u: 'https://www.ncbi.nlm.nih.gov/books/NBK470593/' },
        { t: 'Orthobullets: Tibial plateau fractures', u: 'https://www.orthobullets.com/trauma/1044/tibial-plateau-fractures' }
      ]
    },
    {
      id: 'mcafee', region: 'spine',
      name: { en: 'McAfee classification (thoracolumbar fracture)', ar: 'تصنيف ماكافي (كسر العمود الصدري القطني)' },
      note: { en: 'McAfee 1983 (100 consecutive CT-assessed injuries): classifies thoracolumbar fractures by the mode of failure of the middle osteoligamentous column (axial compression, axial distraction, translation) into six injury types; CT is required. The mode of middle-column failure predicted the neural deficit, instability and the instrumentation needed; translational injuries were the most unstable with the most severe neural deficits (six of eleven acute patients had a complete cord lesion) and Harrington distraction instrumentation was contraindicated in them. Complements Denis and TLICS on this site.',
              ar: 'ماكافي 1983 (100 إصابة متتابعة مقيمة بالمقطعية): يصنف كسور العمود الصدري القطني حسب نمط فشل العمود الأوسط (انضغاط محوري، شد محوري، انتقال) إلى ستة أنواع؛ يلزم تصوير مقطعي. نمط فشل العمود الأوسط تنبأ بالعجز العصبي وعدم الاستقرار والتثبيت المطلوب؛ الإصابات الانتقالية كانت الأشد عدم استقرارًا والأشد عجزًا عصبيًا (ستة من أحد عشر مريضًا حادًا أصيبوا بآفة نخاعية كاملة) ومُنع فيها تثبيت هارينغتون بالتبعيد. مكمّل لدينيس وTLICS هنا.' },
      grades: [
        ['Wedge compression', 'Isolated anterior column failure; middle column intact', 'فشل العمود الأمامي وحده؛ العمود الأوسط سليم'],
        ['Stable burst', 'Anterior and middle column compression failure; posterior column intact', 'فشل انضغاطي للعمودين الأمامي والأوسط؛ العمود الخلفي سليم'],
        ['Unstable burst', 'Anterior and middle column compression with posterior column disruption', 'انضغاط الأمامي والأوسط مع تمزق العمود الخلفي'],
        ['Chance', 'Horizontal bony avulsion through the whole vertebra; flexion axis anterior to the anterior longitudinal ligament', 'قلع عظمي أفقي عبر الفقرة كاملة؛ محور الثني أمام الرباط الطولي الأمامي'],
        ['Flexion-distraction', 'Anterior column compression with tensile failure of middle and posterior columns; flexion axis posterior to the anterior longitudinal ligament', 'انضغاط العمود الأمامي مع فشل شدّي للعمودين الأوسط والخلفي؛ محور الثني خلف الرباط الطولي الأمامي'],
        ['Translational', 'Shear failure of all three columns with canal malalignment in the transverse plane', 'فشل قصّي للأعمدة الثلاثة مع اختلال محاذاة القناة في المستوي العرضي']
      ],
      verify: V(3, 'The six types and their column-failure definitions agree across the original McAfee 1983 JBJS Am paper (PubMed 6833320, also the source of the translational-injury figures and the Harrington caveat in the note), Radiopaedia (McAfee classification of thoracolumbar spinal fractures) and the Indian Spine Journal review of thoracolumbar classifications (2018).', 'الأنواع الستة وتعريفاتها العمودية متفقة بين ورقة ماكافي الأصلية 1983 (PubMed 6833320، وهي مصدر أرقام الإصابات الانتقالية وتحفظ هارينغتون) وRadiopaedia ومراجعة Indian Spine Journal 2018.'),
      sources: [
        { t: 'McAfee et al.: CT in thoracolumbar fractures, a new classification (JBJS Am 1983, PubMed 6833320)', u: 'https://pubmed.ncbi.nlm.nih.gov/6833320/' },
        { t: 'Radiopaedia: McAfee classification of thoracolumbar spinal fractures', u: 'https://radiopaedia.org/articles/mcafee-classification-of-thoracolumbar-spinal-fractures' },
        { t: 'A review of thoracolumbar spine fracture classification systems (Indian Spine J 2018)', u: 'https://journals.lww.com/isoj/fulltext/2018/01020/a_review_of_thoracolumbar_spine_fracture.2.aspx' }
      ]
    },
    {
      id: 'riseboroughradin', region: 'upper',
      name: { en: 'Riseborough-Radin classification (intercondylar humerus fracture)', ar: 'تصنيف رايزبورو-رادين (كسر العضد بين اللقمتين)' },
      note: { en: 'For intercondylar T/Y fractures of the distal humerus in adults (Riseborough and Radin 1969), graded by displacement, rotation and comminution. In the original 29-case series, severely comminuted (type IV) fractures were best treated non-operatively with skeletal traction, while minimally displaced fractures did well in a cast; the authors felt open reduction was rarely indicated at the time, though modern practice fixes most displaced fractures. Interobserver agreement is only moderate (Wainwright 2000). The AO/OTA distal humerus classification (also on this site) is now the more common system.',
              ar: 'لكسور العضد البعيدة بين اللقمتين على شكل T/Y عند البالغين (رايزبورو ورادين 1969)، مدرجة حسب الإزاحة والدوران والسحق. في السلسلة الأصلية (29 حالة) عولجت الكسور المسحوقة بشدة (النوع IV) تحفظيًا بالشد الهيكلي، ونجح الجبس في الكسور قليلة الإزاحة؛ ورأى المؤلفان حينها أن الرد المفتوح نادر الاستطباب، وإن كانت الممارسة الحديثة تثبت معظم الكسور المنزاحة جراحيًا. الاتفاق بين المقيمين متوسط فقط (Wainwright 2000). تصنيف AO/OTA للعضد البعيد (موجود هنا) هو الأشيع الآن.' },
      grades: [
        ['I', 'No fragment displacement', 'لا إزاحة للقطع'],
        ['II', 'Trochlea and capitellum separated but not appreciably rotated in the frontal plane', 'البكرة والكعبرة منفصلتان دون دوران يُذكر في المستوي الجبهي'],
        ['III', 'Separation with significant rotatory deformity', 'انفصال مع تشوه دوراني مهم'],
        ['IV', 'Severe comminution of the articular surface with wide separation of the condyles', 'سحق شديد للسطح المفصلي مع تباعد واسع للقمتين']
      ],
      verify: V(3, 'The four types agree across the original Riseborough and Radin 1969 JBJS Am paper (also the source of the treatment observations in the note), Radiopaedia (including the moderate interobserver agreement from Wainwright 2000 and the AO/OTA comparison) and OrthopaedicsOne. Cambridge Orthopaedics concurs.', 'الأنواع الأربعة متفقة بين ورقة رايزبورو ورادين الأصلية 1969 (ومنها مشاهدات العلاج) وRadiopaedia (ومنه الاتفاق المتوسط ومقارنة AO/OTA) وOrthopaedicsOne. وتوافق Cambridge Orthopaedics.'),
      sources: [
        { t: 'Riseborough & Radin: Intercondylar T fractures of the humerus (JBJS Am 1969)', u: 'https://journals.lww.com/jbjsjournal/abstract/1969/51010/intercondylar_t_fractures_of_the_humerus_in_the.11.aspx' },
        { t: 'Radiopaedia: Riseborough and Radin classification', u: 'https://radiopaedia.org/articles/riseborough-and-radin-classification-of-intercondylar-fractures-of-the-humerus-1' },
        { t: 'OrthopaedicsOne: Intercondylar fractures of the humerus', u: 'https://www.orthopaedicsone.com/orthopaedicsone-articles-intercondylar-fractures-of-the-humerus-t-or-y-fractures-riseborough-and-radin-classification/' }
      ]
    },
    {
      id: 'delbet', region: 'paeds',
      name: { en: 'Delbet classification (paediatric femoral neck fracture)', ar: 'تصنيف دلبيه (كسر عنق عظمة الفخذ عند الأطفال)' },
      note: { en: 'The standard classification of femoral neck fractures in children, attributed to Delbet and popularized by Colonna. It guides treatment and predicts the risk of avascular necrosis (AVN) of the femoral head: in the Moon and Mehlman series the transphyseal, transcervical and cervicotrochanteric types were 15, 6 and 4 times as likely to develop AVN as the intertrochanteric type. Displacement at presentation and associated dislocation (type IB) worsen the prognosis beyond the type alone.',
              ar: 'التصنيف القياسي لكسور عنق الفخذ عند الأطفال، منسوب إلى دلبيه وشاع على يد كولونا. يوجّه العلاج ويتنبأ بخطر التنخر اللاوعائي لرأس الفخذ: في سلسلة Moon وMehlman كانت الأنواع عبر المشاشة وعبر العنق والعنقية المدورية أكثر عرضة للتنخر اللاوعائي بـ ١٥ و٦ و٤ أضعاف مقارنة بالنوع بين المدورين. الإزاحة عند العرض والخلع المصاحب (النوع IB) يسوّئان الإنذار بما يتجاوز النوع وحده.' },
      grades: [
        ['I', 'Trans-epiphyseal separation through the proximal femoral physis (a Salter-Harris I injury of the proximal femur); under 10%. Subtypes: IA without hip dislocation, IB with dislocation', 'انفصال عبر مشاشة الفخذ القريبة (إصابة سالتر-هاريس I في الفخذ القريبة)؛ أقل من ١٠٪. النوعان الفرعيان: IA دون خلع الورك وIB مع خلعه'],
        ['II', 'Transcervical fracture through the midportion of the femoral neck; the commonest type (40 to 50 percent)', 'كسر عبر العنق في منتصف عنق الفخذ؛ النوع الأشيع (٤٠ إلى ٥٠٪)'],
        ['III', 'Cervicotrochanteric (basicervical) fracture through the base of the femoral neck (25 to 35 percent)', 'كسر عنقي مدوري (قاعدة العنق) عبر قاعدة عنق الفخذ (٢٥ إلى ٣٥٪)'],
        ['IV', 'Intertrochanteric fracture between the greater and lesser trochanters (6 to 15 percent); the best outcome', 'كسر بين المدورين الكبير والصغير (٦ إلى ١٥٪)؛ الأفضل إنذارًا']
      ],
      verify: V(2, 'The four types, the IA/IB subtypes and the frequencies agree between Radiopaedia (Delbet-Colonna classification, which names type III basicervical) and the Indian Journal of Orthopaedics review (PMC6142798), which is also the source of the Moon and Mehlman AVN risk ratios. The historical attribution (Delbet, popularized by Colonna) follows Radiopaedia.', 'الأنواع الأربعة والنوعان الفرعيان IA/IB والنسب متفقة بين Radiopaedia (الذي يسمي النوع III قاعدة العنق) ومراجعة Indian Journal of Orthopaedics (PMC6142798)، وهي أيضًا مصدر نسب خطر التنخر لـMoon وMehlman. النسبة التاريخية (دلبيه وشاع بكولونا) من Radiopaedia.'),
      sources: [
        { t: 'Radiopaedia: Delbet-Colonna classification (paediatric femoral neck fractures)', u: 'https://radiopaedia.org/articles/delbet-colonna-classification' },
        { t: 'Femoral Neck Fractures in Children: A Review (Indian J Orthop, PMC6142798)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6142798/' }
      ]
    },
    {
      id: 'judet', region: 'paeds',
      name: { en: 'Judet classification (paediatric radial neck fracture)', ar: 'تصنيف جوديه (كسر عنق الكعبرة عند الأطفال)' },
      note: { en: 'Grades radial neck fractures in children by angulation, measured between a line perpendicular to the radial head articular surface and a line through the radial shaft axis, on the radiograph showing the greatest abnormality. The widely used Metaizeau modification adds translation thresholds (type I under 3 mm, type II under 50 percent, type III over 50 percent, type IV over 100 percent). Angulation under 30 degrees with translation under 50 percent is generally accepted for nonoperative treatment; beyond that, reduction is usually needed.',
              ar: 'يُدرج كسور عنق الكعبرة عند الأطفال حسب زاوية الانحراف، وتُقاس بين خط عمودي على السطح المفصلي لرأس الكعبرة وخط مار بمحور جذع الكعبرة، في الصورة الأشد شذوذًا. يضيف تعديل ميتيزو الشائع حدودًا للإزاحة الجانبية (النوع I أقل من ٣ مم، والنوع II أقل من ٥٠٪، والنوع III أكثر من ٥٠٪، والنوع IV أكثر من ١٠٠٪). انحراف أقل من ٣٠ درجة مع إزاحة أقل من ٥٠٪ مقبول عمومًا للعلاج التحفظي؛ وفوق ذلك يلزم الرد غالبًا.' },
      grades: [
        ['I', 'Nondisplaced, or horizontal shift only without angulation', 'غير مزاح، أو انزياح أفقي فقط دون انحراف زاوي'],
        ['II', 'Angulation under 30 degrees', 'انحراف أقل من ٣٠ درجة'],
        ['III', 'Angulation 30 to 60 degrees', 'انحراف ٣٠ إلى ٦٠ درجة'],
        ['IVa', 'Angulation 60 to 80 degrees', 'انحراف ٦٠ إلى ٨٠ درجة'],
        ['IVb', 'Angulation over 80 degrees', 'انحراف أكثر من ٨٠ درجة']
      ],
      verify: V(2, 'Two independent sources agree on the five angulation bands: the World Journal of Orthopaedics review of paediatric radial head and neck fractures (2024, Table 1, which also gives the measurement method) and the long-term Metaizeau-technique study (PMC11577328, Table 1). The translation thresholds are attributed to Metaizeau\u2019s modification by the first source and listed under Judet by the second; both agree on the 30 degree / 50 percent nonoperative threshold. The O\u2019Brien classification (types I to III by angulation) is a separate system listed in the same review.', 'مصدران مستقلان يتفقان على مجالات الانحراف الخمسة: مراجعة World Journal of Orthopaedics لكسور رأس وعنق الكعبرة عند الأطفال (٢٠٢٤، الجدول 1، وهي أيضًا مصدر طريقة القياس) ودراسة المتابعة الطويلة لتقنية ميتيزو (PMC11577328، الجدول 1). حدود الإزاحة تُنسب لتعديل ميتيزو في المصدر الأول وتُدرج ضمن جوديه في الثاني؛ ويتفقان على حد ٣٠ درجة / ٥٠٪ للعلاج التحفظي. تصنيف O\u2019Brien (الأنواع I إلى III حسب الانحراف) نظام منفصل مذكور في المراجعة نفسها.'),
      sources: [
        { t: 'Diagnosis, treatment and complications of radial head and neck fractures in the pediatric patient (World J Orthop 2024, Table 1)', u: 'https://www.wjgnet.com/2218-5836/full/v13/i3/238.htm' },
        { t: 'Long-term results of treating radial neck fractures in children with the Metaizeau technique (PMC11577328, Table 1)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11577328/' }
      ]
    },
    {
      id: 'nurick', region: 'spine',
      name: { en: 'Nurick classification (cervical spondylotic myelopathy)', ar: 'تصنيف نيوريك (الاعتلال النخاعي الرقبي التنكسي)' },
      note: { en: 'Six clinical grades of cervical myelopathy severity based mainly on gait and the ability to work (Nurick 1972). Widely used to follow progression and surgical outcome, but it reflects lower-limb function only: hand function, sensation and bladder symptoms are not graded, and it is not linear (the step between grades is not equal). Newer scores such as the JOA and mJOA cover more domains.',
              ar: 'ست درجات سريرية لشدة الاعتلال النخاعي الرقبي تعتمد أساسًا على المشي والقدرة على العمل (نيوريك 1972). شائعة لمتابعة التطور ونتائج الجراحة، لكنها تعكس وظيفة الطرفين السفليين فقط: وظيفة اليد والإحساس وأعراض المثانة غير مدرجة، والفارق بين الدرجات ليس متساويًا. مقاييس أحدث كـJOA وmJOA تغطي مجالات أوسع.' },
      grades: [
        ['0', 'Signs or symptoms of root involvement but no evidence of spinal cord disease', 'علامات أو أعراض إصابة جذر عصبي دون دليل على مرض نخاعي'],
        ['1', 'Signs of spinal cord disease but no difficulty walking', 'علامات مرض نخاعي دون صعوبة في المشي'],
        ['2', 'Slight difficulty walking that does not prevent full-time employment', 'صعوبة مشي بسيطة لا تمنع العمل بدوام كامل'],
        ['3', 'Difficulty walking that prevents full-time employment or doing all housework, but does not need someone else\u2019s help to walk', 'صعوبة مشي تمنع العمل بدوام كامل أو أداء كل الأعمال المنزلية، لكنها لا تحتاج مساعدة شخص آخر للمشي'],
        ['4', 'Able to walk only with someone else\u2019s help or with a frame', 'قادر على المشي فقط بمساعدة شخص آخر أو بإطار مشي'],
        ['5', 'Chair-bound or bedridden', 'مقعد على كرسي متحرك أو طريح الفراش']
      ],
      verify: V(2, 'All six grades agree between a PubMed Central study reproducing the score table (PMC2140133) and Ars Neurochirurgica\u2019s classification entry, which is adapted from the original publication. Original: Nurick S, Brain 1972;95:87-100 (PubMed 5023093).', 'الدرجات الست متفقة بين دراسة في PubMed Central تنقل جدول المقياس (PMC2140133) وبين صفحة Ars Neurochirurgica المأخوذة عن المنشور الأصلي. الأصل: Nurick، Brain 1972 (PubMed 5023093).'),
      sources: [
        { t: 'Nurick S. The pathogenesis of the spinal cord disorder associated with cervical spondylosis. Brain 1972;95:87-100', u: 'https://pubmed.ncbi.nlm.nih.gov/5023093/' },
        { t: 'Analysis of five specific scores for cervical spondylogenic myelopathy (PMC2140133; reproduces the Nurick table)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2140133/' },
        { t: 'Ars Neurochirurgica: Nurick classification', u: 'https://www.ars-neurochirurgica.com/en/scores-and-classifications/nurick-classification' }
      ]
    },
    {
      id: 'roycamille', region: 'pelvis',
      name: { en: 'Roy-Camille classification (transverse upper sacrum fracture)', ar: 'تصنيف روا-كميل (الكسر العرضي للجزء العلوي من العجز)' },
      note: { en: 'Describes transverse fractures of the upper sacrum (a Denis zone III injury), classically from a jump or fall from height (the "suicidal jumper\u2019s fracture" of Roy-Camille 1985). Grades the sagittal-plane deformity from angulation alone to complete translation; type 4 (segmental comminution of S1 from axial loading) was added by Strange-Vognsen and Lebech in 1991. Higher translation and residual kyphosis track with more neurological injury and worse recovery. Sources describe the displacement direction differently, so grade by the amount of translation rather than its direction.',
              ar: 'يصف الكسور العرضية في الجزء العلوي من العجز (إصابة منطقة دينيس III)، وتحدث تقليديًا بالقفز أو السقوط من ارتفاع («كسر المنتحر القافز» في وصف روا-كميل 1985). يُدرج التشوه في المستوي السهمي من الانحراف الزاوي وحده إلى الإزاحة الكاملة؛ وأضاف Strange-Vognsen وLebech النوع 4 (تفتت قطعي في S1 من الحمل المحوري) عام 1991. كلما زادت الإزاحة والحدب المتبقي زادت الإصابة العصبية وساء التعافي. تصف المصادر اتجاه الإزاحة بشكل مختلف، لذا صنّف بحسب مقدار الإزاحة لا اتجاهها.' },
      grades: [
        ['1', 'Kyphotic angulation without translation', 'انحراف زاوي حدبي دون إزاحة'],
        ['2', 'Kyphotic angulation with partial (incomplete) translation', 'انحراف زاوي حدبي مع إزاحة جزئية (غير كاملة)'],
        ['3', 'Complete translation of the cephalad fragment', 'إزاحة كاملة للقطعة العلوية'],
        ['4', 'Segmental comminution of the S1 vertebral body from axial loading (Strange-Vognsen and Lebech 1991)', 'تفتت قطعي في جسم الفقرة S1 من الحمل المحوري (Strange-Vognsen وLebech 1991)']
      ],
      verify: V(3, 'Three sources agree on the progression: type 1 angulation only, type 2 angulation with incomplete translation, type 3 complete translation, and the 1991 Strange-Vognsen type 4 comminution: the HSS Journal sacral fractures review (PMC10090841), Cambridge Orthopaedics (which also cites the two original papers), and the Chinese Journal of Traumatology review (PMC10024997). The 2021 Umana case series (PMC8214236) adds a proposed 3A/3B/3C subdivision by amount of anterior dislocation (not standard, not included).', 'ثلاثة مصادر تتفق على التدرج: النوع 1 انحراف فقط، والنوع 2 انحراف مع إزاحة غير كاملة، والنوع 3 إزاحة كاملة، والنوع 4 التفتت المضاف عام 1991: مراجعة HSS Journal لكسور العجز (PMC10090841) وCambridge Orthopaedics (التي تستشهد بالورقتين الأصليتين) ومراجعة Chinese Journal of Traumatology (PMC10024997). تضيف سلسلة Umana 2021 (PMC8214236) تقسيمًا فرعيًا مقترحًا 3A/3B/3C حسب مقدار الإزاحة الأمامية (غير قياسي، غير مضمن).'),
      sources: [
        { t: 'Roy-Camille R et al. Transverse fracture of the upper sacrum. Suicidal jumper\u2019s fracture. Spine 1985;10:838-845', u: 'https://pubmed.ncbi.nlm.nih.gov/4089659/' },
        { t: 'Sacral Fractures: A Review (HSS Journal, PMC10090841)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10090841/' },
        { t: 'Recent Progress in the Classification and Operation of Sacral Fractures (PMC10024997)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10024997/' },
        { t: 'Cambridge Orthopaedics: Sacral fractures', u: 'https://www.cambridgeorthopaedics.com/easytrauma/classification/pelvis/sacrum.htm' }
      ]
    },
    {
      id: 'denissacral', region: 'pelvis',
      name: { en: 'Denis zone classification (vertical sacral fractures)', ar: 'تصنيف مناطق دينيس (الكسور الطولية للعجز)' },
      note: { en: 'Divides the sacrum into three zones by the relation of the fracture line to the sacral foramina, for vertical sacral fractures (Denis, Davis and Comfort 1988, 236 cases). Neurological injury was more frequent from zone I to III in the original case series; these historical rates are not an individual risk estimate. Transverse upper-sacrum fractures are zone III injuries and are graded separately on this site by the Roy-Camille classification.',
              ar: 'يقسم العجز إلى ثلاث مناطق بحسب علاقة خط الكسر بالثقوب العجزية، وذلك في الكسور الطولية للعجز (Denis وDavis وComfort عام 1988، 236 حالة). ازداد تواتر الإصابة العصبية من المنطقة الأولى إلى الثالثة في سلسلة الحالات الأصلية؛ وهذه النسب التاريخية ليست تقديرًا للخطر لدى مريض بعينه. الكسور العرضية في الجزء العلوي من العجز إصابات منطقة III وتُصنف على هذا الموقع بشكل منفصل بتصنيف روا-كميل.' },
      grades: [
        ['I', 'Zone I (alar): fracture lateral to the sacral foramina; neurological injury in about 6% in the original series', 'المنطقة I (الجناحية): كسر وحشي الثقوب العجزية؛ إصابة عصبية في نحو 6% في السلسلة الأصلية'],
        ['II', 'Zone II (foraminal): fracture through the foramina but not the spinal canal; neurological injury in about 28%', 'المنطقة II (الثقبية): كسر عبر الثقوب دون امتداد إلى القناة الشوكية؛ إصابة عصبية في نحو 28%'],
        ['III', 'Zone III (central): fracture extending into the spinal canal; neurological injury in about 57%', 'المنطقة III (المركزية): كسر ممتد إلى القناة الشوكية؛ إصابة عصبية في نحو 57%']
      ],
      verify: V(2, 'AO Surgery Reference and Classifications in Brief (PMC7000068) agree on the zone definitions. The review reports the historical rates (5.9%, 28.4% and 56.7%) from the original 236-case series. Original: Denis F, Davis S, Comfort T, Clin Orthop Relat Res 1988;227:67-81 (PubMed 3338224).', 'يتفق AO Surgery Reference وClassifications in Brief (PMC7000068) على تعريفات المناطق. وتنقل المراجعة النسب التاريخية (5.9% و28.4% و56.7%) عن السلسلة الأصلية التي شملت 236 حالة. الأصل: Denis وDavis وComfort، Clin Orthop Relat Res 1988 (PubMed 3338224).'),
      sources: [
        { t: 'Denis F, Davis S, Comfort T. Sacral fractures: an important problem. Retrospective analysis of 236 cases. Clin Orthop Relat Res 1988;227:67-81', u: 'https://pubmed.ncbi.nlm.nih.gov/3338224/' },
        { t: 'AO Surgery Reference: Sacrum (Denis classification of vertical fractures)', u: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/pelvic-ring/sacrum/definition' },
        { t: 'Classifications in Brief: The Denis Classification of Sacral Fractures (PMC7000068)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7000068/' }
      ]
    },
    {
      id: 'luo', region: 'knee',
      name: { en: 'Luo three-column classification (tibial plateau fractures)', ar: 'تصنيف لو ثلاثي الأعمدة (كسور هضبة الظنبوب)' },
      note: { en: 'CT-based classification (Luo et al. 2010, Shanghai). On the axial slice at the level of the fibular head, lines from the midpoint between the tibial spines to the tibial tuberosity, the posteromedial ridge and the most anterior point of the fibular head divide the plateau into lateral, medial and posterior columns; count a column only if its cortical wall is broken. Articular depression without a cortical wall break is zero-column. This CT-based system describes posterior fracture patterns that can be difficult to characterise on radiographs. A 2016 \u201cupdated three-column concept\u201d adds articular-surface modifiers (not included here).',
              ar: 'تصنيف قائم على المقطعية المحوسبة (لو وآخرون 2010، شنغهاي). في القطعة المحورية عند مستوى رأس الشظية، تقسم الخطوط الممتدة من منتصف الناتئين الظنبوبيين إلى الحدبة الظنبوبية والحرف الخلفي الإنسي وأكثر نقطة أمامية في رأس الشظية الهضبة إلى أعمدة وحشية وإنسية وخلفية؛ لا يُحسب العمود إلا إذا انكسر جداره القشري. انخساف السطح المفصلي دون كسر في الجدار القشري يُصنّف ضمن فئة صفر أعمدة. يصف هذا التصنيف أنماط الكسور الخلفية التي قد يصعب تحديدها بالأشعة البسيطة. يضيف «مفهوم الأعمدة الثلاثة المحدّث» لعام 2016 معدّلات للسطح المفصلي (غير مضمنة هنا).' },
      grades: [
        ['0', 'Zero-column: pure articular depression without a cortical break (Schatzker type III)', 'صفر أعمدة: انخساف مفصلي خالص دون اختراق قشري (Schatzker النوع III)'],
        ['1', 'One column: lateral (most Schatzker I and II), medial, or posterior (an isolated posterior-wall fracture falls outside Schatzker)', 'عمود واحد: وحشي (معظم Schatzker I وII) أو إنسي أو خلفي (كسر الجدار الخلفي المعزول خارج تصنيف Schatzker)'],
        ['2', 'Two columns: two distinct fracture fragments involving two columns, each with a cortical wall break (for example, lateral and posterior)', 'عمودان: قطعتان كسريتان منفصلتان في عمودين، مع كسر في الجدار القشري لكل منهما (مثل الوحشي والخلفي)'],
        ['3', 'Three columns: at least one distinct articular fragment and a cortical wall break in each of the three columns', 'ثلاثة أعمدة: قطعة مفصلية مستقلة واحدة على الأقل وكسر في الجدار القشري في كل عمود من الأعمدة الثلاثة']
      ],
      verify: V(2, 'PMC3848575 and Radiopaedia agree on zero-to-three column grading and the distinction between pure depression and a cortical wall break. Original concept: Luo CF et al., J Orthop Trauma 2010;24:683-92 (PubMed 20881634); reproducibility study: Zhu Y et al., J Trauma Acute Care Surg 2012;73:731-7 (PubMed 22929503).', 'تتفق دراسة PMC3848575 وRadiopaedia على التدريج من صفر إلى ثلاثة أعمدة وعلى التفريق بين الانخساف المفصلي الخالص وكسر الجدار القشري. المفهوم الأصلي: Luo وآخرون، J Orthop Trauma 2010 (PubMed 20881634)؛ دراسة التكرارية: Zhu وآخرون 2012 (PubMed 22929503).'),
      sources: [
        { t: 'Luo CF, Sun H, Zhang B, Zeng BF. Three-column fixation for complex tibial plateau fractures. J Orthop Trauma 2010;24:683-692', u: 'https://pubmed.ncbi.nlm.nih.gov/20881634/' },
        { t: 'Zhu Y et al. CT-based Three-Column Classification in tibial plateau fractures. J Trauma Acute Care Surg 2012;73:731-737', u: 'https://pubmed.ncbi.nlm.nih.gov/22929503/' },
        { t: 'Inter-observer reliability of Schatzker, AO/OTA and three-column classification (PMC3848575)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3848575/' },
        { t: 'Radiopaedia: Three-column tibial plateau fracture classification system', u: 'https://radiopaedia.org/articles/three-column-tibial-plateau-fracture-classification-system-1' },
        { t: 'RadioGraphics 2021: Three-Column Classification System for Tibial Plateau Fractures', u: 'https://pubs.rsna.org/doi/10.1148/rg.2021200106' }
      ]
    },
    {
      id: 'colton', region: 'upper',
      name: { en: 'Colton classification (adult olecranon fractures)', ar: 'تصنيف كولتون (كسور الزُّج عند البالغين)' },
      note: { en: 'Separates stable, undisplaced or minimally displaced fractures (type I) from displaced fractures (type II). Type II has four subtypes based on fracture pattern. This is a separate system from the Mayo classification; the subtype labels are not interchangeable.',
              ar: 'يفصل بين الكسور المستقرة غير المزاحة أو قليلة الإزاحة (النوع I) والكسور المزاحة (النوع II). ينقسم النوع II إلى أربعة أنواع فرعية حسب شكل الكسر. يختلف هذا النظام عن تصنيف مايو، ولا تتطابق رموز الأنواع الفرعية بينهما.' },
      grades: [
        ['I', 'Stable: displacement stays under 2 mm at 90° of elbow flexion or with active extension against gravity.', 'مستقر: تبقى الإزاحة أقل من ٢ مم عند ثني المرفق إلى ٩٠° أو عند البسط النشط للمرفق ضد الجاذبية.'],
        ['IIA', 'Displaced avulsion fracture.', 'كسر قلعي مزاح.'],
        ['IIB', 'Displaced oblique or transverse fracture.', 'كسر مائل أو عرضي مزاح.'],
        ['IIC', 'Displaced comminuted fracture.', 'كسر مفتت مزاح.'],
        ['IID', 'Fracture-dislocation of the elbow.', 'كسر مصحوب بخلع المرفق.']
      ],
      verify: V(2, 'The Adams and Steinmann chapter and the von Schewelov et al. study agree on the type I criterion and the four displaced patterns. The sources do not explicitly place an exact 2 mm measurement in either group. Original: Colton CL, Injury 1973;5:121-129.', 'يتفق فصل Adams وSteinmann ودراسة von Schewelov وزملائه على معيار النوع I والأنماط الأربعة للكسور المزاحة. لا تحدد هذه المراجع صراحةً إلى أي مجموعة ينتمي قياس يساوي ٢ مم تمامًا. المرجع الأصلي: Colton CL، Injury 1973؛5:121-129.'),
      sources: [
        { t: 'Colton CL. Fractures of the olecranon in adults: classification and management. Injury 1973;5:121-129', u: 'https://pubmed.ncbi.nlm.nih.gov/4774763/' },
        { t: 'Adams JE and Steinmann SP. Fractures of the Olecranon, classification section', u: 'https://clinicalgate.com/2015/04/11/fractures-of-the-olecranon/' },
        { t: 'von Schewelov T et al. Long-Term Outcomes after Colton Type I and II Fractures of the Olecranon', u: 'https://openorthopaedicsjournal.com/VOLUME/13/PAGE/208/FULLTEXT/' }
      ]
    },
  ];

  classifications.forEach(function (c) {
    if (!c.verify) c.verify = { level: 1,
      en: 'Read from one source only so far (plus the original paper where its citation is shown). A second independent source is still to be checked.',
      ar: 'مأخوذ من مصدر واحد فقط حتى الآن (مع الورقة الأصلية حيث يظهر استشهادها). ما زال مصدر ثانٍ مستقل بانتظار المراجعة.' };
  });

  root.OrthoData = {
    classifications: classifications,
    regions: {
      hip: { en: 'Hip and femur', ar: 'الورك وعظمة الفخذ' },
      trauma: { en: 'General trauma', ar: 'الإصابات بشكل عام' },
      knee: { en: 'Knee', ar: 'الركبة' },
      ankle: { en: 'Ankle and foot', ar: 'الكاحل والقدم' },
      upper: { en: 'Upper limb', ar: 'الطرف العلوي' },
      paeds: { en: 'Paediatric', ar: 'الأطفال' },
      pelvis: { en: 'Pelvis', ar: 'الحوض' },
      spine: { en: 'Spine', ar: 'العمود الفقري' },
      leg: { en: 'Tibia and fibula', ar: 'الساق (الظنبوب والشظية)' },
      general: { en: 'General (tumour, nerve, other)', ar: 'عام (أورام وأعصاب وغيرها)' }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
