// Fills the page from data.js and adds gallery, lightbox and animations.

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// A photo element that falls back to a gradient placeholder if the file is missing.
function media(photo, cls = "") {
  const [a, b] = photo.color || ["#55604a", "#1b1f17"];
  const wrap = document.createElement("div");
  wrap.className = "media " + cls;
  wrap.style.background = `linear-gradient(150deg, ${a}, ${b})`;
  wrap.innerHTML = `<span class="ph-text">${esc(photo.title)}<small>${esc(photo.src)}</small></span>`;
  const img = new Image();
  img.alt = photo.title;
  img.loading = "lazy";
  img.onload = () => { wrap.classList.add("loaded"); wrap.prepend(img); };
  img.src = photo.src;
  return wrap;
}

// --- Site name + hero ---
document.querySelectorAll('[data-field="name"]').forEach((el) => (el.textContent = SITE.name));
document.title = `${SITE.name} — Wildlife Photography`;
$("#year").textContent = new Date().getFullYear();
(() => {
  const img = new Image();
  img.onload = () => ($("#heroBg").style.backgroundImage = `url("${SITE.heroImage}")`);
  img.src = SITE.heroImage;
})();

// --- Gallery + filters ---
let current = "All";
let visible = [];
const categories = ["All", ...new Set(PHOTOS.map((p) => p.category))];

function renderFilters() {
  $("#filters").innerHTML = categories
    .map((c) => `<button class="chip${c === current ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");
}
$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  current = btn.dataset.cat;
  renderFilters();
  renderGrid();
});

function renderGrid() {
  const grid = $("#grid");
  grid.innerHTML = "";
  visible = PHOTOS.map((p, i) => i).filter((i) => current === "All" || PHOTOS[i].category === current);
  visible.forEach((i, pos) => {
    const p = PHOTOS[i];
    const card = document.createElement("figure");
    card.className = "card reveal" + (p.tall ? " tall" : "");
    card.tabIndex = 0;
    card.appendChild(media(p));
    const cap = document.createElement("figcaption");
    cap.innerHTML = `<span class="cap-cat">${esc(p.category)}</span><span class="cap-title">${esc(p.title)}</span>`;
    card.appendChild(cap);
    card.addEventListener("click", () => openLightbox(pos));
    card.addEventListener("keydown", (e) => e.key === "Enter" && openLightbox(pos));
    grid.appendChild(card);
    observer.observe(card);
  });
}

// --- Lightbox ---
let lbIndex = 0;
function openLightbox(pos) {
  lbIndex = pos;
  showLightbox();
  $("#lightbox").classList.add("open");
  $("#lightbox").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  $("#lightbox").classList.remove("open");
  $("#lightbox").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function showLightbox() {
  const p = PHOTOS[visible[lbIndex]];
  const m = $("#lbMedia");
  m.innerHTML = "";
  m.appendChild(media(p, "lb"));
  $("#lbCat").textContent = p.category;
  $("#lbTitle").textContent = p.title;
  $("#lbPlace").textContent = "📍 " + p.place;
  $("#lbStory").textContent = p.story;
  $("#lbExif").innerHTML = Object.entries(p.exif || {})
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join("");
}
const step = (d) => { lbIndex = (lbIndex + d + visible.length) % visible.length; showLightbox(); };
$("#lbClose").onclick = closeLightbox;
$("#lbPrev").onclick = () => step(-1);
$("#lbNext").onclick = () => step(1);
$("#lightbox").addEventListener("click", (e) => e.target.id === "lightbox" && closeLightbox());
document.addEventListener("keydown", (e) => {
  if (!$("#lightbox").classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

// --- Stories + gear ---
function renderStories() {
  const list = $("#storyList");
  STORIES.forEach((s) => {
    const el = document.createElement("article");
    el.className = "story reveal";
    const p = PHOTOS[s.photo] || PHOTOS[0];
    el.appendChild(media(p));
    const body = document.createElement("div");
    body.className = "story-body";
    body.innerHTML = `<p class="story-meta">${esc(s.meta)}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>`;
    el.appendChild(body);
    list.appendChild(el);
    observer.observe(el);
  });
}
function renderGear() {
  $("#gearList").innerHTML = GEAR.map(
    (g) => `<div class="gear-item reveal"><span class="gear-icon">${g.icon}</span><h4>${esc(g.name)}</h4><p>${esc(g.detail)}</p></div>`
  ).join("");
  document.querySelectorAll(".gear-item").forEach((el) => observer.observe(el));
}

// --- Scroll reveal ---
const observer = new IntersectionObserver(
  (entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); }
  }),
  { threshold: 0.12 }
);

// --- Animated stats ---
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count;
    const start = performance.now(), dur = 1400;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + (k === 1 && target > 1 ? "+" : "");
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    statObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".num").forEach((el) => statObserver.observe(el));

// --- Nav ---
window.addEventListener("scroll", () => $("#nav").classList.toggle("solid", window.scrollY > 60));
$("#navToggle").onclick = () => $("#navLinks").classList.toggle("open");
$("#navLinks").addEventListener("click", () => $("#navLinks").classList.remove("open"));

renderFilters();
renderGrid();
renderStories();
renderGear();
