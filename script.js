/* Safety net: if any error stops this script, show every section instead of leaving the page blank */
window.addEventListener("error", () => document.querySelectorAll(".reveal").forEach((e) => e.classList.add("in")));

/* ============================================================
   Grounded AI Portfolio — portfolio logic
   Everything you are likely to edit is in CONFIG and PROJECTS.
   ============================================================ */

const CONFIG = {
  name: "Roopika Venkata Bhaskara Sphoorthi Mallipudi",
  github: "https://github.com/sphoorthi77",
  // Fill these in and the buttons appear automatically. Leave "" to hide them.
  email: "sphoorthimrvb@gmail.com",
  linkedin: "https://www.linkedin.com/in/roopika-venkata-bhaskara-sphoorthi-mallipudi-610b163a2",
  Projects: [
    "Retrieval-augmented generation, with citations",
    "Agents that say \"I don't know.\"",
    "Spreadsheet automation with human approval",
    "Research briefs where every figure has a source",
     "Smart Knowledge Base for Agents in Finacial Document"
  ],
};

/* Safe defaults: if you delete or rename anything in CONFIG, the site still works */
const CFG = Object.assign({
  name: "Roopika",
  github: "https://github.com/sphoorthi77",
  email: "",
  linkedin: "",
  roles: ["Retrieval-augmented generation, with citations", "Agents that say \"I don't know.\""],
}, CONFIG);
if (!Array.isArray(CFG.roles) || !CFG.roles.length) CFG.roles = ["Agents that show their sources"];

const PROJECTS = [
  {
    id: "agent-kb",
    n: "05",
    featured: true,
    icon: "🏆",
    color: "#ffb547",
    award: "Runner Up · Cognition Next'26 Hackathon",
    event: "Runner Up at the Cognition Next'26 Hackathon, organised by CogNext (Discover What's Next) and held at VJTI during Technozova.",
    title: "Smart Knowledge Base for Agents: Financial",
    short: "A document-grounded retrieval system that lets AI agents answer financial questions from supplied PDFs, with traceable sources and a fixed reply when the documents can't support an answer.",
    tags: ["rag", "hackathon"],
    stack: ["Python", "Embeddings", "Vector database", "Knowledge graph", "LLM"],
    repo: "https://github.com/sphoorthi77/Smart-Knowledge-Base-for-Agents-Financial",
    problem: "Keyword search struggles with questions that span several pages or documents, and a general language model can give a plausible financial answer that the source material doesn't back up. That is a real risk when agents act on financial information.",
    highlights: [
      ["Semantic retrieval", "Finds passages by meaning, not just exact keywords."],
      ["Knowledge graph", "Links documents, pages, chunks and entities so related context can be pulled in."],
      ["Source traceability", "Every answer points to the document name and PDF page."],
      ["Refuses when unsupported", "If the evidence is insufficient it replies \"No data available in the provided documents.\""],
    ],
    flow: [
      "Extract text from the PDFs, keeping document and page",
      "Split into chunks while preserving provenance",
      "Embed each chunk and index it in a vector database",
      "Build a graph of documents, pages, chunks and entities",
      "Retrieve relevant passages plus related graph context",
      "Check whether the evidence is sufficient",
      "Return a cited answer, or the fixed no-data reply",
    ],
    metrics: null,
    proofNote: "Runner Up at the Cognition Next'26 Hackathon. The repo README sets out how it will be evaluated: answer and context precision and recall, citation correctness, out-of-domain rejection, latency and cost. Those are targets until the evaluations are run and recorded.",
  },
  {
    id: "campus-faq",
    n: "01",
    icon: "🎓",
    color: "#7c5cff",
    title: "KJSIT Campus FAQ Agent",
    short: "A chat assistant that answers only from approved college PDFs, cites document and page, and says \"I don't know.\" when the documents don't cover it.",
    tags: ["rag"],
    stack: ["Python", "FastAPI", "PyMuPDF", "BM25", "Groq API", "HTML/CSS/JS"],
    repo: "https://github.com/sphoorthi77/CampusFAQ",
    demo: "https://drive.google.com/drive/folders/1UfjVP2goOFv2aEvn0hGFPiLyxAYAdwf8?usp=sharing",
    demoLabel: "Demo video and report",
    problem: "Students keep asking the same questions about admissions, exams and campus life, and the answers are buried in long PDFs. A general chatbot may answer from memory and invent rules, which is risky for things like eligibility or exam policy.",
    highlights: [
      ["Grounded answers", "The model only sees passages retrieved from 8 approved KJSIT PDFs."],
      ["Source citations", "Every answer lists the document title and page."],
      ["Evidence gate", "Python checks passage quality before the model is called, so clearly unrelated questions cost no model call."],
      ["Conflict handling", "When an older handbook and a newer policy disagree, the agent is designed to flag it."],
    ],
    flow: [
      "Validate the question (length limit)",
      "BM25 retrieves the top passages",
      "Evidence gate checks the passages are sufficient and in scope",
      "If not, return \"I don't know.\" immediately",
      "Otherwise send question, short history and passages to Groq",
      "Map source numbers to \"document, page\" citations and reply",
    ],
    metrics: [
      ["Available questions passed to the model", 16, 16],
      ["Unrelated questions refused by the gate", 2, 2],
      ["Expected document in top passages", 18, 18],
      ["Exact expected page in top passages", 13, 18],
      ["Gate behaviour correct overall", 18, 25],
    ],
    proofNote: "Offline evaluation on my own 25-question test set. The gate alone refused 0 of 5 unavailable or misleading questions; those rely on the model following its refusal rule. Live answer accuracy is not included in these numbers, and I list that as a limitation.",
  },
  {
    id: "review-summariser",
    n: "02",
    icon: "🍽️",
    color: "#19d3c5",
    title: "Bukhara Review Summariser",
    short: "Turns restaurant reviews into recurring themes, sentiment and management insights, then drafts polite replies that a human approves before anything is published.",
    tags: ["analytics"],
    stack: ["Python", "FastAPI", "Pandas", "Groq API", "HTML/CSS/JS"],
    repo: "https://github.com/sphoorthi77/Review_summariser",
    demo: "https://drive.google.com/drive/folders/1cLFzcxmHFidCtwjnLvpKE57hmTaMqJh_?usp=sharing",
    demoLabel: "Demo video and report",
    problem: "Hundreds of reviews are too many to read one by one, and answering them well takes time. The goal is to surface what customers keep saying and speed up replies without letting an AI post anything on its own.",
    highlights: [
      ["Theme identification", "Reviews are grouped and consolidated into recurring themes."],
      ["Sentiment and ratings", "Sentiment analysis and rating distribution for a quick read of the data."],
      ["Human-in-the-loop", "AI-drafted responses wait for approval before use."],
      ["Exports and evaluation", "CSV exports plus an evaluation of the output."],
    ],
    flow: [
      "Load the reviews",
      "Group reviews into themes and score sentiment",
      "Summarise rating distribution and key issues",
      "Draft polite responses for each review",
      "A human approves or edits before anything is published",
      "Export results to CSV",
    ],
    metrics: null,
    proofNote: "Test results, evaluation method and the responsible-use notes are in the repo README.",
  },
  {
    id: "research-brief",
    n: "03",
    icon: "🔎",
    color: "#ff6bb5",
    title: "Research Brief Generator",
    short: "Builds a structured one-page research brief from gathered sources, so every claim can be traced back to where it came from.",
    tags: ["rag", "research"],
     
    stack: ["Python", "Generative AI", "Document retrieval"],
    repo: "https://github.com/sphoorthi77/Research_Brief",
    demo: "https://drive.google.com/drive/folders/1n1e4jMyPlqwRq3wBp3RTyz7oo2i5Iwuu?usp=sharing",
    demoLabel: "Demo video and report",
    problem: "Quick market briefs are easy to write and hard to trust. This project is about source discipline: gather the information, structure it, and keep each figure linked to a citation so it can be fact-checked.",
    highlights: [
      ["Information gathering", "Collects relevant information and supporting sources."],
      ["Document analysis", "Retrieval over the gathered material."],
      ["Structured output", "A consistent brief format instead of free-form text."],
      ["Evidence-supported", "Outputs are tied to cited sources."],
    ],
    flow: [
      "Define the research question",
      "Gather information and sources",
      "Retrieve the relevant passages",
      "Generate a structured brief",
      "Attach a citation to each figure",
      "Review and fact-check before sharing",
    ],
    metrics: null,
    proofNote: "Sources, checks and limitations are documented in the repo README.",
  },
  {
    id: "smartflow",
    n: "04",
    icon: "⚙️",
    color: "#ffb547",
    title: "SmartFlow Workflow Agent",
    short: "A small agent that reads a spreadsheet, applies business rules, flags exceptions and writes a clear status note.",
    tags: ["automation"],
    stack: ["Python", "Pandas", "Excel automation"],
    repo: "https://github.com/sphoorthi77/Smartflow-Workflow-Agent",
    demo: "https://drive.google.com/drive/folders/1DPSJghStMQc-iTXs6taKmEPCIMwiL9fg?usp=sharing",
    demoLabel: "Demo video and report",
    problem: "Repetitive spreadsheet checks eat hours and exceptions get missed. SmartFlow reads the data, applies the rules, and reports what needs a human's attention.",
    highlights: [
      ["Spreadsheet processing", "Reads and cleans tabular data with Pandas."],
      ["Rule-based automation", "Business rules decide what is normal and what is not."],
      ["Exception flagging", "Surfaces the rows that need attention."],
      ["Status note", "Writes a structured summary of what happened."],
    ],
    flow: [
      "Read the spreadsheet",
      "Validate columns and handle errors",
      "Apply the business rules",
      "Flag exceptions",
      "Write structured output",
      "Generate the status note",
    ],
    metrics: null,
    proofNote: "Tool use, structured output and error handling are documented in the repo README.",
  },
];

const FILTERS = [
  ["all", "All projects"],
  ["rag", "RAG and retrieval"],
  ["analytics", "Analytics"],
  ["automation", "Automation"],
  ["hackathon", "Hackathon"],
];

/* Illustrative walkthrough of the CampusFAQ design. It is NOT a live model call. */
const SCENARIOS = [
  {
    q: "What are the eligibility requirements for First Year B.Tech admission?",
    steps: [
      ["ok", "Question validated", "Within the length limit."],
      ["ok", "BM25 retrieves top passages", "Searches the 8 approved PDFs."],
      ["ok", "Evidence gate: pass", "Passages share enough terms with the question."],
      ["ok", "Model answers from passages only", "Instructed to say \"I don't know.\" if the answer is missing."],
    ],
    result: "<b>Grounded answer.</b> The reply is written only from the retrieved passages and ends with citations.",
    src: "KJSIT First Year B.Tech Admission Guide 2026-27 · page cited",
  },
  {
    q: "What is the capital of France?",
    steps: [
      ["ok", "Question validated", "Within the length limit."],
      ["ok", "BM25 retrieves top passages", "Nothing relevant in the PDFs."],
      ["stop", "Evidence gate: refuse", "Top score and query coverage are below the thresholds."],
      ["ok", "Model never called", "Refused immediately, no API cost."],
    ],
    result: "<b>I don't know.</b> Clearly unrelated questions are refused by the gate itself.",
  },
  {
    q: "Is the 2018 handbook rule still the same as the current exam policy?",
    steps: [
      ["ok", "Question validated", "Within the length limit."],
      ["ok", "BM25 retrieves top passages", "Passages come from both documents."],
      ["ok", "Evidence gate: pass", "Enough overlap to continue."],
      ["warn", "Conflict check", "The model is told to flag when documents disagree."],
    ],
    result: "<b>Conflict flagged.</b> If the two documents differ, the answer reports both sides with their sources instead of picking one.",
    src: "Handbook 2018 · Examination Policy",
  },
  {
    q: "What will next year's placement packages be?",
    steps: [
      ["ok", "Question validated", "Within the length limit."],
      ["ok", "BM25 retrieves top passages", "Shares words with the documents."],
      ["ok", "Evidence gate: pass", "The gate is only a first filter."],
      ["warn", "Model's refusal rule", "The passages do not contain the answer, so it must say so."],
    ],
    result: "<b>I don't know.</b> Honest limit: the gate alone does not catch this kind of question. It relies on the model following its refusal rule, which my evaluation measures.",
  },
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- theme ---------- */
(function theme() {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) root.dataset.theme = saved;
  const btn = $("#themeBtn");
  const sync = () => (btn.textContent = root.dataset.theme === "light" ? "🌙" : "☀️");
  sync();
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    sync();
  });
})();

/* ---------- mobile menu + scroll progress + active link ---------- */
$("#menuBtn").addEventListener("click", () => $("#links").classList.toggle("open"));
$$("#links a").forEach((a) => a.addEventListener("click", () => $("#links").classList.remove("open")));
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
}, { passive: true });
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      $$("#links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("section[id]").forEach((s) => spy.observe(s));

/* ---------- typing line ---------- */
(function typing() {
  const el = $("#typed");
  if (reduceMotion) { el.textContent = CFG.roles[0]; return; }
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = CFG.roles[r];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, c);
    let wait = del ? 28 : 55;
    if (!del && c === word.length) { del = true; wait = 1700; }
    else if (del && c === 0) { del = false; r = (r + 1) % CFG.roles.length; wait = 350; }
    setTimeout(tick, wait);
  })();
})();

/* ---------- counters ---------- */
(function counters() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const end = +e.target.dataset.to;
      if (reduceMotion) { e.target.textContent = end; return; }
      const t0 = performance.now();
      (function step(t) {
        const p = Math.min((t - t0) / 1100, 1);
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  });
  $$("[data-to]").forEach((n) => io.observe(n));
})();

/* ---------- project grid ---------- */
/* Uses p.img (a real screenshot) if you set one, otherwise the drawing from art.js */
const thumb = (p) => p.img
  ? `<img src="${p.img}" alt="${p.title} screenshot" loading="lazy">`
  : (typeof ART !== "undefined" && typeof ART[p.id] === "function")
    ? ART[p.id](p.color)
    : `<div class="thumb-fallback" style="--c:${p.color}">${p.icon}</div>`;
const grid = $("#grid");
grid.innerHTML = PROJECTS.map((p) => `
  <button class="card reveal${p.featured ? " featured" : ""}" data-id="${p.id}" data-tags="${p.tags.join(" ")}" style="--c:${p.color}" aria-label="Open ${p.title}">
    <div class="thumb">${thumb(p)}</div>
    <span class="num${p.award ? " award" : ""}">${p.award ? "🏆 " + p.award : "PROJECT " + p.n}</span>
    <h3>${p.title}</h3>
    <p>${p.short}</p>
    <div class="pills">${p.stack.slice(0, 4).map((s) => `<span class="pill">${s}</span>`).join("")}</div>
    <span class="more">Explore project <i>→</i></span>
  </button>`).join("");

$("#filters").innerHTML = FILTERS.map(([k, l], i) => `<button class="chip ${i === 0 ? "on" : ""}" data-f="${k}">${l}</button>`).join("");
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  $$(".chip").forEach((c) => c.classList.toggle("on", c === b));
  $$(".card").forEach((card) => card.classList.toggle("hide", b.dataset.f !== "all" && !card.dataset.tags.split(" ").includes(b.dataset.f)));
});

/* card tilt + spotlight */
$$(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", x * 100 + "%");
    card.style.setProperty("--my", y * 100 + "%");
    if (!reduceMotion && e.pointerType === "mouse") {
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-4px)`;
    }
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
  card.addEventListener("click", () => openModal(card.dataset.id));
});

/* ---------- modal ---------- */
const overlay = $("#overlay"), modal = $("#modal");
let lastFocus = null;

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  lastFocus = document.activeElement;
  modal.style.setProperty("--c", p.color);
  modal.innerHTML = `
    <button class="icon-btn close" aria-label="Close">✕</button>
    <span class="num pill">${p.award ? "🏆 " + p.award : "PROJECT " + p.n}</span>
    <h2>${p.icon} ${p.title}</h2>
    <p class="sub">${p.short}</p>
    ${p.event ? `<p class="event">${p.event}</p>` : ""}
    <div class="thumb modal-thumb">${thumb(p)}</div>
    <div class="pills">${p.stack.map((s) => `<span class="pill">${s}</span>`).join("")}</div>
    <div class="tabs" role="tablist">
      <button class="tab on" data-t="overview">Overview</button>
      <button class="tab" data-t="how">How it works</button>
      <button class="tab" data-t="proof">Proof</button>
    </div>
    <div class="tab-body" id="tabBody"></div>
    <div class="links">
      <a class="btn primary" href="${p.repo}" target="_blank" rel="noopener">View on GitHub ↗</a>
      ${p.demo ? `<a class="btn ghost" href="${p.demo}" target="_blank" rel="noopener">${p.demoLabel} ↗</a>` : ""}
    </div>`;
  const body = $("#tabBody", modal);

  const views = {
    overview: () => `<p style="color:var(--muted);margin-bottom:14px"><b style="color:var(--text)">The problem.</b> ${p.problem}</p>
      <ul>${p.highlights.map(([h, t]) => `<li><b>${h}.</b> ${t}</li>`).join("")}</ul>`,
    how: () => `<div class="flow">${p.flow.map((s) => `<div>${s}</div>`).join("")}</div>`,
    proof: () => (p.metrics
      ? p.metrics.map(([l, a, b]) => `<div class="bar"><div class="row"><span>${l}</span><b>${a}/${b}</b></div><div class="track"><div class="fill" data-w="${(a / b) * 100}"></div></div></div>`).join("")
      : "") + `<div class="callout">${p.proofNote}</div>`,
  };
  const show = (t) => {
    body.innerHTML = views[t]();
    $$(".tab", modal).forEach((b) => b.classList.toggle("on", b.dataset.t === t));
    requestAnimationFrame(() => $$(".fill", body).forEach((f) => (f.style.width = f.dataset.w + "%")));
  };
  show("overview");
  $$(".tab", modal).forEach((b) => b.addEventListener("click", () => show(b.dataset.t)));
  $(".close", modal).addEventListener("click", closeModal);
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  $(".close", modal).focus();
}
function closeModal() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay.classList.contains("open")) closeModal(); });

/* ---------- evidence-gate walkthrough ---------- */
(function demo() {
  const list = $("#qList"), steps = $("#steps"), result = $("#result");
  list.innerHTML = SCENARIOS.map((s, i) => `<button class="q" data-i="${i}">${s.q}</button>`).join("");
  let timers = [];
  function run(i) {
    timers.forEach(clearTimeout);
    timers = [];
    const s = SCENARIOS[i];
    $$(".q", list).forEach((b, k) => b.classList.toggle("on", k === i));
    result.classList.remove("show");
    steps.innerHTML = s.steps.map(([k, t, d], n) => `<li class="step ${k}"><span class="dot">${k === "stop" ? "✕" : k === "warn" ? "!" : "✓"}</span><div><b>${t}</b><small>${d}</small></div></li>`).join("");
    const items = $$(".step", steps);
    items.forEach((el, n) => timers.push(setTimeout(() => el.classList.add("show"), reduceMotion ? 0 : 450 * (n + 1))));
    timers.push(setTimeout(() => {
      result.innerHTML = s.result + (s.src ? `<br><span class="src">${s.src}</span>` : "");
      result.classList.add("show");
    }, reduceMotion ? 0 : 450 * (items.length + 1)));
  }
  list.addEventListener("click", (e) => { const b = e.target.closest(".q"); if (b) run(+b.dataset.i); });
  run(0);
})();

/* ---------- contact buttons from CONFIG ---------- */
(function contact() {
  const box = $("#contactBtns");
  const add = (href, label, cls) => box.insertAdjacentHTML("beforeend", `<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener">${label}</a>`);
  add(CFG.github, "GitHub ↗", "primary");
  if (CFG.linkedin) add(CFG.linkedin, "LinkedIn ↗", "ghost");
  if (CFG.email) add("mailto:" + CFG.email, "Email me", "ghost");
  $("#year").textContent = new Date().getFullYear();
})();

/* ---------- reveal on scroll ---------- */
(function reveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
})();

/* ---------- hero particle network (reacts to the mouse) ---------- */
(function network() {
  const cv = $("#net");
  if (!cv || reduceMotion) return;
  const ctx = cv.getContext("2d");
  let w, h, pts = [];
  const mouse = { x: -999, y: -999 };
  function size() {
    w = cv.width = cv.offsetWidth * devicePixelRatio;
    h = cv.height = cv.offsetHeight * devicePixelRatio;
    const n = Math.min(70, Math.round((w * h) / (devicePixelRatio ** 2 * 22000)));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
  }
  size();
  addEventListener("resize", size);
  cv.parentElement.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) * devicePixelRatio;
    mouse.y = (e.clientY - r.top) * devicePixelRatio;
  });
  (function frame() {
    ctx.clearRect(0, 0, w, h);
    const dist = 150 * devicePixelRatio;
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2 * devicePixelRatio, 0, 6.283);
      ctx.fillStyle = "rgba(25,211,197,.7)";
      ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < dist) {
          ctx.strokeStyle = `rgba(124,92,255,${(1 - d / dist) * 0.35})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < dist * 1.2) {
        ctx.strokeStyle = `rgba(255,107,181,${(1 - dm / (dist * 1.2)) * 0.6})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    });
    requestAnimationFrame(frame);
  })();
})();
