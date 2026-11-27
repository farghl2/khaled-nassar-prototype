/* Sample long read for the prototype. Fictional family and sample numbers, marked on screen.
   Text markers: [[n]] = source reference n. */
window.LONGREAD = {
  slug: "housing-wait-investigation",
  hue: 32,
  img: "desert-plot",
  type: "investigation",
  section: "society",
  file: "housing",
  date: "2026-11-26T08:00",
  updated: "2026-11-26T14:20",
  title: { ar: "سنوات الانتظار: رحلة طلب إسكاني من التقديم إلى المفتاح", en: "The years of waiting: one housing application, from form to front door" },
  standfirst: {
    ar: "تتبّعنا طلب أسرة كويتية واحدة عبر كل مرحلة، من يوم التقديم إلى اليوم اللي استلمت فيه المفتاح. هذا ما وجدناه عن أين يضيع الوقت فعلًا.",
    en: "We followed one Kuwaiti family's application through every stage, from the day they applied to the day they got the keys. This is what we found about where the time really goes."
  },
  series: {
    name: { ar: "سنوات الانتظار", en: "The years of waiting" },
    parts: [
      { n: 1, title: { ar: "من التقديم إلى المفتاح", en: "From form to front door" }, status: "published" },
      { n: 2, title: { ar: "البدل: كم يكلّف الانتظار؟", en: "The allowance: what does waiting cost?" }, status: "coming", date: "2026-12-03" },
      { n: 3, title: { ar: "دول جربت حلول مختلفة", en: "Countries that tried something else" }, status: "coming", date: "2026-12-10" }
    ]
  },
  inShort: {
    ar: [
      "أطول مرحلة في رحلة الطلب ليست انتظار الأرض، بل انتظار البنية التحتية بعد التخصيص.",
      "الأسرة التي تتبعناها انتظرت قرابة عشر سنوات، منها أكثر من ثلاث سنوات بعد أن عرفت موقع قسيمتها.",
      "بدل الإيجار يخفف العبء لكنه لا يغطي الإيجارات الفعلية في كثير من المناطق.",
      "التنسيق بين الجهات المسؤولة عن الكهرباء والماء والطرق هو أكبر نقطة اختناق.",
      "رأيي في الفصل الأخير: الحل يبدأ بجدول زمني علني لكل مشروع، تُحاسَب عليه الجهات."
    ],
    en: [
      "The longest stage isn't waiting for land. It's waiting for infrastructure after the plot is allocated.",
      "The family we followed waited nearly ten years, more than three of them after they knew where their plot was.",
      "The rent allowance helps, but in many areas it doesn't cover actual rents.",
      "Coordination between the bodies responsible for power, water and roads is the biggest bottleneck.",
      "My view in the final chapter: the fix starts with a public timeline for every project that agencies are held to."
    ]
  },
  chapters: [
    {
      id: "the-application",
      title: { ar: "التقديم: ورقة واحدة وبداية طويلة", en: "The application: one form and a long start" },
      blocks: [
        { p: {
          ar: "في صباح شتوي قبل عشر سنوات، وقفت أم فيصل في طابور قصير أمام مكتب الخدمة، تحمل ملفًا أزرق فيه شهادة الزواج والبطاقات المدنية وصورة من عقد الإيجار. كانت تظن، كما قالت لنا، أن أصعب ما في الأمر هو جمع الأوراق. «قلت لنفسي: خلصنا، الحين بس ننتظر». لم تكن تعرف أن كلمة «ننتظر» ستصبح جزءًا من حياة الأسرة اليومية لعقد كامل.",
          en: "On a winter morning ten years ago, Umm Faisal stood in a short queue outside the service office, holding a blue folder with her marriage certificate, civil IDs and a copy of the lease. She thought, she told us, that gathering the papers was the hard part. \"I said to myself: that's it, now we just wait.\" She didn't know that \"wait\" would become part of the family's daily life for a decade." } },
        { p: {
          ar: "في تلك الفترة كانت الأسرة تسكن شقة من ثلاث غرف في منطقة قريبة من عمل بو فيصل. الأطفال الأربعة يتقاسمون غرفتين، والصالة تتحول مساءً إلى غرفة مذاكرة. «كنا نقول: سنتين ثلاث ونطلع»، يقول بو فيصل. هذه الجملة تكررت على ألسنة كل الأسر التي قابلناها تقريبًا، وكأنها اتفاق غير مكتوب بين المنتظرين على أن الانتظار مؤقت دائمًا، حتى لو امتد لعقد.",
          en: "Back then the family lived in a three-bedroom flat near Abu Faisal's work. The four children shared two rooms, and the living room became a study every evening. \"We used to say: two or three years and we're out,\" Abu Faisal says. Almost every family we met repeated that sentence, as if waiting families had an unwritten agreement that the wait is always temporary, even when it lasts a decade." } },
        { p: {
          ar: "التقديم نفسه اليوم أسهل بكثير مما كان عليه. معظم الخطوات صارت إلكترونية، ويحصل المتقدم على رقم طلب وتاريخ يحدد موقعه في الطابور[[1]]. هذا التاريخ هو أهم رقم في حياة الأسرة الإسكانية: كل قرار لاحق، من التخصيص إلى الاستلام، يُبنى عليه.",
          en: "Applying today is much easier than it was. Most steps are online, and the applicant gets an application number and a date that sets their place in the queue[[1]]. That date is the most important number in a family's housing life: every later decision, from allocation to handover, is based on it." } },
        { p: {
          ar: "لكن السهولة في البداية تخفي حقيقة مهمة: لحظة التقديم لا تعني أن هناك أرضًا أو بيتًا ينتظرك. الطلب يدخل في قائمة واحدة طويلة، والقائمة تتحرك بسرعة ما يُجهَّز من مشاريع، لا بسرعة ما يُقدَّم من طلبات.",
          en: "But the easy start hides something important: applying doesn't mean a plot or a house is waiting for you. The application joins one long list, and the list moves at the speed projects are prepared, not the speed applications come in." } },
        { quote: { ar: "قلت لنفسي: خلصنا، الحين بس ننتظر. ما كنت أدري إن الانتظار بيصير جزء من بيتنا.", en: "I said to myself: that's it, now we just wait. I didn't know waiting would become part of our home." }, by: { ar: "أم فيصل، متقدّمة بطلب إسكاني", en: "Umm Faisal, housing applicant" } },
        { p: {
          ar: "خلال السنة الأولى، لم يتغير شيء تقريبًا. الأسرة تدفع الإيجار، وتحصل على بدل الإيجار، وتتابع الأخبار عن مشاريع جديدة. «كنا نقرأ كل إعلان عن مدينة جديدة ونحسب: هذي لنا؟». هذا الحساب، كما سنرى، كان يتجاهل أهم مرحلة في الرحلة.",
          en: "In the first year almost nothing changed. The family paid rent, received the rent allowance and followed news of new projects. \"We read every announcement about a new city and counted: is this one ours?\" That count, as we'll see, ignored the most important stage of the journey." } }
      ]
    },
    {
      id: "the-queue",
      title: { ar: "الطابور: كيف تتحرك القائمة فعلًا؟", en: "The queue: how the list really moves" },
      blocks: [
        { p: {
          ar: "يتخيل كثير من الناس الطابور الإسكاني كصف واحد يتقدم بانتظام كل شهر. الواقع مختلف: القائمة تتحرك على دفعات. عندما يصبح مشروع جاهزًا للتوزيع، تُخصَّص قسائمه لعدد من الطلبات حسب أقدميتها، ثم يتوقف التحرك حتى المشروع التالي[[2]].",
          en: "Many people picture the housing queue as a single line that moves forward every month. In reality the list moves in batches. When a project is ready for allocation, its plots go to a number of applications by seniority, and then movement stops until the next project[[2]]." } },
        { p: {
          ar: "هذا يفسر لماذا يمر بعض المتقدمين بسنوات من الصمت التام، ثم يتلقون فجأة رسالة بالتخصيص. ويفسر أيضًا لماذا تختلف تجارب الأسر التي قدّمت في السنة نفسها: موعد التخصيص يعتمد على حجم المشروع الذي صادف دورك.",
          en: "That explains why some applicants go through years of total silence, then suddenly get an allocation message. It also explains why families who applied in the same year have very different experiences: the allocation date depends on the size of the project that happens to reach your turn." } },
        { p: {
          ar: "حاولنا أن نفهم كيف تُحسب الأقدمية عمليًا، فوجدنا أن القاعدة بسيطة على الورق: الأقدم تاريخًا يُخدم أولًا. لكن التطبيق يتأثر بتفاصيل كثيرة، منها نوع الطلب، واختيارات الأسرة بين قسيمة أو بيت أو شقة، وتوزيع المشاريع بين المحافظات. أسرة اختارت نوعًا معينًا من السكن قد تنتظر أطول من أسرة قدّمت بعدها واختارت نوعًا آخر متوفرًا في مشروع جاهز.",
          en: "We tried to understand how seniority works in practice. On paper the rule is simple: the oldest date is served first. In practice many details matter, including the type of application, the family's choice between a plot, a house or a flat, and how projects are spread across governorates. A family that chose one type of housing can wait longer than a family that applied later but chose a type available in a ready project." } },
        { p: {
          ar: "في حالة أم فيصل، جاءت رسالة التخصيص بعد قرابة ست سنوات من التقديم. «فرحنا كأننا استلمنا البيت»، تقول. لكن التخصيص، كما يوضح الجدول أدناه، كان منتصف الرحلة لا نهايتها.",
          en: "For Umm Faisal, the allocation message came almost six years after applying. \"We celebrated as if we'd got the house,\" she says. But allocation, as the table below shows, was the middle of the journey, not the end." } },
        { table: {
          caption: { ar: "مراحل طلب أسرة أم فيصل (أرقام تجريبية لأغراض النموذج)", en: "Stages of Umm Faisal's application (sample numbers for the prototype)" },
          head: { ar: ["المرحلة", "من", "إلى", "المدة"], en: ["Stage", "From", "To", "Duration"] },
          rows: { ar: [["التقديم والانتظار", "2016", "2022", "6 سنوات"], ["التخصيص ومعرفة الموقع", "2022", "2022", "أشهر"], ["انتظار البنية التحتية", "2022", "2025", "3 سنوات"], ["التصميم والترخيص", "2025", "2025", "8 أشهر"], ["البناء والاستلام", "2025", "2026", "سنة تقريبًا"]],
                  en: [["Application and wait", "2016", "2022", "6 years"], ["Allocation, location known", "2022", "2022", "Months"], ["Waiting for infrastructure", "2022", "2025", "3 years"], ["Design and permits", "2025", "2025", "8 months"], ["Building and handover", "2025", "2026", "About a year"]] }
        } },
        { p: {
          ar: "اللافت في هذا الجدول أن السنوات الست الأولى، رغم طولها، ليست الأكثر إحباطًا عند الأسر التي تحدثنا معها. الإحباط الأكبر جاء بعد التخصيص، حين صار للأسرة رقم قسيمة وخريطة، لكن دون طريق أو كهرباء.",
          en: "What stands out in this table is that the first six years, long as they are, aren't what frustrated the families we spoke to most. The biggest frustration came after allocation, when the family had a plot number and a map but no road and no power." } }
      ]
    },
    {
      id: "the-infrastructure",
      title: { ar: "البنية التحتية: المرحلة اللي ما يشوفها أحد", en: "Infrastructure: the stage nobody sees" },
      blocks: [
        { p: {
          ar: "بعد التخصيص زارت الأسرة موقع القسيمة لأول مرة. «كانت صحراء»، يقول بو فيصل ضاحكًا. «حطيت حجر صغير على الأرض وقلت: هنا بيكون المجلس». مرت ثلاث سنوات قبل أن تصل الكهرباء والماء والطرق إلى ذلك الحجر.",
          en: "After allocation, the family visited the plot for the first time. \"It was desert,\" Abu Faisal says, laughing. \"I put a small stone on the ground and said: the diwaniya goes here.\" Three years passed before power, water and roads reached that stone." } },
        { p: {
          ar: "تجهيز مدينة سكنية جديدة يتطلب عمل جهات متعددة بالتوازي: الطرق، وشبكات الكهرباء والماء، والصرف الصحي، والاتصالات، والمدارس والمراكز الصحية. كل جهة لها ميزانيتها وجدولها ومناقصاتها[[3]]. وأي تأخير في واحدة منها يؤخر الجميع، لأن الأسرة لا تستطيع السكن في بيت بلا كهرباء حتى لو اكتمل الطريق.",
          en: "Preparing a new residential city needs several bodies working in parallel: roads, power and water networks, sewage, telecoms, schools and clinics. Each has its own budget, timeline and tenders[[3]]. A delay in any one delays everyone, because a family can't live in a house without power even if the road is finished." } },
        { chart: {
          title: { ar: "متوسط مدة كل مرحلة بالسنوات (أرقام تجريبية)", en: "Average duration of each stage in years (sample numbers)" },
          labels: { ar: ["انتظار التخصيص", "البنية التحتية", "التصميم والترخيص", "البناء"], en: ["Waiting for allocation", "Infrastructure", "Design and permits", "Building"] },
          values: [6, 3.2, 0.7, 1.1], unit: { ar: "سنة", en: "yrs" },
          source: { ar: "المصدر: بيانات تجريبية لأغراض النموذج", en: "Source: sample data for the prototype" }
        } },
        { p: {
          ar: "خلال إعداد هذا التحقيق حصلنا على نسخة من مراسلة بين جهتين حكوميتين تشير إلى إعادة جدولة أعمال شبكة الكهرباء في المنطقة بسبب تأخر استلام موقع محطة التحويل[[4]]. المراسلة لا تحمل أي اتهام لأحد، لكنها تُظهر كيف يمكن لتفصيل إداري صغير أن يضيف أشهرًا إلى انتظار آلاف الأسر.",
          en: "While preparing this investigation we obtained a copy of correspondence between two government bodies noting that power-network work in the area was rescheduled because the substation site was handed over late[[4]]. The letter blames no one, but it shows how a small administrative detail can add months to the wait of thousands of families." } },
        { p: {
          ar: "قارنّا جداول ثلاثة مشاريع سكنية أُعلن عنها في سنوات مختلفة، فوجدنا نمطًا متكررًا: الطرق الرئيسية تكتمل غالبًا قبل غيرها، بينما تتأخر شبكات الكهرباء الداخلية ومحطات التحويل. والسبب، كما شرح لنا أكثر من مختص، أن هذه الأعمال تحتاج مواقع محددة يجب تسليمها أولًا، وموافقات من جهات متعددة قبل أن تبدأ المناقصة نفسها.",
          en: "We compared the schedules of three housing projects announced in different years and found a repeated pattern: main roads are usually finished first, while internal power networks and substations lag behind. The reason, several specialists told us, is that this work needs specific sites to be handed over first, and approvals from several bodies before the tender itself can start." } },
        { doc: { title: { ar: "مراسلة بشأن إعادة جدولة أعمال الكهرباء (نسخة تجريبية)", en: "Letter on rescheduling power works (sample copy)" }, date: "2024-03-12", pages: 2, note: { ar: "حصلت عليها المنصة من مصدر مطّلع، وتأكدنا من صحتها مع جهة ثانية.", en: "Obtained from an informed source and verified with a second party." } } },
        { p: {
          ar: "المشكلة، كما قال لنا مهندس عمل في أحد هذه المشاريع وطلب عدم ذكر اسمه، ليست في التنفيذ نفسه بقدر ما هي في الترتيب. «كل جهة تشتغل صح على جدولها، بس الجداول ما تمشي مع بعض».",
          en: "The problem, an engineer who worked on one of these projects told us on condition of anonymity, is less the work itself than its sequencing. \"Every body does its own schedule right. The schedules just don't line up.\"" } },
        { quote: { ar: "كل جهة تشتغل صح على جدولها، بس الجداول ما تمشي مع بعض.", en: "Every body does its own schedule right. The schedules just don't line up." }, by: { ar: "مهندس في أحد المشاريع السكنية", en: "Engineer on a housing project" } }
      ]
    },
    {
      id: "the-allowance",
      title: { ar: "البدل: سنوات تُدفع من جيب الأسرة", en: "The allowance: years paid out of pocket" },
      blocks: [
        { p: {
          ar: "طوال سنوات الانتظار، تحصل الأسرة على بدل إيجار شهري[[5]]. البدل يخفف العبء، لكنه في كثير من المناطق لا يغطي الإيجار الفعلي لشقة تناسب أسرة فيها أربعة أطفال. أم فيصل تقول إن الفرق بين البدل والإيجار كان «قسط ثاني ما له نهاية».",
          en: "Throughout the wait, the family receives a monthly rent allowance[[5]]. It helps, but in many areas it doesn't cover the actual rent for a flat that suits a family with four children. Umm Faisal calls the gap between allowance and rent \"a second instalment with no end\"." } },
        { p: {
          ar: "وهنا تظهر كلفة الانتظار على الدولة أيضًا: كل سنة إضافية في الطابور هي سنة إضافية من البدل لكل أسرة منتظرة. سنعود إلى هذا الحساب بالتفصيل في الجزء الثاني من هذه السلسلة.",
          en: "This is also where the cost of waiting shows up for the state: every extra year in the queue is an extra year of allowance for every waiting family. We'll come back to this in detail in part two of this series." } },
        { p: {
          ar: "ما لا يظهر في الأرقام هو الكلفة الأخرى: أطفال يغيرون مدارسهم مع كل انتقال، وأسر تؤجل قرارات كثيرة «لين نستلم البيت». قال لنا شاب في منتصف العشرينات إنه أجّل زواجه سنتين لأنه لا يريد أن يبدأ حياته في شقة مؤقتة ثم ينتقل.",
          en: "What the numbers don't show is the other cost: children changing schools with every move, families postponing many decisions \"until we get the house\". A young man in his mid-twenties told us he postponed his wedding two years because he didn't want to start married life in a temporary flat and then move again." } }
      ]
    },
    {
      id: "the-keys",
      title: { ar: "المفتاح: بعد عشر سنوات", en: "The keys: ten years on" },
      blocks: [
        { p: {
          ar: "في الربيع الماضي، دخلت أم فيصل بيتها لأول مرة كمالكة. البيت لم يكن مكتملًا تمامًا، والحديقة كانت ترابًا، لكن المجلس كان في المكان نفسه الذي وضع فيه بو فيصل حجره الصغير. «الحجر ضاع»، تقول، «بس المكان عرفناه».",
          en: "Last spring, Umm Faisal walked into her house as its owner for the first time. It wasn't quite finished and the garden was still sand, but the diwaniya stood exactly where Abu Faisal had put his small stone. \"We lost the stone,\" she says, \"but we knew the spot.\"" } },
        { p: {
          ar: "لكن الاستلام لم يكن نهاية القصة تمامًا. الحي الجديد كان ما زال ينتظر مدرسته ومركزه الصحي، فاستمرت الأسرة شهورًا في توصيل الأطفال إلى مدارسهم القديمة في منطقة أخرى. «طلعنا من الإيجار، بس دخلنا في زحمة الطريق»، تقول أم فيصل وهي تضحك. ومع ذلك، تؤكد أن شعور الملكية غيّر كل شيء: «أول مرة أعلّق صورة على الجدار وأنا متأكدة إني ما راح أشيلها».",
          en: "Handover wasn't quite the end of the story. The new neighbourhood was still waiting for its school and clinic, so for months the family drove the children to their old schools in another area. \"We left the rent behind and joined the traffic,\" Umm Faisal says, laughing. Still, she insists ownership changed everything: \"It's the first time I've hung a picture on the wall knowing I won't have to take it down.\"" } },
        { p: {
          ar: "وتختلف قدرة الأسر على التحمل. أسرة يعمل فيها الزوجان تستطيع غالبًا أن تغطي الفرق، بينما تعيش أسرة بدخل واحد ضغطًا أكبر بكثير. إحدى الأمهات قالت لنا إنها انتقلت ثلاث مرات خلال فترة الانتظار، كل مرة إلى شقة أصغر أو أبعد، لأن الإيجار ارتفع أسرع من البدل. «كل نقلة كانت تعني مدرسة جديدة لعيالي، وجيران جدد، وبداية من الصفر».",
          en: "Families differ in how much they can absorb. A household where both spouses work can usually cover the gap, while a single-income family feels far more pressure. One mother told us she moved three times during the wait, each time to a smaller or more distant flat, because rents rose faster than the allowance. \"Every move meant a new school for my kids, new neighbours, starting from zero.\"" } },
        { p: {
          ar: "حين سألناها عن أطول فترة في الرحلة، لم تذكر السنوات الست الأولى. ذكرت السنوات الثلاث بعد التخصيص: «لما تشوف أرضك وما تقدر تبني، هذا أصعب من إنك ما تعرف وين أرضك أصلًا».",
          en: "When we asked her about the longest stretch of the journey, she didn't mention the first six years. She mentioned the three after allocation: \"When you can see your land and can't build, that's harder than not knowing where your land is at all.\"" } },
        { quote: { ar: "لما تشوف أرضك وما تقدر تبني، هذا أصعب من إنك ما تعرف وين أرضك أصلًا.", en: "When you can see your land and can't build, that's harder than not knowing where it is at all." }, by: { ar: "أم فيصل", en: "Umm Faisal" } }
      ]
    },
    {
      id: "what-would-help",
      title: { ar: "وين الحل؟ ورأيي", en: "What would help, and my take" },
      blocks: [
        { p: {
          ar: "تحدثنا مع مختصين في التخطيط العمراني ومع أسر منتظرة عن ما يمكن أن يختصر الرحلة. تكررت ثلاث أفكار: جدول زمني موحّد لكل مشروع تلتزم به كل الجهات، ونشر هذا الجدول للناس، وربط التخصيص بجاهزية البنية التحتية بدل أن يسبقها بسنوات[[6]].",
          en: "We spoke with urban planners and waiting families about what could shorten the journey. Three ideas came up again and again: one shared timeline per project that every body commits to, publishing that timeline to the public, and tying allocation to infrastructure readiness instead of running years ahead of it[[6]]." } },
        { p: {
          ar: "يرى أحد المختصين الذين تحدثنا معهم أن نشر الجدول الزمني وحده قد يغير سلوك الجهات المعنية: «لما يكون الموعد علني، يصير التأخير سؤال عام مو ملف داخلي». ويقترح آخرون أن تحصل الأسرة على تحديث دوري عن حالة مشروعها، مثل تتبع الشحنات، يوضح المرحلة الحالية والجهة المسؤولة عنها والموعد المتوقع للمرحلة التالية.",
          en: "One specialist we spoke to believes publishing the timeline alone could change how agencies behave: \"When the date is public, a delay becomes a public question, not an internal file.\" Others suggest families get regular updates on their project's status, like parcel tracking, showing the current stage, who is responsible for it and when the next stage is expected." } },
        { take: {
          ar: "رأيي: المشكلة ليست في قلة الأراضي ولا في قلة الميزانيات فقط، بل في غياب جدول واحد يُحاسَب عليه الجميع. لو عرفت كل أسرة متى تصل الكهرباء إلى قسيمتها، ومن المسؤول إذا تأخرت، لتحوّل الانتظار من مجهول مُرهق إلى خطة يمكن العيش معها. الشفافية هنا ليست ترفًا، بل جزء من الحل.",
          en: "My take: the problem isn't only a shortage of land or budget. It's the lack of one timeline everyone is held to. If every family knew when power would reach their plot, and who is responsible if it's late, the wait would turn from an exhausting unknown into a plan people can live with. Transparency here isn't a luxury. It's part of the fix."
        } },
        { p: {
          ar: "في الجزء الثاني من هذه السلسلة نحسب كلفة الانتظار بالأرقام: على الأسر وعلى الميزانية. وفي الجزء الثالث ننظر إلى دول جرّبت حلولًا مختلفة، وماذا نجح منها.",
          en: "In part two of this series we put numbers on the cost of waiting, for families and for the budget. In part three we look at countries that tried different approaches, and what worked." } }
      ]
    }
  ],
  sources: [
    { ar: "بوابة الخدمات الإلكترونية للرعاية السكنية: خطوات التقديم", en: "Housing welfare e-services portal: how to apply", url: "#" },
    { ar: "تقارير منشورة عن آلية التوزيع حسب الأقدمية", en: "Published reports on seniority-based allocation", url: "#" },
    { ar: "مقابلات مع مهندسين عملوا في مشاريع سكنية (أسماؤهم محفوظة)", en: "Interviews with engineers on housing projects (names withheld)", url: "" },
    { ar: "مراسلة رسمية بشأن إعادة جدولة أعمال الكهرباء، 12 مارس 2024 (نسخة تجريبية)", en: "Official letter on rescheduling power works, 12 March 2024 (sample copy)", url: "#" },
    { ar: "قرار بدل الإيجار المعمول به", en: "The rent allowance decision in force", url: "#" },
    { ar: "مقابلات مع مختصين في التخطيط العمراني", en: "Interviews with urban planning specialists", url: "" }
  ]
};
