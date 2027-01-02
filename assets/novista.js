
  /* Each image is embedded once (data-asset); repeats (data-copy) reuse it. */
  (function(){
    var srcs = {};
    var primaries = document.querySelectorAll("img[data-asset]");
    for (var i = 0; i < primaries.length; i++) srcs[primaries[i].getAttribute("data-asset")] = primaries[i].getAttribute("src");
    var copies = document.querySelectorAll("img[data-copy]");
    for (var j = 0; j < copies.length; j++) {
      var s = srcs[copies[j].getAttribute("data-copy")];
      if (s) copies[j].setAttribute("src", s);
    }
  })();


(function(){
  "use strict";
  var I18N = {
    ar: {
      nav_home:"الرئيسية", nav_about:"عن الاستوديو", nav_apps:"تطبيقاتنا", nav_youtube:"يوتيوب", nav_contact:"التواصل",
      yt_tag:"قناتنا على يوتيوب", yt_title:"اسمعنا على YouTube",
      yt_sub:"قناة NoVista للموسيقى والأغاني فقط.",
      yt_desc:"🎵 NoVista – رحلتك لعالم الموسيقى! أحدث الأغاني العربية والعالمية وإيقاعات تبقى في الذاكرة.",
      yt_tag1:"أغاني عربية", yt_tag2:"أغاني رومانسية", yt_tag3:"أغاني خليجية", yt_tag4:"موسيقى عالمية",
      yt_subscribe:"اشترك في القناة", yt_visit_btn:"زيارة القناة",
      yt_visit:"زيارة قناة نوفيستا على يوتيوب",
      yt_avatar_alt:"شعار قناة NOVISTA على يوتيوب",
      hero_title:'تعرّف على <span class="hl">نوفيستا</span> وتطبيقاتها',
      hero_lead:"صفحة تعريفية باستوديو نوفيستا المستقل وبما ينشره من تطبيقات وألعاب وأدوات رقمية، من «فطين» و«ملف القضية» و«لمسة» و«رواتي» إلى ما هو قادم.",
      hero_cta1:"استكشف تطبيقاتنا", hero_cta2:"برومات جاهزة للنسخ",
      chip_apps:"تطبيقات", chip_games:"ألعاب", chip_tools:"أدوات",
      about_tag:"عن الاستوديو", about_title:"استوديو صغير، طموح كبير",
      about_sub:"كل منتج يخرج من نوفيستا يبدأ من سؤال واحد: هل سيستمتع المستخدم فعلًا؟",
      about_p1:'<strong>NOVISTA App Studio</strong> استوديو تطوير مستقل أسّسه المطوّر <strong>HMD</strong>، يركّز على بناء تطبيقات وألعاب موبايل خفيفة وممتعة، بتجربة استخدام مدروسة من أول لمسة.',
      about_p2:"نؤمن أن التطبيق الجيّد لا يحتاج تعقيدًا: واجهة واضحة، أداء سريع، ومحتوى يتجدّد باستمرار. لذلك نطوّر منتجاتنا على مراحل، نستمع لملاحظات المستخدمين، ونحسّنها تحديثًا بعد تحديث.",
      founder_name:"HMD", founder_role:"المؤسس والمطوّر — NOVISTA App Studio",
      pillar1_t:"تطبيقات", pillar1_p:"تطبيقات من تطوير الاستوديو بواجهات عربية وإنجليزية، سريعة وسهلة من أول استخدام.",
      pillar2_t:"ألعاب", pillar2_p:"ألعاب ذكاء وتحديات يومية تحفّز العقل وتكافئ الاستمرارية بالنقاط والمستويات.",
      pillar3_t:"أدوات", pillar3_p:"أدوات رقمية بسيطة من صنع الاستوديو، كل أداة تحل مشكلة واحدة بإتقان دون تعقيد زائد.",
      apps_tag:"تطبيقاتنا", apps_title:"أعمالنا",
      apps_sub:"منتجات نبنيها بشغف، ونطوّرها باستمرار بناءً على تجربة المستخدمين.",
      fatin_name:"فطين — FATIN", fatin_cat:"ألغاز • مسابقات • تحديات",
      coming_soon:"قريبًا على Google Play",
      fatin_desc:"لعبة ذكاء عربية تتحدى عقلك كل يوم: أسئلة متنوعة في تصنيفات متعددة، تحدٍّ يومي جديد، ونقاط ومكافآت تحفّزك على الاستمرار والتقدّم في المستويات.",
      fatin_f1:"عدة تصنيفات من الأسئلة", fatin_f2:"تحدٍّ يومي متجدد",
      fatin_f3:"نقاط ومستويات ومكافآت", fatin_f4:"تلميحات وحذف إجابات",
      play_small:"قريبًا على",
      fatin_cover_alt:"فطين — تحدَّ ذكاءك كل يوم", fatin_icon_alt:"أيقونة تطبيق فطين",
      case_name:"ملف القضية | CASE FILE", case_cat:"تحقيق • غموض • قصص تفاعلية",
      case_desc:"تحقيق سينمائي تفاعلي بالعربية: فتّش مسرح الجريمة، استجوب المشتبه بهم بأصواتهم، اربط الأدلة بخيوط حمراء، واكشف الحقيقة.",
      case_f1:"٥ قضايا مجانية كاملة", case_f2:"تعليق صوتي عربي لكل شخصية",
      case_f3:"لوحة تحقيق بخيوط حمراء", case_f4:"القضايا المجانية تعمل دون إنترنت",
      case_cover_alt:"ملف القضية — سري للغاية", case_icon_alt:"أيقونة تطبيق ملف القضية",
      lamsa_name:"لمسة | LAMSA", lamsa_cat:"أدوات • تنظيف • حماية",
      lamsa_badge:"قريباً على Google Play",
      lamsa_desc:"أدوات ذكية لتنظيف هاتفك وفحص جهازه وإدارة ملفاته، كلها بلمسة واحدة وبدون خوادم خارجية.",
      lamsa_f1:"تنظيف وتحسين", lamsa_f2:"فحص الأداء",
      lamsa_f3:"حماية وأمان", lamsa_f4:"معلومات الجهاز",
      lamsa_cover_alt:"لمسة LAMSA — أدوات ذكية لعناية شاملة بهاتفك", lamsa_icon_alt:"أيقونة تطبيق لمسة",
      rowati_name:"رواتي | ROWATI", rowati_cat:"حكايات صوتية • قصص أصلية • أطفال وعائلة",
      rowati_desc:"حكايات صوتية عربية أصلية مكتوبة خصيصًا للتطبيق: ٣٥ قصة بصوت حقيقي في ٧ تصنيفات منها «رواتي كيدز» للأطفال، وكلها داخل التطبيق وتعمل دون إنترنت.",
      rowati_f1:"٣٥ قصة أصلية بصوت حقيقي", rowati_f2:"٧ تصنيفات منها رواتي كيدز",
      rowati_f3:"يعمل دون إنترنت بالكامل", rowati_f4:"مشغل خلفي ومؤقت نوم",
      contact_tag:"التواصل", contact_title:"بخصوص تطبيقاتنا",
      contact_sub:"لأي استفسار أو ملاحظة حول تطبيقات نوفيستا، املأ النموذج التالي أو راسلنا على البريد.",
      mail_title:"البريد الإلكتروني", mail_sub:"بريد التواصل الرسمي للاستوديو:",
      copy:"نسخ البريد", copied:"تم النسخ ✓",
      privacy_title:"سياسة الخصوصية",
      privacy_sub:"خصوصيتك مهمة. اطّلع على كيفية تعامل تطبيقاتنا مع بياناتك.",
      privacy_fatin_link:"سياسة خصوصية فطين",
      privacy_case_link:"سياسة خصوصية ملف القضية",
      privacy_lamsa_link:"سياسة خصوصية لمسة", privacy_rowati_link:"سياسة خصوصية رواتي",
      priv_tag:"سياسة الخصوصية", priv_title:"سياسة خصوصية فطين — FATIN",
      priv_sub:"النص الكامل لسياسة خصوصية تطبيق فطين، بالعربية أو الإنجليزية حسب لغة الصفحة.",
      priv_case_title:"سياسة خصوصية ملف القضية | CASE FILE",
      priv_case_sub:"النص الكامل لسياسة خصوصية تطبيق ملف القضية، بالعربية أو الإنجليزية حسب لغة الصفحة.",
      priv_lamsa_title:"سياسة خصوصية لمسة | LAMSA",
      priv_lamsa_sub:"النص الكامل لسياسة خصوصية تطبيق لمسة، بالعربية أو الإنجليزية حسب لغة الصفحة.",
      priv_rowati_title:"سياسة خصوصية رواتي | ROWATI",
      priv_rowati_sub:"النص الكامل لسياسة خصوصية تطبيق رواتي، بالعربية أو الإنجليزية حسب لغة الصفحة.",
      priv_direct:"الرابط المباشر لهذه الصفحة:",
      back_home:"العودة إلى الصفحة الرئيسية",
      rights:"© "+Math.max(2027,new Date().getFullYear())+" NOVISTA App Studio — جميع الحقوق محفوظة",
      foot_mail:"البريد:",
      nav_prompts:"البرومات", chip_prompts:"برومات جاهزة",
      prompts_tag:"برومات جاهزة", prompts_title:"برومات ذكاء اصطناعي جاهزة للنسخ",
      prompts_sub:"مكتبة برومات أصلية من نوفيستا للصور والأنمي والمنتجات والشعارات والخلفيات والفيديو. انسخ البرومت بضغطة واحدة والصقه في أداة توليد الصور أو الفيديو المفضلة لديك، وعدّله بما يناسب ذوقك.",
      prompts_featured_title:"أحدث البرومتات",
      prompts_featured_sub:"أحدث أربعة برومات أضفناها للمكتبة — انسخ أي برومت بضغطة واحدة، وتصفّح المكتبة كاملة في صفحة البرومات.",
      view_all_prompts:"عرض كل البرومات",
      prompts_count_note:"٨٢ برومتًا في ٦ تصنيفات: صور شخصية، أنمي، منتجات، شعارات، خلفيات وفيديو",
      filter_aria:"تصفية البرومتات حسب التصنيف",
      copy_prompt:"نسخ البرومت", copied_prompt:"تم النسخ ✓",
      show_prompt:"عرض البرومت", hide_prompt:"إخفاء البرومت",
      usage_label:"نصيحة:",
      promo_head:"من الاستوديو نفسه — جرّب تطبيقاتنا",
      promo_fatin:"لعبة ذكاء وتحدٍّ يومي — قريبًا على Google Play",
      promo_lamsa:"أدوات ذكية لهاتفك بلمسة واحدة — قريبًا على Google Play",
      privacy_website_link:"سياسة خصوصية الموقع",
      priv_web_title:"سياسة خصوصية موقع NOVISTA",
      priv_web_sub:"كيف يتعامل موقع b7oob.com نفسه مع بيانات الزوار، بالعربية أو الإنجليزية حسب لغة الصفحة.",
      terms_link:"شروط الاستخدام",
      terms_title:"شروط استخدام موقع NOVISTA",
      terms_sub:"شروط استخدام موقع b7oob.com ومكتبة البرومات، بالعربية أو الإنجليزية حسب لغة الصفحة.",
      title:"NOVISTA نوفيستا | تطبيقات أندرويد وبرومات ذكاء اصطناعي جاهزة — AI Prompts"
    },
    en: {
      nav_home:"Home", nav_about:"About", nav_apps:"Our Apps", nav_youtube:"YouTube", nav_contact:"Contact",
      yt_tag:"Our YouTube channel", yt_title:"Listen on YouTube",
      yt_sub:"The NoVista channel is for music and songs only.",
      yt_desc:"🎵 NoVista – your journey into the world of music! The latest Arabic and international songs, with rhythms that stay with you.",
      yt_tag1:"Arabic songs", yt_tag2:"Romantic songs", yt_tag3:"Gulf songs", yt_tag4:"World music",
      yt_subscribe:"Subscribe", yt_visit_btn:"Visit channel",
      yt_visit:"Visit the NOVISTA YouTube channel",
      yt_avatar_alt:"NOVISTA YouTube channel logo",
      hero_title:'Meet <span class="hl">NOVISTA</span> and its apps',
      hero_lead:"An introduction to NOVISTA, an independent studio, and the apps, games, and digital tools it publishes — from FATIN, CASE FILE, LAMSA and ROWATI to what's next.",
      hero_cta1:"Explore our apps", hero_cta2:"Ready-to-copy prompts",
      chip_apps:"Apps", chip_games:"Games", chip_tools:"Tools",
      about_tag:"About the studio", about_title:"A small studio with big ambition",
      about_sub:"Every NOVISTA product starts with one question: will people genuinely enjoy using it?",
      about_p1:'<strong>NOVISTA App Studio</strong> is an independent development studio founded by developer <strong>HMD</strong>, focused on light, enjoyable mobile apps and games with a thoughtful experience from the first tap.',
      about_p2:"We believe a great app needs no complexity: a clear interface, fast performance, and content that keeps renewing. So we build in stages, listen to our users, and improve with every update.",
      founder_name:"HMD", founder_role:"Founder & Developer — NOVISTA App Studio",
      pillar1_t:"Apps", pillar1_p:"Apps developed by the studio with Arabic and English interfaces — fast and easy from the first use.",
      pillar2_t:"Games", pillar2_p:"Brain games and daily challenges that sharpen the mind and reward consistency with points and levels.",
      pillar3_t:"Tools", pillar3_p:"Simple digital tools made by the studio, each solving one problem really well with no extra complexity.",
      apps_tag:"Our apps", apps_title:"Our work",
      apps_sub:"Products we build with passion and keep improving based on real user experience.",
      fatin_name:"FATIN", fatin_cat:"Puzzles • Quizzes • Challenges",
      coming_soon:"Coming soon to Google Play",
      fatin_desc:"An Arabic brain game that challenges your mind every day: varied questions across multiple categories, a fresh daily challenge, and points and rewards that keep you progressing through the levels.",
      fatin_f1:"multiple question categories", fatin_f2:"A new daily challenge",
      fatin_f3:"Points, levels & rewards", fatin_f4:"Hints & remove-two-answers",
      play_small:"Coming soon to",
      fatin_cover_alt:"FATIN — Challenge your mind every day", fatin_icon_alt:"FATIN app icon",
      case_name:"CASE FILE", case_cat:"Investigation • Mystery • Interactive stories",
      case_desc:"A cinematic interactive investigation in Arabic: search the crime scene, interrogate suspects in their own voices, connect the evidence with red strings, and uncover the truth.",
      case_f1:"5 complete free cases", case_f2:"Arabic voice acting for every character",
      case_f3:"Investigation board with red strings", case_f4:"Free cases work offline",
      case_cover_alt:"CASE FILE — Top secret", case_icon_alt:"CASE FILE app icon",
      lamsa_name:"LAMSA", lamsa_cat:"Tools • Cleaning • Protection",
      lamsa_badge:"Coming soon on Google Play",
      lamsa_desc:"Smart tools to clean your phone, check your device, and manage your files — all in one touch, with no external servers.",
      lamsa_f1:"Cleaning & optimization", lamsa_f2:"Performance check",
      lamsa_f3:"Protection & security", lamsa_f4:"Device info",
      lamsa_cover_alt:"LAMSA — smart tools for complete care of your phone", lamsa_icon_alt:"LAMSA app icon",
      rowati_name:"ROWATI", rowati_cat:"Audio stories • Original tales • Kids & family",
      rowati_desc:"Original Arabic audio stories written specially for the app: 35 stories with real narration across 7 categories, including ROWATI Kids, all inside the app and working offline.",
      rowati_f1:"35 original narrated stories", rowati_f2:"7 categories incl. ROWATI Kids",
      rowati_f3:"Works fully offline", rowati_f4:"Background player & sleep timer",
      contact_tag:"Contact", contact_title:"About our apps",
      contact_sub:"For any question or feedback about NOVISTA apps, fill in the form below or email us.",
      mail_title:"Email", mail_sub:"The studio's official contact email:",
      copy:"Copy email", copied:"Copied ✓",
      privacy_title:"Privacy Policy",
      privacy_sub:"Your privacy matters. See how our apps handle your data.",
      privacy_fatin_link:"FATIN Privacy Policy",
      privacy_case_link:"CASE FILE Privacy Policy",
      privacy_lamsa_link:"LAMSA Privacy Policy", privacy_rowati_link:"ROWATI Privacy Policy",
      priv_tag:"Privacy Policy", priv_title:"FATIN Privacy Policy",
      priv_sub:"The full text of the FATIN app privacy policy, in Arabic or English depending on the page language.",
      priv_case_title:"CASE FILE Privacy Policy",
      priv_case_sub:"The full text of the CASE FILE app privacy policy, in Arabic or English depending on the page language.",
      priv_lamsa_title:"LAMSA Privacy Policy",
      priv_lamsa_sub:"The full text of the LAMSA app privacy policy, in Arabic or English depending on the page language.",
      priv_rowati_title:"ROWATI Privacy Policy",
      priv_rowati_sub:"The full text of the ROWATI app privacy policy, in Arabic or English depending on the page language.",
      priv_direct:"Direct link to this page:",
      back_home:"Back to homepage",
      rights:"© "+Math.max(2027,new Date().getFullYear())+" NOVISTA App Studio — All rights reserved",
      foot_mail:"Email:",
      nav_prompts:"AI Prompts", chip_prompts:"AI Prompts",
      prompts_tag:"AI Prompts", prompts_title:"Ready-to-copy AI prompts",
      prompts_sub:"An original NOVISTA prompt library for portraits, anime, products, logos, wallpapers and video. Copy any prompt in one tap, paste it into your favorite image or video generator, and tweak it to your taste.",
      prompts_featured_title:"Latest AI prompts",
      prompts_featured_sub:"The four newest prompts added to the library — copy any prompt in one tap, and browse the full library on the prompts page.",
      view_all_prompts:"View all prompts",
      prompts_count_note:"72 prompts across 6 categories: portraits, anime, products, logos, wallpapers and video",
      filter_aria:"Filter prompts by category",
      copy_prompt:"Copy prompt", copied_prompt:"Copied ✓",
      show_prompt:"Show prompt", hide_prompt:"Hide prompt",
      usage_label:"Tip:",
      promo_head:"From the same studio — try our apps",
      promo_fatin:"A brain game with a daily challenge — coming soon to Google Play",
      promo_lamsa:"Smart tools for your phone in one touch — coming soon to Google Play",
      privacy_website_link:"Website Privacy Policy",
      priv_web_title:"NOVISTA Website Privacy Policy",
      priv_web_sub:"How the b7oob.com website itself handles visitor data, in Arabic or English depending on the page language.",
      terms_link:"Terms of Use",
      terms_title:"NOVISTA Website Terms of Use",
      terms_sub:"Terms for using the b7oob.com website and its prompt library, in Arabic or English depending on the page language.",
      title:"NOVISTA App Studio | Android Apps & Ready AI Prompts"
    }
  };

  var lang = "ar"; /* Arabic is the default */
  var btnAr = document.getElementById("btn-ar");
  var btnEn = document.getElementById("btn-en");

  /* Standalone page views: each hash shows only that page. */
  var VIEWS = ["privacy-fatin","privacy-case-file","privacy-lamsa","privacy-rowati","privacy-website","terms","prompts","app-fatin","app-lamsa","app-case-file","app-rowati","about","contact","tools","guides","daily-question","ai-shortcuts","wallpapers","ai-tools","videos","ringtones","ai-skills"];
  function isViewHash(h){ return VIEWS.indexOf(h.slice(1)) > -1; }
  var VIEW_META = {
    home:{ar:{t:"NOVISTA نوفيستا | تطبيقات أندرويد وبرومات ذكاء اصطناعي جاهزة — AI Prompts",
      d:"NOVISTA نوفيستا — استوديو تطبيقات أندرويد مستقل من HMD: فطين FATIN لعبة الذكاء والتحدي اليومي، ملف القضية CASE FILE، ولمسة LAMSA أدوات الهاتف الذكية، ورواتي ROWATI حكايات صوتية أصلية، مع مكتبة برومات ذكاء اصطناعي جاهزة للنسخ."},
      en:{t:"NOVISTA App Studio | Android Apps & Ready AI Prompts",
      d:"NOVISTA App Studio by HMD: FATIN brain game, CASE FILE investigation game, LAMSA smart phone tools and ROWATI audio stories, plus a library of ready-to-copy AI prompts for images and video."}},
    "app-fatin":{ar:{t:"فطين FATIN | لعبة ذكاء وتحدٍّ يومي — NOVISTA",
      d:"صفحة لعبة فطين FATIN من نوفيستا: عدة تصنيفات من ألغاز الذكاء والمنطق إلى تحدي السرعة، تحدٍّ يومي، نقاط ومستويات ووسائل مساعدة، بالعربية والإنجليزية. في الاختبار المغلق وقريبًا على Google Play."},
      en:{t:"FATIN | Brain Game and Daily Challenge — NOVISTA",
      d:"The FATIN game page from NOVISTA: multiple categories from logic puzzles to the speed challenge, a daily challenge, points, levels and lifelines, in Arabic and English. In closed testing, coming soon to Google Play."}},
    "app-lamsa":{ar:{t:"لمسة LAMSA | كل أدوات هاتفك بلمسة واحدة — NOVISTA",
      d:"صفحة تطبيق لمسة LAMSA من نوفيستا: تنظيف ذكي دون حذف تلقائي، فحص أمان محلي، مساعد ذكي، وأدوات جهاز وصور وملفات تعمل محليًا بلا خوادم خارجية. قيد التجهيز والاختبار وقريبًا على Google Play."},
      en:{t:"LAMSA | All Your Phone Tools in One Touch — NOVISTA",
      d:"The LAMSA app page from NOVISTA: smart cleaning with no automatic deletion, a local safety scan, a smart assistant, and device, photo and file tools that work locally with no external servers. In preparation and testing, coming soon to Google Play."}},
    "app-case-file":{ar:{t:"ملف القضية CASE FILE | تحقيق سينمائي تفاعلي — NOVISTA",
      d:"صفحة لعبة ملف القضية CASE FILE من نوفيستا: ٨ قضايا أصلية، ٥ مجانية كاملة، استجوابات بصوت كل شخصية، لوحة خيوط حمراء وخط زمني. قيد الاختبار وقريبًا على Google Play."},
      en:{t:"CASE FILE | Interactive Cinematic Investigation — NOVISTA",
      d:"The CASE FILE game page from NOVISTA: 8 original cases with 5 complete free cases, interrogations in each character voice, a red-thread evidence board and a timeline. In testing, coming soon to Google Play."}},
    "app-rowati":{ar:{t:"رواتي ROWATI | حكايات صوتية أصلية — NOVISTA",
      d:"صفحة تطبيق رواتي ROWATI من نوفيستا: ٣٥ حكاية صوتية عربية أصلية بصوت حقيقي في ٧ تصنيفات منها رواتي كيدز، نحو ٢٧٤ دقيقة استماع دون إنترنت. قيد التجهيز والاختبار وقريبًا على Google Play."},
      en:{t:"ROWATI | Original Audio Stories — NOVISTA",
      d:"The ROWATI app page from NOVISTA: 35 original Arabic audio stories with real narration across 7 categories including ROWATI Kids, about 274 minutes of offline listening. In preparation and testing, coming soon to Google Play."}},
    about:{ar:{t:"عن نوفيستا | NOVISTA App Studio",
      d:"عن استوديو نوفيستا المستقل والمؤسس HMD: تطبيقات وألعاب وأدوات أندرويد بالعربية والإنجليزية — فطين ولمسة وملف القضية ورواتي — ورؤية الاستوديو."},
      en:{t:"About NOVISTA App Studio",
      d:"About the independent NOVISTA studio and founder HMD: Android apps, games and tools in Arabic and English — FATIN, LAMSA, CASE FILE and ROWATI — and the studio vision."}},
    contact:{ar:{t:"تواصل مع نوفيستا | NOVISTA App Studio",
      d:"تواصل مع استوديو نوفيستا عبر البريد info@b7oob.com بخصوص فطين ولمسة وملف القضية ورواتي والبرومات، مع روابط صفحات الموقع وسياسات الخصوصية."},
      en:{t:"Contact NOVISTA App Studio",
      d:"Contact NOVISTA App Studio by email at info@b7oob.com about FATIN, LAMSA, CASE FILE, ROWATI and the AI prompts, with links to site pages and privacy policies."}},
    prompts:{ar:{t:"برومات ذكاء اصطناعي جاهزة للنسخ | NOVISTA",
      d:"مكتبة برومات ذكاء اصطناعي أصلية من نوفيستا: ٨٢ برومتًا جاهزًا للنسخ للصور الشخصية والأنمي والمنتجات والشعارات والخلفيات والفيديو."},
      en:{t:"Ready-to-copy AI Prompts | NOVISTA",
      d:"An original NOVISTA AI prompt library: 82 ready-to-copy prompts for portraits, anime, products, logos, wallpapers and video."}},
    "ai-shortcuts":{ar:{t:"اختصارات الذكاء الاصطناعي | أوامر سلاش جاهزة للنسخ — NOVISTA",
      d:"٧٠ اختصار ذكاء اصطناعي جاهزًا للنسخ مع صورة لكل اختصار: أوامر Midjourney مثل /imagine و/describe و/blend ومعاملات الأسلوب والشخصية، وتعديل الصور بالكلمات في ChatGPT، بالعربية والإنجليزية."},
      en:{t:"AI Shortcuts | Ready-to-copy Slash Commands — NOVISTA",
      d:"70 ready-to-copy AI shortcuts, each with an example image: Midjourney commands like /imagine, /describe and /blend, style and character parameters, and editing images with words in ChatGPT, in Arabic and English."}},
    "ai-tools":{ar:{t:"أدوات ذكاء اصطناعي مجانية | ٧٠ أداة بروابطها الرسمية — NOVISTA",
      d:"٧٠ أداة ذكاء اصطناعي حقيقية ومجانية أو بخطة مجانية محدودة: صور وفيديو وصوت وكتابة ودراسة وعمل، مع الروابط الرسمية وحدود المجاني من كل أداة، بالعربية والإنجليزية."},
      en:{t:"Free AI Tools | 70 Tools with Official Links — NOVISTA",
      d:"70 real AI tools that are free or have a limited free plan: images, video, audio, writing, study and work, with official links and honest free limits, in Arabic and English."}},
    wallpapers:{ar:{t:"خلفيات جوال أصلية للتحميل | NOVISTA",
      d:"٧٠ خلفية جوال عمودية أصلية من نوفيستا بجودة عالية للتحميل: طبيعة وفضاء وتجريدي ومدن، مع معاينة وتصنيفات، بالعربية والإنجليزية."},
      en:{t:"Original Phone Wallpapers to Download | NOVISTA",
      d:"60 original high-quality vertical phone wallpapers from NOVISTA to download: nature, space, abstract and cities, with previews and categories, in Arabic and English."}},
    videos:{ar:{t:"فيديوهات NOVISTA على يوتيوب | أغاني وموسيقى — NOVISTA",
      d:"كل فيديوهات قناة NOVISTA على يوتيوب للموسيقى والأغاني العربية والعالمية، الأحدث أولًا، وتعمل داخل الصفحة."},
      en:{t:"NOVISTA Videos on YouTube | Music and Songs — NOVISTA",
      d:"All videos from the NOVISTA YouTube channel for Arabic and world music and songs, newest first, playable right on the page."}},
    ringtones:{ar:{t:"نغمات وأصوات أصلية للتحميل | NOVISTA",
      d:"٥٠ نغمة وصوتًا أصليًا قصيرًا من نوفيستا للاستماع والتحميل بصيغة MP3: لحنية وهادئة وتنبيهات وطبيعة ومرحة، بالعربية والإنجليزية."},
      en:{t:"Original Ringtones & Sounds to Download | NOVISTA",
      d:"50 original short ringtones and sounds from NOVISTA to listen to and download as MP3: melodies, calm tones, alerts, nature and fun, in Arabic and English."}},
    "privacy-fatin":{ar:{t:"سياسة خصوصية فطين — FATIN | NOVISTA",d:"النص الكامل لسياسة خصوصية تطبيق فطين FATIN من نوفيستا: البيانات والإعلانات والمشتريات والتواصل."},
      en:{t:"FATIN Privacy Policy | NOVISTA",d:"The full FATIN app privacy policy from NOVISTA: data, advertising, purchases and contact."}},
    "privacy-case-file":{ar:{t:"سياسة خصوصية ملف القضية | CASE FILE | NOVISTA",d:"النص الكامل لسياسة خصوصية تطبيق ملف القضية CASE FILE: الحفظ المحلي والإعلانات والمشتريات وحذف البيانات."},
      en:{t:"CASE FILE Privacy Policy | NOVISTA",d:"The full CASE FILE app privacy policy: local saving, advertising, purchases and deleting your data."}},
    "privacy-lamsa":{ar:{t:"سياسة خصوصية لمسة | LAMSA | NOVISTA",d:"النص الكامل لسياسة خصوصية تطبيق لمسة LAMSA: المعالجة المحلية والصلاحيات والإعلانات والمشتريات."},
      en:{t:"LAMSA Privacy Policy | NOVISTA",d:"The full LAMSA app privacy policy: local processing, permissions, advertising and purchases."}},
    "privacy-rowati":{ar:{t:"سياسة خصوصية رواتي | ROWATI | NOVISTA",d:"النص الكامل لسياسة خصوصية تطبيق رواتي ROWATI: الحفظ المحلي دون خوادم خارجية والتواصل."},
      en:{t:"ROWATI Privacy Policy | NOVISTA",d:"The full ROWATI app privacy policy: local storage with no external servers, and contact."}},
    "privacy-website":{ar:{t:"سياسة خصوصية موقع NOVISTA | b7oob.com",d:"كيف يتعامل موقع b7oob.com مع بيانات الزوار: لا حسابات، ونموذج تواصل يصل لبريد المطوّر، وإعلانات Google AdSense، والروابط الخارجية."},
      en:{t:"NOVISTA Website Privacy Policy | b7oob.com",d:"How b7oob.com handles visitor data: no accounts or forms, Google AdSense advertising, and external links."}},
    terms:{ar:{t:"شروط استخدام موقع NOVISTA | b7oob.com",d:"شروط استخدام موقع b7oob.com ومكتبة البرومات: استخدام البرومات والصور والملكية الفكرية والروابط الخارجية."},
      en:{t:"NOVISTA Website Terms of Use | b7oob.com",d:"Terms for using b7oob.com and its prompt library: using prompts and images, intellectual property and external links."}},
    tools:{ar:{t:"أدوات سريعة | مولّد QR وكلمة سر وتحويل وحدات — NOVISTA",
      d:"أدوات سريعة مجانية تعمل في متصفحك من نوفيستا: مولّد رمز QR، مولّد كلمة سر قوية، محوّل وحدات، حاسبة خصم ونسبة، وتحويل التاريخ الهجري والميلادي، دون تسجيل ودون إرسال بيانات."},
      en:{t:"Quick Tools | QR, Password, Unit Converter — NOVISTA",
      d:"Free quick tools from NOVISTA that work in your browser: QR code generator, strong password generator, unit converter, discount and percentage calculator, and Hijri/Gregorian date conversion, with no sign-up and no data sent."}},
    "ai-skills":{ar:{t:"مهارات الذكاء الاصطناعي الجاهزة للنسخ | NOVISTA",
      d:"٢٠ مهارة ذكاء اصطناعي أصلية من نوفيستا جاهزة للنسخ: كتابة وتسويق وبرمجة ودراسة وأعمال، تعمل في ChatGPT وClaude وGemini."},
      en:{t:"Ready-to-Copy AI Skills | NOVISTA",
      d:"20 original ready-to-copy AI skills from NOVISTA: writing, marketing, coding, study and business, working in ChatGPT, Claude and Gemini."}},
    guides:{ar:{t:"أدلة قصيرة | برومت احترافي وتنظيف الجوال وتقوية الذاكرة — NOVISTA",
      d:"أدلة عملية قصيرة من نوفيستا: كيف تكتب برومت صورة احترافي، وكيف تنظف جوالك بأمان دون حذف تلقائي، وكيف تقوّي ذاكرتك بأسئلة يومية."},
      en:{t:"Short Guides | Image Prompts, Phone Cleaning, Memory — NOVISTA",
      d:"Short practical guides from NOVISTA: how to write a professional image prompt, how to clean your phone safely with no automatic deletion, and how to strengthen your memory with daily questions."}},
    "daily-question":{ar:{t:"سؤال اليوم من فطين | تحدَّ ذكاءك — NOVISTA",
      d:"سؤال ذكاء جديد كل يوم من أجواء لعبة فطين من نوفيستا، مع إجابة فورية وشرح قصير وأسئلة تدريب إضافية."},
      en:{t:"FATIN Question of the Day | Challenge Your Mind — NOVISTA",
      d:"A new brain question every day in the spirit of the FATIN game from NOVISTA, with an instant answer, a short explanation and extra practice questions."}}
  };

  function apply(next, updateHash){
    lang = (next === "en") ? "en" : "ar";
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    updateTitle();
    btnAr.setAttribute("aria-pressed", lang === "ar" ? "true" : "false");
    btnEn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    /* In English mode nothing Arabic stays visible, not even the toggle. */
    btnAr.textContent = (lang === "en") ? "Arabic" : "العربية";
    btnAr.parentNode.setAttribute("aria-label", (lang === "en") ? "Language" : "Language / اللغة");
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++){
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] != null) nodes[i].textContent = dict[key];
    }
    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++){
      var hkey = htmlNodes[j].getAttribute("data-i18n-html");
      if (dict[hkey] != null) htmlNodes[j].innerHTML = dict[hkey];
    }
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var m = 0; m < ariaNodes.length; m++){
      var mkey = ariaNodes[m].getAttribute("data-i18n-aria");
      if (dict[mkey] != null) ariaNodes[m].setAttribute("aria-label", dict[mkey]);
    }
    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var k = 0; k < altNodes.length; k++){
      var akey = altNodes[k].getAttribute("data-i18n-alt");
      if (dict[akey] != null) altNodes[k].setAttribute("alt", dict[akey]);
    }
    /* Prompt cards carry their own Arabic/English text and alt. */
    var tNodes = document.querySelectorAll("[data-t-ar]");
    for (var t = 0; t < tNodes.length; t++){
      var tv = tNodes[t].getAttribute(lang === "en" ? "data-t-en" : "data-t-ar");
      if (tv != null) tNodes[t].textContent = tv;
    }
    var pAlt = document.querySelectorAll("[data-alt-ar]");
    for (var q = 0; q < pAlt.length; q++){
      var av = pAlt[q].getAttribute(lang === "en" ? "data-alt-en" : "data-alt-ar");
      if (av != null) pAlt[q].setAttribute("alt", av);
    }
    var ariaNodes = document.querySelectorAll("[data-t-aria-ar]");
    for (var an = 0; an < ariaNodes.length; an++){
      var anv = ariaNodes[an].getAttribute(lang === "en" ? "data-t-aria-en" : "data-t-aria-ar");
      if (anv != null) ariaNodes[an].setAttribute("aria-label", anv);
    }
    var phNodes = document.querySelectorAll("[data-ph-ar]");
    for (var ph = 0; ph < phNodes.length; ph++){
      var phv = phNodes[ph].getAttribute(lang === "en" ? "data-ph-en" : "data-ph-ar");
      if (phv != null) phNodes[ph].setAttribute("placeholder", phv);
    }
    refreshPromptLabels();
    if (window.__novistaTools) window.__novistaTools();
    if (window.__novistaPagination) window.__novistaPagination();
    if (window.__novistaTheme) window.__novistaTheme();
    if (window.__novistaMenu) window.__novistaMenu();
    if (updateHash && !isViewHash(location.hash)){ try { history.replaceState(null, "", "#" + lang); } catch (e) {} }
  }

  /* Privacy policies are separate page views: #privacy-fatin,
     #privacy-case-file and #privacy-lamsa show only that policy; anything else is the homepage. */
  function pathView(){
    var seg = location.pathname.split("/").filter(Boolean);
    if (seg[0] === "en") seg.shift();
    return VIEWS.indexOf(seg[0]) > -1 ? seg[0] : null;
  }
  function currentPolicy(){
    return isViewHash(location.hash) ? location.hash.slice(1) : pathView();
  }
  function updateTitle(){
    var meta = VIEW_META[currentPolicy() || "home"][lang];
    document.title = meta.t;
    var md = document.getElementById("meta-desc");
    if (md) md.setAttribute("content", meta.d);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", meta.t);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", meta.d);
  }
  var wasPolicy = false;

  /* Privacy/terms views live in shared fragments, loaded only when
     their hash link is opened, so other pages stay light. */
  var FRAG_VIEWS = ["privacy-fatin","privacy-case-file","privacy-lamsa","privacy-rowati","privacy-website","terms"];
  var fragLoading = {};
  function ensureFragment(view){
    if (FRAG_VIEWS.indexOf(view) === -1 || document.getElementById(view) || fragLoading[view]) return;
    fragLoading[view] = true;
    fetch("/assets/views/" + view + ".html?v=20261230b").then(function(r){ return r.text(); })
      .then(function(html){
        var main = document.querySelector("main");
        if (main && !document.getElementById(view)){
          var tmp = document.createElement("div"); tmp.innerHTML = html;
          while (tmp.firstChild) main.appendChild(tmp.firstChild);
          apply(lang);
          route();
        }
      }).catch(function(){ fragLoading[view] = false; });
  }
  function route(){
    var policy = currentPolicy();
    if (policy) ensureFragment(policy);
    updateTitle();
    if (policy){
      document.documentElement.setAttribute("data-policy", policy);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      requestAnimationFrame(function(){ window.scrollTo({ top: 0, left: 0, behavior: "instant" }); });
    } else {
      document.documentElement.removeAttribute("data-policy");
      if (wasPolicy){
        var id = location.hash.slice(1);
        var target = (id && id !== "ar" && id !== "en") ? document.getElementById(id) : null;
        if (target){
          requestAnimationFrame(function(){ target.scrollIntoView({ behavior: "instant", block: "start" }); });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      }
    }
    wasPolicy = !!policy;
  }
  window.addEventListener("hashchange", route);

  /* Each language has its own URL: Arabic at /, English at /en/
     (hreflang pair in <head>), so Google can index both versions. */
  function goLang(next){
    var route = pathView();
    var hash = isViewHash(location.hash) ? location.hash : "";
    var base = next === "en" ? "/en/" : "/";
    location.href = route && !hash ? base + route + "/" : base + hash;
  }
  /* Device-language detection, first visit only: a non-Arabic device
     landing on an Arabic page is sent to the English twin once, and the
     choice is saved so it never repeats. An explicit /en/ URL always
     wins, the manual buttons update the saved choice, and crawlers are
     excluded so indexing of both versions is untouched. */
  var LANG_PREF_KEY = "novista-lang";
  function savedLang(){
    try { var v = localStorage.getItem(LANG_PREF_KEY); return (v === "ar" || v === "en") ? v : null; }
    catch (e) { return null; }
  }
  function saveLang(next){
    try { localStorage.setItem(LANG_PREF_KEY, next); } catch (e) {}
  }
  btnAr.addEventListener("click", function(){ saveLang("ar"); if (lang !== "ar") goLang("ar"); });
  btnEn.addEventListener("click", function(){ saveLang("en"); if (lang !== "en") goLang("en"); });

  if (!savedLang() && !/^\/en(\/|$)/.test(location.pathname) &&
      location.hash !== "#en" && location.hash !== "#ar" &&
      !/bot|crawl|spider|slurp|bingpreview|facebookexternalhit/i.test(navigator.userAgent || "")){
    var deviceLangs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var detected = /^ar\b/i.test(deviceLangs[0] || "") ? "ar" : "en";
    saveLang(detected);
    if (detected === "en"){
      location.replace("/en" + (location.pathname === "/" ? "/" : location.pathname) + location.search + location.hash);
    }
  }

  /* /en/ is English; #en deep link still preselects; otherwise Arabic. */
  if (/^\/en(\/|$)/.test(location.pathname) || location.hash === "#en") apply("en"); else apply("ar");
  route(); /* direct policy link opens on that policy page alone */

  /* ---------- AI prompts: filter, expand, copy ---------- */
  /* Homepage featured cards are clones of the newest #prompts cards, so
     each prompt image is embedded only once in the exported page. Cards are
     authored oldest-to-newest, so walking the grid backwards always picks
     the most recently added prompts (one per category for variety) and
     future additions surface here automatically. Clones inherit the current
     language; apply() keeps them in sync afterwards, and copy/show clicks
     are delegated, so they work on clones too. */
  var featuredGrid = document.getElementById("featured-prompt-grid");
  var allPromptCards = featuredGrid && !featuredGrid.children.length ? document.querySelectorAll("#prompt-grid .prompt-card") : [];
  var featuredCats = {}, featuredPicked = 0;
  for (var fc = allPromptCards.length - 1; fc >= 0 && featuredPicked < 4; fc--){
    var fcat = allPromptCards[fc].getAttribute("data-cat");
    if (featuredCats[fcat]) continue;
    featuredCats[fcat] = true;
    var fclone = allPromptCards[fc].cloneNode(true);
    fclone.hidden = false;
    featuredGrid.appendChild(fclone);
    featuredPicked++;
  }

  function cardLabels(el){
    var dict = I18N[lang];
    var homeCard = el.closest ? el.closest("[data-home-cat]") : null;
    var homeCatName = homeCard ? homeCard.getAttribute("data-home-cat") : "";
    if ((el.closest && el.closest("#ai-skills")) || homeCatName === "ai-skills"){
      return { copy: lang === "ar" ? "انسخ المهارة" : "Copy skill",
               copied: dict.copied_prompt,
               show: lang === "ar" ? "عرض المهارة" : "Show skill",
               hide: lang === "ar" ? "إخفاء المهارة" : "Hide skill" };
    }
    if ((el.closest && el.closest("#ai-shortcuts")) || homeCatName === "ai-shortcuts"){
      return { copy: lang === "ar" ? "نسخ المثال" : "Copy example",
               copied: dict.copied_prompt,
               show: lang === "ar" ? "عرض المثال" : "Show example",
               hide: lang === "ar" ? "إخفاء المثال" : "Hide example" };
    }
    return { copy: dict.copy_prompt, copied: dict.copied_prompt,
             show: dict.show_prompt, hide: dict.hide_prompt };
  }
  function refreshPromptLabels(){
    var toggles = document.querySelectorAll(".toggle-prompt");
    for (var i = 0; i < toggles.length; i++){
      var open = toggles[i].getAttribute("aria-expanded") === "true";
      var tl = cardLabels(toggles[i]);
      toggles[i].querySelector(".toggle-label").textContent = open ? tl.hide : tl.show;
    }
    var copies = document.querySelectorAll(".copy-prompt:not(.done)");
    for (var j = 0; j < copies.length; j++)
      copies[j].querySelector(".copy-label").textContent = cardLabels(copies[j]).copy;
  }

  /* Pagination: 12 per page, newest first, numbered, works with category filters.
     Used by the prompts page and the AI shortcuts page. */
  function pageDigits(n){ return lang === "ar" ? String(n).replace(/\d/g, function(d){ return "٠١٢٣٤٥٦٧٨٩"[d]; }) : String(n); }
  function makePager(sectionId, gridId, pagerId, nounAr, nounEn, labelAr, labelEn, pageSize){
    var section = document.getElementById(sectionId);
    if (!section || !document.getElementById(gridId) || !document.getElementById(pagerId)) return function(){};
    var filterBtns = section.querySelectorAll(".filter-btn");
    /* Newest first: cards are authored oldest-to-newest, so reverse
       both the list and the DOM order; filtering keeps newest first. */
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("#" + gridId + " .prompt-card")).reverse();
    var grid = document.getElementById(gridId);
    for (var r = 0; r < cards.length; r++) grid.appendChild(cards[r]);
    var pager = document.getElementById(pagerId);
    var PAGE_SIZE = pageSize || 12, pageCat = "all", pageNum = 1;
    function render(scroll){
      var matching = [];
      for (var c = 0; c < cards.length; c++)
        if (pageCat === "all" || cards[c].getAttribute("data-cat") === pageCat) matching.push(cards[c]);
      var pages = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
      if (pageNum > pages) pageNum = pages;
      if (pageNum < 1) pageNum = 1;
      for (var h = 0; h < cards.length; h++) cards[h].hidden = true;
      var from = (pageNum - 1) * PAGE_SIZE;
      for (var v = from; v < Math.min(from + PAGE_SIZE, matching.length); v++) matching[v].hidden = false;
      pager.innerHTML = "";
      pager.hidden = pages <= 1;
      pager.setAttribute("aria-label", lang === "ar" ? labelAr : labelEn);
      function addBtn(label, target, opts){
        opts = opts || {};
        var btn = document.createElement("button");
        btn.type = "button"; btn.className = "page-btn"; btn.textContent = label;
        if (opts.current) btn.setAttribute("aria-current", "page");
        if (opts.disabled) btn.disabled = true;
        if (opts.aria) btn.setAttribute("aria-label", opts.aria);
        btn.addEventListener("click", function(){ pageNum = target; render(true); });
        pager.appendChild(btn);
      }
      addBtn(lang === "ar" ? "السابق" : "Previous", pageNum - 1, { disabled: pageNum <= 1 });
      for (var n = 1; n <= pages; n++)
        addBtn(pageDigits(n), n, { current: n === pageNum,
          aria: (lang === "ar" ? "الصفحة " : "Page ") + pageDigits(n) });
      addBtn(lang === "ar" ? "التالي" : "Next", pageNum + 1, { disabled: pageNum >= pages });
      var status = document.createElement("span");
      status.className = "page-status";
      status.textContent = lang === "ar"
        ? "الصفحة " + pageDigits(pageNum) + " من " + pageDigits(pages) + " — " + pageDigits(matching.length) + " " + nounAr
        : "Page " + pageNum + " of " + pages + " — " + matching.length + " " + nounEn;
      pager.appendChild(status);
      if (scroll){
        var filters = section.querySelector(".prompt-filters");
        if (filters) filters.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    for (var f = 0; f < filterBtns.length; f++){
      filterBtns[f].addEventListener("click", function(){
        pageCat = this.getAttribute("data-filter");
        pageNum = 1;
        for (var b = 0; b < filterBtns.length; b++)
          filterBtns[b].setAttribute("aria-pressed", filterBtns[b] === this ? "true" : "false");
        render(false);
      });
    }
    render(false);
    return render;
  }
  var renderPrompts = makePager("prompts", "prompt-grid", "prompt-pagination",
    "برومتًا", "prompts", "صفحات البرومتات", "Prompt pages");
  var renderShortcuts = makePager("ai-shortcuts", "shortcut-grid", "shortcut-pagination",
    "اختصارًا", "shortcuts", "صفحات الاختصارات", "Shortcut pages");
  var renderWallpapers = makePager("wallpapers", "wp-grid", "wp-pagination",
    "خلفية", "wallpapers", "صفحات الخلفيات", "Wallpaper pages");
  var renderAiTools = makePager("ai-tools", "ai-tools-grid", "ai-tools-pagination",
    "أداة", "tools", "صفحات الأدوات", "AI tool pages");
  var renderVideos = makePager("videos", "video-grid", "video-pagination",
    "فيديو", "videos", "صفحات الفيديوهات", "Video pages", 6);
  var renderSkills = makePager("ai-skills", "skills-grid", "skills-pagination",
    "مهارة", "skills", "صفحات المهارات", "Skill pages");

  /* Homepage categories: all coloured category buttons visible at once
     (no pager), a search box under them, and the chosen category's real
     items shown below in place, 12 per page — like ROZSH. Items come
     from assets/home-catalog.js (copied from the section pages); the
     section pages themselves stay as the canonical full pages. */
  var homeCats = document.getElementById("home-cats");
  var homeItems = document.getElementById("home-items");
  var exploreSearch = document.getElementById("explore-search");
  var explorePager = document.getElementById("explore-pagination");
  var exploreEmpty = document.getElementById("explore-empty");
  var homeViewAll = document.getElementById("home-viewall");
  var homeCat = "ai-skills";
  var explorePage = 1;
  function homeCatalog(){
    return (window.NOVISTA_HOME_CATALOG && window.NOVISTA_HOME_CATALOG[homeCat]) || [];
  }
  function homeHref(href){
    if (lang === "en" && href.charAt(0) === "/" && href.indexOf("/en/") !== 0)
      return "/en" + href;
    return href;
  }
  function renderExplore(scroll){
    if (!homeCats || !homeItems || !explorePager) return;
    var btns = homeCats.querySelectorAll(".home-cat");
    var activeBtn = null;
    for (var b = 0; b < btns.length; b++){
      var on = btns[b].getAttribute("data-cat") === homeCat;
      btns[b].classList.toggle("is-active", on);
      btns[b].setAttribute("aria-pressed", on ? "true" : "false");
      if (on) activeBtn = btns[b];
    }
    if (homeViewAll && activeBtn)
      homeViewAll.setAttribute("href", homeHref(activeBtn.getAttribute("data-href") || "/"));
    var q = exploreSearch ? exploreSearch.value.trim().toLowerCase() : "";
    /* Catalog is authored oldest-to-newest like the section pages, so
       reverse for newest first; fixed-order categories keep their order. */
    var catalog = homeCatalog().slice();
    if (["apps","tools","about","contact","daily-question"].indexOf(homeCat) < 0) catalog.reverse();
    var matching = catalog.filter(function(it){
      if (!q) return true;
      return (it.tar + " " + it.ten + " " + it.dar + " " + it.den).toLowerCase().indexOf(q) > -1;
    });
    var pages = Math.max(1, Math.ceil(matching.length / 12));
    if (explorePage > pages) explorePage = pages;
    if (explorePage < 1) explorePage = 1;
    homeItems.innerHTML = "";
    matching.slice((explorePage - 1) * 12, explorePage * 12).forEach(function(it){
      var card = document.createElement("article");
      card.className = "prompt-card home-item";
      card.setAttribute("data-home-cat", homeCat);
      var title = lang === "ar" ? it.tar : it.ten;
      var desc = lang === "ar" ? it.dar : it.den;
      if (it.img){
        var fig = document.createElement("figure");
        fig.className = "prompt-media";
        var img = document.createElement("img");
        img.src = it.img; img.loading = "lazy"; img.decoding = "async";
        img.alt = title;
        if (homeCat === "youtube" && it.vid){
          var play = document.createElement("button");
          play.type = "button"; play.className = "video-play";
          play.setAttribute("data-video", it.vid);
          play.setAttribute("aria-label", (lang === "ar" ? "تشغيل الفيديو: " : "Play the video: ") + title);
          var playBtn = document.createElement("span");
          playBtn.className = "video-play-btn";
          playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
          play.appendChild(img); play.appendChild(playBtn); fig.appendChild(play);
        } else {
          var imgLink = document.createElement("a");
          imgLink.href = homeHref(it.href);
          imgLink.setAttribute("aria-label", title);
          imgLink.appendChild(img); fig.appendChild(imgLink);
        }
        card.appendChild(fig);
      }
      var body = document.createElement("div");
      body.className = "prompt-body";
      var h3 = document.createElement("h3");
      h3.textContent = title;
      body.appendChild(h3);
      if (desc){
        var p = document.createElement("p");
        p.className = "prompt-desc";
        p.textContent = desc;
        body.appendChild(p);
      }
      var actions = document.createElement("div");
      actions.className = "prompt-actions home-actions";
      function actionLink(href, label, cls, external, downloadName){
        var a = document.createElement("a");
        a.className = cls; a.href = href;
        if (external){ a.target = "_blank"; a.rel = "noopener"; }
        if (downloadName) a.setAttribute("download", downloadName);
        a.innerHTML = '<span></span>';
        a.firstChild.textContent = label;
        actions.appendChild(a);
        return a;
      }
      var copySvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
      var dlSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5M5 20h14"/></svg>';
      if (it.xar || it.xen){
        var copyBtn = document.createElement("button");
        copyBtn.type = "button"; copyBtn.className = "copy-prompt";
        copyBtn.innerHTML = copySvg + '<span class="copy-label"></span>';
        copyBtn.querySelector(".copy-label").textContent = homeCat === "ai-skills" ? (lang === "ar" ? "انسخ المهارة" : "Copy skill") : homeCat === "ai-shortcuts" ? (lang === "ar" ? "نسخ المثال" : "Copy example") : I18N[lang].copy_prompt;
        actions.appendChild(copyBtn);
        var toggleBtn = document.createElement("button");
        toggleBtn.type = "button"; toggleBtn.className = "toggle-prompt";
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.innerHTML = '<span class="toggle-label"></span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
        toggleBtn.querySelector(".toggle-label").textContent = homeCat === "ai-skills" ? (lang === "ar" ? "عرض المهارة" : "Show skill") : homeCat === "ai-shortcuts" ? (lang === "ar" ? "عرض المثال" : "Show example") : I18N[lang].show_prompt;
        actions.appendChild(toggleBtn);
        body.appendChild(actions);
        var detail = document.createElement("div");
        detail.className = "prompt-detail"; detail.hidden = true;
        var text = document.createElement("p");
        text.className = "prompt-text";
        var isArText = lang === "ar" && homeCat === "ai-skills";
        text.setAttribute("dir", isArText ? "rtl" : "ltr");
        text.setAttribute("lang", isArText ? "ar" : "en");
        if (homeCat === "ai-skills") text.style.whiteSpace = "pre-wrap";
        text.textContent = lang === "ar" ? (it.xar || it.xen) : (it.xen || it.xar);
        detail.appendChild(text);
        body.appendChild(detail);
      } else if (homeCat === "wallpapers" && it.full){
        var dl = actionLink(it.full, lang === "ar" ? "تحميل الخلفية" : "Download wallpaper",
          "wp-download home-wp-download", false, it.dl || "novista-wallpaper.jpg");
        dl.insertAdjacentHTML("afterbegin", dlSvg);
        body.appendChild(actions);
      } else if (homeCat === "ai-tools" && it.url){
        var visit = actionLink(it.url, lang === "ar" ? "زيارة الأداة الرسمية" : "Visit official site",
          "wp-download", true);
        visit.insertAdjacentHTML("afterbegin",
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 13v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8A1.5 1.5 0 0 1 5.5 6.5H11"/></svg>');
        body.appendChild(actions);
      } else if (homeCat === "ringtones" && it.slug){
        actions.className = "ring-actions home-actions";
        var ringPlay = document.createElement("button");
        ringPlay.type = "button"; ringPlay.className = "ring-play home-ring-play";
        ringPlay.setAttribute("data-ring-play", it.slug);
        ringPlay.setAttribute("data-ring-cat", it.rcat || "melodies");
        ringPlay.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4c0 .9 1 1.5 1.8 1L20 13a1.2 1.2 0 0 0 0-2L8.8 3.8C8 3.3 7 3.9 7 4.8Z"/></svg><span></span>';
        ringPlay.querySelector("span").textContent = lang === "ar" ? "استماع" : "Listen";
        actions.appendChild(ringPlay);
        var ringDl = actionLink("#", lang === "ar" ? "تحميل" : "Download",
          "ring-dl home-ring-dl", false, "novista-" + it.slug + ".mp3");
        ringDl.setAttribute("data-ring-dl", it.slug);
        ringDl.setAttribute("data-ring-cat", it.rcat || "melodies");
        ringDl.insertAdjacentHTML("afterbegin", dlSvg);
        body.appendChild(actions);
      } else if (homeCat === "youtube" && it.vid){
        actionLink("https://www.youtube.com/watch?v=" + it.vid,
          lang === "ar" ? "مشاهدة على يوتيوب" : "Watch on YouTube",
          "wp-download", true);
        body.appendChild(actions);
      } else {
        var openLabels = {
          apps: ["فتح صفحة التطبيق", "Open app page"],
          tools: ["استخدام الأداة", "Use the tool"],
          guides: ["قراءة الدليل", "Read the guide"],
          "daily-question": ["العب سؤال اليوم", "Play today's question"],
          about: ["تعرف على نوفيستا", "About NOVISTA"],
          contact: ["تواصل معنا", "Contact us"]
        };
        var ol = openLabels[homeCat] || ["فتح", "Open"];
        actionLink(homeHref(it.href), lang === "ar" ? ol[0] : ol[1], "wp-download", false);
        body.appendChild(actions);
      }
      card.appendChild(body);
      homeItems.appendChild(card);
    });
    if (exploreEmpty) exploreEmpty.hidden = matching.length > 0;
    explorePager.innerHTML = "";
    explorePager.hidden = pages <= 1;
    explorePager.setAttribute("aria-label", lang === "ar" ? "صفحات العناصر" : "Item pages");
    function addBtn(label, target, opts){
      opts = opts || {};
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "page-btn"; btn.textContent = label;
      if (opts.current) btn.setAttribute("aria-current", "page");
      if (opts.disabled) btn.disabled = true;
      if (opts.aria) btn.setAttribute("aria-label", opts.aria);
      btn.addEventListener("click", function(){ explorePage = target; renderExplore(true); });
      explorePager.appendChild(btn);
    }
    addBtn(lang === "ar" ? "السابق" : "Previous", explorePage - 1, { disabled: explorePage <= 1 });
    for (var n = 1; n <= pages; n++)
      addBtn(pageDigits(n), n, { current: n === explorePage,
        aria: (lang === "ar" ? "الصفحة " : "Page ") + pageDigits(n) });
    addBtn(lang === "ar" ? "التالي" : "Next", explorePage + 1, { disabled: explorePage >= pages });
    var status = document.createElement("span");
    status.className = "page-status";
    status.textContent = lang === "ar"
      ? "الصفحة " + pageDigits(explorePage) + " من " + pageDigits(pages) + " — " + pageDigits(matching.length) + " عنصرًا"
      : "Page " + explorePage + " of " + pages + " — " + matching.length + " items";
    explorePager.appendChild(status);
    if (scroll && homeItems) homeItems.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (homeCats) homeCats.addEventListener("click", function(ev){
    var btn = ev.target.closest ? ev.target.closest(".home-cat") : null;
    if (!btn) return;
    homeCat = btn.getAttribute("data-cat");
    explorePage = 1;
    renderExplore(false);
  });
  if (exploreSearch) exploreSearch.addEventListener("input", function(){ explorePage = 1; renderExplore(false); });
  renderExplore(false);
  window.__novistaPagination = function(){ renderPrompts(false); renderShortcuts(false); renderWallpapers(false); renderAiTools(false); renderVideos(false); renderSkills(false); renderExplore(false); };
  /* Play a video inside the page; the YouTube player loads only on tap.
     Starting another video, or leaving the view, stops the current one
     and restores its thumbnail button. */
  function stopVideos(){
    var frames = document.querySelectorAll(".video-frame");
    for (var i = 0; i < frames.length; i++){
      if (frames[i]._playBtn && frames[i].parentNode)
        frames[i].parentNode.replaceChild(frames[i]._playBtn, frames[i]);
      else if (frames[i].parentNode) frames[i].parentNode.removeChild(frames[i]);
    }
  }
  document.addEventListener("click", function(ev){
    var play = ev.target.closest ? ev.target.closest(".video-play") : null;
    if (!play) return;
    stopVideos();
    var id = play.getAttribute("data-video");
    var frame = document.createElement("iframe");
    frame.className = "video-frame";
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    frame.title = play.getAttribute("aria-label") || "YouTube video";
    frame.setAttribute("allow", "accelerometer; autoplay; encrypted-media; picture-in-picture");
    frame.setAttribute("allowfullscreen", "");
    frame._playBtn = play;
    play.parentNode.replaceChild(frame, play);
  });
  window.addEventListener("hashchange", stopVideos);

  function copyText(text, done){
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text){
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* Delegated so copy/show works on the homepage featured cards too. */
  document.addEventListener("click", function(ev){
    var toggle = ev.target.closest ? ev.target.closest(".toggle-prompt") : null;
    var copy = ev.target.closest ? ev.target.closest(".copy-prompt") : null;
    if (toggle){
      var card = toggle.closest(".prompt-card");
      var detail = card.querySelector(".prompt-detail");
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      detail.hidden = open;
      refreshPromptLabels();
    } else if (copy){
      var text = copy.closest(".prompt-card").querySelector(".prompt-text").textContent.trim();
      copyText(text, function(){
        var label = copy.querySelector(".copy-label");
        copy.classList.add("done");
        label.textContent = cardLabels(copy).copied;
        clearTimeout(copy._t);
        copy._t = setTimeout(function(){
          copy.classList.remove("done");
          label.textContent = cardLabels(copy).copy;
        }, 1800);
      });
    }
  });


  /* Homepage ringtone cards: same lazy audio files as /ringtones/,
     one shared audio element so tones never overlap. */
  var homeAudio = null, homeRingSlug = null, homeRingCache = {}, homeRingLoading = {};
  function homeRingUrl(slug, cat, cb){
    if (homeRingCache[slug]){ cb(homeRingCache[slug]); return; }
    function build(){
      var b64 = (window.__ringAudio || {})[slug];
      if (!b64){ cb(null); return; }
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      homeRingCache[slug] = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
      cb(homeRingCache[slug]);
    }
    if ((window.__ringAudio || {})[slug]){ build(); return; }
    if (homeRingLoading[cat]){ homeRingLoading[cat].push(build); return; }
    homeRingLoading[cat] = [build];
    var sc = document.createElement("script");
    sc.src = "/assets/ringtones-audio-" + cat + ".js?v=20270102g";
    sc.onload = function(){ var q = homeRingLoading[cat]; delete homeRingLoading[cat]; q.forEach(function(f){ f(); }); };
    sc.onerror = function(){ delete homeRingLoading[cat]; cb(null); };
    document.head.appendChild(sc);
  }
  function refreshHomeRing(){
    var btns = document.querySelectorAll(".home-ring-play");
    for (var i = 0; i < btns.length; i++){
      var on = homeRingSlug === btns[i].getAttribute("data-ring-play") && homeAudio && !homeAudio.paused;
      btns[i].querySelector("span").textContent = on ? (lang === "ar" ? "إيقاف" : "Stop") : (lang === "ar" ? "استماع" : "Listen");
      var card = btns[i].closest(".home-item");
      if (card) card.classList.toggle("playing", !!on);
    }
  }
  document.addEventListener("click", function(ev){
    var ringDl = ev.target.closest ? ev.target.closest(".home-ring-dl") : null;
    if (ringDl){
      ev.preventDefault();
      homeRingUrl(ringDl.getAttribute("data-ring-dl"), ringDl.getAttribute("data-ring-cat"), function(url){
        if (!url) return;
        var a = document.createElement("a");
        a.href = url; a.download = ringDl.getAttribute("download") || "novista-ringtone.mp3";
        document.body.appendChild(a); a.click(); a.remove();
      });
      return;
    }
    var ringPlay = ev.target.closest ? ev.target.closest(".home-ring-play") : null;
    if (ringPlay){
      var slug = ringPlay.getAttribute("data-ring-play");
      if (!homeAudio){
        homeAudio = new Audio(); homeAudio.preload = "none";
        homeAudio.addEventListener("ended", function(){ homeRingSlug = null; refreshHomeRing(); });
      }
      if (homeRingSlug === slug && !homeAudio.paused){
        homeAudio.pause(); homeRingSlug = null; refreshHomeRing(); return;
      }
      homeRingUrl(slug, ringPlay.getAttribute("data-ring-cat"), function(url){
        if (!url) return;
        homeAudio.src = url; homeRingSlug = slug;
        homeAudio.play(); refreshHomeRing();
      });
      return;
    }
    var wpDl = ev.target.closest ? ev.target.closest(".home-wp-download") : null;
    if (wpDl){
      ev.preventDefault();
      var src = wpDl.getAttribute("href");
      var name = wpDl.getAttribute("download") || "novista-wallpaper.jpg";
      fetch(src).then(function(r){ return r.text(); }).then(function(t){
        var m = t.match(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/);
        return fetch(m ? m[0] : src);
      }).then(function(r){ return r.blob(); }).then(function(b){
        var a = document.createElement("a");
        a.href = URL.createObjectURL(b); a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
      }).catch(function(){ window.open(src, "_blank", "noopener"); });
    }
  });

  /* Copy email (homepage preview and contact page) */
  var copyBtns = document.querySelectorAll(".copy-mail-btn");
  for (var cb = 0; cb < copyBtns.length; cb++){
    copyBtns[cb].addEventListener("click", function(){
      var btn = this;
      var done = function(){
        btn.textContent = I18N[lang].copied;
        setTimeout(function(){ btn.textContent = I18N[lang].copy; }, 1800);
      };
      copyText("info@b7oob.com", done);
    });
  }


  /* ---------- quick tools + daily question ---------- */
  function fmtNum(n){
    if (!isFinite(n)) return "—";
    var v = Math.round(n * 10000) / 10000;
    return v.toLocaleString(lang === "ar" ? "ar-EG" : "en-US", { maximumFractionDigits: 4 });
  }
  /* QR */
  var qrOut = document.getElementById("qr-out");
  function makeQR(){
    var text = document.getElementById("qr-input").value.trim();
    var dl = document.getElementById("qr-download");
    qrOut.innerHTML = ""; dl.hidden = true;
    if (!text){ qrOut.textContent = lang === "ar" ? "أدخل رابطًا أو نصًا أولًا" : "Enter a link or text first"; return; }
    if (typeof QRCode === "undefined"){
      qrOut.textContent = lang === "ar" ? "تعذّر تحميل مكتبة QR، تحقق من اتصالك وحاول مجددًا" : "The QR library could not load; check your connection and try again";
      return;
    }
    new QRCode(qrOut, { text: text, width: 220, height: 220, correctLevel: QRCode.CorrectLevel.M });
    setTimeout(function(){
      var canvas = qrOut.querySelector("canvas");
      if (canvas){ dl.href = canvas.toDataURL("image/png"); dl.hidden = false; }
    }, 60);
  }
  (document.getElementById("qr-make")||{addEventListener:function(){}}).addEventListener("click", makeQR);
  /* Password */
  var PW_SETS = { upper:"ABCDEFGHJKLMNPQRSTUVWXYZ", lower:"abcdefghijkmnpqrstuvwxyz",
    digits:"23456789", symbols:"#$%&*+-=?@^_" };
  function makePassword(){
    var len = parseInt(document.getElementById("pw-len").value, 10);
    document.getElementById("pw-len-val").textContent = len;
    var pool = "", chosen = [];
    var opts = document.querySelectorAll(".pw-opt");
    for (var i = 0; i < opts.length; i++)
      if (opts[i].getAttribute("aria-pressed") === "true"){
        var set = PW_SETS[opts[i].getAttribute("data-set")];
        pool += set; chosen.push(set);
      }
    var out = document.getElementById("pw-out");
    if (!pool){ out.value = ""; document.getElementById("pw-strength").textContent = "—"; return; }
    var rnd = new Uint32Array(len);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(rnd)
      : rnd.forEach(function(_, i){ rnd[i] = Math.floor(Math.random() * 4294967296); });
    var chars = [];
    for (var c = 0; c < chosen.length && c < len; c++)
      chars.push(chosen[c][rnd[c] % chosen[c].length]);
    for (var j = chars.length; j < len; j++) chars.push(pool[rnd[j] % pool.length]);
    for (var k = chars.length - 1; k > 0; k--){
      var r = rnd[k] % (k + 1), tmp = chars[k]; chars[k] = chars[r]; chars[r] = tmp;
    }
    out.value = chars.join("");
    var bits = len * Math.log2(pool.length);
    var label = bits < 50 ? (lang === "ar" ? "ضعيفة" : "Weak")
      : bits < 80 ? (lang === "ar" ? "متوسطة" : "Fair")
      : bits < 110 ? (lang === "ar" ? "قوية" : "Strong")
      : (lang === "ar" ? "قوية جدًا" : "Very strong");
    document.getElementById("pw-strength").textContent = label;
  }
  (document.getElementById("pw-make")||{addEventListener:function(){}}).addEventListener("click", makePassword);
  (document.getElementById("pw-len")||{addEventListener:function(){}}).addEventListener("input", makePassword);
  var pwOpts = document.querySelectorAll(".pw-opt");
  for (var po = 0; po < pwOpts.length; po++)
    pwOpts[po].addEventListener("click", function(){
      this.setAttribute("aria-pressed", this.getAttribute("aria-pressed") === "true" ? "false" : "true");
      makePassword();
    });
  (document.getElementById("pw-copy")||{addEventListener:function(){}}).addEventListener("click", function(){
    var btn = this, val = document.getElementById("pw-out").value;
    if (!val) return;
    copyText(val, function(){
      btn.textContent = lang === "ar" ? "تم النسخ ✓" : "Copied ✓";
      setTimeout(function(){ btn.textContent = lang === "ar" ? "نسخ" : "Copy"; }, 1800);
    });
  });
  /* Units */
  var UNITS = {
    length:[["m",1,"متر","Meter"],["km",1000,"كيلومتر","Kilometer"],["cm",0.01,"سنتيمتر","Centimeter"],
      ["mi",1609.344,"ميل","Mile"],["ft",0.3048,"قدم","Foot"],["in",0.0254,"بوصة","Inch"]],
    weight:[["kg",1,"كيلوغرام","Kilogram"],["g",0.001,"غرام","Gram"],["lb",0.45359237,"رطل","Pound"],
      ["oz",0.028349523125,"أونصة","Ounce"],["t",1000,"طن","Tonne"]],
    temp:[["c",0,"درجة مئوية","Celsius"],["f",0,"فهرنهايت","Fahrenheit"],["k",0,"كلفن","Kelvin"]]
  };
  function fillUnits(){
    var cat = document.getElementById("unit-cat").value;
    ["unit-from","unit-to"].forEach(function(id, idx){
      var sel = document.getElementById(id), prev = sel.value;
      sel.innerHTML = "";
      UNITS[cat].forEach(function(u){
        var o = document.createElement("option");
        o.value = u[0]; o.textContent = lang === "ar" ? u[2] : u[3];
        sel.appendChild(o);
      });
      sel.value = UNITS[cat].some(function(u){ return u[0] === prev; }) ? prev
        : UNITS[cat][idx === 0 ? 0 : 1][0];
    });
    convertUnits();
  }
  function convertUnits(){
    var cat = document.getElementById("unit-cat").value;
    var val = parseFloat(document.getElementById("unit-val").value);
    var from = document.getElementById("unit-from").value;
    var to = document.getElementById("unit-to").value;
    var el = document.getElementById("unit-result");
    if (isNaN(val)){ el.textContent = "—"; return; }
    var result;
    if (cat === "temp"){
      var c = from === "c" ? val : from === "f" ? (val - 32) * 5 / 9 : val - 273.15;
      result = to === "c" ? c : to === "f" ? c * 9 / 5 + 32 : c + 273.15;
    } else {
      var f = UNITS[cat].filter(function(u){ return u[0] === from; })[0][1];
      var t2 = UNITS[cat].filter(function(u){ return u[0] === to; })[0][1];
      result = val * f / t2;
    }
    var nameOf = function(code){
      var u = UNITS[cat].filter(function(x){ return x[0] === code; })[0];
      return lang === "ar" ? u[2] : u[3];
    };
    el.textContent = fmtNum(val) + " " + nameOf(from) + " = " + fmtNum(result) + " " + nameOf(to);
  }
  ["unit-cat"].forEach(function(id){
    var el=document.getElementById(id); if(el) el.addEventListener("change", fillUnits);
  });
  ["unit-val","unit-from","unit-to"].forEach(function(id){
    var el=document.getElementById(id); if(!el) return;
    el.addEventListener("input", convertUnits);
    el.addEventListener("change", convertUnits);
  });
  /* Discount + percentage */
  function calcDiscount(){
    var price = parseFloat(document.getElementById("disc-price").value);
    var pct = parseFloat(document.getElementById("disc-pct").value);
    var el = document.getElementById("disc-result");
    if (isNaN(price) || isNaN(pct)){ el.textContent = "—"; }
    else {
      var saved = price * pct / 100;
      el.innerHTML = "";
      var span = document.createElement("span");
      span.textContent = (lang === "ar" ? "السعر بعد الخصم: " : "Price after discount: ") + fmtNum(price - saved)
        + (lang === "ar" ? " — وفّرت: " : " — You save: ") + fmtNum(saved);
      el.appendChild(span);
    }
    var a = parseFloat(document.getElementById("pct-a").value);
    var b = parseFloat(document.getElementById("pct-b").value);
    document.getElementById("pct-result").textContent =
      (isNaN(a) || isNaN(b) || b === 0) ? "—"
      : fmtNum(a) + (lang === "ar" ? " من " : " out of ") + fmtNum(b) + " = " + fmtNum(a / b * 100) + "%";
  }
  ["disc-price","disc-pct","pct-a","pct-b"].forEach(function(id){
    var el=document.getElementById(id); if(el) el.addEventListener("input", calcDiscount);
  });
  /* Hijri / Gregorian */
  function hijriOf(date){
    try {
      return new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-islamic" : "en-u-ca-islamic",
        { day:"numeric", month:"long", year:"numeric" }).format(date);
    } catch (e) { return "—"; }
  }
  function gregOf(date){
    return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB",
      { day:"numeric", month:"long", year:"numeric" }).format(date);
  }
  function renderDates(){
    var input = document.getElementById("date-input");
    if (!input.value){
      var now = new Date();
      input.value = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0")
        + "-" + String(now.getDate()).padStart(2, "0");
    }
    var parts = input.value.split("-");
    var date = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    document.getElementById("date-result").textContent =
      gregOf(date) + (lang === "ar" ? " يقابل هجريًا: " : " is Hijri: ") + hijriOf(date);
    var today = new Date();
    document.getElementById("date-today").textContent =
      (lang === "ar" ? "اليوم: " : "Today: ") + gregOf(today) + " — " + hijriOf(today);
  }
  (document.getElementById("date-input")||{addEventListener:function(){}}).addEventListener("change", renderDates);
  /* Daily question */
  var DQ = [
    {q:["ما عاصمة أستراليا؟","What is the capital of Australia?"],o:[["سيدني","Sydney"],["كانبرا","Canberra"],["ملبورن","Melbourne"],["بيرث","Perth"]],a:1,
     e:["كانبرا هي العاصمة، رغم أن سيدني أشهر مدن أستراليا.","Canberra is the capital, even though Sydney is Australia most famous city."]},
    {q:["ما أكبر كوكب في المجموعة الشمسية؟","What is the largest planet in the solar system?"],o:[["زحل","Saturn"],["الأرض","Earth"],["المشتري","Jupiter"],["نبتون","Neptune"]],a:2,
     e:["المشتري أكبر كواكب المجموعة الشمسية حجمًا وكتلة.","Jupiter is the largest planet in the solar system by size and mass."]},
    {q:["كم عدد أضلاع الشكل السداسي؟","How many sides does a hexagon have?"],o:[["٥","5"],["٦","6"],["٧","7"],["٨","8"]],a:1,
     e:["الشكل السداسي له ستة أضلاع وست زوايا.","A hexagon has six sides and six angles."]},
    {q:["ما عملة اليابان؟","What is the currency of Japan?"],o:[["الوون","Won"],["اليوان","Yuan"],["الين","Yen"],["الروبية","Rupee"]],a:2,
     e:["عملة اليابان هي الين الياباني.","The currency of Japan is the Japanese yen."]},
    {q:["عند أي درجة تغلي المياه عند مستوى سطح البحر؟","At what temperature does water boil at sea level?"],o:[["٩٠ درجة مئوية","90 degrees Celsius"],["١٠٠ درجة مئوية","100 degrees Celsius"],["١١٠ درجات مئوية","110 degrees Celsius"],["٨٠ درجة مئوية","80 degrees Celsius"]],a:1,
     e:["تغلي المياه عند ١٠٠ درجة مئوية عند مستوى سطح البحر.","Water boils at 100 degrees Celsius at sea level."]},
    {q:["ما أكبر محيطات الأرض؟","What is the largest ocean on Earth?"],o:[["الأطلسي","Atlantic"],["الهندي","Indian"],["الهادئ","Pacific"],["المتجمد الشمالي","Arctic"]],a:2,
     e:["المحيط الهادئ هو أكبر محيطات الأرض وأعمقها.","The Pacific is the largest and deepest ocean on Earth."]},
    {q:["كم يساوي ١٥٪ من ٢٠٠؟","What is 15 percent of 200?"],o:[["٢٠","20"],["٢٥","25"],["٣٠","30"],["٣٥","35"]],a:2,
     e:["١٥٪ من ٢٠٠ تساوي ٣٠.","15 percent of 200 equals 30."]},
    {q:["أي معدن يكون سائلًا في درجة حرارة الغرفة؟","Which metal is liquid at room temperature?"],o:[["الحديد","Iron"],["الزئبق","Mercury"],["النحاس","Copper"],["الألمنيوم","Aluminium"]],a:1,
     e:["الزئبق معدن سائل في درجة حرارة الغرفة.","Mercury is a metal that is liquid at room temperature."]},
    {q:["في أي قارة تقع الصحراء الكبرى؟","On which continent is the Sahara Desert?"],o:[["آسيا","Asia"],["أفريقيا","Africa"],["أستراليا","Australia"],["أمريكا الجنوبية","South America"]],a:1,
     e:["الصحراء الكبرى في شمال قارة أفريقيا، وهي أكبر صحراء حارة في العالم.","The Sahara is in northern Africa and is the largest hot desert in the world."]},
    {q:["ما الغاز الذي تمتصه النباتات من الهواء؟","Which gas do plants absorb from the air?"],o:[["الأكسجين","Oxygen"],["النيتروجين","Nitrogen"],["ثاني أكسيد الكربون","Carbon dioxide"],["الهيدروجين","Hydrogen"]],a:2,
     e:["تمتص النباتات ثاني أكسيد الكربون لصنع غذائها بالبناء الضوئي.","Plants absorb carbon dioxide to make their food through photosynthesis."]},
    {q:["كم الجذر التربيعي للعدد ١٤٤؟","What is the square root of 144?"],o:[["١١","11"],["١٢","12"],["١٣","13"],["١٤","14"]],a:1,
     e:["١٢ × ١٢ = ١٤٤، فالجذر التربيعي هو ١٢.","12 times 12 equals 144, so the square root is 12."]},
    {q:["ما أول عنصر في الجدول الدوري؟","What is the first element in the periodic table?"],o:[["الأكسجين","Oxygen"],["الكربون","Carbon"],["الهيدروجين","Hydrogen"],["الهيليوم","Helium"]],a:2,
     e:["الهيدروجين هو أول عناصر الجدول الدوري وأخفها.","Hydrogen is the first and lightest element in the periodic table."]},
    {q:["تقريبًا، كم سرعة الضوء في الفراغ؟","Approximately, what is the speed of light in a vacuum?"],o:[["٣٠٠ ألف كم في الثانية","300 thousand km per second"],["٣٠ ألف كم في الثانية","30 thousand km per second"],["٣ ملايين كم في الثانية","3 million km per second"],["٣٠٠ كم في الثانية","300 km per second"]],a:0,
     e:["سرعة الضوء في الفراغ نحو ٣٠٠ ألف كيلومتر في الثانية.","The speed of light in a vacuum is about 300 thousand kilometres per second."]},
    {q:["ما الرقم المفقود: ٢، ٦، ١٢، ٢٠، ؟","What is the missing number: 2, 6, 12, 20, ?"],o:[["٢٨","28"],["٣٠","30"],["٣٢","32"],["٢٦","26"]],a:1,
     e:["الفروق تزيد بمقدار ٢ كل مرة: ٤ ثم ٦ ثم ٨ ثم ١٠، فيكون التالي ٣٠.","The differences grow by 2 each time: 4, 6, 8, then 10, so the next number is 30."]}
  ];
  var dqDay = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  var dqIdx = dqDay % DQ.length, dqChoice = -1, dqScore = 0, dqAnswered = 0;
  function renderDaily(){
    var item = DQ[dqIdx], li = lang === "ar" ? 0 : 1;
    document.getElementById("dq-date").textContent =
      (lang === "ar" ? "سؤال اليوم — " : "Question of the day — ") + gregOf(new Date());
    document.getElementById("dq-question").textContent = item.q[li];
    var wrap = document.getElementById("dq-options");
    wrap.innerHTML = "";
    item.o.forEach(function(opt, i){
      var b = document.createElement("button");
      b.type = "button"; b.className = "dq-opt"; b.textContent = opt[li];
      if (dqChoice > -1){
        b.disabled = true;
        if (i === item.a) b.classList.add("correct");
        else if (i === dqChoice) b.classList.add("wrong");
      }
      b.addEventListener("click", function(){
        if (dqChoice > -1) return;
        dqChoice = i; dqAnswered++;
        if (i === item.a) dqScore++;
        renderDaily();
      });
      wrap.appendChild(b);
    });
    var fb = document.getElementById("dq-feedback");
    if (dqChoice > -1){
      fb.hidden = false;
      fb.textContent = (dqChoice === item.a
        ? (lang === "ar" ? "إجابة صحيحة، أحسنت! " : "Correct, well done! ")
        : (lang === "ar" ? "ليست الإجابة الصحيحة. " : "Not the correct answer. ")) + item.e[li];
    } else fb.hidden = true;
    document.getElementById("dq-score").textContent =
      (lang === "ar" ? "نتيجتك في هذه الجلسة: " : "Your score this session: ")
      + fmtNum(dqScore) + " / " + fmtNum(dqAnswered);
  }
  (document.getElementById("dq-next")||{addEventListener:function(){}}).addEventListener("click", function(){
    dqIdx = (dqIdx + 1) % DQ.length; dqChoice = -1; renderDaily();
  });
  window.__novistaTools = function(){
    if (document.getElementById("tools")){ fillUnits(); calcDiscount(); renderDates(); makePassword(); }
    if (document.getElementById("daily-question")) renderDaily();
  };
  if (document.getElementById("tools")){ makeQR(); makePassword(); fillUnits(); calcDiscount(); renderDates(); }
  if (document.getElementById("daily-question")) renderDaily();

  /* ---------- theme switcher: dark/light + accent, saved in the browser ---------- */
  (function(){
    var root = document.documentElement;
    var btn = document.getElementById("theme-btn");
    var panel = document.getElementById("theme-panel");
    if (!btn || !panel) return;
    function currentTheme(){ return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
    function currentAccent(){ var a = root.getAttribute("data-accent"); return (a === "cyan" || a === "gold") ? a : "violet"; }
    function sync(){
      var t = currentTheme(), a = currentAccent();
      var opts = panel.querySelectorAll("[data-theme-set]");
      for (var i = 0; i < opts.length; i++)
        opts[i].setAttribute("aria-pressed", opts[i].getAttribute("data-theme-set") === t ? "true" : "false");
      var accs = panel.querySelectorAll("[data-accent-set]");
      for (var j = 0; j < accs.length; j++)
        accs[j].setAttribute("aria-pressed", accs[j].getAttribute("data-accent-set") === a ? "true" : "false");
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", t === "light" ? "#f5f4fc" : "#05060f");
      var scheme = document.querySelector('meta[name="color-scheme"]');
      if (scheme) scheme.setAttribute("content", t);
      btn.setAttribute("aria-label", lang === "ar" ? "ألوان ومظهر الصفحة" : "Page colors and appearance");
    }
    function save(key, value){ try { localStorage.setItem(key, value); } catch (e) {} }
    panel.addEventListener("click", function(ev){
      var tBtn = ev.target.closest ? ev.target.closest("[data-theme-set]") : null;
      var aBtn = ev.target.closest ? ev.target.closest("[data-accent-set]") : null;
      if (tBtn){ root.setAttribute("data-theme", tBtn.getAttribute("data-theme-set")); save("novista-theme", tBtn.getAttribute("data-theme-set")); sync(); }
      if (aBtn){ root.setAttribute("data-accent", aBtn.getAttribute("data-accent-set")); save("novista-accent", aBtn.getAttribute("data-accent-set")); sync(); }
    });
    btn.addEventListener("click", function(ev){
      ev.stopPropagation();
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) sync();
    });
    document.addEventListener("click", function(ev){
      if (!panel.hidden && !panel.contains(ev.target)){
        panel.hidden = true; btn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function(ev){
      if (ev.key === "Escape" && !panel.hidden){
        panel.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus();
      }
    });
    window.__novistaTheme = sync;
    sync();
  })();

  /* ---------- mobile menu ---------- */
  (function(){
    var btn = document.getElementById("menu-btn");
    var nav = document.getElementById("main-nav");
    if (!btn || !nav) return;
    function close(){ nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function(ev){
      ev.stopPropagation();
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function(ev){
      if (ev.target.closest && ev.target.closest("a")) close();
    });
    document.addEventListener("click", function(ev){
      if (nav.classList.contains("open") && !nav.contains(ev.target)) close();
    });
    document.addEventListener("keydown", function(ev){
      if (ev.key === "Escape" && nav.classList.contains("open")){ close(); btn.focus(); }
    });
    window.__novistaMenu = function(){
      btn.setAttribute("aria-label", lang === "ar" ? "قائمة التنقل" : "Navigation menu");
    };
    window.__novistaMenu();
  })();

  /* Reveal on scroll */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)){
    for (var i = 0; i < els.length; i++) els[i].classList.add("in");
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  }
})();

  /* Wallpaper preview/download links reuse the card image source, so each
     wallpaper file is embedded only once in the exported page. */
  (function(){
    var cards = document.querySelectorAll(".wp-card");
    function blobUrl(dataUrl, cb){
      if (/\.svg($|\?)/.test(dataUrl)) {
        fetch(dataUrl).then(function(r){ return r.text(); })
          .then(function(t){ var m = t.match(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/); if (!m) throw 0; return fetch(m[0]); })
          .then(function(r){ return r.blob(); })
          .then(function(b){ cb(URL.createObjectURL(b)); })
          .catch(function(){ cb(dataUrl); });
        return;
      }
      fetch(dataUrl).then(function(r){ return r.blob(); })
        .then(function(b){ cb(URL.createObjectURL(b)); })
        .catch(function(){ cb(dataUrl); });
    }
    for (var i = 0; i < cards.length; i++){
      (function(card){
        var img = card.querySelector(".wp-media img");
        if (!img) return;
        var src = img.getAttribute("data-full") || img.getAttribute("src");
        var preview = card.querySelector("[data-wp-preview]");
        var download = card.querySelector(".wp-download");
        if (preview) preview.setAttribute("href", src);
        if (download) download.setAttribute("href", src);
        if (!src) return;
        if (preview) preview.addEventListener("click", function(ev){
          ev.preventDefault();
          blobUrl(src, function(url){ window.open(url, "_blank", "noopener"); });
        });
        if (download) download.addEventListener("click", function(ev){
          ev.preventDefault();
          var name = download.getAttribute("download") || "novista-wallpaper.jpg";
          blobUrl(src, function(url){
            var a = document.createElement("a");
            a.href = url; a.download = name;
            document.body.appendChild(a); a.click(); a.remove();
          });
        });
      })(cards[i]);
    }
  })();


(function(){
  var form=document.getElementById("contact-form");
  if(!form) return;
  var status=document.getElementById("cf-status"), btn=document.getElementById("cf-submit");
  var T={
    ar:{sending:"جارٍ الإرسال…",ok:"تم إرسال رسالتك بنجاح، شكرًا لتواصلك ✓",err:"تعذّر الإرسال، حاول مرة أخرى أو راسلنا مباشرة على info@b7oob.com",fill:"فضلًا املأ الاسم وبريدًا صحيحًا ورسالتك."},
    en:{sending:"Sending…",ok:"Your message was sent successfully. Thank you ✓",err:"Sending failed. Please try again or email us directly at info@b7oob.com",fill:"Please fill in your name, a valid email, and your message."}
  };
  function lang(){return document.documentElement.lang==="en"?"en":"ar";}
  form.addEventListener("submit",function(ev){
    ev.preventDefault();
    var name=document.getElementById("cf-name").value.trim();
    var email=document.getElementById("cf-email").value.trim();
    var subject=document.getElementById("cf-subject").value.trim();
    var message=document.getElementById("cf-message").value.trim();
    status.className="cf-status";
    if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!message){
      status.textContent=T[lang()].fill; status.classList.add("err"); return;
    }
    btn.disabled=true;
    status.textContent=T[lang()].sending;
    fetch("https://api.web3forms.com/submit",{
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({
        access_key:form.querySelector('[name="access_key"]').value,
        from_name:"NOVISTA Website",
        subject:"NOVISTA contact: "+(subject||name),
        name:name,
        email:email,
        message:message,
        botcheck:form.querySelector('[name="botcheck"]').checked
      })
    }).then(function(r){return r.json();}).then(function(d){
      if(d&&d.success){
        status.textContent=T[lang()].ok; status.classList.add("ok");
        form.reset();
      }else{
        status.textContent=T[lang()].err; status.classList.add("err");
      }
    }).catch(function(){
      status.textContent=T[lang()].err; status.classList.add("err");
    }).finally(function(){btn.disabled=false;});
  });
})();


/* novista-fx: gentle reveal, reading progress, back-to-top. No libraries. */
(function(){
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bar = document.getElementById("scroll-progress");
  var topBtn = document.getElementById("back-top");
  var ticking = false;
  function label(){
    var en = document.documentElement.lang === "en";
    topBtn.setAttribute("aria-label", en ? "Back to top" : "الرجوع للأعلى");
    topBtn.setAttribute("title", en ? "Back to top" : "الرجوع للأعلى");
  }
  function update(){
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || 0;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    topBtn.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", function(){
    if (!ticking){ ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  topBtn.addEventListener("click", function(){
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
  label(); update();
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  if (reduced || !("IntersectionObserver" in window)) return;
  /* Never hide whole page sections: a long inner page can never reach a
     ratio threshold, so it would stay invisible. Cards/panels only. */
  var sel = ".prompt-card,.explore-card,.cat-card,.cross-card,.tool-card,.yt-card,.panel";
  var els = document.querySelectorAll(sel);
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting){ en.target.classList.add("fx-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0, rootMargin: "0px 0px -4% 0px" });
  for (var i = 0; i < els.length; i++){
    var el = els[i];
    if (el.classList.contains("reveal")) continue;
    el.classList.add("fx-init");
    /* small stagger among siblings, capped so nothing feels slow */
    var idx = 0, sib = el;
    while ((sib = sib.previousElementSibling) && idx < 4) idx++;
    el.style.transitionDelay = (idx * 45) + "ms";
    io.observe(el);
  }
  /* Safety net: anything already on screen (e.g. right after opening an
     inner page by hash) is shown at once, no scrolling needed. */
  function showOnScreen(){
    var vh = window.innerHeight || 0;
    for (var k = 0; k < els.length; k++){
      var r = els[k].getBoundingClientRect();
      if (r.height > 0 && r.top < vh && r.bottom > 0){
        els[k].classList.add("fx-in"); io.unobserve(els[k]);
      }
    }
  }
  window.addEventListener("hashchange", function(){
    window.requestAnimationFrame(showOnScreen);
    setTimeout(showOnScreen, 60);
  });
  window.requestAnimationFrame(showOnScreen);
  setTimeout(showOnScreen, 400);
  /* Hard safety net: no card may stay invisible if the observer or a
     pager interaction ever misses it (e.g. shown after being hidden). */
  setTimeout(function(){
    for (var s = 0; s < els.length; s++) els[s].classList.add("fx-in");
  }, 1600);
})();

/* PWA: service worker + compact top install banner below header + homepage install card. */
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }
  var standalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  var card = document.getElementById("pwa-card");
  if (standalone) { if (card) card.remove(); return; }
  var KEY = "novista-pwa-dismissed";
  function dismissedRecently() {
    try {
      var t = parseInt(localStorage.getItem(KEY) || "0", 10);
      return t && (Date.now() - t) < 14 * 24 * 60 * 60 * 1000;
    } catch (e) { return false; }
  }
  var ua = navigator.userAgent || "";
  var iosSafari = /iPhone|iPad|iPod/.test(ua) && /Safari/.test(ua) &&
    !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  var deferred = null, bar = null;
  function isEn() { return document.documentElement.lang === "en"; }
  function texts(ios) {
    if (isEn()) return ios
      ? { t: "Install the NOVISTA app", s: "Share \u2192 Add to Home Screen", go: null, x: "Close" }
      : { t: "Install the NOVISTA app", s: "On your home screen", go: "Install", x: "Close" };
    return ios
      ? { t: "\u062b\u0628\u0651\u062a \u062a\u0637\u0628\u064a\u0642 NOVISTA", s: "\u0645\u0634\u0627\u0631\u0643\u0629 \u2190 \u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629", go: null, x: "\u0625\u063a\u0644\u0627\u0642" }
      : { t: "\u062b\u0628\u0651\u062a \u062a\u0637\u0628\u064a\u0642 NOVISTA", s: "\u0639\u0644\u0649 \u0634\u0627\u0634\u062a\u0643 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629", go: "\u062a\u062b\u0628\u064a\u062a", x: "\u0625\u063a\u0644\u0627\u0642" };
  }
  function hide(remember) {
    if (remember) { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
    if (bar) { bar.classList.remove("show"); setTimeout(function () { if (bar) bar.remove(); bar = null; }, 400); }
  }
  function promptInstall(onDone) {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function (choice) {
        var accepted = choice && choice.outcome === "accepted";
        deferred = null;
        if (accepted) { hide(false); if (card) card.remove(); }
        if (onDone) onDone(accepted);
      });
      return true;
    }
    /* Web Install API (Chrome/Edge desktop): progressive enhancement only
       when no beforeinstallprompt was captured, so prompts never double. */
    if (typeof navigator.install === "function") {
      try {
        Promise.resolve(navigator.install()).then(function () {
          hide(false);
          if (card) card.remove();
          if (onDone) onDone(true);
        }, function () {
          if (onDone) onDone(false);
        });
      } catch (e) {
        if (onDone) onDone(false);
      }
      return true;
    }
    return false;
  }
  function show(ios) {
    if (bar || dismissedRecently()) return;
    var tx = texts(ios);
    bar = document.createElement("div");
    bar.id = "pwa-install";
    bar.setAttribute("role", "dialog");
    bar.innerHTML = '<img src="/favicon.png" alt="" />' +
      '<div class="pwa-txt"><b></b><span></span></div>' +
      (tx.go ? '<button type="button" class="pwa-go"></button>' : "") +
      '<button type="button" class="pwa-x" aria-label="">\u2715</button>';
    bar.querySelector("b").textContent = tx.t;
    bar.querySelector("span").textContent = tx.s;
    var x = bar.querySelector(".pwa-x");
    x.setAttribute("aria-label", tx.x);
    x.addEventListener("click", function () { hide(true); });
    var go = bar.querySelector(".pwa-go");
    if (go) {
      go.textContent = tx.go;
      go.addEventListener("click", function () {
        if (!promptInstall(function (accepted) { if (!accepted) hide(true); })) hide(true);
      });
    }
    var hdr = document.querySelector("header");
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(bar, hdr.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (bar) bar.classList.add("show"); }); });
  }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    show(false);
  });
  window.addEventListener("appinstalled", function () {
    hide(true);
    if (card) card.remove();
  });
  if (iosSafari) setTimeout(function () { show(true); }, 1500);
  else if (typeof navigator.install === "function") {
    /* No beforeinstallprompt may ever fire where navigator.install exists;
       offer the same banner after a short delay (show() still applies the
       dismissed-recently rule; standalone already returned above). */
    setTimeout(function () { if (!deferred) show(false); }, 1500);
  }

  /* Homepage install card: stays even if the top banner was dismissed. */
  if (card) {
    card.hidden = false;
    var btn = card.querySelector(".pwa-card-go");
    var hint = card.querySelector(".pwa-card-hint");
    if (btn) btn.addEventListener("click", function () {
      if (iosSafari) {
        if (hint) {
          hint.textContent = isEn()
            ? "Tap Share, then \u201cAdd to Home Screen\u201d"
            : "\u0627\u0636\u063a\u0637 \u0645\u0634\u0627\u0631\u0643\u0629 \u062b\u0645 \u00ab\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629\u00bb";
          hint.hidden = false;
        }
        return;
      }
      if (!promptInstall(null) && hint) {
        hint.textContent = isEn()
          ? "From your browser menu choose \u201cInstall app\u201d / \u201cAdd to Home screen\u201d"
          : "\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0627\u062e\u062a\u0631 \u00ab\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642\u00bb";
        hint.hidden = false;
      }
    });
  }
})();
