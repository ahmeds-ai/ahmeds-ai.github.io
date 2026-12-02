(function () {
  var N = {
    "What a transition element is": "العنصر الانتقالي هو عنصر ذرته (أو أيون بيكوّنه) فيها d subshell غير مكتمل. الزنك Zn استثناء لأن d فيه مكتمل (3d10) في الذرة وفي الأيون.",
    "Electronic configuration": "ترتيب الإلكترونات في العناصر الانتقالية بيملا 4s الأول وبعدين 3d. الكروم Cr والنحاس Cu استثناءان: نصف أو كل 3d المكتمل أثبت.",
    "General properties": "الخواص العامة: فلزات صلبة، درجات انصهارها عالية، موصلة جيدة للحرارة والكهرباء، ومعظمها بيكوّن مركبات ملونة.",
    "Variable oxidation states": "العنصر الانتقالي له أكتر من حالة تأكسد لأن إلكترونات 4s و3d قريبة في الطاقة فيمكن فقدها بالتدريج.",
    "Colour of the ions": "ألوان الأيونات سببها وجود إلكترونات غير مزدوجة في d وانتقالها بين مستويات d. الأيون اللي d فيه فاضي أو مكتمل غالبًا بدون لون.",
    "Paramagnetic and diamagnetic": "Paramagnetic: فيه إلكترونات مفردة وبينجذب للمجال المغناطيسي. Diamagnetic: كل إلكتروناته مزدوجة وبيتنافر معه ضعيفًا.",
    "Transition metals as catalysts": "العناصر الانتقالية كثيرًا ما تعمل كعوامل حفازة (Catalysts) لأنها بتغيّر حالة التأكسد وبتكوّن مركبات وسيطة.",
    "Complex (coordination) compounds": "المركب المعقد فيه أيون فلز مركزي مرتبط بـ Ligands بروابط تناسقية. عدد الروابط حوالين الأيون هو Coordination number.",
    "Alloys of transition metals": "السبيكة (Alloy) خليط من فلزين أو أكتر، وبتكون أقوى أو أصلب أو أقل صدأ من الفلز النقي.",
    "Permanganate and dichromate": "البرمنجنات والديكرومات عوامل مؤكسدة قوية بتستخدم في المعايرة وفي الكشف.",
    "Oxidation states across the first series": "جدول حالات التأكسد في السلسلة الانتقالية الأولى، راجع الحالات الشائعة لكل عنصر.",
    "Working out an oxidation number": "طريقة حساب عدد التأكسد: مجموع أعداد التأكسد في المركب المتعادل يساوي صفرًا، وفي الأيون يساوي شحنته.",
    "Colours you have to know": "ألوان الأيونات والمركبات المطلوب حفظها. راجعها مع الجدول في كتابك.",
    "Complex ions in detail": "تفاصيل الأيونات المعقدة: الـ Ligand والأيون المركزي وعدد التناسق وشحنة المعقد.",
    "Catalysts you should be able to name": "العوامل الحفازة اللي لازم تسميها مع تفاعلاتها.",
    "Questions with model answers": "أسئلة بإجابات نموذجية. حاول تجاوب بنفسك قبل ما تقرأ الإجابة.",
    "Quick revision": "مراجعة سريعة قبل الامتحان.",
    "Dry tests": "الكشف الجاف: بنسخّن المادة الصلبة أو بنعمل اختبار اللهب للتعرّف على الشق القاعدي أو الحمضي.",
    "Dilute HCl": "الكشف باستخدام HCl المخفف على الأملاح الصلبة، وملاحظة الغاز الناتج.",
    "Conc H2SO4": "الكشف باستخدام H2SO4 المركز، وملاحظة الغاز أو البخار الناتج.",
    "Sulphate and halides": "الكشف عن الكبريتات والهاليدات (الكلوريد والبروميد واليوديد) بالراسب المميز لكل منها.",
    "Basic radicals": "الشقوق القاعدية (الكاتيونات) وطريقة الكشف عن كل منها.",
    "Titration basics": "أساسيات المعايرة (Titration): تفاعل محلول معلوم التركيز مع محلول مجهول لمعرفة تركيزه.",
    "Apparatus and steps": "الأدوات وخطوات المعايرة بالترتيب.",
    "Which indicator?": "اختيار الدليل (Indicator) المناسب حسب نوع الحمض والقاعدة.",
    "Laws and examples": "قانون المعايرة وأمثلة عليه. افتكر إن na و nb هما معاملات المعادلة الموزونة.",
    "All the acid radicals in one table": "جدول فيه كل الشقوق الحمضية مع الكشف عن كل منها.",
    "Basic radicals with NaOH and ammonia": "الكشف عن الشقوق القاعدية بإضافة NaOH ثم الأمونيا، وملاحظة لون الراسب وهل بيذوب في الزيادة.",
    "Flame colours": "ألوان اللهب المميزة لكل فلز.",
    "Four titration calculations, step by step": "أربع مسائل معايرة محلولة خطوة بخطوة.",
    "Precautions and sources of error": "الاحتياطات ومصادر الخطأ في المعايرة.",
    "Permanganate titration": "المعايرة بالبرمنجنات: البرمنجنات بتكون الدليل لنفسها لأن لونها بنفسجي.",
    "Support and movement in living organisms": "الدعامة والحركة: إزاي الكائنات الحية بتحافظ على شكلها وبتتحرك.",
    "Support in plants": "الدعامة في النبات: ضغط الامتلاء (Turgor pressure) والأنسجة الدعامية زي الكولنشيما والاسكلرنشيما.",
    "Three kinds of skeleton in animals": "ثلاثة أنواع هياكل في الحيوان: Hydrostatic و Exoskeleton و Endoskeleton.",
    "The human skeleton": "الهيكل العظمي للإنسان وأجزاؤه الأساسية.",
    "Structure of bone": "تركيب العظمة: Periosteum والعظم الإسفنجي والصلب والنخاع.",
    "Joints, ligaments and tendons": "المفاصل: Ligament بيربط عظمة بعظمة، و Tendon بيربط عضلة بعظمة.",
    "The three kinds of muscle": "ثلاثة أنواع عضلات: هيكلية وملساء وقلبية.",
    "Structure of a skeletal muscle": "تركيب العضلة الهيكلية من ألياف عضلية وليفات.",
    "How a muscle shortens: the sliding filament theory": "نظرية الخيوط المنزلقة: خيوط الأكتين بتنزلق على الميوسين فيقصر الساركومير.",
    "Energy for contraction": "الطاقة اللازمة للانقباض بتيجي من ATP.",
    "Movement in plants": "الحركة في النبات: انتحاءات (Tropisms) وحركات انتفاخية.",
    "Problems of support and movement": "مشاكل الدعامة والحركة وأمراضها.",
    "Support tissues in plants compared": "مقارنة الأنسجة الدعامية في النبات.",
    "The three skeletons side by side": "مقارنة الهياكل الثلاثة جنب بعض.",
    "How bone grows and repairs itself": "نمو العظام وإصلاحها بواسطة Osteoblast اللي بيبني و Osteoclast اللي بيهدم.",
    "Joints compared": "مقارنة أنواع المفاصل.",
    "Muscle types compared": "مقارنة أنواع العضلات.",
    "Plant movements compared": "مقارنة حركات النبات.",
    "Every hormone on one page": "كل الهرمونات في صفحة واحدة: الغدة، الوظيفة، والنقص أو الزيادة.",
    "Negative feedback, step by step": "التغذية الراجعة السالبة: لما يزيد شيء، الجسم بيعمل حاجة تقلله، والعكس.",
    "Hormones of the menstrual cycle": "هرمونات الدورة الشهرية وترتيب تأثيرها.",
    "Hormones in plants": "الهرمونات في النبات زي Auxin وتأثيرها على النمو والانتحاء."
  };
  function bi(t) { return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/[A-Za-z][A-Za-z0-9 .+()\/\-]*[A-Za-z0-9+)]|[A-Za-z]/g, function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; }); }
  function lang() { return document.documentElement.getAttribute('lang') === 'ar'; }
  function apply() {
    var old = document.querySelectorAll('.arnote');
    for (var i = 0; i < old.length; i++) old[i].remove();
    if (!lang()) return;
    var hs = document.querySelectorAll('main h2');
    for (var j = 0; j < hs.length; j++) {
      var key = hs[j].getAttribute('data-en') || hs[j].textContent.trim();
      var t = N[key];
      if (!t) continue;
      var p = document.createElement('p');
      p.className = 'arnote'; p.setAttribute('dir', 'rtl'); p.setAttribute('data-noi18n', '1');
      p.innerHTML = bi(t);
      hs[j].insertAdjacentElement('afterend', p);
    }
  }
  var busy = false;
  new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { apply(); busy = false; }, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
