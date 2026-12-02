(function () {
  var A = {
    "Transition element": "عنصر انتقالي: ذرته أو أيون بيكوّنه فيه d subshell غير مكتمل.",
    "Ligand": "Ligand: أيون أو جزيء بيمنح زوج إلكترونات للأيون الفلزي المركزي.",
    "Coordination number": "عدد التناسق: عدد الروابط التناسقية بين الـ ligands والأيون المركزي.",
    "Paramagnetic": "بارامغناطيسي: فيه إلكترونات مفردة وبينجذب للمجال المغناطيسي.",
    "Diamagnetic": "دايامغناطيسي: كل إلكتروناته مزدوجة فبيتنافر مع المجال المغناطيسي.",
    "Catalyst": "عامل حفاز: مادة بتسرّع التفاعل ومش بتستهلك.",
    "Alloy": "سبيكة: خليط من فلز مع عناصر تانية زي النحاس الأصفر أو الصلب.",
    "Oxidising agent": "عامل مؤكسد: مادة بتاخد إلكترونات من مادة تانية. KMnO4 مثال.",
    "Qualitative analysis": "التحليل الكيفي: معرفة إيه الموجود في العينة.",
    "Volumetric analysis": "التحليل الحجمي: معرفة تركيز مجهول بقياس أحجام المحاليل.",
    "Titration": "المعايرة: إضافة المحلول القياسي من السحاحة لحد ما التفاعل يكتمل.",
    "Standard solution": "المحلول القياسي: محلول معلوم التركيز، وبيتحط في السحاحة.",
    "End point": "نقطة النهاية: اللحظة اللي الدليل بيغيّر فيها لونه والتفاعل بيكون اكتمل.",
    "Indicator": "الدليل: مادة بتغيّر لونها عند نقطة النهاية.",
    "Precipitate": "راسب: مادة صلبة بتتكون في المحلول.",
    "Molarity": "المولارية: عدد مولات المذاب مقسومًا على حجم المحلول باللتر.",
    "Turgor pressure": "ضغط الامتلاء: ضغط الماء داخل خلية النبات على جدارها الخلوي.",
    "Collenchyma": "كولنشيما: نسيج نباتي حي، أركانه متغلظة بالسليلوز وبدون لجنين، وبيدعم بمرونة.",
    "Sclerenchyma": "اسكلرنشيما: نسيج نباتي ميت جدرانه ملجننة، وبيدعم بصلابة.",
    "Hydrostatic skeleton": "هيكل هيدروستاتيكي: سائل تحت ضغط في تجويف الجسم، زي ما في دودة الأرض.",
    "Exoskeleton": "هيكل خارجي: غلاف صلب برا الجسم مش بيكبر، فالحيوان بيسلخه (ينسلخ).",
    "Endoskeleton": "هيكل داخلي: هيكل جوه الجسم، وفي الفقاريات من عظم وغضروف.",
    "Periosteum": "السمحاق: الغشاء اللي بيغطي العظمة، والعظمة بتتسمك وبتلتئم عنده.",
    "Osteoblast": "خلية بانية للعظم: بتبني نسيج عظمي جديد.",
    "Osteoclast": "خلية هادمة للعظم: بتهدم النسيج العظمي القديم.",
    "Ligament": "رباط: نسيج بيربط عظمة بعظمة.",
    "Tendon": "وتر: نسيج بيربط عضلة بعظمة.",
    "Hormone": "هرمون: رسول كيميائي بتصنعه غدة صماء وبيتنقل في الدم لخلايا هدف.",
    "Target cell": "خلية هدف: خلية عليها مستقبلات لهرمون معين.",
    "Endocrine gland": "غدة صماء: غدة من غير قناة وبتفرز الهرمونات في الدم.",
    "Exocrine gland": "غدة قنوية: غدة بتفرز إفرازها من خلال قناة.",
    "Auxin": "أوكسين: هرمون نباتي بيتكون في قمة الساق وبيتحكم في الاستطالة وفي الانتحاء الضوئي.",
    "Phototropism": "الانتحاء الضوئي: نمو جزء من النبات ناحية الضوء أو بعيدًا عنه.",
    "Negative feedback": "التغذية الراجعة السالبة: زيادة الهرمون في الدم بتوقف إفرازه هو نفسه.",
    "Antagonistic hormones": "هرمونات متضادة: هرمونين تأثيرهم عكس بعض، زي الإنسولين والجلوكاجون.",
    "Gigantism": "العملقة: زيادة هرمون النمو في الطفولة.",
    "Acromegaly": "تضخم الأطراف: زيادة هرمون النمو في الكبار.",
    "Simple goiter": "تضخم الغدة الدرقية البسيط: بسبب نقص اليود.",
    "Tetany": "التكزز: تقلصات عضلية مؤلمة بسبب نقص الكالسيوم في الدم.",
    "Basal metabolic rate": "معدل الأيض الأساسي: معدل استهلاك الجسم للطاقة وهو في الراحة. الثيروكسين بيرفعه."
  };
  function bi(t) { return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/[A-Za-z][A-Za-z0-9 .+()\/\-]*[A-Za-z0-9+)]|[A-Za-z]/g, function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; }); }
  function render() {
    var p = document.getElementById('fc-ar');
    if (!p || typeof CARDS === 'undefined') return;
    var ar = document.documentElement.getAttribute('lang') === 'ar';
    var flipped = document.getElementById('fc').className.indexOf('back') > -1;
    var t = CARDS[order[pos]].t;
    p.style.display = ar && flipped && A[t] ? 'block' : 'none';
    p.innerHTML = bi(A[t] || '');
  }
  function boot() {
    var fc = document.getElementById('fc'); if (!fc) return;
    var p = document.createElement('p'); p.id = 'fc-ar'; p.className = 'arnote'; p.setAttribute('dir', 'rtl'); p.style.display = 'none';
    fc.parentNode.insertBefore(p, document.getElementById('fc-n'));
    new MutationObserver(render).observe(fc, { childList: true, subtree: true, attributes: true });
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
