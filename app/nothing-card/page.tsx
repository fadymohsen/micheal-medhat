'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/* =========================================================
   CONFIG
   ========================================================= */
const CFG = {
  whatsapp: '201273890104',
  email: 'michael@nothing-ads.com',
  site: 'https://www.nothing-ads.com/en',
  linkedin: 'https://www.linkedin.com/in/michaelmedhat/',
  address: '2 Almaza Main St., corner of Al Thawra Main St., Cairo, Egypt',
  tz: 'Africa/Cairo',
};

type Lang = 'en' | 'ar';

/* =========================================================
   COPY (EN / AR)
   ========================================================= */
const T: Record<Lang, Record<string, unknown>> = {
  en: {
    eyebrow: 'Everything starts as',
    lede: 'Scan. Save. Say something. Six ways to start with us.',
    role: 'Founder & Managing Director',
    cue: 'Six ways in',
    sec_title: 'Six ways to turn nothing into <em>something.</em>',
    sec_sub: 'Pick one. Each takes under a minute.',
    k1: 'Save my contact', t1: 'Save Nothing.', d1: "One tap and I'm in your phone — name, number, everything.",
    k2: 'Start a conversation', t2: 'Say Something.', d2: "Straight to WhatsApp. Skip the small talk — or don't.",
    k3: 'See what Nothing does', t3: 'Nothing to see here.', d3: "(Except ten ideas we're proud of.)",
    k4: 'Give us a challenge', t4: 'Challenge Nothing.', d4: 'Send a brief in 60 seconds. The messier, the better.',
    k5: 'Book a coffee', t5: 'Nothing but coffee.', d5: "Pick a size, a day, a time. I'll bring the ideas.",
    k6: 'Connect on LinkedIn', t6: 'Nothing to hide.', d6: 'My story, the long version.',
    saved_t: 'Saved. Something now.', saved_d: "You're in my phone. Your turn — say something.",
    proof: 'Brands we built from nothing.',
    cs_sub: 'Ten ideas that started as a blank page.',
    cs_last_t: "There's more.",
    cs_last_p: 'Full portfolio, 60+ projects across pharma, FMCG, tourism and tech.',
    cs_last_b: 'Open nothing-ads.com →',
    cs_ask: 'Or ask me for the full profile on WhatsApp',
    br_sub: "Start from a blank. Tell us the problem — we'll bring the idea.",
    br_name: 'Your name', br_co: 'Company / brand', br_ch: 'The challenge',
    br_ph: "What's the problem nobody has solved yet?",
    br_need: 'What do you need?', br_when: 'When?',
    br_wa: 'Send on WhatsApp', br_mail: 'Send by email instead',
    hint0: '0 words. A perfect place to start.',
    hint1: "words. Now we're talking.",
    hint2: 'words. Something is happening.',
    needs: ['Brand identity', 'Campaign', 'Launch / event', 'Digital product', 'Content & social', 'Something else'],
    whens: ['ASAP', 'This quarter', 'Just exploring'],
    cf_sub: 'Pick a size, a day, a time.',
    cf_size: '1 · Size', cf_day: '2 · Day', cf_time: '3 · Time (Cairo)',
    cf_wa: 'Request this coffee', cf_ics: 'Add to my calendar',
    cups: [['Espresso', '15 min · quick call', 'Call'], ['Flat white', '30 min · video chat', 'Video'], ['Slow brew', '60 min · in person, by arrangement', 'In person']],
    cf_sum_a: 'Cairo', cf_sum_b: 'your time',
    toast_saved: 'Contact file ready — open it to save.',
    toast_need: 'Add a few words first.',
    wa_say: "Hi Michael — I scanned your card at Nothing. Let's say something.",
    wa_prof: "Hi Michael — I scanned your card. Could you send me the full Nothing profile?",
    mail_sub: 'A challenge for Nothing',
  },
  ar: {
    eyebrow: 'كل حاجة بتبدأ من',
    lede: 'امسح. احفظ. قُل حاجة. ست طرق تبدأ بيها معانا.',
    role: 'المؤسس والعضو المنتدب',
    cue: 'ست طرق للبداية',
    sec_title: 'ست طرق تحوّل «لا شيء» إلى <em>شيء.</em>',
    sec_sub: 'اختار واحدة. كل واحدة أقل من دقيقة.',
    k1: 'احفظ بياناتي', t1: 'احفظ «لا شيء».', d1: 'لمسة واحدة وأبقى على موبايلك — الاسم والرقم وكل حاجة.',
    k2: 'ابدأ محادثة', t2: 'قُل شيئًا.', d2: 'مباشرة على واتساب. من غير رغي كتير — أو بالرغي كمان.',
    k3: 'شوف Nothing بتعمل إيه', t3: 'مفيش حاجة تتشاف هنا.', d3: '(غير عشر أفكار فخورين بيها.)',
    k4: 'ادّينا تحدّي', t4: 'تحدَّ «لا شيء».', d4: 'ابعت بريف في 60 ثانية. كل ما كان أعقد كان أحسن.',
    k5: 'احجز قهوة', t5: 'مفيش غير قهوة.', d5: 'اختار الحجم واليوم والميعاد. وأنا عليا الأفكار.',
    k6: 'تواصل على لينكدإن', t6: 'مفيش حاجة نخبّيها.', d6: 'حكايتي، النسخة الطويلة.',
    saved_t: 'اتحفظت. بقى شيء.', saved_d: 'بقيت على موبايلك. دورك — قُل حاجة.',
    proof: 'براندات بنيناها من لا شيء.',
    cs_sub: 'عشر أفكار بدأت من صفحة فاضية.',
    cs_last_t: 'فيه أكتر.',
    cs_last_p: 'البورتفوليو الكامل: أكتر من ٦٠ مشروع في الأدوية والسلع الاستهلاكية والسياحة والتقنية.',
    cs_last_b: 'افتح nothing-ads.com ←',
    cs_ask: 'أو اطلب مني البروفايل الكامل على واتساب',
    br_sub: 'ابدأ من صفحة فاضية. قولنا المشكلة — وإحنا نجيب الفكرة.',
    br_name: 'اسمك', br_co: 'الشركة / البراند', br_ch: 'التحدّي',
    br_ph: 'إيه المشكلة اللي محدش حلّها لسه؟',
    br_need: 'محتاج إيه؟', br_when: 'إمتى؟',
    br_wa: 'ابعت على واتساب', br_mail: 'ابعت بالإيميل بدلًا من كده',
    hint0: 'صفر كلمة. بداية مثالية.',
    hint1: 'كلمة. كده بدأنا نتكلم.',
    hint2: 'كلمة. فيه حاجة بتحصل.',
    needs: ['هوية بصرية', 'حملة', 'لانش / إيفنت', 'منتج رقمي', 'محتوى وسوشيال', 'حاجة تانية'],
    whens: ['في أسرع وقت', 'الربع ده', 'بستكشف بس'],
    cf_sub: 'اختار الحجم واليوم والميعاد.',
    cf_size: '١ · الحجم', cf_day: '٢ · اليوم', cf_time: '٣ · الميعاد (بتوقيت القاهرة)',
    cf_wa: 'اطلب القهوة دي', cf_ics: 'ضيفها على تقويمي',
    cups: [['إسبريسو', '١٥ دقيقة · مكالمة سريعة', 'مكالمة'], ['فلات وايت', '٣٠ دقيقة · مكالمة فيديو', 'فيديو'], ['سلو برو', '٦٠ دقيقة · وش لوش، بالترتيب', 'وش لوش']],
    cf_sum_a: 'القاهرة', cf_sum_b: 'بتوقيتك',
    toast_saved: 'ملف الاتصال جاهز — افتحه عشان يتحفظ.',
    toast_need: 'اكتب كام كلمة الأول.',
    wa_say: 'أهلاً ميشيل — مسحت كارت Nothing. خلينا نقول حاجة.',
    wa_prof: 'أهلاً ميشيل — مسحت الكارت. ممكن تبعتلي بروفايل Nothing الكامل؟',
    mail_sub: 'تحدّي لـ Nothing',
  },
};

const CASES = [
  { img: 'made-to-win', c: 'PepsiCo KSA', t: 'Made to Win', en: 'Competitiveness, teamwork and ownership turned into one internal movement.', ar: 'التنافس وروح الفريق والمسؤولية اتحولوا لحركة داخلية واحدة.' },
  { img: 'just-for-alphas', c: 'CR7 Footwear', t: 'Just for Alphas', en: "Ronaldo's ambition, power and iconic status, translated into a footwear attitude.", ar: 'طموح رونالدو وقوته ومكانته الأيقونية اتترجموا لأتيتيود أحذية.' },
  { img: 'golden-glow', c: 'ISIS Pharma Egypt', t: 'The Golden Glow', en: 'The wings of Isis express beauty, efficacy and perfected skin.', ar: 'أجنحة إيزيس بتعبّر عن الجمال والفعالية والبشرة المثالية.' },
  { img: 'hala-neighbour', c: 'Dubai World Trade Centre', t: 'Hala Neighbour', en: 'Shared culture and familiar hospitality, turned into an invitation to explore Dubai.', ar: 'ثقافة مشتركة وضيافة مألوفة اتحولت لدعوة لاكتشاف دبي.' },
  { img: 'painting-over-pain', c: 'Novartis', t: 'Painting Over Your Pain', en: 'Relief reframed as the ability to paint over pain and reclaim everyday movement.', ar: 'الراحة كقدرة على الرسم فوق الألم واسترجاع الحركة اليومية.' },
  { img: 'put-out-heartburn', c: 'Lactel Egypt', t: 'Put Out the Heartburn', en: 'A fire-extinguisher metaphor makes post-meal acidity a sharp seasonal idea.', ar: 'استعارة طفاية الحريق بتحوّل حموضة ما بعد الأكل لفكرة موسمية حادة.' },
  { img: 'fanta-clause', c: 'Fanta Egypt', t: 'Fanta Clause', en: 'Santa becomes Fanta Clause — a seasonal code made fresh and ownable.', ar: 'سانتا بقى Fanta Clause — كود موسمي مألوف بقى جديد وملك البراند.' },
  { img: 'bloom-freely', c: 'Novartis — Jakavi', t: 'Bloom Freely', en: 'A cinematic nature metaphor for freedom and returning life.', ar: 'استعارة سينمائية من الطبيعة عن الحرية وعودة الحياة.' },
  { img: 'adjust-strings', c: 'Pharco — Depovit B12', t: 'Adjust the Strings', en: 'Nerves become musical strings: tuning the body back to harmony.', ar: 'الأعصاب بقت أوتار موسيقية: ضبط الجسم من جديد.' },
  { img: 'reach-out-hope', c: 'Pharco — Tecnovula', t: 'Reach Out to Hope', en: 'An egg becomes a rising sun: fertility as a new beginning.', ar: 'البويضة بقت شمس بتطلع: الخصوبة كبداية جديدة.' },
];

const CLIENTS = ['Pharco', 'Abbott', 'Novartis', 'Novo Nordisk', 'Nestlé', 'AbbVie', 'Amgen', 'AstraZeneca', 'Sandoz', 'Boehringer Ingelheim', 'Johnson & Johnson', 'PepsiCo', 'Hikma', 'SPIMACO', 'Dubai World Trade Centre', 'Fanta', 'Janssen', 'Bioderma'];

const SLOTS = [10, 12, 14, 16, 18];

/* =========================================================
   HELPERS
   ========================================================= */
function waUrl(text: string) {
  return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
}

function fold(line: string): string {
  const out: string[] = [];
  while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); }
  out.push(line);
  return out.join('\r\n');
}

function wordCount(s: string) {
  return (s.trim().match(/\S+/g) || []).length;
}

function cairoOffsetMin(d: Date): number {
  const s = new Intl.DateTimeFormat('en-US', { timeZone: CFG.tz, timeZoneName: 'longOffset' }).format(d);
  const m = s.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return 120;
  return (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + (+m[3] || 0));
}

function cairoDate(y: number, mo: number, d: number, h: number): Date {
  const g = Date.UTC(y, mo, d, h, 0);
  return new Date(g - cairoOffsetMin(new Date(g)) * 60000);
}

interface DayOption { y: number; m: number; d: number; label: string; }

function nextDays(lang: Lang): DayOption[] {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: CFG.tz, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(new Date()).map(x => [x.type, x.value])
  );
  const out: DayOption[] = [];
  for (let i = 1; out.length < 6 && i < 20; i++) {
    const u = new Date(Date.UTC(+p.year, +p.month - 1, +p.day + i));
    const wd = u.getUTCDay();
    if (wd === 5 || wd === 6) continue;
    out.push({
      y: u.getUTCFullYear(), m: u.getUTCMonth(), d: u.getUTCDate(),
      label: u.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }),
    });
  }
  return out;
}

function downloadFile(name: string, mime: string, content: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
}

/* =========================================================
   CSS
   ========================================================= */
const CSS = `
@import url('https://cdn.jsdelivr.net/npm/@fontsource/outfit@5/200.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/outfit@5/300.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/outfit@5/500.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/outfit@5/700.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/tajawal@5/300.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/tajawal@5/500.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/tajawal@5/800.css');

#qr-root {
  --navy:#0B1A28; --navy-2:#102236; --navy-3:#16304A; --yellow:#F0B31C; --yellow-2:#FFD15C;
  --ink:#F5F1E8; --muted:#9DB0C2; --line:rgba(240,179,28,.28);
  --r:22px;
}
#qr-root *, #qr-root *::before, #qr-root *::after { box-sizing:border-box; margin:0; padding:0; -webkit-tap-highlight-color:transparent; }
#qr-root { background:var(--navy); color:var(--ink); line-height:1.5; min-height:100vh; overflow-x:hidden; -webkit-font-smoothing:antialiased; position:relative; }
#qr-root.lock { overflow:hidden; }
#qr-root::before { content:""; position:fixed; inset:0; pointer-events:none; z-index:0; opacity:.07;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
#qr-root a { color:inherit; text-decoration:none; }
#qr-root button { font:inherit; color:inherit; background:none; border:0; cursor:pointer; text-align:start; }
#qr-root :focus-visible { outline:2px solid var(--yellow); outline-offset:3px; border-radius:8px; }
#qr-root .wrap { position:relative; z-index:1; max-width:560px; margin:0 auto; padding:0 20px; }

/* HERO */
#qr-root .hero { position:relative; min-height:100svh; display:flex; flex-direction:column; padding-block:max(18px,env(safe-area-inset-top)) 28px; overflow:hidden; }
#qr-root .glow { position:absolute; width:140vmin; height:140vmin; left:50%; top:38%; translate:-50% -50%; border-radius:50%; pointer-events:none; background:radial-gradient(circle,rgba(240,179,28,.16) 0%,rgba(240,179,28,.05) 35%,transparent 62%); animation:qr-breathe 6s ease-in-out infinite; transition:left .3s ease-out,top .3s ease-out; }
@keyframes qr-breathe { 50%{scale:1.08;opacity:.8} }
#qr-root .bgring { position:absolute; inset-inline-end:-18vmin; top:10%; width:90vmin; opacity:.05; pointer-events:none; animation:qr-drift 40s linear infinite; }
@keyframes qr-drift { to{rotate:360deg} }
#qr-root .topbar { display:flex; align-items:center; justify-content:space-between; position:relative; z-index:2; }
#qr-root .topbar img { height:34px; width:auto; display:block; }
#qr-root .lang { border:1px solid var(--line); border-radius:99px; padding:7px 14px; font-size:13px; font-weight:500; letter-spacing:.08em; color:var(--yellow); transition:.25s; }
#qr-root .lang:hover { background:var(--yellow); color:var(--navy); }
#qr-root .stage { flex:1; display:flex; flex-direction:column; justify-content:center; position:relative; z-index:2; padding-block:34px 10px; }
#qr-root .ring { width:92px; height:92px; margin-bottom:26px; animation:qr-ringin 1.4s cubic-bezier(.2,.8,.2,1) both; }
#qr-root .ring img { width:100%; height:100%; object-fit:contain; display:block; }
@keyframes qr-ringin { from{opacity:0;scale:.4;rotate:-140deg} }
#qr-root .eyebrow { font-size:clamp(17px,4.8vw,22px); font-weight:200; letter-spacing:.14em; text-transform:uppercase; color:var(--muted); animation:qr-rise .9s .35s both; }
#qr-root[dir=rtl] .eyebrow { letter-spacing:0; text-transform:none; font-weight:300; }
#qr-root h1.big { font-size:clamp(64px,21vw,112px); line-height:.95; font-weight:700; letter-spacing:-.035em; margin-block:8px 0; color:var(--yellow); display:flex; align-items:baseline; flex-wrap:wrap; animation:qr-rise .9s .5s both; }
#qr-root[dir=rtl] h1.big { letter-spacing:0; font-weight:800; line-height:1.15; }
#qr-root .slot { display:inline-block; position:relative; overflow:hidden; vertical-align:bottom; height:1em; line-height:1em; }
#qr-root .slot span { display:block; transition:transform .7s cubic-bezier(.7,0,.2,1),opacity .5s; white-space:pre; }
#qr-root .slot .b { position:absolute; inset-inline-start:0; top:0; transform:translateY(105%); opacity:0; }
#qr-root .slot.flip .a { transform:translateY(-105%); opacity:0; }
#qr-root .slot.flip .b { transform:none; opacity:1; }
#qr-root .thing { color:var(--ink); transition:color .6s; }
#qr-root .slot.flip ~ .thing { color:var(--yellow-2); }
#qr-root h1.big .dot { color:var(--ink); }
#qr-root .lede { margin-top:22px; font-size:clamp(16px,4.4vw,19px); color:var(--ink); opacity:.86; max-width:30ch; animation:qr-rise .9s .7s both; }
@keyframes qr-rise { from{opacity:0;translate:0 18px} }
#qr-root .idcard { position:relative; z-index:2; border:1px solid var(--line); border-radius:var(--r); padding:18px 20px; display:flex; align-items:center; gap:16px; background:linear-gradient(135deg,rgba(22,48,74,.7),rgba(16,34,54,.5)); backdrop-filter:blur(8px); animation:qr-rise .9s .9s both; }
#qr-root .idcard .bar { width:3px; align-self:stretch; background:var(--yellow); border-radius:3px; }
#qr-root .idcard b { display:block; font-weight:700; font-size:20px; letter-spacing:.01em; }
#qr-root .idcard span { display:block; color:var(--muted); font-size:14px; }
#qr-root .idcard em { font-style:normal; color:var(--yellow); font-size:13px; letter-spacing:.12em; text-transform:uppercase; font-weight:500; }
#qr-root[dir=rtl] .idcard em { letter-spacing:0; text-transform:none; }
#qr-root .cue { margin-top:20px; text-align:center; color:var(--muted); font-size:12px; letter-spacing:.3em; text-transform:uppercase; position:relative; z-index:2; animation:qr-rise .9s 1.1s both; }
#qr-root[dir=rtl] .cue { letter-spacing:0; font-size:13px; }
#qr-root .cue i { display:block; width:1px; height:34px; margin:10px auto 0; background:linear-gradient(var(--yellow),transparent); animation:qr-drip 1.8s ease-in-out infinite; }
@keyframes qr-drip { 0%{transform:scaleY(0);transform-origin:top} 50%{transform:scaleY(1);transform-origin:top} 51%{transform-origin:bottom} 100%{transform:scaleY(0);transform-origin:bottom} }

/* ACTIONS */
#qr-root .sec-title { font-size:clamp(26px,7.4vw,36px); font-weight:700; letter-spacing:-.02em; line-height:1.1; padding-block:46px 8px; }
#qr-root .sec-title em { font-style:normal; color:var(--yellow); }
#qr-root[dir=rtl] .sec-title { letter-spacing:0; font-weight:800; line-height:1.3; }
#qr-root .sec-sub { color:var(--muted); margin-bottom:22px; }
#qr-root .acts { display:grid; gap:12px; padding-bottom:10px; }
#qr-root .act { position:relative; display:grid; grid-template-columns:auto 1fr auto; gap:4px 16px; align-items:center; padding:20px 20px 20px 18px; border-radius:var(--r); border:1px solid rgba(255,255,255,.1); background:var(--navy-2); overflow:hidden; isolation:isolate; transition:color .35s,border-color .35s,transform .25s; opacity:0; translate:0 26px; }
#qr-root .act.in { opacity:1; translate:0 0; transition:opacity .7s,translate .7s cubic-bezier(.2,.8,.2,1),color .35s,border-color .35s,transform .25s; }
#qr-root .act::before { content:""; position:absolute; inset:0; background:var(--yellow); z-index:-1; transform:scaleY(0); transform-origin:bottom; transition:transform .45s cubic-bezier(.7,0,.2,1); }
#qr-root .act:hover::before,#qr-root .act:focus-visible::before,#qr-root .act:active::before { transform:scaleY(1); }
#qr-root .act:hover,#qr-root .act:focus-visible,#qr-root .act:active { color:var(--navy); border-color:var(--yellow); }
#qr-root .act:active { transform:scale(.985); }
#qr-root .act .n { grid-row:1/4; font-size:13px; font-weight:500; color:var(--yellow); letter-spacing:.1em; align-self:start; padding-top:5px; transition:color .35s; min-width:22px; }
#qr-root .act:hover .n,#qr-root .act:focus-visible .n,#qr-root .act:active .n { color:var(--navy); }
#qr-root .act .k { font-size:12px; letter-spacing:.16em; text-transform:uppercase; color:var(--muted); transition:color .35s; grid-column:2; }
#qr-root[dir=rtl] .act .k { letter-spacing:0; text-transform:none; font-size:13px; }
#qr-root .act:hover .k,#qr-root .act:focus-visible .k,#qr-root .act:active .k { color:rgba(11,26,40,.7); }
#qr-root .act .t { font-size:clamp(25px,7vw,32px); font-weight:700; letter-spacing:-.025em; line-height:1.08; grid-column:2; }
#qr-root[dir=rtl] .act .t { letter-spacing:0; font-weight:800; line-height:1.25; }
#qr-root .act .d { font-size:15px; color:var(--muted); grid-column:2; transition:color .35s; }
#qr-root .act:hover .d,#qr-root .act:focus-visible .d,#qr-root .act:active .d { color:rgba(11,26,40,.82); }
#qr-root .act .go { grid-column:3; grid-row:1/4; width:44px; height:44px; border-radius:50%; border:1px solid var(--line); display:grid; place-items:center; transition:.35s; flex-shrink:0; }
#qr-root .act .go svg { width:20px; height:20px; stroke:currentColor; fill:none; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }
#qr-root .act:hover .go,#qr-root .act:focus-visible .go,#qr-root .act:active .go { background:var(--navy); border-color:var(--navy); color:var(--yellow); rotate:-45deg; }
#qr-root[dir=rtl] .act:hover .go,#qr-root[dir=rtl] .act:focus-visible .go { rotate:45deg; }
#qr-root .flip-rtl { transform:scaleX(-1); }
#qr-root .act.done { border-color:var(--yellow); }

/* CLIENTS TICKER */
#qr-root .proof { padding-block:46px 12px; }
#qr-root .proof p { font-size:13px; letter-spacing:.22em; text-transform:uppercase; color:var(--muted); margin-bottom:14px; }
#qr-root[dir=rtl] .proof p { letter-spacing:0; font-size:14px; }
#qr-root .marq { overflow:hidden; mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent); -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent); direction:ltr; }
#qr-root .marq div { display:flex; width:max-content; gap:34px; animation:qr-scroll 38s linear infinite; font-size:24px; font-weight:200; white-space:nowrap; }
#qr-root .marq b { font-weight:500; color:var(--yellow); }
@keyframes qr-scroll { to{transform:translateX(-50%)} }

/* BAND + FOOTER */
#qr-root .band { margin-top:44px; background:var(--yellow); color:var(--navy); overflow:hidden; position:relative; z-index:1; direction:ltr; }
#qr-root .band div { display:flex; width:max-content; animation:qr-scroll 22s linear infinite; padding-block:16px; font-size:clamp(22px,6vw,30px); font-weight:700; letter-spacing:-.02em; white-space:nowrap; }
#qr-root .band span { padding-inline:22px; }
#qr-root .band span::after { content:"∅"; margin-inline-start:44px; font-weight:300; }
#qr-root footer { position:relative; z-index:1; padding-block:34px calc(34px + env(safe-area-inset-bottom)); text-align:center; color:var(--muted); font-size:14px; }
#qr-root footer img { height:30px; margin:0 auto 18px; display:block; }
#qr-root footer a { color:var(--ink); border-bottom:1px solid var(--line); }
#qr-root footer p+p { margin-top:6px; }
#qr-root .socials { display:flex; justify-content:center; gap:18px; margin-block:18px; font-size:13px; letter-spacing:.12em; text-transform:uppercase; }
#qr-root .socials a { border:0 !important; color:var(--yellow); }

/* SHEETS */
#qr-root .veil { position:fixed; inset:0; background:rgba(5,12,20,.72); backdrop-filter:blur(6px); z-index:50; opacity:0; pointer-events:none; transition:opacity .35s; }
#qr-root .veil.on { opacity:1; pointer-events:auto; }
#qr-root .sheet { position:fixed; inset-inline:0; bottom:0; margin-inline:auto; width:100%; max-width:620px; max-height:93svh; background:var(--navy-2); border:1px solid var(--line); border-bottom:0; border-radius:30px 30px 0 0; z-index:60; transform:translateY(105%); transition:transform .5s cubic-bezier(.2,.8,.2,1); display:flex; flex-direction:column; visibility:hidden; }
#qr-root .sheet.on { transform:none; visibility:visible; }
#qr-root .sheet.drag { transition:none; }
#qr-root .grab { padding:12px 0 6px; cursor:grab; touch-action:none; flex:none; }
#qr-root .grab i { display:block; width:44px; height:4px; border-radius:4px; background:rgba(255,255,255,.25); margin:0 auto; }
#qr-root .sh-head { display:flex; justify-content:space-between; align-items:flex-start; gap:14px; padding:8px 22px 14px; flex:none; }
#qr-root .sh-head h2 { font-size:clamp(28px,8vw,38px); font-weight:700; letter-spacing:-.025em; line-height:1.05; color:var(--yellow); }
#qr-root[dir=rtl] .sh-head h2 { letter-spacing:0; font-weight:800; line-height:1.3; }
#qr-root .sh-head p { color:var(--muted); font-size:15px; margin-top:6px; }
#qr-root .x { flex:none; width:40px; height:40px; border-radius:50%; border:1px solid var(--line); display:grid; place-items:center; font-size:20px; line-height:1; color:var(--ink); transition:.25s; }
#qr-root .x:hover { background:var(--yellow); color:var(--navy); }
#qr-root .sh-body { overflow:auto; padding:4px 22px calc(26px + env(safe-area-inset-bottom)); overscroll-behavior:contain; }

/* CASE STUDIES */
#qr-root .cs { display:flex; gap:14px; overflow-x:auto; scroll-snap-type:x mandatory; padding:4px 22px 6px; margin-inline:-22px; scrollbar-width:none; }
#qr-root .cs::-webkit-scrollbar { display:none; }
#qr-root .case { flex:none; width:min(82%,340px); scroll-snap-align:center; border-radius:20px; overflow:hidden; background:var(--navy); border:1px solid rgba(255,255,255,.1); }
#qr-root .case img { display:block; width:100%; aspect-ratio:760/457; object-fit:cover; background:var(--navy-3); }
#qr-root .case div { padding:14px 16px 18px; }
#qr-root .case small { display:block; color:var(--yellow); font-size:12px; letter-spacing:.14em; text-transform:uppercase; font-weight:500; }
#qr-root[dir=rtl] .case small { letter-spacing:0; font-size:13px; }
#qr-root .case h3 { font-size:21px; font-weight:700; letter-spacing:-.015em; margin:4px 0 6px; line-height:1.15; }
#qr-root .case p { font-size:14px; color:var(--muted); line-height:1.5; }
#qr-root .case.last { display:grid; place-items:center; text-align:center; background:var(--yellow); color:var(--navy); min-height:260px; padding:20px; }
#qr-root .case.last h3 { font-size:26px; color:var(--navy); }
#qr-root .case.last p { color:rgba(11,26,40,.8); }
#qr-root .dots { display:flex; gap:6px; justify-content:center; margin-block:16px 4px; }
#qr-root .dots i { width:6px; height:6px; border-radius:50%; background:rgba(255,255,255,.22); transition:.3s; display:block; }
#qr-root .dots i.on { background:var(--yellow); width:20px; border-radius:6px; }

/* FORMS */
#qr-root label.f { display:block; margin-bottom:14px; }
#qr-root label.f>span, #qr-root .lab { display:block; font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--muted); margin-bottom:7px; }
#qr-root[dir=rtl] label.f>span, #qr-root[dir=rtl] .lab { letter-spacing:0; font-size:13px; }
#qr-root input.in, #qr-root textarea.in { width:100%; background:var(--navy); border:1px solid rgba(255,255,255,.14); border-radius:14px; color:var(--ink); font:inherit; font-weight:400; font-size:16px; padding:14px 16px; transition:border-color .25s; }
#qr-root input.in:focus, #qr-root textarea.in:focus { outline:0; border-color:var(--yellow); }
#qr-root textarea.in { min-height:120px; resize:vertical; }
#qr-root .hint { font-size:13px; color:var(--yellow); margin-top:7px; min-height:20px; }
#qr-root .chips { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px; }
#qr-root .chip { border:1px solid rgba(255,255,255,.18); border-radius:99px; padding:9px 15px; font-size:14px; font-weight:400; transition:.2s; user-select:none; cursor:pointer; }
#qr-root .chip:hover { border-color:var(--yellow); }
#qr-root .chip[aria-pressed=true], #qr-root .chip[aria-checked=true] { background:var(--yellow); border-color:var(--yellow); color:var(--navy); font-weight:500; }
#qr-root .btn { display:flex; align-items:center; justify-content:center; gap:10px; width:100%; padding:16px 20px; border-radius:16px; font-weight:700; font-size:17px; background:var(--yellow); color:var(--navy); transition:.25s; text-align:center; cursor:pointer; border:none; font-family:inherit; }
#qr-root .btn:hover { background:var(--yellow-2); }
#qr-root .btn.ghost { background:transparent; color:var(--ink); border:1px solid var(--line); font-weight:500; }
#qr-root .btn.ghost:hover { border-color:var(--yellow); color:var(--yellow); }
#qr-root .btn:disabled { opacity:.4; pointer-events:none; }
#qr-root .btns { display:grid; gap:10px; margin-top:6px; }
#qr-root .btn svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }
#qr-root .cups { display:grid; gap:10px; margin-bottom:18px; }
#qr-root .cup { border:1px solid rgba(255,255,255,.16); border-radius:16px; padding:14px 16px; display:flex; justify-content:space-between; align-items:center; gap:12px; transition:.2s; cursor:pointer; background:none; color:inherit; font:inherit; width:100%; text-align:start; }
#qr-root .cup b { font-size:18px; font-weight:700; display:block; }
#qr-root .cup span { font-size:14px; color:var(--muted); }
#qr-root .cup em { font-style:normal; font-size:13px; color:var(--yellow); white-space:nowrap; }
#qr-root .cup[aria-checked=true] { background:var(--yellow); border-color:var(--yellow); color:var(--navy); }
#qr-root .cup[aria-checked=true] span, #qr-root .cup[aria-checked=true] em { color:rgba(11,26,40,.75); }
#qr-root .sum { font-size:14px; color:var(--muted); margin:2px 0 14px; min-height:21px; }
#qr-root .sum b { color:var(--ink); font-weight:500; }
#qr-root .toast { position:fixed; left:50%; bottom:max(24px,env(safe-area-inset-bottom)); translate:-50% 30px; background:var(--yellow); color:var(--navy); font-weight:500; padding:12px 20px; border-radius:99px; z-index:80; opacity:0; pointer-events:none; transition:.4s; max-width:90vw; text-align:center; }
#qr-root .toast.on { opacity:1; translate:-50% 0; }

@media (min-width:700px) {
  #qr-root .wrap { max-width:620px; }
  #qr-root .sheet { border-radius:30px; bottom:5vh; border-bottom:1px solid var(--line); }
}
@media (prefers-reduced-motion:reduce) {
  #qr-root *, #qr-root *::before, #qr-root *::after { animation:none!important; transition-duration:.01ms!important; }
  #qr-root .act { opacity:1; translate:0 0; }
}
`;

/* =========================================================
   COMPONENT
   ========================================================= */
export default function QRPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [flipped, setFlipped] = useState(false);
  const [savedState, setSavedState] = useState(false);
  const [openSheet, setOpenSheet] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastOn, setToastOn] = useState(false);
  const [actsIn, setActsIn] = useState<boolean[]>([false, false, false, false, false, false]);
  const [activeDot, setActiveDot] = useState(0);

  // Brief form
  const [needSel, setNeedSel] = useState<Set<number>>(new Set());
  const [whenSel, setWhenSel] = useState(0);
  const [bName, setBName] = useState('');
  const [bCo, setBCo] = useState('');
  const [bText, setBText] = useState('');

  // Coffee form
  const [cup, setCup] = useState(1);
  const [coffeeDay, setCoffeeDay] = useState<number | null>(null);
  const [coffeeTime, setCoffeeTime] = useState<number | null>(null);
  const [cName, setCName] = useState('');
  const [days, setDays] = useState<DayOption[]>([]);

  const rootRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const actRefs = useRef<(HTMLElement | null)[]>([]);
  const casesSheetRef = useRef<HTMLElement>(null);
  const briefSheetRef = useRef<HTMLElement>(null);
  const coffeeSheetRef = useRef<HTMLElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const dragState = useRef<{ y0: number | null; dy: number; sheetEl: HTMLElement | null }>({ y0: null, dy: 0, sheetEl: null });

  const tt = useCallback((k: string): unknown => {
    return (T[lang] as Record<string, unknown>)[k] ?? (T.en as Record<string, unknown>)[k];
  }, [lang]);

  // Init lang
  useEffect(() => {
    let initial: Lang = 'en';
    try {
      const stored = localStorage.getItem('nothing_lang') as Lang | null;
      initial = stored ?? ((navigator.language || '').startsWith('ar') ? 'ar' : 'en');
    } catch { /* noop */ }
    setLang(initial);
  }, []);

  // Update days when lang changes
  useEffect(() => {
    setDays(nextDays(lang));
    try { localStorage.setItem('nothing_lang', lang); } catch { /* noop */ }
  }, [lang]);

  // Hero flip animation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    let on = false;
    let timer: ReturnType<typeof setTimeout>;
    const loop = () => { on = !on; setFlipped(on); timer = setTimeout(loop, on ? 1700 : 3200); };
    const init = setTimeout(loop, 3000);
    return () => { clearTimeout(init); clearTimeout(timer); };
  }, []);

  // Mouse glow tracking
  useEffect(() => {
    const handler = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !glowRef.current) return;
      glowRef.current.style.left = (e.clientX / window.innerWidth * 30 + 35) + '%';
      glowRef.current.style.top = (e.clientY / window.innerHeight * 20 + 30) + '%';
    };
    document.addEventListener('pointermove', handler);
    return () => document.removeEventListener('pointermove', handler);
  }, []);

  // Scroll reveal for action cards
  useEffect(() => {
    const els = actRefs.current.filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = els.indexOf(entry.target as HTMLElement);
          if (idx !== -1) setActsIn(prev => { const n = [...prev]; n[idx] = true; return n; });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach((el, i) => { el.style.transitionDelay = (i % 2) * 60 + 'ms'; io.observe(el); });
    return () => io.disconnect();
  }, []);

  // Keyboard close sheet
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeSheet(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  });

  // Lock body when sheet open
  useEffect(() => {
    if (rootRef.current) rootRef.current.classList.toggle('lock', openSheet !== null);
  }, [openSheet]);

  /* ---- helpers ---- */
  function showToast(msg: string) {
    setToastMsg(msg);
    setToastOn(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastOn(false), 2800);
  }

  function openSheetById(id: string) {
    lastFocusRef.current = document.activeElement as HTMLElement;
    setOpenSheet(id);
    setTimeout(() => {
      const el = document.querySelector(`#sheet-${id} .x`) as HTMLElement;
      el?.focus({ preventScroll: true });
    }, 350);
  }

  function closeSheet() {
    const sheetRefs = { cases: casesSheetRef, brief: briefSheetRef, coffee: coffeeSheetRef };
    if (openSheet && sheetRefs[openSheet as keyof typeof sheetRefs]?.current) {
      sheetRefs[openSheet as keyof typeof sheetRefs].current!.style.transform = '';
    }
    setOpenSheet(null);
    lastFocusRef.current?.focus({ preventScroll: true });
  }

  /* ---- vCard ---- */
  async function handleSaveContact() {
    let avatarB64 = '';
    try {
      const res = await fetch('/qr/avatar.jpg');
      const blob = await res.blob();
      avatarB64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(blob);
      });
    } catch { /* skip photo if fetch fails */ }

    const esc = (s: string) => s.replace(/([,;])/g, '\\$1');
    const lines = [
      'BEGIN:VCARD', 'VERSION:3.0',
      'N:Medhat;Michael;;;', 'FN:Michael Medhat',
      'ORG:Nothing Advertising Agency', 'TITLE:Founder & Managing Director',
      'TEL;TYPE=CELL,VOICE:+' + CFG.whatsapp,
      'EMAIL;TYPE=INTERNET,WORK:' + CFG.email,
      'EMAIL;TYPE=INTERNET,WORK:info@nothing-ads.com',
      'URL:' + CFG.site, 'URL:' + CFG.linkedin,
      'ADR;TYPE=WORK:;;' + esc('2 Almaza Main St., corner of Al Thawra Main St.') + ';Cairo;;;Egypt',
      'NOTE:Everything starts as Nothing. — Nothing Advertising Agency',
      ...(avatarB64 ? ['PHOTO;ENCODING=b;TYPE=JPEG:' + avatarB64] : []),
      'END:VCARD',
    ];
    downloadFile('Michael-Medhat-Nothing.vcf', 'text/vcard;charset=utf-8', lines.map(fold).join('\r\n') + '\r\n');
    setSavedState(true);
    showToast(tt('toast_saved') as string);
  }

  /* ---- brief ---- */
  const bWords = wordCount(bText);
  const bEnabled = bWords >= 3;

  function briefText() {
    const needsList = [...needSel].sort().map(i => (T.en.needs as string[])[i]).join(', ') || '—';
    return `NEW CHALLENGE FOR NOTHING\n\nName: ${bName || '—'}\nCompany: ${bCo || '—'}\nNeed: ${needsList}\nWhen: ${(T.en.whens as string[])[whenSel]}\n\nThe challenge:\n${bText.trim()}`;
  }

  /* ---- coffee ---- */
  function pickDate(): Date | null {
    if (coffeeDay === null || coffeeTime === null || !days[coffeeDay]) return null;
    const d = days[coffeeDay];
    return cairoDate(d.y, d.m, d.d, SLOTS[coffeeTime]);
  }

  const coffeeDate = pickDate();
  const coffeeOk = coffeeDate !== null;

  function coffeeSum(): string {
    if (!coffeeOk || coffeeDay === null || coffeeTime === null) return '';
    const loc = coffeeDate!.toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
    const cairo = String(SLOTS[coffeeTime]).padStart(2, '0') + ':00';
    return `${(T.en.cups as string[][])[cup][0]} · ${days[coffeeDay]?.label ?? ''} · ${cairo} ${tt('cf_sum_a') as string}${loc !== cairo ? ` · ${tt('cf_sum_b') as string} ${loc}` : ''}`;
  }

  /* ---- drag-to-close ---- */
  function handleGrabDown(e: React.PointerEvent, sheetEl: HTMLElement) {
    dragState.current = { y0: e.clientY, dy: 0, sheetEl };
    sheetEl.classList.add('drag');
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function handleGrabMove(e: React.PointerEvent) {
    const { y0, sheetEl } = dragState.current;
    if (y0 === null || !sheetEl) return;
    const dy = Math.max(0, e.clientY - y0);
    dragState.current.dy = dy;
    sheetEl.style.transform = `translateY(${dy}px)`;
  }

  function handleGrabEnd(sheetEl: HTMLElement) {
    if (dragState.current.y0 === null) return;
    sheetEl.classList.remove('drag');
    dragState.current.y0 = null;
    if (dragState.current.dy > 110) closeSheet();
    else sheetEl.style.transform = '';
  }

  /* ---- render helpers ---- */
  const isAr = lang === 'ar';
  const cupsData = tt('cups') as string[][];
  const needsData = tt('needs') as string[];
  const whensData = tt('whens') as string[];
  const totalDots = CASES.length + 1;
  const sumText = coffeeSum();
  const bHint = bWords === 0
    ? tt('hint0') as string
    : `${bWords} ${bWords < 12 ? tt('hint2') as string : tt('hint1') as string}`;

  /* ---- Grab handlers factories ---- */
  const grabProps = (sheetRef: React.RefObject<HTMLElement | null>) => ({
    onPointerDown: (e: React.PointerEvent) => sheetRef.current && handleGrabDown(e, sheetRef.current),
    onPointerMove: handleGrabMove,
    onPointerUp: () => sheetRef.current && handleGrabEnd(sheetRef.current),
    onPointerCancel: () => sheetRef.current && handleGrabEnd(sheetRef.current),
  });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div
        id="qr-root"
        ref={rootRef}
        dir={isAr ? 'rtl' : 'ltr'}
        style={{ fontWeight: 300, fontFamily: isAr ? "'Tajawal','Outfit',system-ui,sans-serif" : "'Outfit',system-ui,sans-serif" }}
      >
        {/* ===== HERO ===== */}
        <header className="hero">
          <div className="glow" ref={glowRef} aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bgring" src="/qr/icon.png" alt="" aria-hidden="true" />
          <div className="wrap" style={{ display: 'flex', flexDirection: 'column', flex: 1, width: '100%' }}>
            <div className="topbar">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/qr/logo.png" alt="Nothing Advertising Agency" />
              <button className="lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label="Switch language">
                {isAr ? 'EN' : 'عربي'}
              </button>
            </div>

            <div className="stage">
              <div className="ring">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/qr/icon.png" alt="" />
              </div>
              <p className="eyebrow">{tt('eyebrow') as string}</p>
              <h1
                className="big"
                aria-label={isAr ? 'لا شيء.' : 'Nothing.'}
                onClick={() => setFlipped(f => !f)}
                style={{ cursor: 'pointer' }}
              >
                <span className={`slot${flipped ? ' flip' : ''}`}>
                  <span className="a">{isAr ? 'لا ' : 'No'}</span>
                  <span className="b">{isAr ? ' ' : 'Some'}</span>
                </span>
                <span className="thing" style={{ color: flipped ? 'var(--yellow-2)' : 'var(--ink)', transition: 'color .6s' }}>
                  {isAr ? 'شيء' : 'thing'}
                </span>
                <span className="dot">.</span>
              </h1>
              <p className="lede">{tt('lede') as string}</p>
            </div>

            <div className="idcard">
              <div className="bar" />
              <div>
                <b>Michael Medhat</b>
                <span>{tt('role') as string}</span>
                <em>Nothing Advertising Agency</em>
              </div>
            </div>
            <div className="cue">
              <span>{tt('cue') as string}</span>
              <i />
            </div>
          </div>
        </header>

        {/* ===== ACTIONS ===== */}
        <main className="wrap">
          <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: tt('sec_title') as string }} />
          <p className="sec-sub">{tt('sec_sub') as string}</p>

          <nav className="acts" aria-label="Actions">
            <button
              className={`act${actsIn[0] ? ' in' : ''}${savedState ? ' done' : ''}`}
              ref={el => { actRefs.current[0] = el; }}
              onClick={handleSaveContact}
            >
              <span className="n">01</span>
              <span className="k">{tt('k1') as string}</span>
              <span className="t">{savedState ? tt('saved_t') as string : tt('t1') as string}</span>
              <span className="d">{savedState ? tt('saved_d') as string : tt('d1') as string}</span>
              <span className="go"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
            </button>

            <a
              className={`act${actsIn[1] ? ' in' : ''}`}
              ref={el => { actRefs.current[1] = el; }}
              href={waUrl(tt('wa_say') as string)}
              target="_blank" rel="noopener"
            >
              <span className="n">02</span>
              <span className="k">{tt('k2') as string}</span>
              <span className="t">{tt('t2') as string}</span>
              <span className="d">{tt('d2') as string}</span>
              <span className="go">
                <svg viewBox="0 0 24 24" className={isAr ? 'flip-rtl' : ''}>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>

            <button
              className={`act${actsIn[2] ? ' in' : ''}`}
              ref={el => { actRefs.current[2] = el; }}
              onClick={() => openSheetById('cases')}
            >
              <span className="n">03</span>
              <span className="k">{tt('k3') as string}</span>
              <span className="t">{tt('t3') as string}</span>
              <span className="d">{tt('d3') as string}</span>
              <span className="go">
                <svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
              </span>
            </button>

            <button
              className={`act${actsIn[3] ? ' in' : ''}`}
              ref={el => { actRefs.current[3] = el; }}
              onClick={() => openSheetById('brief')}
            >
              <span className="n">04</span>
              <span className="k">{tt('k4') as string}</span>
              <span className="t">{tt('t4') as string}</span>
              <span className="d">{tt('d4') as string}</span>
              <span className="go">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12l7-7" /></svg>
              </span>
            </button>

            <button
              className={`act${actsIn[4] ? ' in' : ''}`}
              ref={el => { actRefs.current[4] = el; }}
              onClick={() => openSheetById('coffee')}
            >
              <span className="n">05</span>
              <span className="k">{tt('k5') as string}</span>
              <span className="t">{tt('t5') as string}</span>
              <span className="d">{tt('d5') as string}</span>
              <span className="go">
                <svg viewBox="0 0 24 24"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3" /></svg>
              </span>
            </button>

            <a
              className={`act${actsIn[5] ? ' in' : ''}`}
              ref={el => { actRefs.current[5] = el; }}
              href={CFG.linkedin}
              target="_blank" rel="noopener"
            >
              <span className="n">06</span>
              <span className="k">{tt('k6') as string}</span>
              <span className="t">{tt('t6') as string}</span>
              <span className="d">{tt('d6') as string}</span>
              <span className="go">
                <svg viewBox="0 0 24 24"><path d="M6 9v10M6 5.2v.1M11 19V9m0 4c0-2.2 1.6-4 3.8-4S18 10.6 18 13v6" /></svg>
              </span>
            </a>
          </nav>

          <section className="proof">
            <p>{tt('proof') as string}</p>
            <div className="marq" aria-hidden="true">
              <div>
                {[...CLIENTS, ...CLIENTS].map((c, i) => (
                  <span key={i}>{c}<b>∅</b></span>
                ))}
              </div>
            </div>
          </section>
        </main>

        <div className="band" aria-hidden="true">
          <div>
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i}>{"Let's create something together"}</span>
            ))}
          </div>
        </div>

        <footer>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr/logo.png" alt="Nothing Advertising Agency" />
          <p><a href="https://www.google.com/maps/search/?api=1&query=2+Almaza+Al-Thawra+Main+Street+Cairo+Egypt" target="_blank" rel="noopener">2 Almaza / Al-Thawra Main Street Cairo Egypt</a></p>
          <p><a href={CFG.site} target="_blank" rel="noopener">nothing-ads.com</a></p>
          <div className="socials">
            <a href="https://www.instagram.com/nothing.ads" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.facebook.com/NothingAdsAgency" target="_blank" rel="noopener">Facebook</a>
            <a href={CFG.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </div>
          <p>© 2026 Nothing Advertising Agency</p>
        </footer>

        {/* ===== SHEETS ===== */}
        <div className={`veil${openSheet ? ' on' : ''}`} onClick={closeSheet} />

        {/* Case Studies */}
        <section
          className={`sheet${openSheet === 'cases' ? ' on' : ''}`}
          id="sheet-cases"
          ref={casesSheetRef}
          role="dialog" aria-modal="true" aria-labelledby="h-cases"
        >
          <div className="grab" {...grabProps(casesSheetRef)}><i /></div>
          <div className="sh-head">
            <div><h2 id="h-cases">{tt('t3') as string}</h2><p>{tt('cs_sub') as string}</p></div>
            <button className="x" onClick={closeSheet} aria-label="Close">×</button>
          </div>
          <div className="sh-body">
            <div
              className="cs"
              onScroll={e => {
                const cs = e.currentTarget;
                const kids = [...cs.children];
                const mid = cs.scrollLeft + cs.clientWidth / 2;
                let best = 0, bd = 1e9;
                kids.forEach((k, i) => { const el = k as HTMLElement; const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid); if (dist < bd) { bd = dist; best = i; } });
                setActiveDot(best);
              }}
            >
              {CASES.map(c => (
                <article key={c.img} className="case">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" src={`/qr/${c.img}.jpg`} alt={`${c.c} — ${c.t}`} />
                  <div>
                    <small>{c.c}</small>
                    <h3>{c.t}</h3>
                    <p>{isAr ? c.ar : c.en}</p>
                  </div>
                </article>
              ))}
              <article className="case last">
                <div>
                  <h3>{tt('cs_last_t') as string}</h3>
                  <p>{tt('cs_last_p') as string}</p>
                  <br />
                  <a className="btn" href={CFG.site} target="_blank" rel="noopener" style={{ background: 'var(--navy)', color: 'var(--yellow)' }}>
                    {tt('cs_last_b') as string}
                  </a>
                  <br />
                  <a href={waUrl(tt('wa_prof') as string)} target="_blank" rel="noopener" style={{ fontSize: '14px', borderBottom: '1px solid rgba(11,26,40,.4)' }}>
                    {tt('cs_ask') as string}
                  </a>
                </div>
              </article>
            </div>
            <div className="dots">
              {Array.from({ length: totalDots }).map((_, i) => (
                <i key={i} className={i === activeDot ? 'on' : ''} />
              ))}
            </div>
          </div>
        </section>

        {/* Brief */}
        <section
          className={`sheet${openSheet === 'brief' ? ' on' : ''}`}
          id="sheet-brief"
          ref={briefSheetRef}
          role="dialog" aria-modal="true" aria-labelledby="h-brief"
        >
          <div className="grab" {...grabProps(briefSheetRef)}><i /></div>
          <div className="sh-head">
            <div><h2 id="h-brief">{tt('t4') as string}</h2><p>{tt('br_sub') as string}</p></div>
            <button className="x" onClick={closeSheet} aria-label="Close">×</button>
          </div>
          <div className="sh-body">
            <label className="f">
              <span>{tt('br_name') as string}</span>
              <input className="in" value={bName} onChange={e => setBName(e.target.value)} autoComplete="name" />
            </label>
            <label className="f">
              <span>{tt('br_co') as string}</span>
              <input className="in" value={bCo} onChange={e => setBCo(e.target.value)} autoComplete="organization" />
            </label>
            <label className="f">
              <span>{tt('br_ch') as string}</span>
              <textarea className="in" value={bText} onChange={e => setBText(e.target.value)} placeholder={tt('br_ph') as string} />
              <div className="hint">{bHint}</div>
            </label>
            <div className="lab">{tt('br_need') as string}</div>
            <div className="chips">
              {needsData.map((n, i) => (
                <button
                  key={i} type="button" className="chip"
                  aria-pressed={needSel.has(i) ? 'true' : 'false'}
                  onClick={() => setNeedSel(prev => { const next = new Set(prev); next.has(i) ? next.delete(i) : next.add(i); return next; })}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="lab">{tt('br_when') as string}</div>
            <div className="chips" role="radiogroup">
              {whensData.map((n, i) => (
                <button key={i} type="button" className="chip" role="radio" aria-checked={whenSel === i ? 'true' : 'false'} onClick={() => setWhenSel(i)}>
                  {n}
                </button>
              ))}
            </div>
            <div className="btns">
              <button type="button" className="btn" disabled={!bEnabled}
                onClick={() => { if (!bEnabled) return showToast(tt('toast_need') as string); window.open(waUrl(briefText()), '_blank', 'noopener'); }}>
                <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" className={isAr ? 'flip-rtl' : ''} /></svg>
                <span>{tt('br_wa') as string}</span>
              </button>
              <button type="button" className="btn ghost" disabled={!bEnabled}
                onClick={() => {
                  if (!bEnabled) return showToast(tt('toast_need') as string);
                  const sub = encodeURIComponent((T.en.mail_sub as string) + (bCo ? ' — ' + bCo : ''));
                  location.href = `mailto:${CFG.email}?subject=${sub}&body=${encodeURIComponent(briefText())}`;
                }}>
                {tt('br_mail') as string}
              </button>
            </div>
          </div>
        </section>

        {/* Coffee */}
        <section
          className={`sheet${openSheet === 'coffee' ? ' on' : ''}`}
          id="sheet-coffee"
          ref={coffeeSheetRef}
          role="dialog" aria-modal="true" aria-labelledby="h-coffee"
        >
          <div className="grab" {...grabProps(coffeeSheetRef)}><i /></div>
          <div className="sh-head">
            <div><h2 id="h-coffee">{tt('t5') as string}</h2><p>{tt('cf_sub') as string}</p></div>
            <button className="x" onClick={closeSheet} aria-label="Close">×</button>
          </div>
          <div className="sh-body">
            <div className="lab">{tt('cf_size') as string}</div>
            <div className="cups" role="radiogroup">
              {cupsData.map((c, i) => (
                <button key={i} type="button" className="cup" role="radio" aria-checked={cup === i ? 'true' : 'false'} onClick={() => setCup(i)}>
                  <div><b>{c[0]}</b><span>{c[1]}</span></div>
                  <em>{c[2]}</em>
                </button>
              ))}
            </div>
            <div className="lab">{tt('cf_day') as string}</div>
            <div className="chips" role="radiogroup">
              {days.map((d, i) => (
                <button key={i} type="button" className="chip" role="radio" aria-checked={coffeeDay === i ? 'true' : 'false'} onClick={() => setCoffeeDay(i)}>
                  {d.label}
                </button>
              ))}
            </div>
            <div className="lab">{tt('cf_time') as string}</div>
            <div className="chips" role="radiogroup">
              {SLOTS.map((h, i) => (
                <button key={i} type="button" className="chip" role="radio" aria-checked={coffeeTime === i ? 'true' : 'false'} onClick={() => setCoffeeTime(i)}>
                  {String(h).padStart(2, '0')}:00
                </button>
              ))}
            </div>
            <label className="f">
              <span>{tt('br_name') as string}</span>
              <input className="in" value={cName} onChange={e => setCName(e.target.value)} autoComplete="name" />
            </label>
            <div className="sum">
              {sumText && (
                <><b>{sumText.split(' · ')[0]}</b>{' · ' + sumText.split(' · ').slice(1).join(' · ')}</>
              )}
            </div>
            <div className="btns">
              <button type="button" className="btn" disabled={!coffeeOk}
                onClick={() => {
                  if (!coffeeOk || coffeeDay === null || coffeeTime === null) return;
                  const c = (T.en.cups as string[][])[cup];
                  const d = days[coffeeDay];
                  const day = new Date(Date.UTC(d.y, d.m, d.d)).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
                  const msg = `Hi Michael — ${cName || 'I'} scanned your card.\nCoffee request ☕\n${c[0]} (${c[1]})\n${day} · ${String(SLOTS[coffeeTime]).padStart(2, '0')}:00 Cairo time\nLet me know if it works.`;
                  window.open(waUrl(msg), '_blank', 'noopener');
                }}>
                <svg viewBox="0 0 24 24"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3" /></svg>
                <span>{tt('cf_wa') as string}</span>
              </button>
              <button type="button" className="btn ghost" disabled={!coffeeOk}
                onClick={() => {
                  if (!coffeeDate || coffeeDay === null || coffeeTime === null) return;
                  const s = coffeeDate;
                  const mins = [15, 30, 60][cup];
                  const e = new Date(s.getTime() + mins * 60000);
                  const f = (dt: Date) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
                  const c = (T.en.cups as string[][])[cup];
                  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nothing//Coffee//EN', 'BEGIN:VEVENT',
                    'UID:' + Date.now() + '@nothing-ads.com', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(s), 'DTEND:' + f(e),
                    'SUMMARY:Coffee with Michael Medhat — Nothing ☕',
                    'DESCRIPTION:' + c[0] + ' (' + c[1] + '). Requested via business card. Pending confirmation.',
                    'LOCATION:' + (cup === 2 ? 'Cairo — by arrangement' : 'Online'),
                    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
                  downloadFile('Coffee-with-Michael.ics', 'text/calendar;charset=utf-8', ics);
                }}>
                {tt('cf_ics') as string}
              </button>
            </div>
          </div>
        </section>

        <div className={`toast${toastOn ? ' on' : ''}`} role="status">{toastMsg}</div>
      </div>
    </>
  );
}
