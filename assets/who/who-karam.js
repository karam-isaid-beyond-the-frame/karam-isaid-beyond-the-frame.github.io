/* Who is Karam + clear service picker (Dec 2026). Self-contained: injects its own styles and markup. */
(function () {
  'use strict';
  if (window.__whoKaram) return; window.__whoKaram = true;
  var BASE = 'assets/who/';
  var SERVICES = [
    { id: 'ai-videos', value: 'AI Videos', color: '#FED052', en: 'AI Videos', ar: 'فيديوهات بالذكاء الاصطناعي', den: 'Reels, ads and brand films made with AI.', dar: 'ريلز وإعلانات وأفلام للبراند معمولة بالذكاء الاصطناعي.' },
    { id: 'seo', value: 'SEO', color: '#3D85F8', light: true, en: 'SEO', ar: 'تصدّر نتائج جوجل', den: 'Get found on Google when people search for you.', dar: 'خلّي الناس تلاقيك على جوجل لما تدوّر عليك.' },
    { id: 'motion', value: 'Motion Graphic', color: '#6EC78B', en: 'Motion Graphic', ar: 'موشن جرافيك', den: 'Animated explainers, logos and social content.', dar: 'فيديوهات شرح، لوغو متحرك، ومحتوى سوشال متحرك.' },
    { id: 'strategy', value: 'Marketing Strategy', color: '#FB954F', en: 'Marketing Strategy', ar: 'استراتيجية تسويق', den: 'A clear plan: who to target, what to say, where.', dar: 'خطة واضحة: مين جمهورك، شو بدك تحكي، ووين.' },
    { id: 'ai-visuals', value: 'AI Visuals', color: '#29B7AC', light: true, en: 'AI Visuals', ar: 'تصاميم بالذكاء الاصطناعي', den: 'Product photos, posts and campaign visuals.', dar: 'صور منتجات، بوستات، وتصاميم حملات.' },
    { id: 'proposals', value: 'Proposals & CVs', color: '#81BDFD', en: 'Proposals & CVs', ar: 'عروض احترافية وسير ذاتية', den: 'Business proposals and CVs that get a yes.', dar: 'عروض للشركات وسير ذاتية بتقنع من أول نظرة.' },
    { id: 'freelancer', value: 'Freelancer', color: '#F5C984', en: 'Freelancer', ar: 'فريلانسر لمشروعك', den: 'Need a hand on your project? I join your team.', dar: 'محتاج حدا معك بالمشروع؟ بنضم لفريقك.' }
  ];
  var T = {
    en: { marker: "01 / WHAT I DO", kicker: 'WHO IS KARAM ISAID?', title: 'Who is Karam Isaid?', lead: 'A digital marketer with a creative eye. I help brands look clearer and sell better, using strategy, design and AI.', chips: ['Everything your project needs', 'At a fair cost', 'With the quality your brand deserves'], pick: 'Pick the service you need', pickSub: 'Tap a service and I will prepare the brief for you.', go: 'Start', watch: 'Watch: who is Karam? (45s)', choose: 'Choose a service', other: 'Other / Not sure yet', msg: 'I would like to discuss: ', picked: 'Selected: ' },
    ar: { marker: '01 / مجالات عملي', kicker: 'مين كرم اسعيد؟', title: 'مين كرم اسعيد؟', lead: 'ديجيتال ماركتر بعين كرييتيف. بساعد البراندات تبين أوضح وتبيع أكثر، بالاستراتيجية والتصميم والذكاء الاصطناعي.', chips: ['كل إشي بيحتاجه مشروعك', 'بأقل التكاليف', 'وبخدمة بتليق فيك'], pick: 'اختار الخدمة اللي بدك إياها', pickSub: 'اكبس على الخدمة، وأنا بجهّزلك الطلب.', go: 'ابدأ', watch: 'شوف: مين كرم؟ (45 ثانية)', choose: 'اختار خدمة', other: 'غير ذلك / مش متأكد', msg: 'حابب أحكي عن خدمة: ', picked: 'اخترت: ' }
  };
  var lang = function () { return (document.documentElement.lang || 'ar').slice(0, 2) === 'en' ? 'en' : 'ar'; };

  var css = '\
#who-karam{padding:clamp(56px,8vw,110px) 0;position:relative}\
#who-karam .wk-panel{position:relative;background:#FBF8F1;color:#111;border-radius:36px;padding:clamp(22px,4vw,56px);display:grid;grid-template-columns:minmax(220px,340px) 1fr;gap:clamp(24px,4vw,56px);align-items:start;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35)}\
#who-karam .wk-panel:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 12% 18%,rgba(61,133,248,.10),transparent 28%),radial-gradient(circle at 88% 82%,rgba(251,149,79,.12),transparent 30%);pointer-events:none}\
#who-karam .section-marker{color:#9a8f94;margin-bottom:6px}\
#who-karam .wk-video{position:relative;border:3px solid #111;border-radius:28px;overflow:hidden;background:#111;aspect-ratio:9/16;box-shadow:8px 8px 0 #111;width:100%}\
#who-karam .wk-video video{width:100%;height:100%;object-fit:cover;display:block}\
#who-karam .wk-play{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding:22px;background:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.55));border:0;cursor:pointer;color:#fff;font:700 15px/1.3 inherit}\
#who-karam .wk-play span.btn{width:68px;height:68px;border-radius:50%;background:#FED052;border:3px solid #111;display:grid;place-items:center;box-shadow:4px 4px 0 #111;transition:transform .2s}\
#who-karam .wk-play:hover span.btn{transform:scale(1.07)}\
#who-karam .wk-play svg{width:26px;height:26px;margin-inline-start:4px}\
#who-karam h2,#who-karam h3{color:#111!important;-webkit-text-fill-color:#111!important;-webkit-text-stroke:0!important;opacity:1!important;transform:none!important;filter:none!important;text-shadow:none!important;background:none!important}\
#who-karam .wk-head h2 mark{-webkit-text-fill-color:#111}\
#who-karam .wk-head h2{background:none;font-size:clamp(34px,5vw,64px);line-height:1.05;margin:4px 0 14px;color:#111;letter-spacing:-.01em}\
#who-karam .wk-head h2 mark{background:#FED052;color:#111;padding:0 .18em;border-radius:10px;box-decoration-break:clone;-webkit-box-decoration-break:clone}\
#who-karam .wk-lead{font-size:clamp(16px,1.6vw,19px);line-height:1.7;color:#333;max-width:620px;margin:0 0 18px}\
#who-karam .wk-chips{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 30px;padding:0;list-style:none}\
#who-karam .wk-chips li{border:2px solid #111;border-radius:999px;padding:7px 14px;font-weight:700;font-size:14px;background:#fff;box-shadow:3px 3px 0 #111}\
#who-karam .wk-pick{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin:0 0 14px}\
#who-karam .wk-pick h3{font-size:clamp(20px,2.2vw,26px);margin:0;color:#111}\
#who-karam .wk-pick p{margin:0;color:#666;font-size:14px}\
#who-karam .wk-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}\
#who-karam .wk-card{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:14px;padding:12px 16px 12px 12px;border:3px solid #111;border-radius:20px;background:var(--c);color:#111;box-shadow:6px 6px 0 #111;transition:transform .18s,box-shadow .18s}\
#who-karam .wk-card.light{color:#fff}\
#who-karam .wk-card:hover,#who-karam .wk-card:focus-visible{transform:translate(-3px,-3px);box-shadow:9px 9px 0 #111}\
#who-karam .wk-card:focus-visible{outline:3px solid #ED3E6B;outline-offset:3px}\
#who-karam .wk-card:active{transform:translate(2px,2px);box-shadow:3px 3px 0 #111}\
#who-karam .wk-card .ic{width:64px;height:64px;border-radius:14px;overflow:hidden}\
#who-karam .wk-card .ic img{width:100%;height:100%;object-fit:cover;transform:scale(1.08);display:block}\
#who-karam .wk-card b{display:block;font:800 18px/1.15 "DM Sans","Manrope",sans-serif;direction:ltr;text-align:start}\
html[dir=rtl] #who-karam .wk-card b{text-align:right}\
#who-karam .wk-card .sub{display:block;font-weight:700;font-size:14px;margin-top:3px}\
#who-karam .wk-card .desc{display:block;font-size:13px;line-height:1.45;opacity:.85;margin-top:3px}\
#who-karam .wk-card .go{width:34px;height:34px;border-radius:50%;background:#111;color:#fff;display:grid;place-items:center;font-size:16px}\
html[dir=rtl] #who-karam .wk-card .go{transform:scaleX(-1)}\
#who-karam .wk-card.wide{grid-column:1/-1;max-width:calc(50% - 7px);justify-self:center;width:100%}\
#project-brief.wk-flash .brief-layout{animation:wkFlash 1.4s ease}\
@keyframes wkFlash{0%{box-shadow:0 0 0 0 rgba(237,62,107,.0)}30%{box-shadow:0 0 0 6px rgba(237,62,107,.55)}100%{box-shadow:0 0 0 0 rgba(237,62,107,0)}}\
#inquiryService.wk-picked{outline:3px solid #ED3E6B;outline-offset:2px}\
@media (max-width:900px){#who-karam .wk-panel{display:flex;flex-direction:column;gap:22px}#who-karam .wk-body{display:contents}#who-karam .wk-head{order:1}#who-karam .wk-video{order:2;max-width:270px;margin:0 auto}#who-karam .wk-pick{order:3;margin:0}#who-karam .wk-grid{order:4}#who-karam .wk-chips{margin:0}}\
@media (max-width:620px){#who-karam .wk-grid{grid-template-columns:1fr}#who-karam .wk-card.wide{max-width:none}#who-karam .wk-panel{border-radius:26px}#who-karam .wk-card{grid-template-columns:56px 1fr auto}#who-karam .wk-card .ic{width:56px;height:56px}}\
@media (prefers-reduced-motion:reduce){#who-karam .wk-card{transition:none}#project-brief.wk-flash .brief-layout{animation:none}}';

  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var section;
  function render() {
    var L = lang(), t = T[L];
    var titleHtml = L === 'ar' ? 'مين <mark>كرم اسعيد</mark>؟' : 'Who is <mark>Karam Isaid</mark>?';
    section.querySelector('.section-marker').textContent = t.marker;
    section.querySelector('.wk-head h2').innerHTML = titleHtml;
    section.querySelector('.wk-lead').textContent = t.lead;
    section.querySelector('.wk-chips').innerHTML = t.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
    section.querySelector('.wk-pick h3').textContent = t.pick;
    section.querySelector('.wk-pick p').textContent = t.pickSub;
    section.querySelector('.wk-play .lbl').textContent = t.watch;
    section.querySelector('.wk-play').setAttribute('aria-label', t.watch);
    section.querySelector('.wk-grid').innerHTML = SERVICES.map(function (s, i) {
      var main = L === 'ar' ? s.ar : s.den, desc = L === 'ar' ? s.dar : '';
      return '<button type="button" class="wk-card' + (s.light ? ' light' : '') + (i === SERVICES.length - 1 && SERVICES.length % 2 ? ' wide' : '') + '" style="--c:' + s.color + '" data-wk-service="' + s.id + '" aria-label="' + esc(s.en + ' — ' + (L === 'ar' ? s.ar : s.den)) + '">' +
        '<span class="ic"><img src="' + BASE + 'icon-' + s.id + '.png" alt="" width="64" height="64" loading="lazy"></span>' +
        '<span><b>' + esc(s.en) + '</b><span class="sub">' + esc(main) + '</span>' + (desc ? '<span class="desc">' + esc(desc) + '</span>' : '') + '</span>' +
        '<span class="go" aria-hidden="true">→</span></button>';
    }).join('');
    syncSelect();
  }

  function syncSelect() {
    var sel = document.getElementById('inquiryService'); if (!sel) return;
    var L = lang(), t = T[L], cur = sel.value;
    var opts = [['', t.choose]].concat(SERVICES.map(function (s) { return [s.value, s.en + ' — ' + (L === 'ar' ? s.ar : s.den.replace(/\.$/, ''))]; }), [['Other / Not sure yet', t.other]]);
    sel.innerHTML = opts.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join('');
    sel.value = opts.some(function (o) { return o[0] === cur; }) ? cur : '';
  }

  function pick(id) {
    var s = SERVICES.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    var L = lang(), t = T[L];
    syncSelect();
    var sel = document.getElementById('inquiryService');
    if (sel) { sel.value = s.value; sel.dispatchEvent(new Event('change', { bubbles: true })); sel.classList.add('wk-picked'); setTimeout(function () { sel.classList.remove('wk-picked'); }, 2200); }
    var msg = document.getElementById('inquiryMessage');
    if (msg && (!msg.value.trim() || msg.dataset.wkAuto === '1')) { msg.value = t.msg + s.en + (L === 'ar' ? ' (' + s.ar + ')' : '') + '\n'; msg.dataset.wkAuto = '1'; }
    var brief = document.getElementById('project-brief');
    if (brief) {
      if (brief.hidden) brief.hidden = false;
      brief.style.display = '';
      brief.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      brief.classList.remove('wk-flash'); void brief.offsetWidth; brief.classList.add('wk-flash');
      setTimeout(function () { var n = document.getElementById('inquiryName'); var f = (n && !n.value) ? n : (msg || sel); if (f) f.focus({ preventScroll: true }); }, 700);
    }
  }

  function mount() {
    if (document.getElementById('who-karam')) return;
    var hero = document.querySelector('main .hero, .hero'); if (!hero) return;
    var st = el('style', { id: 'who-karam-css' }); st.textContent = css; document.head.appendChild(st);
    section = el('section', { id: 'who-karam', 'aria-labelledby': 'whoKaramTitle' });
    section.innerHTML = '<div class="shell"><div class="wk-panel">' +
      '<div class="wk-video"><video preload="none" playsinline poster="' + BASE + 'who-is-karam-poster.jpg" src="' + BASE + 'who-is-karam.mp4"></video>' +
      '<button type="button" class="wk-play"><span class="btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="#111"/></svg></span><span class="lbl"></span></button></div>' +
      '<div class="wk-body"><div class="wk-head"><div class="section-marker"></div><h2 id="whoKaramTitle"></h2><p class="wk-lead"></p><ul class="wk-chips"></ul></div>' +
      '<div class="wk-pick"><h3></h3><p></p></div><div class="wk-grid" role="list"></div></div>' +
      '</div></div>';
    hero.parentNode.insertBefore(section, hero.nextSibling);
    var video = section.querySelector('video'), play = section.querySelector('.wk-play');
    play.addEventListener('click', function () { video.controls = true; play.hidden = true; video.play().catch(function () {}); });
    video.addEventListener('ended', function () { video.controls = false; play.hidden = false; });
    section.addEventListener('click', function (e) { var b = e.target.closest('[data-wk-service]'); if (b) pick(b.getAttribute('data-wk-service')); });
    document.querySelectorAll('a[href="#expertise"]').forEach(function (a) { a.setAttribute('href', '#who-karam'); });
    var msg = document.getElementById('inquiryMessage'); if (msg) msg.addEventListener('input', function () { msg.dataset.wkAuto = '0'; });
    render();
    new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    // keep it directly after the hero even if other scripts reorder sections
    var keep = function () { if (hero.nextElementSibling !== section && hero.parentNode === section.parentNode) hero.parentNode.insertBefore(section, hero.nextSibling); };
    setTimeout(keep, 600); setTimeout(keep, 2000); setTimeout(syncSelect, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
