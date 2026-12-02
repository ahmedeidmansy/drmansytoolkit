/* Content. Every item lists its sources. Descriptions are paraphrased from the cited sources. No dosing or treatment advice. */
(function (root) {
  var PMC = function (id) { return 'https://pmc.ncbi.nlm.nih.gov/articles/' + id + '/'; };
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
      sources: [
        { t: 'Garden RS. Low-angle fixation in fractures of the femoral neck. J Bone Joint Surg Br 1961;43-B:647', u: 'https://boneandjoint.org.uk/Article/10.1302/0301-620X.43B4.647' },
        { t: 'Garden Classification of Femoral Neck Fractures. ' + CIB, u: PMC('PMC6259691') }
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
      sources: [
        { t: 'Garden Classification of Femoral Neck Fractures (history section describes Pauwels, 1935). ' + CIB, u: PMC('PMC6259691') }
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
      sources: [
        { t: 'Vancouver Classification of Postoperative Periprosthetic Femur Fractures. ' + CIB + ' 2010', u: PMC('PMC3069264') }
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
      sources: [
        { t: 'Gustilo-Anderson Classification. ' + CIB + ' (describes Gustilo and Anderson 1976 and Gustilo et al. 1984)', u: PMC('PMC3462875') }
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
      sources: [
        { t: 'Schatzker Classification of Tibial Plateau Fractures. ' + CIB, u: PMC('PMC3549155') }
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
      sources: [
        { t: 'Kellgren JH, Lawrence JS. Radiological assessment of osteo-arthrosis. Ann Rheum Dis 1957;16:494-502', u: PMC('PMC4925407') },
        { t: 'Kellgren-Lawrence Classification of Osteoarthritis. ' + CIB + ' 2016', u: PMC('PMC4925407') }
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
        ['SAD 1', 'Supination adduction, stage 1: transverse fracture of the distal fibula', 'استلقاء مع تقريب، المرحلة ١: كسر مستعرض في الشظية السفلية'],
        ['SAD 2', 'Stage 2: vertical fracture of the medial malleolus', 'المرحلة ٢: كسر رأسي في الكعب الإنسي'],
        ['PER 1', 'Pronation external rotation, stage 1: medial malleolus fracture or deltoid ligament injury', 'انبطاح مع دوران خارجي، المرحلة ١: كسر الكعب الإنسي أو إصابة الرباط الدالي'],
        ['PER 2', 'Stage 2: injury of the anterior inferior tibiofibular ligament', 'المرحلة ٢: إصابة الرباط الظنبوبي الشظوي الأمامي السفلي'],
        ['PER 3', 'Stage 3: oblique or spiral fibula fracture above the tibial plafond', 'المرحلة ٣: كسر مائل أو لولبي في الشظية فوق سقف الظنبوب'],
        ['PER 4', 'Stage 4: injury of the posterior inferior tibiofibular ligament or avulsion of the posterior malleolus', 'المرحلة ٤: إصابة الرباط الظنبوبي الشظوي الخلفي السفلي أو اقتلاع الكعب الخلفي'],
        ['PAB 1', 'Pronation abduction, stage 1: medial malleolus fracture or deltoid ligament injury', 'انبطاح مع إبعاد، المرحلة ١: كسر الكعب الإنسي أو إصابة الرباط الدالي'],
        ['PAB 2', 'Stage 2: injury of the anterior inferior tibiofibular ligament', 'المرحلة ٢: إصابة الرباط الظنبوبي الشظوي الأمامي السفلي'],
        ['PAB 3', 'Stage 3: transverse or comminuted fibula fracture above the tibial plafond', 'المرحلة ٣: كسر مستعرض أو مفتت في الشظية فوق سقف الظنبوب']
      ],
      sources: [
        { t: 'Lauge-Hansen Classification of Ankle Fractures. ' + CIB + ' 2015', u: PMC('PMC4562928') }
      ]
    },
    {
      id: 'hawkins', region: 'ankle',
      name: { en: 'Hawkins classification (talar neck fracture)', ar: 'تصنيف هوكنز (كسر عنق عظم الكاحل)' },
      note: { en: 'Higher types are linked with a higher rate of osteonecrosis. Type IV was added later by Canale and Kelly.',
              ar: 'الأنواع الأعلى ترتبط بزيادة معدل النخر العظمي. أضاف كانالي وكيلي النوع IV لاحقًا.' },
      grades: [
        ['I', 'Nondisplaced', 'غير مزاح'],
        ['II', 'Subluxation or dislocation of the subtalar joint', 'تحت خلع أو خلع في المفصل تحت الكاحلي'],
        ['III', 'Dislocation of both the tibiotalar and subtalar joints', 'خلع في المفصلين الظنبوبي الكاحلي وتحت الكاحلي معًا'],
        ['IV', 'Also dislocation of the talonavicular joint (Canale and Kelly)', 'مع خلع في المفصل الكاحلي الزورقي (كانالي وكيلي)']
      ],
      sources: [
        { t: 'Current Concepts in Talar Neck Fracture Management (Hawkins classification section)', u: PMC('PMC6105488') }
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
      sources: [
        { t: 'Sanders Classification of Intraarticular Fractures of the Calcaneus. ' + CIB, u: PMC('PMC6370083') }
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
      sources: [
        { t: 'Mason ML. Some observations on fractures of the head of the radius with a review of one hundred cases. Br J Surg 1954;42:123-132', u: PMC('PMC3348319') },
        { t: 'The Mason Classification of Radial Head Fractures. In Brief, Clin Orthop Relat Res', u: PMC('PMC3348319') }
      ]
    },
    {
      id: 'neer', region: 'upper',
      name: { en: 'Neer classification (proximal humerus fracture): definition of a fragment', ar: 'تصنيف نير (كسر العضد العلوي): تعريف القطعة' },
      note: { en: 'Only the part definition is listed here. Neer separates fracture patterns by the number of fragments, direction of displacement and involvement of the articular surface.',
              ar: 'يُذكر هنا تعريف القطعة فقط. يفرق نير بين أنماط الكسر حسب عدد القطع واتجاه الإزاحة وإصابة السطح المفصلي.' },
      grades: [
        ['Part', 'A part counts as a fragment only if displaced more than 1 cm or angulated more than 45 degrees', 'لا تُعد القطعة قطعة مستقلة إلا إذا أُزيحت أكثر من ١ سم أو زاويت أكثر من ٤٥ درجة']
      ],
      sources: [
        { t: 'Neer CS. Displaced proximal humeral fractures. I. Classification and evaluation. J Bone Joint Surg Am 1970;52:1077-1089', u: PMC('PMC3261246') },
        { t: 'Proximal humeral fractures (review; states the fragment definition)', u: PMC('PMC3261246') }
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
      sources: [
        { t: 'The Lichtman Classification for Kienbock Disease. In Brief, Clin Orthop Relat Res', u: PMC('PMC6554122') }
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
      sources: [
        { t: 'The Gartland Classification of Supracondylar Humerus Fractures. ' + CIB, u: PMC('PMC4294919') }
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
      sources: [
        { t: 'Classifications In Brief: Salter-Harris Classification of Pediatric Physeal Fractures. Clin Orthop Relat Res 2016', u: PMC('PMC5052189') }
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
      sources: [
        { t: 'Young and Burgess Classification of Pelvic Ring Injuries. ' + CIB, u: PMC('PMC4079881') }
      ]
    }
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
      pelvis: { en: 'Pelvis', ar: 'الحوض' }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
