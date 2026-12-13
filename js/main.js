{
const C = window.CONTENT, L = window.LINKS;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = id => document.getElementById(id);
const get = (o, p) => p.split(".").reduce((a, k) => a == null ? a : a[k], o);

let lang = "es";
try { lang = localStorage.getItem("lang") || (navigator.language || "es").slice(0, 2); } catch (e) {}
if (!C[lang]) lang = "es";

const list = $("list"), stage = $("stage"), proj = document.querySelector(".proj");
let cur = -1, timer = null, auto = true;

function demo(p, T) {
  const v = p.demo;
  let h = `<div class="win"><div class="bar0"><i></i><i></i><i></i><span class="mono">${esc(v.name)}</span></div>`;
  if (p.shot) return h + `<a href="${esc(p.links[0][1])}" target="_blank" rel="noopener" aria-label="${esc(p.links[0][0])}: ${esc(p.t)}"><img src="${esc(p.shot)}" alt="${esc(p.t)}" loading="lazy"></a></div><p class="small">${esc(v.note)}</p>`;
  h += `<div class="in">`;
  if (v.flow) h += `<div class="flow">${v.flow.map((s, i) => `<span style="animation-delay:${i * .15}s">${esc(s)}</span>${i < v.flow.length - 1 ? "<em>→</em>" : ""}`).join("")}</div>`;
  if (v.rows) h += `<div class="rows">${v.rows.map(r => `<div class="row"><span>${esc(r[0])}</span><span class="tr"><b class="${r[2] ? "y" : ""}" style="--w:${+r[1]}%"></b></span><span class="mono">${+r[1]}</span></div>`).join("")}</div>`;
  if (v.big) h += `<div class="big">${esc(v.big)}</div><div style="color:var(--mute)">${esc(v.bigl)}</div>`;
  h += `<p class="small">${esc(v.note)}</p></div></div>`;
  return h + `<div class="shot">${esc(T.shotSlot)}</div>`;
}

function open(i, fromUser) {
  const T = C[lang];
  cur = i;
  document.querySelectorAll(".item").forEach((el, j) => {
    el.classList.toggle("on", j === i);
    el.querySelector("button").setAttribute("aria-expanded", j === i);
  });
  stage.innerHTML = demo(T.projects[i], T);
  clearTimeout(timer);
  if (fromUser) { auto = false; proj.classList.add("hold"); }
  if (auto) timer = setTimeout(() => open((i + 1) % T.projects.length), 8000);
}

function render() {
  const T = C[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { const v = get(T, el.dataset.t); if (v != null) el.textContent = v; });
  const lb = $("lang"); lb.textContent = T.langBtn; lb.setAttribute("aria-label", T.langLabel);
  $("cvHero").href = L.cv[lang];
  $("scene").setAttribute("aria-label", T.sceneLabel);
  T.sceneNodes.forEach((t, i) => { $("sn" + i).textContent = t; });

  const ph = $("photo");
  if (window.PHOTO) { ph.classList.add("has"); ph.innerHTML = `<img src="${esc(window.PHOTO)}" alt="Christofer Rivas">`; }

  $("aboutText").innerHTML = T.about.map(p => `<p>${esc(p)}</p>`).join("");
  $("stats").innerHTML = T.stats.map(s => `<div><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span></div>`).join("");
  $("skills").innerHTML = T.skills.map(g => `<div><h3>${esc(g[0])}</h3><ul class="chips">${g[1].map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>`).join("");

  list.innerHTML = T.projects.map((p, i) => `<div class="item"><span class="prog"></span>
    <button type="button" id="h${i}" aria-expanded="false" aria-controls="b${i}"><span class="mono">${String(i + 1).padStart(2, "0")}</span>${esc(p.t)}</button>
    <div class="bd" id="b${i}" role="region" aria-labelledby="h${i}"><div><p>${esc(p.d)}</p><p class="res">${esc(p.r)}</p>
    <div class="lk">${p.links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])} ↗</a>`).join("")}</div></div></div></div>`).join("");
  open(cur < 0 ? 0 : cur, false);

  $("tl").innerHTML = T.jobs.map(j => `<div class="job reveal vis"><span class="mono">${esc(j.f)}</span><div><h3>${esc(j.r)}</h3><div class="who">${esc(j.w)}</div><ul>${j.b.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>`).join("");
  $("fType").innerHTML = T.fTypes.map(o => `<option>${esc(o)}</option>`).join("");
  const st = $("fStatus"); if (!window.FORM_KEY && !st.dataset.done) { st.className = "fstatus"; st.textContent = T.fOff; }
  $("edu").innerHTML = T.edu.map(e => `<div><h3>${esc(e[0])}</h3><span>${esc(e[1])}</span></div>`).join("");
}

list.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  open(+b.id.slice(1), true);
});

$("lang").addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  render();
});

// Formulario de contacto: envía a Web3Forms, que lo reenvía a tu correo
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const T = C[lang], f = e.target, st = $("fStatus"), btn = $("fSend");
  if (!f.checkValidity()) { f.reportValidity(); return; }
  if (!window.FORM_KEY) { st.className = "fstatus err"; st.textContent = T.fOff; return; }
  const data = Object.fromEntries(new FormData(f));
  if (data.botcheck) return;
  delete data.botcheck;
  Object.assign(data, { access_key: window.FORM_KEY, subject: T.fSubject + ": " + data.motivo, from_name: "Portafolio" });
  btn.disabled = true; st.className = "fstatus"; st.textContent = T.fSending;
  try {
    const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
    const j = await r.json();
    if (!j.success) throw new Error(j.message || "error");
    f.reset(); st.dataset.done = "1"; st.className = "fstatus ok"; st.textContent = T.fOk;
  } catch (err) {
    st.className = "fstatus err"; st.textContent = T.fErr;
  } finally { btn.disabled = false; }
});

render();

// Las secciones aparecen al bajar
const shown = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("vis"); shown.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => shown.observe(el));
setTimeout(() => document.querySelectorAll(".reveal").forEach(el => el.classList.add("vis")), 3000);

// Marca en el menú la sección que estás viendo
const links = [...document.querySelectorAll("nav ul a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("act", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));
}
