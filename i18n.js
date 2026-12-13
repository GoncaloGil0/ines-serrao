const EN = {
  "nav.who": "Who it's for", "nav.how": "Approach", "nav.about": "About", "nav.contact": "Contact",
  "hero.eyebrow": "Go-to-market advisor · Startups and scaleups",
  "hero.title": "Turning ambition into <em>traction</em>.",
  "hero.lead": "I advise founders on designing and executing their go-to-market: who to sell to, how to reach them and where to start. With a consultant's rigour and the closeness of someone who has worked alongside hundreds of startups.",
  "hero.cta": "Start a conversation", "hero.cta2": "See the approach",
  "creds.label": "Previously",
  "n.1": "startups in the portfolio I managed", "n.2": "founders supported",
  "n.3": "support programs structured", "n.4": "international ecosystems",
  "who.kicker": "Who it's for",
  "who.title": "Two stages, one challenge: growing with method.",
  "who.s.stage": "Startups · Pre-Seed to Seed",
  "who.s.t": "Finding the way to market",
  "who.s.1": "The product exists, but sales don't repeat yet.",
  "who.s.2": "The ideal customer and the right message aren't clear.",
  "who.s.3": "Founders do everything and go-to-market keeps slipping.",
  "who.x.stage": "Scaleups · Seed to Series A",
  "who.x.t": "Have traction, need to repeat it",
  "who.x.1": "Entering a new market or segment.",
  "who.x.2": "Turning what worked into a process.",
  "who.x.3": "Many priorities and little focus.",
  "how.kicker": "Approach",
  "how.title": "Understand, decide, execute.",
  "how.1.t": "Diagnostic",
  "how.1.p": "A structured read of the company (product, customer, channels, team and capital), built on the 9-dimension framework I designed to assess startups from Pre-Seed to Series A.",
  "how.1.o": "Where the company stands and what to tackle first.",
  "how.2.t": "Strategy",
  "how.2.p": "Ideal customer, value proposition, positioning and channels. Challenging assumptions before investing time and capital in the wrong market.",
  "how.2.o": "A go-to-market plan with clear priorities.",
  "how.3.t": "Execution",
  "how.3.p": "Side by side with the team: launches, partnerships, the right introductions and new-market entry, until traction repeats.",
  "how.3.o": "Close support, from inside the team.",
  "field.intro": "On stage and in the field, from Lisbon to Rio de Janeiro and Vancouver.",
  "about.kicker": "About",
  "about.title": "A consultant's rigour, a founder's pace.",
  "about.p1": "I've spent recent years on the inside of hundreds of startups. At Unicorn Factory Lisboa (Financial Times top 10 in Europe, 2024) I owned a portfolio of 260+ companies and helped turn a single incubation program into a structure with Incubation, Scaling Up and Growth Memberships.",
  "about.p2": "Before that, at KPMG, I learned to structure complex problems. Today I bring both together to help founders sharpen go-to-market, challenge assumptions and move faster.",
  "about.edu": "Education", "about.edu.d": "MSc Strategy, Entrepreneurship & Impact",
  "quote.p": "“In a space where many focus on visibility, Inês focuses on execution. And that's exactly what founders need.”",
  "quote.who": "Co-Founder & CEO, ROOTKey",
  "contact.kicker": "Contact",
  "contact.title": "Let's talk about your go-to-market.",
  "contact.p": "Tell me what stage the company is at and where you feel the most friction on the way to market.",
  "contact.cta": "Write on LinkedIn"
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const PT = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.innerHTML]));
const btn = document.getElementById("lang");
const titles = { pt: document.title, en: "Inês Serrão · Go-to-Market Advisor in Lisbon" };

function apply(lang) {
  const dict = lang === "en" ? EN : PT;
  nodes.forEach(n => { const v = dict[n.dataset.i18n]; if (v) n.innerHTML = v; });
  document.documentElement.lang = lang === "en" ? "en" : "pt-PT";
  document.title = titles[lang === "en" ? "en" : "pt"];
  btn.textContent = lang === "en" ? "PT" : "EN";
  localStorage.setItem("lang", lang);
}
btn.addEventListener("click", () => apply(document.documentElement.lang === "en" ? "pt" : "en"));
const saved = localStorage.getItem("lang") || (navigator.language.startsWith("pt") ? "pt" : "en");
if (saved === "en") apply("en");

document.getElementById("y").textContent = new Date().getFullYear();

const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
document.querySelectorAll(".numbers, .who, .how, .field, .about-text, .quote, .contact-grid").forEach(el => { el.classList.add("reveal"); io.observe(el); });

// Custom events da Vercel: cliques nos botões de contacto
document.querySelectorAll("a.btn, a.link").forEach(a => a.addEventListener("click", () => {
  window.va && window.va("event", { name: "CTA Click", data: { cta: a.textContent.trim(), where: a.closest("section, header")?.id || a.closest("section, header")?.className || "" } });
}));
