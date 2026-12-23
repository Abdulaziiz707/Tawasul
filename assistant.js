/* © 2026 عبدالعزيز مفرح محمد عسيري — مشروع تواصل. جميع الحقوق محفوظة. */
/* مساعد تواصل: يجاوب على أسئلة الزوار من قائمة أسئلة وأجوبة جاهزة.
   يشتغل داخل المتصفح بالكامل: بدون إنترنت، وبدون مفاتيح أو تكلفة.
   لإضافة سؤال: أضف سطرًا في القائمة QA بالشكل: [السؤال، الجواب، "كلمات مفتاحية"] */
(function () {
  const QA = [
    // ---------- الفكرة ----------
    ["وش هو مشروع تواصل؟", "تواصل كاونتر ذكي في الجهات الحكومية يترجم لغة الإشارة: الأصم يأشر قدام الشاشة فتتحول إشارته إلى نص وصوت عربي للموظف، والموظف يرد بصوته فيظهر كلامه للأصم نصًا ويؤديه مترجم افتراضي بلغة الإشارة.", "فكره المشروع تعريف وش ايش ماهو"],
    ["وش المشكلة اللي يحلها المشروع؟", "الأصم إذا راجع جهة حكومية، غالبًا الموظف ما يعرف لغة الإشارة. فيضطر يكتب على ورقة، أو يجيب أحد يترجم له، أو ينتظر مترجم. والنتيجة سوء فهم وتأخير واعتماد على غيره.", "مشكله تحل حل"],
    ["مين الفئة المستهدفة؟", "الصم وضعاف السمع، والجهات الحكومية ومراكز الخدمة اللي تخدمهم: الأحوال المدنية، والجوازات، والمستشفيات، والبلديات، والبنوك.", "فئه مستهدفه مستفيد المستفيدين لمين"],
    ["ليش اخترتوا الكاونتر؟", "لأن أكثر مكان يتعب فيه الأصم هو مراجعة الجهات. الكاونتر ثابت عند الاستقبال، فيخدم كل الصم اللي يجون، والموظف ما يحتاج يتعلم لغة الإشارة.", "ليش الكاونتر اخترتوا سبب"],
    ["ليش كاونتر وليس قفاز؟", "لغة الإشارة فيها حركة اليدين ومكانها وتعابير الوجه، والكاميرا تشوفها كلها، والقفاز يشوف الأصابع بس. ومجتمع الصم انتقد القفازات السابقة لأنها ما تلتقط تفاصيل اللغة، ولأن لبسها متعب.", "قفاز بدل ليش مو القفاز"],
    ["مين الفريق؟", "فريق مشروع تواصل، وشارك فيه في هاكاثون رواد التقنية ضمن فرع الابتكارات التقنية والذكاء الاصطناعي.", "فريق مين سواه صاحب الفريق اعضاء"],
    // ---------- طريقة العمل ----------
    ["كيف يشتغل الكاونتر؟", "1) الأصم يضغط «ابدأ الإشارة» ويأشر قدام الكاميرا. 2) الإشارة تطلع للموظف مكتوبة وتُنطق. 3) الموظف يرد بصوته أو برد جاهز. 4) كلامه يظهر للأصم نصًا، ومعه مترجم افتراضي يؤدي الإشارة.", "كيف يشتغل يعمل طريقه عمل الكاونتر"],
    ["وش يحتاج الكاونتر من أجهزة؟", "تابلت حديث فيه كاميرا، وحامل كاونتر بقفل. ما يحتاج أجهزة خاصة.", "اجهزه يحتاج تابلت حامل معدات"],
    ["كيف يتعرف على الإشارة؟", "الكاميرا تلتقط 21 نقطة لكل يد باستخدام مكتبة MediaPipe، والنموذج يقارن حركة اليد بالعينات المسجلة ويطلع أقرب كلمة.", "يتعرف الاشاره mediapipe ذكاء اصطناعي نموذج"],
    ["وش هو المترجم الافتراضي؟", "لما يتكلم الموظف، يتحول كلامه إلى نص، وتظهر شخصية افتراضية تؤدي الإشارة للأصم من العينات المسجلة، بدل ما يشوف نص فقط.", "مترجم افتراضي شخصيه افاتار avatar الشخصيه"],
    ["وش هي الردود الجاهزة؟", "أزرار للموظف مثل «لحظة من فضلك» و«تفضّل استريح» و«وش تحتاج؟». يضغطها بدل ما يتكلم، وتظهر للأصم مع الإشارة إذا كانت مسجلة. وتتغير حسب طبيعة الجهة.", "ردود جاهزه سريعه ازرار الموظف"],
    ["هل يشتغل بدون إنترنت؟", "بعد أول فتح، التطبيق يحفظ ملفاته وملفات التعرف على اليد، فترجمة الإشارة تشتغل بدون نت. أما تحويل كلام الموظف إلى نص فيحتاج إنترنت حاليًا، والهدف إنه يشتغل داخل الجهاز.", "انترنت نت بدون اوفلاين offline"],
    ["هل الكاميرا ترفع صور المراجعين؟", "لا. التعرف على الإشارة يصير داخل الجهاز نفسه، ولا تُرفع أي صورة لأي خادم.", "صور خصوصيه ترفع تحفظ كاميرا تصوير"],
    ["هل يقدر يترجم جمل كاملة؟", "حاليًا يتعرف على كلمات منفردة. الجمل الكاملة وتعابير الوجه ضمن خطة التطوير.", "جمل جمله كامله"],
    ["وش يصير إذا ما فهم الإشارة؟", "إذا ما كان متأكد، يعرض أقرب 3 كلمات يختار منها الأصم، بدل ما يقول كلمة غلط.", "ما فهم خطا غلط متاكد"],
    ["وش التقنيات المستخدمة؟", "MediaPipe للتعرف على اليد، ومصنّف أقرب الجيران (k-NN)، وواجهة الكلام في المتصفح للنطق وتحويل الكلام إلى نص، وتطبيق ويب يتثبت على التابلت ويشتغل بدون نت.", "تقنيات التقنيات المستخدمه ادوات تقنيه لغه برمجه"],
    // ---------- النموذج والنتائج ----------
    ["كم كلمة يعرف؟", "حاليًا 10 كلمات: السلام عليكم، شكرًا، نعم، لا، أحتاج مساعدة، مستشفى، طبيب، دواء، ألم، ماء. ونطوّر باستمرار: كلمات أكثر، وحزم خاصة لكل جهة، وجمل كاملة.", "كم كلمه الكلمات عدد"],
    ["وش دقة النموذج؟", "في اختبار أجراه الفريق: دقة 96% على 50 محاولة (10 كلمات × 5 محاولات بترتيب عشوائي).", "دقه نسبه نتائج اختبار 96"],
    ["هل يتعرف على يد أي شخص؟", "النموذج الحالي مدرب على عينات الفريق، ويتحسن كلما سجلنا عينات من أشخاص أكثر. والخطوة الجاية تسجيل إشارات صم ومترجم سعودي.", "اي شخص يد ثانيه غيرك ناس"],
    ["هل جربتوه مع صم؟", "ليس بعد. التجربة مع جمعية للصم هي الخطوة الجاية، وبعدها تجربة ميدانية في جهة حكومية.", "جربتوه صم مستخدمين تجربه"],
    // ---------- القيمة ----------
    ["وش يميز تواصل عن غيره؟", "حوار باتجاهين، ومترجم افتراضي للأصم، وردود جاهزة للموظف، وشاشة مقسومة للطرفين، وثابت في الجهة ومتاح طول الدوام، والتعرف يصير داخل الجهاز.", "يميز تميز مميزات غيركم مختلف"],
    ["وش الحلول الموجودة وكيف تختلفون؟", "مثل قفاز SignAloud اللي يترجم الإشارة الأمريكية للإنجليزي باتجاه واحد، وتطبيق Hand Talk البرازيلي اللي يحوّل الكلام لإشارة. تواصل يجمع الاتجاهين، ومصمم ككاونتر ثابت في الجهات.", "حلول موجوده منافسين مشابهه signaloud hand talk"],
    ["هل يستبدل المترجم البشري؟", "لا. يغطي المعاملات اليومية البسيطة في أي وقت، والمترجم يبقى للحالات المعقدة.", "مترجم بشري يستبدل بديل"],
    ["وش فايدته للجهة الحكومية؟", "تخدم المراجعين الصم بدون مترجم في كل فرع، وتسرّع المعاملة، وتحسّن تجربة ذوي الإعاقة السمعية.", "فايده الجهه الحكوميه للجهات"],
    // ---------- التكلفة ----------
    ["كم تكلفة الكاونتر؟", "تقريبًا 1500 ريال للكاونتر الواحد: تابلت فيه كاميرا، وحامل بقفل، والتركيب وتدريب الموظفين. والتكلفة تقديرية.", "تكلفه كم سعر فلوس ريال الكاونتر"],
    ["كم يدفع الأصم؟", "ولا شي. الخدمة مجانية للصم وضعاف السمع.", "يدفع الاصم مجاني"],
    ["وش نموذج العمل؟", "الجهة الحكومية تدفع تكلفة الكاونتر مرة وحدة، واشتراك سنوي رمزي للتحديثات والدعم. والأصم ما يدفع شي. والجمعيات تقدر تموّل كاونترات لجهات أكثر. وهدفنا إنساني قبل كل شي.", "نموذج العمل ربح تربحون دخل ايراد بزنس جدوى اقتصاديه"],
    ["كم عدد المستفيدين؟", "حسب الهيئة العامة للإحصاء: 1.8% من سكان المملكة لديهم إعاقة (تعداد 2022)، و7% من ذوي الإعاقة الواحدة إعاقتهم سمعية (مسح 2023).", "عدد المستفيدين حجم السوق احصائيات كم اصم"],
    // ---------- الخطة ----------
    ["وش خطة التطوير؟", "1) تجربة مع جمعية للصم و50 كلمة. 2) تجربة ميدانية بكاونتر في جهة حكومية. 3) التوسع لفروع أكثر، وحزم كلمات لكل جهة، وربط مع نظام الأرقام.", "خطه خطتكم خطت تطوير مراحل مستقبل الجاي"],
    ["وين ممكن يتركب الكاونتر؟", "الأحوال المدنية، والجوازات، والمستشفيات والمراكز الصحية، والبلديات، ومراكز الخدمة، والبنوك.", "وين يتركب مكان الجهات"],
    ["وش تحتاجون عشان تكملون؟", "شراكة مع جمعية للصم ومترجم إشارة سعودي، وجهة حكومية توافق على تجربة ميدانية، ودعم بسيط للأجهزة.", "تحتاجون احتياجات دعم تمويل"],
    // ---------- استخدام التطبيق ----------
    ["وش أسوي في إعدادات الكاونتر؟", "من زر «⚙ الإعدادات» في وضع الكاونتر: اختر الجهة (الأحوال، الجوازات، المستشفى، البلدية، البنك)، وعدّل الردود الجاهزة، وتقدر تفعّل «ركّز التعرف على كلمات الجهة» عشان تصير الدقة أعلى.", "اعدادات الكاونتر الجهه ردود تعديل حزم كلمات"],
    ["كيف أطلع ملخص المحادثة؟", "في وضع الكاونتر اضغط «📝 ملخص»، وتقدر تنسخه أو تطبعه. ولما يجي مراجع جديد اضغط «👤 مراجع جديد» عشان تنمسح المحادثة.", "ملخص المحادثه طباعه نسخ مراجع جديد"],
    ["هل تحفظون بياناتي؟", "لا. الصور ما تطلع من جهازك، وما نجمع أي بيانات شخصية. التفاصيل في صفحة سياسة الخصوصية أسفل الموقع.", "بيانات خصوصيه سياسه تحفظون"],
    ["كيف أثبت التطبيق على جوالي؟", "أندرويد أو كمبيوتر: افتح الموقع في Google Chrome واضغط «📲 ثبّت التطبيق» أو من القائمة ⋮ اختر «تثبيت التطبيق». آيفون: افتحه في Safari، واضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية».", "تثبيت اثبت انزل احمل التطبيق جوالي ايفون اندرويد"],
    ["وش هو وضع الكاونتر؟", "شاشة مقسومة نصين للتابلت اللي عند الاستقبال: جهة الأصم فيها الكاميرا والمترجم الافتراضي وكلام الموظف مكتوب، وجهة الموظف فيها إشارة الأصم مكتوبة ومنطوقة، وزر الميكروفون، وردود جاهزة. وفيه زر يقلب جهة الموظف لو التابلت مسطّح.", "وضع الكاونتر الاستقبال تابلت شاشه مقسومه"],
    ["كيف أترجم إشارة؟", "اضغط «ترجمة الإشارة»، ثم «شغّل الكاميرا» أول مرة، وبعدها «ابدأ الإشارة». بعد العد التنازلي سوّ الإشارة بيدك قدام الكاميرا، والتطبيق يكتبها وينطقها.", "اترجم ترجمه اشاره كيف استخدم الكاميرا ابدا"],
    ["كيف أعلّم التطبيق إشارة جديدة؟", "تعليم الإشارات الجديدة يسويه فريق المشروع حاليًا، عشان نضمن إن كل إشارة صحيحة بلغة الإشارة السعودية ومراجَعة. ونضيف كلمات وجمل جديدة باستمرار.", "اعلم تعليم اضيف اشاره جديده كلمه جديده عينات"],
    ["ليش الميكروفون ما يشتغل؟", "تحويل الكلام إلى نص يشتغل في Google Chrome ويحتاج إنترنت. تأكد إنك سامح للميكروفون (رمز القفل بجانب الرابط)، ولا تستخدم متصفح Brave لأنه يقفل الميزة.", "الميكروفون المايك ما يشتغل يقفل مشكله صوت"],
    ["ليش الكاميرا ما تتعرف على يدي؟", "خل الإضاءة قوية ويدك واضحة داخل الإطار، وسوّ الإشارة بنفس الطريقة اللي سجلتها. وتأكد إن الكلمة من الكلمات المتاحة حاليًا (مكتوبة تحت الترجمة).", "الكاميرا ما تتعرف يدي غلط ما فهم"],
    ["كيف أشغّل الوضع الليلي؟", "اضغط زر 🌙 فوق، والتطبيق يتذكر اختيارك.", "الوضع الليلي داكن مظلم الوان"],
    ["هل المشروع مفتوح المصدر؟", "الكود متاح على GitHub، وحقوق المشروع محفوظة لفريق تواصل.", "مفتوح المصدر جيت هب github كود حقوق"]
  ];
  const SUGGEST = ["وش هو مشروع تواصل؟", "كيف يشتغل الكاونتر؟", "ليش كاونتر وليس قفاز؟", "كم تكلفة الكاونتر؟", "كيف أترجم إشارة؟", "كيف أثبت التطبيق على جوالي؟"].map(q => QA.findIndex(x => x[0] === q)).filter(i => i >= 0);
  const FALLBACK = "ما لقيت جواب دقيق لسؤالك 🙏 جرّب تسأل بطريقة ثانية، أو اختر من الأسئلة المقترحة. ويسعد الفريق يجاوبك مباشرة.";

  /* ---------- المطابقة ---------- */
  const norm = (s) => s.replace(/[؟،؛«»]/g, " ").replace(/[ً-ٰٟـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .toLowerCase().replace(/[^؀-ۿa-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const STOP = new Set("في من على عن الى الي و او ما هل وش ايش كيف ليش لماذا متى مين هو هي هذا هذي ذا اللي الذي التي يا انا انت انتم احنا نحن كم عشان عن لو تقدر ممكن ابي ابغى ابغي عندكم عندك فيه".split(" "));
  const stem = (w) => { for (const p of ["وال", "بال", "لل", "ال", "و", "ب"]) if (w.startsWith(p) && w.length - p.length >= 3) { w = w.slice(p.length); break; }
    for (const x of ["هم", "ها", "كم", "ته", "ه"]) if (w.endsWith(x) && w.length - x.length >= 2) { w = w.slice(0, -x.length); break; }
    return w; };
  const toks = (s) => norm(s).split(" ").filter(w => w && !STOP.has(w)).map(stem);
  const grams = (s) => { const t = " " + norm(s) + " ", g = new Set(); for (let i = 0; i < t.length - 2; i++) g.add(t.slice(i, i + 3)); return g; };
  const INDEX = QA.map(([q, a, k]) => ({ q, a, t: new Set(toks(q + " " + k)), g: grams(q) }));
  function answer(text) {
    const qt = toks(text), qg = grams(text);
    let best = null, bs = 0;
    for (const it of INDEX) {
      let hit = 0;
      for (const w of qt) if (it.t.has(w) || [...it.t].some(x => x.length >= 4 && (x.startsWith(w) || w.startsWith(x)))) hit++;
      const tokScore = qt.length ? hit / qt.length : 0;
      let inter = 0; for (const x of qg) if (it.g.has(x)) inter++;
      const gScore = inter / (qg.size + it.g.size - inter || 1);
      const s = tokScore * 0.7 + gScore * 0.6;
      if (s > bs) { bs = s; best = it; }
    }
    return bs >= 0.3 ? best : null;
  }

  /* ---------- الواجهة ---------- */
  const css = `
  #twA-btn{position:fixed;left:22px;bottom:22px;z-index:110;width:64px;height:64px;border-radius:50%;border:0;background:#0f766e;color:#fff;cursor:pointer;box-shadow:0 8px 24px rgba(15,118,110,.45);display:flex;align-items:center;justify-content:center;transition:.2s}
  #twA-btn:hover{transform:scale(1.07)}
  #twA-btn .dot{position:absolute;top:6px;right:6px;width:12px;height:12px;border-radius:50%;background:#fbbf24;border:2px solid #fff}
  #twA-tip{position:fixed;left:96px;bottom:36px;z-index:110;background:#fff;color:#14212b;border:1px solid #e3e7ec;border-radius:12px;padding:6px 12px;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.08)}
  #twA{position:fixed;left:22px;bottom:98px;z-index:111;width:370px;max-width:calc(100vw - 30px);height:540px;max-height:calc(100vh - 130px);background:#fff;border:1px solid #e3e7ec;border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.18);display:none;flex-direction:column;overflow:hidden;direction:rtl}
  #twA.on{display:flex}
  #twA header{background:#0f766e;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}
  #twA header b{font-size:16px}#twA header small{display:block;opacity:.85;font-size:12px}
  #twA header button{margin-right:auto;background:transparent;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}
  #twA .msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f6f7f9}
  #twA .m{max-width:86%;padding:9px 13px;border-radius:14px;font-size:14.5px;line-height:1.7;white-space:pre-line}
  #twA .m.bot{background:#fff;border:1px solid #e3e7ec;align-self:flex-start;border-bottom-right-radius:4px}
  #twA .m.me{background:#0f766e;color:#fff;align-self:flex-end;border-bottom-left-radius:4px}
  #twA .sug{display:flex;flex-wrap:wrap;gap:6px}
  #twA .sug button{border:1.5px solid #cfe9e5;background:#fff;color:#0f766e;border-radius:999px;padding:5px 11px;font:inherit;font-size:13px;cursor:pointer}
  #twA .sug button:hover{background:#e6f6f4}
  #twA form{display:flex;gap:8px;padding:10px;border-top:1px solid #e3e7ec;background:#fff}
  #twA input{flex:1;font:inherit;font-size:14px;padding:9px 12px;border:1.5px solid #e3e7ec;border-radius:12px}
  #twA form button{border:0;background:#0f766e;color:#fff;border-radius:12px;padding:0 14px;font:inherit;font-weight:600;cursor:pointer}
  #twA .typing{display:inline-flex;gap:4px}#twA .typing i{width:6px;height:6px;border-radius:50%;background:#94a3b8;animation:twA 1s infinite}
  #twA .typing i:nth-child(2){animation-delay:.15s}#twA .typing i:nth-child(3){animation-delay:.3s}
  @keyframes twA{0%,100%{opacity:.3}50%{opacity:1}}
  body.counter-on #twA-btn, body.counter-on #twA-tip, body.counter-on #twA{display:none!important}
  #twA.on{animation:twAin .22s ease-out}@keyframes twAin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
  [data-theme=dark] #twA{background:#162225;border-color:#26363a}
  [data-theme=dark] #twA .msgs{background:#0f1719}
  [data-theme=dark] #twA .m.bot{background:#1d2c30;border-color:#26363a;color:#e6efed}
  [data-theme=dark] #twA form{background:#162225;border-color:#26363a}
  [data-theme=dark] #twA input{background:#0f1719;border-color:#26363a;color:#e6efed}
  [data-theme=dark] #twA .sug button{background:#162225;border-color:#2f5a55;color:#6fd0c3}
  [data-theme=dark] #twA-tip{background:#162225;color:#e6efed;border-color:#26363a}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const icon = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.3-4.6A8 8 0 1 1 21 12z"/><circle cx="9" cy="12" r=".6" fill="#fff"/><circle cx="12.5" cy="12" r=".6" fill="#fff"/><circle cx="16" cy="12" r=".6" fill="#fff"/></svg>`;
  document.body.insertAdjacentHTML("beforeend", `
    <button id="twA-btn" aria-label="مساعد تواصل">${icon}<span class="dot"></span></button>
    <div id="twA-tip">عندك سؤال؟ اسألني 👋</div>
    <div id="twA" role="dialog" aria-label="مساعد تواصل">
      <header>${icon.replace('width="30" height="30"', 'width="26" height="26"')}<div><b>مساعد تواصل</b><small>يجاوب عن المشروع فورًا</small></div><button aria-label="إغلاق">×</button></header>
      <div class="msgs"></div>
      <form><input placeholder="اكتب سؤالك عن المشروع…" autocomplete="off"><button>إرسال</button></form>
    </div>`);
  const box = document.getElementById("twA"), msgs = box.querySelector(".msgs"), input = box.querySelector("input"), tip = document.getElementById("twA-tip");
  setTimeout(() => tip.remove(), 9000);
  function add(text, who) { const d = document.createElement("div"); d.className = "m " + who; d.textContent = text; msgs.appendChild(d); msgs.scrollTop = 1e9; return d; }
  function chips(ids) {
    const s = document.createElement("div"); s.className = "sug";
    ids.forEach(i => { const b = document.createElement("button"); b.type = "button"; b.textContent = QA[i][0]; b.onclick = () => ask(QA[i][0]); s.appendChild(b); });
    msgs.appendChild(s); msgs.scrollTop = 1e9;
  }
  function related(it) {   // أسئلة قريبة من نفس الموضوع
    const i = QA.findIndex(x => x[0] === it.q);
    return [i + 1, i + 2, i - 1].filter(j => j >= 0 && j < QA.length && j !== i).slice(0, 2);
  }
  function ask(q) {
    q = q.trim(); if (!q) return;
    add(q, "me"); input.value = "";
    const t = add("", "bot"); t.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    setTimeout(() => {
      const it = answer(q);
      t.textContent = it ? it.a : FALLBACK;
      chips(it ? related(it) : SUGGEST.slice(0, 4));
    }, 450);
  }
  let opened = false;
  function toggle(on) {
    box.classList.toggle("on", on); tip.remove?.();
    if (on && !opened) { opened = true; add("أهلًا 👋 أنا مساعد تواصل. اسألني عن طريقة استخدام التطبيق، أو عن المشروع وفكرته وتكلفته وخطته.", "bot"); chips(SUGGEST); }
    if (on) setTimeout(() => input.focus(), 50);
  }
  document.getElementById("twA-btn").onclick = () => toggle(!box.classList.contains("on"));
  window.twAssistant = { open: () => toggle(true), ask: (q) => { toggle(true); setTimeout(() => ask(q), 150); } };
  box.querySelector("header button").onclick = () => toggle(false);
  box.querySelector("form").onsubmit = (e) => { e.preventDefault(); ask(input.value); };
})();
