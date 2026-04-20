// --- sanity log ---
console.log('apply.js loaded');

// ===== DICTIONARY =====
const DICT = {
  en:{
    brand_name:"Refugee Work Agency",
    nav_about:"About", nav_jobs:"Jobs", nav_contact:"Contact",
    crumb_back:"← Back to jobs",
    apply_title:"Apply — Refugee Work Agency",
    apply_h1:"Apply",
    label_first:"First name", label_last:"Last name",
    label_email:"Email", label_phone:"Phone",
    label_availability:"Availability", label_motivation:"Short motivation",
    ph_first:"Your first name", ph_last:"Your last name",
    ph_email:"Email", ph_phone:"Phone",
    ph_motivation:"Tell us briefly why you’re a good fit…",
    opt_select:"Select…",
    full_time:"Full-time", part_time:"Part-time", flexible:"Flexible", weekends:"Weekends",
    consent_text:"I agree to be contacted about my application.",
    consent_note:"Your data is stored securely and only used for recruitment.",
    btn_submit:"Submit application",
    success_msg:"Thanks! Your application has been received.",
    sum_intro:"You’re applying for",
    badge_no_dutch:"No Dutch required", badge_shifts:"Shifts",
    chip_ticketing:"Ticketing", chip_flexible_hours:"Flexible hours", chip_entry_level:"Entry level",
  },
  nl:{
    brand_name:"Refugee Work Agency",
    nav_about:"Over ons", nav_jobs:"Vacatures", nav_contact:"Contact",
    crumb_back:"← Terug naar vacatures",
    apply_title:"Solliciteren — Refugee Work Agency",
    apply_h1:"Solliciteren",
    label_first:"Voornaam", label_last:"Achternaam",
    label_email:"E-mail", label_phone:"Telefoon",
    label_availability:"Beschikbaarheid", label_motivation:"Korte motivatie",
    ph_first:"Je voornaam", ph_last:"Je achternaam",
    ph_email:"E-mail", ph_phone:"Telefoon",
    ph_motivation:"Leg kort uit waarom je past…",
    opt_select:"Kies…",
    full_time:"Fulltime", part_time:"Deeltijd", flexible:"Flexibel", weekends:"Weekenden",
    consent_text:"Ik ga ermee akkoord dat jullie contact met mij opnemen over mijn sollicitatie.",
    consent_note:"Je gegevens worden veilig opgeslagen en alleen voor werving gebruikt.",
    btn_submit:"Sollicitatie versturen",
    success_msg:"Bedankt! Je sollicitatie is ontvangen.",
    sum_intro:"Je solliciteert voor",
    badge_no_dutch:"Geen Nederlands vereist", badge_shifts:"Ploegendienst",
    chip_ticketing:"Ticketsysteem", chip_flexible_hours:"Flexibele uren", chip_entry_level:"Instapniveau",
  }
};

// ===== Language helpers =====
function applyTranslations(lang){
  const dict = DICT[lang] || DICT.en;
  document.documentElement.lang = lang;

  // Title
  const titleEl = document.querySelector("title[data-i18n='apply_title']");
  if (titleEl) titleEl.textContent = dict.apply_title;

  // Inner text
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  // Placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  // <option> labels
  document.querySelectorAll("select option[data-i18n]").forEach(opt=>{
    const key = opt.getAttribute("data-i18n");
    if (dict[key] !== undefined) opt.textContent = dict[key];
  });

  try{ localStorage.setItem("lang", lang); }catch{}
}

function detectInitialLang(){
  const urlLang=new URLSearchParams(location.search).get("lang");
  if (urlLang && DICT[urlLang]) return urlLang;
  try{
    const saved=localStorage.getItem("lang");
    if (saved && DICT[saved]) return saved;
  }catch{}
  const nav=(navigator.language||"en").slice(0,2).toLowerCase();
  return DICT[nav] ? nav : "en";
}

// ===== Kebab menu =====
const btn  = document.getElementById('kebabBtn');
const list = document.getElementById('kebabMenu');
function closeMenu(){ if(!list) return; list.classList.remove('open'); btn?.setAttribute('aria-expanded','false'); }

if (btn && list) {
  btn.addEventListener('click',(e)=>{ e.stopPropagation(); list.classList.toggle('open'); btn.setAttribute('aria-expanded', list.classList.contains('open')); });
  document.addEventListener('click', e=>{ if(list && !list.contains(e.target) && !btn.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeMenu(); });
} else {
  console.warn('Kebab elements not found on Apply page.');
}

// Language items
document.getElementById('kebabMenu')
  ?.querySelectorAll('.menu-item[data-lang]')
  .forEach(i=>{
    i.addEventListener('click',()=>{
      applyTranslations(i.dataset.lang);
      renderJobMeta();
      closeMenu();
    });
  });

// ===== Job data =====
const params = new URLSearchParams(location.search);
const slug   = params.get('job') || '';

const JOBS = {
  'warehouse-orderpicker-rotterdam': {
    title: 'Warehouse Orderpicker',
    city: 'Rotterdam', scheduleKey: 'full_time', company: 'Logistics Co.',
    chips: ['badge_no_dutch','badge_shifts']
  },
  'junior-it-support-denhaag': {
    title: 'Junior IT Support',
    city: 'Den Haag', scheduleKey: 'part_time', company: 'TechHelp BV',
    chips: ['Windows','chip_ticketing']
  },
  'kitchen-assistant-amsterdam': {
    title: 'Kitchen Assistant',
    city: 'Amsterdam', scheduleKey: 'flexible', company: 'FreshEats',
    chips: ['chip_flexible_hours','chip_entry_level']
  },
  'cleaning-staff-utrecht': {
    title: 'Cleaning Staff',
    city: 'Utrecht', scheduleKey: 'part_time', company: 'CleanCo',
    chips: ['badge_shifts','chip_entry_level']
  },
  'delivery-driver-eindhoven': {
    title: 'Delivery Driver',
    city: 'Eindhoven', scheduleKey: 'full_time', company: 'QuickDeliver',
    chips: ['Driving license','full_time']
  },
  'customer-service-assistant-leiden': {
    title: 'Customer Service Assistant',
    city: 'Leiden', scheduleKey: 'full_time', company: 'ShopMart',
    chips: ['Retail','Customer service']
  },
  'barista-haarlem': {
    title: 'Barista',
    city: 'Haarlem', scheduleKey: 'part_time', company: 'CoffeeSpot',
    chips: ['Hospitality','chip_entry_level']
  },
  'warehouse-packer-rotterdam': {
    title: 'Warehouse Packer',
    city: 'Rotterdam', scheduleKey: 'full_time', company: 'FastShip',
    chips: ['Logistics','badge_no_dutch']
  }
};

// ===== UI bindings =====
const jobTitle = document.getElementById('jobTitle');
const jobMeta  = document.getElementById('jobMeta');
const refSpan  = document.getElementById('ref');
const sumTitle = document.getElementById('sumTitle');
const sumMeta  = document.getElementById('sumMeta');
const sumChips = document.getElementById('sumChips');
const form     = document.getElementById('applyForm');
const ok       = document.getElementById('ok');

// Render job meta with translated schedule/chips
function renderJobMeta(){
  const job = JOBS[slug];
  const lang = document.documentElement.lang || 'en';
  const dict = DICT[lang] || DICT.en;

  if (!job) {
    jobTitle.textContent = dict.apply_h1 || 'Apply';
    jobMeta.textContent  = '—';
    if (refSpan) refSpan.textContent  = '';
    sumTitle.textContent = '';
    sumMeta.textContent  = '';
    sumChips.innerHTML   = '';
    return;
  }

  const sched = job.scheduleKey ? (dict[job.scheduleKey] || job.scheduleKey) : (job.schedule || '');
  jobTitle.textContent = `${dict.apply_h1} — ${job.title}`;
  jobMeta.textContent  = `${job.city} · ${sched} · ${job.company}`;
  if (refSpan) refSpan.textContent  = `Ref: ${slug}`;

  sumTitle.textContent = job.title;
  sumMeta.textContent  = `${job.city} · ${sched} · ${job.company}`;
  sumChips.innerHTML   = '';

  (job.chips || []).forEach(c=>{
    const span = document.createElement('span');
    span.className = 'chip';
    span.textContent = dict[c] || c;
    sumChips.appendChild(span);
  });
}

// Demo submit (replace with your backend / Formspree later)
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }

  const data = Object.fromEntries(new FormData(form).entries());
  data.job = slug;

  console.log('Application payload:', data);

  ok.style.display = 'block';
  form.reset();
  // Optional redirect:
  // setTimeout(()=> location.href = 'index.html#jobs', 800);
});

// ===== Init =====
const initialLang = detectInitialLang();
applyTranslations(initialLang);
renderJobMeta();

// (Optional) Year footer support if you add #year later on this page
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
