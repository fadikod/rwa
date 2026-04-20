/* Year */
document.getElementById('year').textContent = new Date().getFullYear();

/* Smooth scroll */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id.length>1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth'});
    }
  });
});

/* Reveal on scroll */
const io = new IntersectionObserver(entries=>{
  entries.forEach(entry=>entry.target.classList.toggle('in-view', entry.isIntersecting));
},{threshold:.14});
document.querySelectorAll('[data-reveal]').forEach(el=>io.observe(el));

/* Kebab menu */
const btn  = document.getElementById('kebabBtn');
const list = document.getElementById('kebabMenu');
function closeMenu(){ list.classList.remove('open'); btn?.setAttribute('aria-expanded','false'); }
btn?.addEventListener('click',(e)=>{ e.stopPropagation(); list.classList.toggle('open'); btn.setAttribute('aria-expanded', list.classList.contains('open')); });
document.addEventListener('click', e=>{ if(list && !list.contains(e.target) && !btn?.contains(e.target)) closeMenu(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeMenu(); });

/* ===== Header fade to fully invisible ===== */
(function(){
  const root = document.documentElement;
  const hdr  = document.querySelector('header');
  let ticking = false;

  function onScroll(){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(()=>{
      const y = window.scrollY || window.pageYOffset || 0;
      // reach 0 around ~180px (tweak value to taste)
      const o = Math.max(0, 1 - (y / 180));
      root.style.setProperty('--hdr-o', o.toFixed(3));
      // when effectively 0, hide & disable clicks
      hdr?.classList.toggle('fully-hidden', o <= 0.001);
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();

/* ========= i18n (static dictionary) ========= */
const DICT = {
  en:{
    brand_name:"Refugee Work Agency",
    nav_about:"About", nav_jobs:"Jobs", nav_contact:"Contact",
    hero_title:"Building opportunities for<br/>refugees in the Netherlands",
    hero_sub:"We connect motivated talent with employers who value skills, diversity and inclusion.",
    f1_t:"Job Matching", f1_d:"Connecting refugees with suitable employment opportunities.",
    f2_t:"Training", f2_d:"Providing skills development and vocational training programs.",
    f3_t:"Employer Partnerships", f3_d:"Collaborating with businesses to create inclusive work pipelines.",
    f4_t:"Support & Mentoring", f4_d:"Offering guidance and assistance to help refugees succeed at work.",
    jobs_title:"Latest jobs", jobs_view_all:"View all",
    job1_t:"Warehouse Orderpicker", job1_d:"Physical work, Dutch not required, shift-based.",
    job2_t:"Junior IT Support", job2_d:"Helpdesk, ticketing, basic troubleshooting.", chip_ticketing:"Ticketing",
    job3_t:"Kitchen Assistant", job3_d:"Team player, food safety awareness a plus.",
    chip_flexible_hours:"Flexible hours", chip_entry_level:"Entry level",
    full_time:"Full-time", part_time:"Part-time", flexible:"Flexible",
    badge_no_dutch:"No Dutch required", badge_shifts:"Shifts",
    story_title:"Success Story", story_quote:"Finding my first job here changed everything. The mock interviews and CV help gave me the confidence I needed.",
    story_name:"Amina", story_role:"Hired as Junior IT Support · Rotterdam",
    cta_view_roles:"See open roles", cta_partner:"Partner with us",
    contact_title:"Contact us", contact_sub:"Tell us what you’re looking for. We’ll get back quickly.",
    opt_candidate:"I am a candidate", opt_employer:"I am an employer",
    ph_name:"Your name", ph_email:"Email", ph_message:"Tell us what you need",
    btn_send:"Send message",
    org_name:"Refugee Work Agency", org_blurb:"Based in the Netherlands · Serving employers nationwide",
    org_note:"Replace with real contact details once approved.",
    label_email:"Email", label_phone:"Phone",
    demo:"Demo"
  },
  nl:{
    brand_name:"Refugee Work Agency",
    nav_about:"Over ons", nav_jobs:"Vacatures", nav_contact:"Contact",
    hero_title:"Kansen bouwen voor<br/>vluchtelingen in Nederland",
    hero_sub:"We verbinden gemotiveerd talent met werkgevers die vaardigheden, diversiteit en inclusie waarderen.",
    f1_t:"Jobmatching", f1_d:"Kandidaten koppelen aan passende vacatures.",
    f2_t:"Training", f2_d:"Vaardigheden en sollicitatietrainingen die snel resultaat geven.",
    f3_t:"Partners met werkgevers", f3_d:"Samen opzetten van inclusieve wervingspijplijnen.",
    f4_t:"Begeleiding & mentoring", f4_d:"Persoonlijke begeleiding vóór en na de start op het werk.",
    jobs_title:"Laatste vacatures", jobs_view_all:"Alles bekijken",
    job1_t:"Magazijn Orderpicker", job1_d:"Fysiek werk, geen Nederlands vereist, ploegendienst.",
    job2_t:"Junior IT-Support", job2_d:"Helpdesk, tickets, basis troubleshooting.", chip_ticketing:"Ticketsysteem",
    job3_t:"Keukenassistent", job3_d:"Teamspeler; kennis van voedselveiligheid is een plus.",
    chip_flexible_hours:"Flexibele uren", chip_entry_level:"Instapniveau",
    full_time:"Fulltime", part_time:"Deeltijd", flexible:"Flexibel",
    badge_no_dutch:"Geen Nederlands vereist", badge_shifts:"Ploegendienst",
    story_title:"Succesverhaal", story_quote:"Mijn eerste baan hier maakte echt het verschil. Dankzij oefengesprekken en cv-hulp kreeg ik het vertrouwen dat ik nodig had.",
    story_name:"Amina", story_role:"Aangenomen als Junior IT-Support · Rotterdam",
    cta_view_roles:"Bekijk vacatures", cta_partner:"Werk met ons samen",
    contact_title:"Neem contact op", contact_sub:"Vertel ons waar je naar zoekt. We reageren snel.",
    opt_candidate:"Ik ben kandidaat", opt_employer:"Ik ben werkgever",
    ph_name:"Je naam", ph_email:"E-mail", ph_message:"Vertel wat je nodig hebt",
    btn_send:"Bericht verzenden",
    org_name:"Refugee Work Agency", org_blurb:"Gevestigd in Nederland · Landelijke dekking",
    org_note:"Vervang met echte contactgegevens zodra goedgekeurd.",
    label_email:"E-mail", label_phone:"Telefoon",
    demo:"Demo"
  }
};

function applyTranslations(lang){
  const dict = DICT[lang] || DICT.en;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });
  try{ localStorage.setItem('lang', lang); }catch{}
}

function detectInitialLang(){
  const urlLang=new URLSearchParams(location.search).get('lang');
  if (urlLang && DICT[urlLang]) return urlLang;
  try{
    const saved=localStorage.getItem('lang');
    if (saved && DICT[saved]) return saved;
  }catch{}
  const nav=(navigator.language||'en').slice(0,2).toLowerCase();
  return DICT[nav] ? nav : 'en';
}

/* Language switcher */
document.getElementById('kebabMenu')
  ?.querySelectorAll('.menu-item[data-lang]')
  .forEach(i=>{
    i.addEventListener('click',()=>{
      applyTranslations(i.dataset.lang);
      closeMenu();
    });
  });

/* Init language */
applyTranslations(detectInitialLang());
