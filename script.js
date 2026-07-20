/* =========================================================
   ArtPlanet — interactions
   ========================================================= */

/* ---------- 1. i18n ---------- */
const I18N = {
  de:{
    "nav.home":"Startseite","nav.about":"Über mich","nav.courses":"Kurse","nav.calendar":"Kalender","nav.contact":"Kontakt",
    "about.title":"Über mich","about.greeting":"Hallo, ich bin",
    "about.text":"Ich bin Designerin mit langjähriger Erfahrung und biete kreative Meisterklassen für Erwachsene und Kinder an. Kunst ist Kunsttherapie — ich freue mich sehr, euch in meinen Meisterklassen zu sehen.",
    "banner.title":"Handgemachte Kreativität",
    "banner.subtitle":"Mal-, Stick- und Bastelkurse für Erwachsene und Kinder",
    "banner.cta":"Kurse entdecken",
    "slide.petrykivka":"Petrykivka-Malerei","slide.petrykivkaNote":"für Erwachsene",
    "slide.sinelnyj":"Chenilledraht-Blumen","slide.sinelnyjNote":"für Kinder",
    "slide.vyshyvka":"3D-Mikrostickerei","slide.vyshyvkaNote":"für Erwachsene",
    "slide.cards":"Pop-up 3D-Karten","slide.cardsNote":"Kinder & Erwachsene",
    "courses.eyebrow":"Unser Angebot","courses.title":"Kurse",
    "courses.lead":"Wählen Sie Ihren Bereich und melden Sie sich für den nächsten Termin an.",
    "courses.tabAll":"Alle Kurse","courses.tabAdults":"Für Erwachsene","courses.tabKids":"Für Kinder",
    "courses.more":"Weitere Kurse ansehen","courses.enroll":"Anmelden","courses.noMore":"Keine weiteren Kurse",
    "courses.audAdults":"Für Erwachsene","courses.audKids":"Für Kinder","courses.audBoth":"Kinder & Erwachsene",
    "courses.detail":"Mehr erfahren","courses.nextBtn":"Nächste Kurse",
    "courses.metaDuration":"Dauer: 3 Stunden","courses.metaMaterial":"Material inklusive","courses.metaPrice":"Preis",
    "calendar.title":"Kalender",
    "contact.eyebrow":"Schreiben Sie uns","contact.title":"Kontakt",
    "contact.lead":"Hinterlassen Sie Ihre E-Mail und wir melden uns mit den nächsten freien Plätzen.",
    "contact.nameLabel":"Name","contact.namePh":"Ihr Name",
    "contact.emailLabel":"E-Mail","contact.emailPh":"ihre@email.com",
    "contact.msgLabel":"Nachricht","contact.msgPh":"Welcher Kurs interessiert Sie?",
    "contact.send":"Absenden","contact.thanks":"Danke! Wir melden uns bald bei Ihnen.",
    "calendar.legend":"Geplante Meisterklasse","calendar.addressTitle":"Adresse","footer.tagline":"Kreativität für jedes Alter",
    months:["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
    weekdays:["Mo","Di","Mi","Do","Fr","Sa","So"]
  },
  uk:{
    "nav.home":"Головна","nav.about":"Про мене","nav.courses":"Курси","nav.calendar":"Календар","nav.contact":"Контакти",
    "about.title":"Про мене","about.greeting":"Привіт, мене звати",
    "about.text":"Я дизайнерка з великим стажем і пропоную креативні майстер-класи для дорослих і дітей. Мистецтво — це арттерапія, і я буду рада бачити вас на своїх майстер-класах.",
    "banner.title":"Творчість ручної роботи",
    "banner.subtitle":"Курси малювання, вишивки та рукоділля для дорослих і дітей",
    "banner.cta":"Переглянути курси",
    "slide.petrykivka":"Петриківський розпис","slide.petrykivkaNote":"для дорослих",
    "slide.sinelnyj":"Вироби з синельного дроту","slide.sinelnyjNote":"для дітей",
    "slide.vyshyvka":"3Д мікровишивка","slide.vyshyvkaNote":"для дорослих",
    "slide.cards":"Pop up 3D cards","slide.cardsNote":"діти, дорослі",
    "courses.eyebrow":"Наша пропозиція","courses.title":"Курси",
    "courses.lead":"Оберіть свій напрям і запишіться на найближчий майстер-клас.",
    "courses.tabAll":"Всі курси","courses.tabAdults":"Для дорослих","courses.tabKids":"Для дітей",
    "courses.more":"Дивитися наступні курси","courses.enroll":"Записатися","courses.noMore":"Більше курсів немає",
    "courses.audAdults":"Для дорослих","courses.audKids":"Для дітей","courses.audBoth":"Діти й дорослі",
    "courses.detail":"Дізнатись більше","courses.nextBtn":"Найближчі курси",
    "courses.metaDuration":"Тривалість: 3 години","courses.metaMaterial":"Матеріали включені","courses.metaPrice":"Ціна",
    "calendar.title":"Календар",
    "contact.eyebrow":"Напишіть нам","contact.title":"Контакти",
    "contact.lead":"Залиште свій email — і ми надішлемо найближчі вільні дати.",
    "contact.nameLabel":"Ім'я","contact.namePh":"Ваше ім'я",
    "contact.emailLabel":"Email","contact.emailPh":"your@email.com",
    "contact.msgLabel":"Повідомлення","contact.msgPh":"Який курс вас цікавить?",
    "contact.send":"Надіслати","contact.thanks":"Дякуємо! Ми скоро з вами зв'яжемося.",
    "calendar.legend":"Запланований майстер-клас","calendar.addressTitle":"Адреса","footer.tagline":"Творчість для кожного віку",
    months:["Січень","Лютий","Березень","Квітень","Травень","Червень","Липень","Серпень","Вересень","Жовтень","Листопад","Грудень"],
    weekdays:["Пн","Вт","Ср","Чт","Пт","Сб","Нд"]
  }
};
let lang = "de";

function t(key){ return (I18N[lang] && I18N[lang][key]) || key; }

function applyI18n(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{
    el.placeholder = t(el.dataset.i18nPh);
  });
  renderCourses();   // course texts depend on language
  renderCalendar();  // month / weekday names depend on language
}

document.querySelectorAll(".lang__btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    lang = btn.dataset.lang;
    document.querySelectorAll(".lang__btn").forEach(b=>b.classList.toggle("is-active",b===btn));
    applyI18n();
  });
});

/* ---------- 2. BANNER CAROUSEL (3 visible, center bigger, loops in a circle) ---------- */
(function carousel(){
  const slides = Array.from(document.querySelectorAll("#strip .slide"));
  if(!slides.length) return;
  const ring = ["center","right","hidden","left"]; // 3 visible, 1 hidden
  let offset = 0;

  function render(){
    slides.forEach((s,i)=>{ s.dataset.pos = ring[(i + offset) % ring.length]; });
  }
  render();

  // rotate one step every 6s — modulo keeps it looping forever (по колу)
  setInterval(()=>{
    offset = (offset + 1) % ring.length;
    render();
  },6000);
})();

/* ---------- 3. COURSES ---------- */
// single catalog; each course carries its audience → cards show it, tabs filter by it
const COURSES = [
  {id:"petrykivka", img:"immages/petrykivka.png", price:"45 €", audience:"adults",
   title:{de:"Petrykivka-Malerei",uk:"Петриківський розпис"},
   desc:{de:"Traditionelle ukrainische Blumenmalerei auf Holz — Schritt für Schritt.",
         uk:"Традиційний український квітковий розпис на дереві — крок за кроком."}},
  {id:"stickerei", img:"immages/3d-vyshivka.png", price:"55 €", audience:"adults",
   title:{de:"3D-Stickerei",uk:"Об'ємна вишивка"},
   desc:{de:"Plastische Blumenmotive mit Volumen und feinen Texturen sticken.",
         uk:"Вишивайте об'ємні квіткові мотиви з фактурою та глибиною."}},
  {id:"chenille", img:"immages/sinelnyj-drit.png", price:"40 €", audience:"kids",
   title:{de:"Blumen aus Chenilledraht",uk:"Вироби з синельного дроту"},
   desc:{de:"Weiche Chenille-Blümchen drehen und zu bunten Sträußen binden.",
         uk:"Крутимо м'які квіточки із синелі та збираємо яскраві букетики."}},
  {id:"cards", img:"immages/3d-cards.png", price:"35 €", audience:"both",
   title:{de:"Pop-up 3D-Karten",uk:"Об'ємні листівки"},
   desc:{de:"Elegante Karten mit Papierblumen und Reliefdetails basteln.",
         uk:"Майструйте елегантні листівки з паперовими квітами та рельєфом."}}
];
// audience label shown on the card / modal badge
function audienceLabel(c){
  if(c.audience==="kids") return t("courses.audKids");
  if(c.audience==="both") return t("courses.audBoth");
  return t("courses.audAdults");
}

const PER_PAGE = 4;                          // show 4 cards, no pagination
let activeTab = "all";                       // "Alle Kurse" active by default
let page = {all:1, adults:1, kids:1};        // current page per tab
const kursRows = document.getElementById("kursRows");
const kursPager = document.getElementById("kursPager");

// zig-zag row: first card white, then alternating (white, pink, white, pink)
function kursRow(c, pos){
  const tint = pos % 2 === 1;               // 1st white, 2nd pink, ...
  const reverse = pos % 2 === 1;            // every 2nd row flips sides
  return `
    <article class="kurs-row${reverse?" reverse":""}${tint?" tint":""}">
      <div class="kurs-row__inner">
        <div class="kurs-row__media"><img src="${c.img}" alt="${c.title[lang]}" loading="lazy"></div>
        <div class="kurs-row__body">
          <span class="kurs-row__cat">${audienceLabel(c)}</span>
          <h3>${c.title[lang]}</h3>
          <p>${c.desc[lang]}</p>
          <button class="kurs-more" data-id="${c.id}">${t("courses.detail")}</button>
        </div>
      </div>
    </article>`;
}

// numbered page controls
function renderPager(container, total, current, tab){
  if(total<=1){ container.innerHTML=""; container.hidden=true; return; }
  container.hidden=false;
  let html = `<button class="page-btn nav" data-go="${current-1}" ${current===1?"disabled":""}>‹</button>`;
  for(let i=1;i<=total;i++) html += `<button class="page-btn ${i===current?"is-active":""}" data-go="${i}">${i}</button>`;
  html += `<button class="page-btn nav" data-go="${current+1}" ${current===total?"disabled":""}>›</button>`;
  container.innerHTML = html;
  container.querySelectorAll(".page-btn").forEach(b=>{
    if(b.disabled) return;
    b.addEventListener("click",()=>{
      page[activeTab]=parseInt(b.dataset.go,10);
      renderCourses();
      // jump the viewport to the top course of the new page
      document.querySelector("#kursRows .kurs-row")?.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
}

function listForTab(tab){
  if(tab==="adults") return COURSES.filter(c=>c.audience==="adults"||c.audience==="both");
  if(tab==="kids")   return COURSES.filter(c=>c.audience==="kids"  ||c.audience==="both");
  return COURSES;                                            // "Alle Kurse"
}

function renderCourses(){
  const items = listForTab(activeTab).slice(0, PER_PAGE);   // 4 cards, no pagination
  kursRows.innerHTML = items.map((c,i)=>kursRow(c, i)).join("");
  if(kursPager){ kursPager.hidden = true; kursPager.innerHTML = ""; }
}

document.querySelectorAll("#courses .tab").forEach(tab=>{
  tab.addEventListener("click",()=>{
    activeTab = tab.dataset.tab;
    document.querySelectorAll("#courses .tab").forEach(x=>x.classList.toggle("is-active",x===tab));
    renderCourses();
  });
});

/* ---------- 3b. COURSE MODAL ---------- */
const modal = document.getElementById("courseModal");
function findCourse(id){ return COURSES.find(c=>c.id===id); }
function openModal(c){
  if(!c) return;
  document.getElementById("modalImg").src = c.img;
  document.getElementById("modalImg").alt = c.title[lang];
  document.getElementById("modalCat").textContent = audienceLabel(c);
  document.getElementById("modalTitle").textContent = c.title[lang];
  document.getElementById("modalDesc").textContent = c.desc[lang];
  document.getElementById("modalMeta").innerHTML =
    `<li>${t("courses.metaDuration")}</li>`+
    `<li>${t("courses.metaMaterial")}</li>`+
    `<li>${t("courses.metaPrice")}: ${c.price}</li>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal(){ modal.hidden = true; document.body.style.overflow = ""; }

kursRows.addEventListener("click",e=>{
  const btn = e.target.closest(".kurs-more");
  if(!btn) return;
  openModal(findCourse(btn.dataset.id));
});
modal.addEventListener("click",e=>{ if(e.target.hasAttribute("data-close")) closeModal(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape" && !modal.hidden) closeModal(); });
document.getElementById("modalNext").addEventListener("click",()=>{
  closeModal();
  document.getElementById("kalender").scrollIntoView({behavior:"smooth"});
});

/* ---------- 3c. JUMP TO A COURSE (from slider captions) ---------- */
function goToCourse(id){
  activeTab = "all";                                         // "Alle Kurse" shows every course
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("is-active", x.dataset.tab==="all"));
  renderCourses();
  document.getElementById("courses").scrollIntoView({behavior:"smooth"});
  requestAnimationFrame(()=>{
    const btn = document.querySelector(`#kursRows .kurs-more[data-id="${id}"]`);
    const row = btn ? btn.closest(".kurs-row") : null;
    if(row){ row.classList.add("flash"); setTimeout(()=>row.classList.remove("flash"),1700); }
  });
}
// caption click → relevant course (only the centered slide's caption is clickable)
document.getElementById("strip").addEventListener("click",e=>{
  const cap = e.target.closest(".slide__cap");
  if(!cap) return;
  goToCourse(cap.closest(".slide").dataset.course);
});

/* ---------- 4. CALENDAR ---------- */
// upcoming master-class dates (ISO) -> title
const EVENTS = {
  "2026-06-26":{de:"Petrykivka-Malerei",uk:"Петриківський розпис",course:"petrykivka"},
  "2026-06-28":{de:"3D-Stickerei",uk:"Об'ємна вишивка",course:"stickerei"},
  "2026-07-02":{de:"Blumen aus Chenilledraht",uk:"Квіти із синельного дроту",course:"chenille"},
  "2026-07-05":{de:"3D-Grußkarten",uk:"Об'ємні листівки",course:"cards"},
  "2026-07-19":{de:"Kinder-Basteltag",uk:"Дитячий день рукоділля",course:"chenille"}
};
const TODAY = new Date(2026,5,24);
function iso(y,m,d){ return `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`; }

// which "Kalender" tab is active — filters events by the audience of their linked course
let activeCalTab = "all";
function eventMatchesCalTab(key){
  if(activeCalTab==="all") return true;
  const ev = EVENTS[key];
  const c = ev && ev.course ? findCourse(ev.course) : null;
  if(!c) return false;
  if(activeCalTab==="adults") return c.audience==="adults" || c.audience==="both";
  if(activeCalTab==="kids")   return c.audience==="kids"   || c.audience==="both";
  return true;
}

// click a calendar day or a "Geplante Meisterklasse" item → prefill the contact form
function bookEvent(key){
  document.getElementById("contact").scrollIntoView({behavior:"smooth"});
  const ta = document.querySelector('textarea[name="message"]');
  if(ta){
    const dt = new Date(key+"T00:00");
    const dateLabel = `${dt.getDate()}. ${I18N[lang].months[dt.getMonth()]} ${dt.getFullYear()}`;
    ta.value = `${EVENTS[key][lang]} — ${dateLabel}, ${eventTime(key)}`;
    ta.focus();
  }
}

function eventTime(key){
  const dt = new Date(key+"T00:00");
  return (dt.getDay()===0 || dt.getDay()===6) ? "14:00–16:00" : "17:00–19:00";
}

// hover popup for calendar dates — course image, description, time, price
const calPop = document.createElement("div");
calPop.className = "cal-pop"; calPop.hidden = true;
calPop.innerHTML = `
  <div class="cal-pop__img"><img alt=""></div>
  <div class="cal-pop__body">
    <span class="cal-pop__cat"></span>
    <h4></h4>
    <p></p>
    <div class="cal-pop__meta"><span class="cal-pop__time"></span><span class="cal-pop__price"></span></div>
  </div>`;
document.body.appendChild(calPop);

function showCalPop(key, target){
  const ev = EVENTS[key]; if(!ev) return;
  const c = ev.course ? findCourse(ev.course) : null;
  const img = calPop.querySelector("img");
  calPop.querySelector(".cal-pop__img").style.display = c ? "" : "none";
  if(c) img.src = c.img;
  calPop.querySelector(".cal-pop__cat").textContent   = c ? audienceLabel(c) : "";
  calPop.querySelector("h4").textContent              = ev[lang];
  calPop.querySelector("p").textContent               = c ? c.desc[lang] : "";
  calPop.querySelector(".cal-pop__time").textContent  = eventTime(key);
  calPop.querySelector(".cal-pop__price").textContent = c ? c.price : "";
  calPop.hidden = false;
  const r = target.getBoundingClientRect();
  const pw = calPop.offsetWidth, ph = calPop.offsetHeight;
  let left = r.left + r.width/2 - pw/2 + scrollX;
  let top  = r.top - ph - 12 + scrollY;                      // above the date
  if(top < scrollY + 8) top = r.bottom + 12 + scrollY;       // flip below if no room
  left = Math.max(scrollX+8, Math.min(left, scrollX+innerWidth-pw-8));
  calPop.style.left = left+"px"; calPop.style.top = top+"px";
}
function hideCalPop(){ calPop.hidden = true; }

// reusable calendar widget — grid in `root`, optional events list in `listRoot`
function createCalendar(root, listRoot){
  if(!root) return {render(){}};
  let y = 2026, m = 5;                          // June 2026
  root.innerHTML = `
    <div class="calendar__head">
      <button class="cal-nav" data-prev aria-label="Zurück">‹</button>
      <strong data-title></strong>
      <button class="cal-nav" data-next aria-label="Weiter">›</button>
    </div>
    <div class="calendar__weekdays" data-weekdays></div>
    <div class="calendar__grid" data-grid></div>
    <div class="calendar__legend"><span class="dot"></span><span data-legend></span></div>
    ${listRoot ? "" : `<ul class="calendar__list" data-list></ul>`}`;
  const $ = s => root.querySelector(s);
  const listEl = listRoot || $("[data-list]");

  function render(){
    $("[data-title]").textContent = `${I18N[lang].months[m]} ${y}`;
    $("[data-legend]").textContent = t("calendar.legend");
    $("[data-weekdays]").innerHTML = I18N[lang].weekdays.map(d=>`<span>${d}</span>`).join("");

    const first = new Date(y,m,1);
    const startDow = (first.getDay()+6)%7;       // Monday-first
    const days = new Date(y,m+1,0).getDate();
    let cells = "";
    for(let i=0;i<startDow;i++) cells += `<div class="cal-cell is-empty"></div>`;
    for(let d=1;d<=days;d++){
      const key = iso(y,m,d);
      const shown = EVENTS[key] && eventMatchesCalTab(key);
      const cls = ["cal-cell"];
      if(shown) cls.push("has-event");
      if(y===TODAY.getFullYear()&&m===TODAY.getMonth()&&d===TODAY.getDate()) cls.push("is-today");
      const ti = shown?` title="${EVENTS[key][lang]}"`:"";
      cells += `<div class="${cls.join(" ")}"${ti} data-key="${key}">${d}</div>`;
    }
    $("[data-grid]").innerHTML = cells;

    const upcoming = Object.keys(EVENTS).sort().filter(k=>new Date(k+"T00:00")>=TODAY && eventMatchesCalTab(k)).slice(0,6);
    if(listEl){
      listEl.innerHTML = upcoming.map(k=>{
        const dt = new Date(k+"T00:00");
        const label = `${dt.getDate()}. ${I18N[lang].months[dt.getMonth()]}`;
        const weekend = dt.getDay()===0 || dt.getDay()===6;      // Sun / Sat
        const time = weekend ? "14:00–16:00" : "17:00–19:00";
        return `<li data-key="${k}"><span class="cl-date">${label}</span><span class="cl-name">${EVENTS[k][lang]}</span><span class="cl-time">${time}</span></li>`;
      }).join("");
      listEl.querySelectorAll("li[data-key]").forEach(li=>li.addEventListener("click",()=>bookEvent(li.dataset.key)));
    }

    $("[data-grid]").querySelectorAll(".has-event").forEach(c=>{
      c.addEventListener("click",()=>bookEvent(c.dataset.key));
      c.addEventListener("mouseenter",()=>showCalPop(c.dataset.key,c));
      c.addEventListener("mouseleave",hideCalPop);
    });
  }
  $("[data-prev]").addEventListener("click",()=>{ m--; if(m<0){m=11;y--;} render(); });
  $("[data-next]").addEventListener("click",()=>{ m++; if(m>11){m=0;y++;} render(); });
  return {render};
}

// calendar in the Kalender block: grid on the left, events list on the right
const calendars = [
  createCalendar(document.getElementById("mainCal"), document.getElementById("mainCalList"))
];
function renderCalendar(){ calendars.forEach(c=>c.render()); }

document.querySelectorAll("#kalender .tab").forEach(tab=>{
  tab.addEventListener("click",()=>{
    activeCalTab = tab.dataset.caltab;
    document.querySelectorAll("#kalender .tab").forEach(x=>x.classList.toggle("is-active",x===tab));
    renderCalendar();
  });
});

/* ---------- 5. CONTACT FORM ---------- */
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const note = document.getElementById("formNote");
  note.hidden = false;
  note.textContent = t("contact.thanks");
  e.target.reset();
});

/* ---------- 6. CURSOR CONFETTI TRAIL ---------- */
(function confetti(){
  if(window.matchMedia && window.matchMedia("(pointer:coarse)").matches) return; // skip touch devices

  const canvas = document.createElement("canvas");
  canvas.id = "confetti-canvas";
  Object.assign(canvas.style,{
    position:"fixed",inset:"0",width:"100%",height:"100%",
    pointerEvents:"none",zIndex:"9999"
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let W,H,dpr;
  function resize(){
    dpr = Math.min(window.devicePixelRatio||1,2);
    W = canvas.width = innerWidth*dpr;
    H = canvas.height = innerHeight*dpr;
    canvas.style.width = innerWidth+"px";
    canvas.style.height = innerHeight+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize();
  addEventListener("resize",resize);

  const COLORS = ["#e7a6b4","#c8b6e2","#a9c4a3","#e3b778","#d98aa0","#f6c6d4"];
  const parts = [];
  let ci = 0;                              // walks the palette so the chain cycles colours

  // dots form a chain along the cursor path (snake) but drift apart a little as they fade
  function drop(x,y){
    const a = Math.random()*Math.PI*2, sp = 0.3 + Math.random()*0.7;
    parts.push({
      x, y,
      vx: Math.cos(a)*sp, vy: Math.sin(a)*sp - 0.3,   // gentle scatter + slight lift
      size: 6 + Math.random()*4,
      color: COLORS[ci++ % COLORS.length],
      life: 1,
      decay: 0.022 + Math.random()*0.01
    });
    if(parts.length>150) parts.splice(0,parts.length-150);
  }

  let lastX=null,lastY=null;
  addEventListener("mousemove",e=>{
    const x=e.clientX, y=e.clientY;
    if(lastX!==null){
      // lay evenly-spaced dots along the path so fast moves still form a continuous chain
      const dx=x-lastX, dy=y-lastY, dist=Math.hypot(dx,dy), step=9;
      const n=Math.floor(dist/step);
      for(let i=1;i<=n;i++) drop(lastX+dx*i/n, lastY+dy*i/n);
    }
    drop(x,y);
    lastX=x; lastY=y;
  });

  function loop(){
    ctx.clearRect(0,0,W,H);
    for(let i=parts.length-1;i>=0;i--){
      const p = parts[i];
      p.x += p.vx; p.y += p.vy;                       // gentle drift apart
      p.vx *= 0.96; p.vy *= 0.96;                     // ease out so the chain stays readable
      p.life -= p.decay;
      if(p.life<=0){ parts.splice(i,1); continue; }
      ctx.globalAlpha = Math.max(p.life,0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size/2 * (0.45 + 0.55*p.life), 0, Math.PI*2);  // shrink as it fades
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ---------- 7. SCROLL-SPY (highlight the menu item of the visible section) ---------- */
(function scrollSpy(){
  const links = Array.from(document.querySelectorAll(".menu a[data-spy]"));
  if(!links.length) return;
  const sections = links
    .map(a => ({ a, el: document.querySelector(a.dataset.spy) }))
    .filter(s => s.el)
    .sort((p, q) => p.el.offsetTop - q.el.offsetTop);   // physical page order, not menu order

  function update(){
    // activation line at ~40% of the viewport so the last (short) section also triggers
    const line = Math.max(150, window.innerHeight * 0.4);
    let active = sections[0];
    for(const s of sections){
      if(s.el.getBoundingClientRect().top <= line) active = s;
    }
    // at the very top, "Startseite" stays highlighted
    if(window.scrollY < 8) active = sections[0];
    links.forEach(a => a.classList.toggle("is-current", a === active.a));
  }
  addEventListener("scroll", update, {passive:true});
  addEventListener("resize", update);
  update();
})();

/* ---------- 8. ABOUT PICTURE — plays once: on first scroll-into-view, or on "Über mich" menu click ---------- */
(function aboutAnim(){
  const pic = document.querySelector(".about__pic");
  if(!pic) return;
  pic.querySelectorAll("img[data-src]").forEach(img => { img.src = img.dataset.src; });
  let played = false;
  function play(){
    if(played) return;
    played = true;
    pic.classList.add("is-visible");
  }
  function check(){
    const r = pic.getBoundingClientRect();
    const vis = r.top < innerHeight*0.85 && r.bottom > innerHeight*0.15;
    if(vis) play();
  }
  addEventListener("scroll", check, {passive:true});
  addEventListener("resize", check);
  document.querySelectorAll('a[href="#about"]').forEach(a => a.addEventListener("click", play));
  check();
})();

/* ---------- init ---------- */
applyI18n();
