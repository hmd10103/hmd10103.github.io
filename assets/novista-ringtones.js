/* NOVISTA ringtones: 50 original short tones, one shared audio
   element so starting a tone always stops the previous one. */
(function(){
"use strict";
if(window.__novistaRingtones)return; window.__novistaRingtones=true;
var DATA=[{"slug": "piano-dawn", "cat": "melodies", "ar": "بيانو الفجر", "en": "Dawn Piano", "ard": "لحن بيانو دافئ يبدأ يومك بهدوء.", "end": "A warm piano melody to start your day gently.", "dur": 6.0, "size": 48319}, {"slug": "oud-courtyard", "cat": "melodies", "ar": "عود الحوش", "en": "Courtyard Oud", "ard": "نغمات عود شرقية أصلية قصيرة.", "end": "Short original oriental oud-style notes.", "dur": 6.0, "size": 48319}, {"slug": "marimba-breeze", "cat": "melodies", "ar": "ماريمبا النسيم", "en": "Marimba Breeze", "ard": "ماريمبا خفيفة مرحة لإشعاراتك.", "end": "Light, cheerful marimba for your alerts.", "dur": 6.0, "size": 48319}, {"slug": "hand-bells", "cat": "melodies", "ar": "أجراس يدوية", "en": "Hand Bells", "ard": "رنين أجراس صافٍ ومتدرج.", "end": "Clear, cascading hand-bell chimes.", "dur": 6.0, "size": 48319}, {"slug": "guitar-window", "cat": "melodies", "ar": "غيتار النافذة", "en": "Window Guitar", "ard": "عزف غيتار هادئ قرب نافذة مشمسة.", "end": "Calm guitar plucks by a sunny window.", "dur": 6.0, "size": 48319}, {"slug": "violin-dusk", "cat": "melodies", "ar": "كمان الغروب", "en": "Dusk Violin", "ard": "جملة كمان ناعمة وحالمة.", "end": "A soft, dreamy violin phrase.", "dur": 6.0, "size": 48319}, {"slug": "harp-gold", "cat": "melodies", "ar": "قيثارة ذهبية", "en": "Golden Harp", "ard": "انسياب قيثارة رقيق كالماء.", "end": "A delicate harp glissando like water.", "dur": 6.0, "size": 48319}, {"slug": "synth-neon", "cat": "melodies", "ar": "سينث نيون", "en": "Neon Synth", "ard": "نغمة إلكترونية عصرية نابضة.", "end": "A pulsing modern electronic tone.", "dur": 6.0, "size": 48319}, {"slug": "tongue-drum", "cat": "melodies", "ar": "طبل اللسان", "en": "Tongue Drum", "ard": "رنين معدني هادئ من حديقة.", "end": "Calm metallic resonance from a garden.", "dur": 6.0, "size": 48319}, {"slug": "kalimba-coffee", "cat": "melodies", "ar": "كاليمبا القهوة", "en": "Kalimba Coffee", "ard": "كاليمبا دافئة لوقت القهوة.", "end": "Warm kalimba for coffee time.", "dur": 6.0, "size": 48319}, {"slug": "misty-lake", "cat": "calm", "ar": "بحيرة الضباب", "en": "Misty Lake", "ard": "أصوات ناعمة كضباب الصباح.", "end": "Soft tones like morning mist.", "dur": 6.0, "size": 48319}, {"slug": "hammock-palm", "cat": "calm", "ar": "أرجوحة النخيل", "en": "Palm Hammock", "ard": "استرخاء استوائي بطيء الإيقاع.", "end": "Slow tropical relaxation.", "dur": 6.0, "size": 48319}, {"slug": "spa-stones", "cat": "calm", "ar": "أحجار السبا", "en": "Spa Stones", "ard": "نغمات تأمل عميقة ومريحة.", "end": "Deep, soothing meditation tones.", "dur": 6.0, "size": 48319}, {"slug": "rainy-window", "cat": "calm", "ar": "نافذة ممطرة", "en": "Rainy Window", "ard": "مطر خفيف على زجاج دافئ.", "end": "Gentle rain on warm glass.", "dur": 6.0, "size": 48319}, {"slug": "moon-boat", "cat": "calm", "ar": "قارب القمر", "en": "Moon Boat", "ard": "لحن ليلي هادئ تحت القمر.", "end": "A quiet night melody under the moon.", "dur": 6.0, "size": 48319}, {"slug": "bamboo-path", "cat": "calm", "ar": "ممر الخيزران", "en": "Bamboo Path", "ard": "نسيم يمر بين أعواد الخيزران.", "end": "A breeze through bamboo stalks.", "dur": 6.0, "size": 48319}, {"slug": "lavender-sunset", "cat": "calm", "ar": "لافندر الغروب", "en": "Lavender Sunset", "ard": "أرجواني هادئ في نهاية اليوم.", "end": "Calm purple at the end of the day.", "dur": 6.0, "size": 48319}, {"slug": "reading-corner", "cat": "calm", "ar": "ركن القراءة", "en": "Reading Corner", "ard": "دفء كتاب وشاي في ركن هادئ.", "end": "The warmth of a book and tea.", "dur": 6.0, "size": 48319}, {"slug": "waterfall-gorge", "cat": "calm", "ar": "شلال الوادي", "en": "Gorge Waterfall", "ard": "خرير شلال بعيد ومريح.", "end": "A distant, relaxing waterfall.", "dur": 6.0, "size": 48319}, {"slug": "snow-cabin", "cat": "calm", "ar": "كوخ الثلج", "en": "Snow Cabin", "ard": "هدوء شتوي دافئ قرب المدفأة.", "end": "Warm winter quiet by the fire.", "dur": 6.0, "size": 48319}, {"slug": "alarm-clock", "cat": "alerts", "ar": "منبه ناعم", "en": "Soft Alarm", "ard": "منبه لطيف يوقظك دون إزعاج.", "end": "A soft alarm that wakes you kindly.", "dur": 6.0, "size": 48319}, {"slug": "phone-ping", "cat": "alerts", "ar": "تنبيه الجوال", "en": "Phone Ping", "ard": "تنبيه قصير وواضح للرسائل.", "end": "A short, clear message alert.", "dur": 6.0, "size": 48319}, {"slug": "church-bell", "cat": "alerts", "ar": "جرس الحديقة", "en": "Garden Bell", "ard": "رنين جرس صغير في حديقة هادئة.", "end": "A small bell chiming in a quiet garden.", "dur": 6.0, "size": 48319}, {"slug": "train-arrival", "cat": "alerts", "ar": "وصول سعيد", "en": "Happy Arrival", "ard": "نغمة وصول مرحة وخفيفة.", "end": "A cheerful, light arrival tune.", "dur": 6.0, "size": 48319}, {"slug": "kitchen-timer", "cat": "alerts", "ar": "مؤقت المطبخ", "en": "Kitchen Timer", "ard": "رنين مؤقت خفيف للمطبخ.", "end": "A light kitchen timer ring.", "dur": 6.0, "size": 48319}, {"slug": "doorbell", "cat": "alerts", "ar": "جرس الباب", "en": "Doorbell", "ard": "جرس باب كلاسيكي من نغمتين.", "end": "A classic two-note doorbell.", "dur": 6.0, "size": 48319}, {"slug": "school-bell", "cat": "alerts", "ar": "جرس الاستراحة", "en": "Break Bell", "ard": "رنين خفيف مرح لوقت الاستراحة.", "end": "A light, cheerful break-time chime.", "dur": 6.0, "size": 48319}, {"slug": "lighthouse", "cat": "alerts", "ar": "المنارة", "en": "Lighthouse", "ard": "إشارة منارة بحرية هادئة.", "end": "A calm coastal lighthouse signal.", "dur": 6.0, "size": 48319}, {"slug": "airport-call", "cat": "alerts", "ar": "نداء لطيف", "en": "Gentle Call", "ard": "نداء ناعم وواضح دون حدة.", "end": "A soft, clear call with no harshness.", "dur": 6.0, "size": 48319}, {"slug": "phone-box", "cat": "alerts", "ar": "هاتف الحي", "en": "Neighbourhood Phone", "ard": "رنين هاتف كلاسيكي لطيف.", "end": "A gentle classic phone ring.", "dur": 6.0, "size": 48319}, {"slug": "ocean-waves", "cat": "nature", "ar": "أمواج المحيط", "en": "Ocean Waves", "ard": "أمواج تتكسر على الصخور.", "end": "Waves breaking on the rocks.", "dur": 6.0, "size": 48319}, {"slug": "rain-leaf", "cat": "nature", "ar": "مطر الورقة", "en": "Rain Leaf", "ard": "قطرات مطر على ورقة خضراء.", "end": "Raindrops on a green leaf.", "dur": 6.0, "size": 48319}, {"slug": "songbird", "cat": "nature", "ar": "عصفور الربيع", "en": "Spring Songbird", "ard": "تغريد عصفور في صباح ربيعي.", "end": "Birdsong on a spring morning.", "dur": 6.0, "size": 48319}, {"slug": "desert-wind", "cat": "nature", "ar": "ريح الصحراء", "en": "Desert Wind", "ard": "ريح تعبر كثبانًا ذهبية.", "end": "Wind crossing golden dunes.", "dur": 6.0, "size": 48319}, {"slug": "thunder-field", "cat": "nature", "ar": "نسيم الحقل", "en": "Field Breeze", "ard": "نسيم لطيف يعبر حقلًا أخضر.", "end": "A gentle breeze crossing a green field.", "dur": 6.0, "size": 48319}, {"slug": "forest-stream", "cat": "nature", "ar": "جدول الغابة", "en": "Forest Stream", "ard": "جدول يجري بين الصخور والطحالب.", "end": "A stream over mossy stones.", "dur": 6.0, "size": 48319}, {"slug": "fireflies", "cat": "nature", "ar": "يراعات المساء", "en": "Evening Fireflies", "ard": "أصوات مساء صيفي ويراعات مضيئة.", "end": "Summer evening sounds and fireflies.", "dur": 6.0, "size": 48319}, {"slug": "grass-wind", "cat": "nature", "ar": "ريح العشب", "en": "Grass Wind", "ard": "عشب يتمايل مع غيوم متحركة.", "end": "Grass swaying under moving clouds.", "dur": 6.0, "size": 48319}, {"slug": "ice-drops", "cat": "nature", "ar": "قطرات الجليد", "en": "Ice Drops", "ard": "قطرات ذوبان تلمع في الشمس.", "end": "Melting drops sparkling in sunlight.", "dur": 6.0, "size": 48319}, {"slug": "campfire", "cat": "nature", "ar": "دفء المخيم", "en": "Campfire Warmth", "ard": "أجواء دافئة هادئة حول النار.", "end": "Warm, calm vibes by the fire.", "dur": 6.0, "size": 48319}, {"slug": "balloons", "cat": "fun", "ar": "مناطيد ملونة", "en": "Colorful Balloons", "ard": "لحن صاعد كمناطيد الفجر.", "end": "A rising melody like dawn balloons.", "dur": 6.0, "size": 48319}, {"slug": "arcade", "cat": "fun", "ar": "أركيد ريترو", "en": "Retro Arcade", "ard": "أصوات ألعاب إلكترونية قديمة.", "end": "Retro arcade game sounds.", "dur": 6.0, "size": 48319}, {"slug": "carousel", "cat": "fun", "ar": "دوّارة الملاهي", "en": "Carousel", "ard": "فالس دوّارة ملاهي مرح.", "end": "A cheerful fairground carousel waltz.", "dur": 6.0, "size": 48319}, {"slug": "xylophone", "cat": "fun", "ar": "إكسيليفون قوس قزح", "en": "Rainbow Xylophone", "ard": "إكسيليفون ملون يبهج الأطفال.", "end": "A colorful xylophone kids will love.", "dur": 6.0, "size": 48319}, {"slug": "ice-cream", "cat": "fun", "ar": "عربة الآيس كريم", "en": "Ice Cream Cart", "ard": "لحن عربة آيس كريم على الكورنيش.", "end": "An ice-cream cart tune on the promenade.", "dur": 6.0, "size": 48319}, {"slug": "skateboard", "cat": "fun", "ar": "لوح التزلج", "en": "Skateboard", "ard": "إيقاع شبابي سريع وحيوي.", "end": "A fast, lively youthful rhythm.", "dur": 6.0, "size": 48319}, {"slug": "popcorn", "cat": "fun", "ar": "فشار السينما", "en": "Cinema Popcorn", "ard": "فرقعات فشار قبل الفيلم.", "end": "Popcorn pops before the movie.", "dur": 6.0, "size": 48319}, {"slug": "rubber-duck", "cat": "fun", "ar": "بطة مرحة", "en": "Cheerful Duck", "ard": "نغمة مرحة خفيفة تبتسم لها.", "end": "A light, cheerful tune that makes you smile.", "dur": 6.0, "size": 48319}, {"slug": "kites", "cat": "fun", "ar": "مهرجان الطائرات", "en": "Kite Festival", "ard": "لحن خفيف يحلق مع الطائرات.", "end": "A light tune soaring with kites.", "dur": 6.0, "size": 48319}, {"slug": "birthday", "cat": "fun", "ar": "شمعة عيد ميلاد", "en": "Birthday Sparkler", "ard": "احتفال قصير بشموع متلألئة.", "end": "A short sparkler-candle celebration.", "dur": 6.0, "size": 48319}];
var CATS=[["all","الكل","All"],["melodies","بيانو خفيف","Light Piano"],["calm","هادئة","Calm"],
["alerts","إشعارات لطيفة","Gentle Notifications"],["nature","طبيعة لطيفة","Gentle Nature"],["fun","منبهات ناعمة","Soft Alarms"]];
var T={ar:{play:"استماع",stop:"إيقاف",download:"تحميل",sec:"ثانية",pages:"صفحات النغمات",
 count:function(n){return n+" نغمة أصلية";}},
 en:{play:"Listen",stop:"Stop",download:"Download",sec:"sec",pages:"Ringtone pages",
 count:function(n){return n+" original ringtones";}}};
function lang(){return document.documentElement.lang==="en"?"en":"ar";}
var css=".ring-actions{display:flex;gap:10px;margin-top:14px}"+
".ring-play{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 10px;"+
"border:0;border-radius:999px;background:var(--grad);color:#fff;font-weight:700;font-size:.9rem;min-height:46px;cursor:pointer;"+
"box-shadow:0 8px 22px rgba(var(--acc-deep-rgb),.4);transition:.2s}"+
".ring-play:hover{transform:translateY(-2px)}"+
".ring-play svg{width:16px;height:16px;flex:none}"+
".ring-dl{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 10px;"+
"border-radius:999px;border:1px solid var(--line2);color:var(--ink);font-weight:700;font-size:.9rem;min-height:46px;transition:.2s}"+
".ring-dl:hover{border-color:var(--violet2);transform:translateY(-2px)}"+
".ring-dl svg{width:16px;height:16px;flex:none}"+
".ring-card.playing{border-color:var(--violet2)}"+
".ring-card.playing .prompt-media img{transform:scale(1.06)}"+
".ring-meta{color:var(--faint);font-size:.82rem;margin-top:8px}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* One single audio element for the whole page: two tones can never
   play at the same time. */
var audio=new Audio(); audio.preload="none";
var currentSlug=null;
function stopAudio(){audio.pause();audio.removeAttribute("src");audio.load();currentSlug=null;refreshButtons();}
audio.addEventListener("ended",function(){currentSlug=null;refreshButtons();});

var WEBP=["airport-call", "alarm-clock", "arcade", "balloons", "bamboo-path", "birthday", "church-bell", "desert-wind", "doorbell", "fireflies", "guitar-window", "hammock-palm", "hand-bells", "ice-cream", "ice-drops", "kalimba-coffee", "kitchen-timer", "kites", "lavender-sunset", "lighthouse", "marimba-breeze", "misty-lake", "moon-boat", "phone-box", "phone-ping", "piano-dawn", "popcorn", "rain-leaf", "reading-corner", "rubber-duck", "school-bell", "skateboard", "snow-cabin", "songbird", "spa-stones", "synth-neon", "thunder-field", "tongue-drum", "train-arrival", "violin-dusk", "waterfall-gorge", "xylophone"];
var grid=document.getElementById("ringtone-grid");
var pager=document.getElementById("ringtone-pagination");
var filtersEl=document.getElementById("ringtone-filters");
var countEl=document.getElementById("ringtone-count");
if(!grid||!pager)return;
var cat="all",page=1;var PAGE=12;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){
 return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function catLabel(c){for(var i=0;i<CATS.length;i++)if(CATS[i][0]===c)return lang()==="en"?CATS[i][2]:CATS[i][1];return c;}
function matching(){return DATA.filter(function(d){return cat==="all"||d.cat===cat;}).reverse();}
function renderFilters(){
 if(!filtersEl)return;
 filtersEl.innerHTML=CATS.map(function(c){
  var n=c[0]==="all"?DATA.length:DATA.filter(function(d){return d.cat===c[0];}).length;
  return '<button type="button" class="filter-btn" data-ring-filter="'+c[0]+'" aria-pressed="'+(cat===c[0])+'">'+
   '<span>'+esc(lang()==="en"?c[2]:c[1])+'</span><span class="filter-count">'+n+'</span></button>';
 }).join("");
}
function cardHTML(d){
 var l=lang(),t=T[l];
 var title=l==="en"?d.en:d.ar, desc=l==="en"?d.end:d.ard;
 var alt=(l==="en"?"Ringtone image: ":"صورة نغمة: ")+title+" — "+desc;
 return '<article class="prompt-card ring-card'+(currentSlug===d.slug?" playing":"")+'" data-cat="'+d.cat+'" data-slug="'+d.slug+'">'+
  '<figure class="prompt-media"><img src="'+(WEBP.indexOf(d.slug)>-1?"/assets/webp/assets-ringtones-"+d.slug+".svg":"/assets/ringtones/"+d.slug+".svg")+'" data-full="/assets/ringtones/'+d.slug+'.svg" alt="'+esc(alt)+'" loading="lazy" decoding="async" />'+
  '<span class="prompt-cat">'+esc(catLabel(d.cat))+'</span></figure>'+
  '<div class="prompt-body"><h3>'+esc(title)+'</h3><p class="prompt-desc">'+esc(desc)+'</p>'+
  '<p class="ring-meta">'+d.dur+" "+t.sec+" • MP3</p>"+
  '<div class="ring-actions">'+
  '<button type="button" class="ring-play" data-ring-play="'+d.slug+'" aria-label="'+esc(t.play+" "+title)+'"></button>'+
  '<a class="ring-dl" href="#" data-ring-dl="'+d.slug+'" download="novista-'+d.slug+'.mp3" aria-label="'+esc(t.download+" "+title)+'">'+
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5M5 20h14"/></svg><span>'+t.download+'</span></a>'+
  '</div></div></article>';
}
function playIcon(){return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4c0 .9 1 1.5 1.8 1L20 13a1.2 1.2 0 0 0 0-2L8.8 3.8C8 3.3 7 3.9 7 4.8Z"/></svg>';}
function stopIcon(){return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';}
function refreshButtons(){
 var t=T[lang()];
 var btns=grid.querySelectorAll("[data-ring-play]");
 for(var i=0;i<btns.length;i++){
  var slug=btns[i].getAttribute("data-ring-play");
  var on=currentSlug===slug&&!audio.paused;
  btns[i].innerHTML=(on?stopIcon():playIcon())+"<span>"+(on?t.stop:t.play)+"</span>";
  var card=btns[i].closest(".ring-card");
  if(card)card.classList.toggle("playing",on);
 }
}
function render(scroll){
 renderFilters();
 var list=matching();
 var pages=Math.max(1,Math.ceil(list.length/PAGE));
 if(page>pages)page=pages;
 var slice=list.slice((page-1)*PAGE,page*PAGE);
 grid.innerHTML=slice.map(cardHTML).join("");
 if(countEl)countEl.textContent=T[lang()].count(list.length);
 pager.setAttribute("aria-label",T[lang()].pages);
 var l=lang(),html="";
 function dig(n){return l==="ar"?String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];}):String(n);}
 html+='<button type="button" class="page-btn" data-ring-page="'+(page-1)+'"'+(page<=1?" disabled":"")+'>'+(l==="ar"?"السابق":"Previous")+"</button>";
 for(var p=1;p<=pages;p++)
  html+='<button type="button" class="page-btn" data-ring-page="'+p+'"'+(p===page?' aria-current="page"':"")+' aria-label="'+(l==="ar"?"الصفحة ":"Page ")+dig(p)+'">'+dig(p)+"</button>";
 html+='<button type="button" class="page-btn" data-ring-page="'+(page+1)+'"'+(page>=pages?" disabled":"")+'>'+(l==="ar"?"التالي":"Next")+"</button>";
 html+='<span class="page-status">'+(l==="ar"
   ?"الصفحة "+dig(page)+" من "+dig(pages)+" — "+dig(list.length)+" نغمة"
   :"Page "+page+" of "+pages+" — "+list.length+" ringtones")+"</span>";
 pager.innerHTML=pages>1?html:"";
 refreshButtons();
 if(scroll){var sec=document.getElementById("ringtones");
  if(sec)sec.scrollIntoView({behavior:"smooth",block:"start"});}
}

var blobCache={},loadingCats={};
function catOf(slug){for(var i=0;i<DATA.length;i++)if(DATA[i].slug===slug)return DATA[i].cat;return "melodies";}
function ensureAudio(slug,cb){
 if(blobCache[slug]){cb(blobCache[slug]);return;}
 var cat=catOf(slug);
 function build(){
  var b64=(window.__ringAudio||{})[slug]; if(!b64){cb(null);return;}
  var bin=atob(b64),bytes=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  blobCache[slug]=URL.createObjectURL(new Blob([bytes],{type:"audio/mpeg"}));
  cb(blobCache[slug]);
 }
 if((window.__ringAudio||{})[slug]){build();return;}
 if(loadingCats[cat]){loadingCats[cat].push(build);return;}
 loadingCats[cat]=[build];
 var sc=document.createElement("script");
 sc.src="/assets/ringtones-audio-"+cat+".js?v=20270102g";
 sc.onload=function(){var q=loadingCats[cat];delete loadingCats[cat];q.forEach(function(f){f();});};
 sc.onerror=function(){delete loadingCats[cat];cb(null);};
 document.head.appendChild(sc);
}
grid.addEventListener("click",function(ev){
 var dl=ev.target.closest?ev.target.closest("[data-ring-dl]"):null;
 if(dl){
  ev.preventDefault();
  var dslug=dl.getAttribute("data-ring-dl");
  ensureAudio(dslug,function(url){
   if(!url)return;
   var a=document.createElement("a");a.href=url;a.download="novista-"+dslug+".mp3";
   document.body.appendChild(a);a.click();a.remove();
  });
  return;
 }
 var btn=ev.target.closest?ev.target.closest("[data-ring-play]"):null;
 if(!btn)return;
 var slug=btn.getAttribute("data-ring-play");
 if(currentSlug===slug&&!audio.paused){stopAudio();return;}
 /* Reusing the same element stops whatever was playing before. */
 audio.pause();
 currentSlug=slug;
 refreshButtons();
 ensureAudio(slug,function(url){
  if(currentSlug!==slug)return;
  if(!url){currentSlug=null;refreshButtons();return;}
  audio.src=url;
  audio.currentTime=0;
  var p=audio.play();
  if(p&&p.catch)p.catch(function(){if(currentSlug===slug)currentSlug=null;refreshButtons();});
  refreshButtons();
 });
});
if(filtersEl)filtersEl.addEventListener("click",function(ev){
 var btn=ev.target.closest?ev.target.closest("[data-ring-filter]"):null;
 if(!btn)return;
 cat=btn.getAttribute("data-ring-filter");page=1;render(false);
});
pager.addEventListener("click",function(ev){
 var btn=ev.target.closest?ev.target.closest("[data-ring-page]"):null;
 if(!btn)return;
 page=parseInt(btn.getAttribute("data-ring-page"),10)||1;render(true);
});
/* Stop playback when leaving the ringtones view. */
function checkView(){
 if(document.documentElement.getAttribute("data-policy")!=="ringtones"&&currentSlug)stopAudio();
}
window.addEventListener("hashchange",function(){setTimeout(checkView,60);});
window.addEventListener("popstate",function(){setTimeout(checkView,60);});
new MutationObserver(function(muts){
 for(var i=0;i<muts.length;i++){
  if(muts[i].attributeName==="lang"){render(false);break;}
  if(muts[i].attributeName==="data-policy")checkView();
 }
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-policy"]});
render(false);
})();
