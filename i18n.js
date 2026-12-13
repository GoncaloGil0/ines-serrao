const EN = {
  "nav.about": "About", "nav.path": "Experience", "nav.edu": "Education", "nav.contact": "Contact",
  "hero.eyebrow": "Portfolio Programs Manager · Unicorn Factory Lisboa",
  "hero.lead": "My <em>unfair advantage</em> is turning ambition into traction.",
  "hero.cta": "Reach me on LinkedIn", "hero.cta2": "See experience",
  "stat.founders": "founders supported", "stat.startups": "startups in the portfolio",
  "stat.raised": "raised by the portfolio (2023–25)", "stat.revenue": "portfolio revenue (2025)",
  "stat.people": "people employed across the portfolio",
  "about.title": "About",
  "about.p1": "I work side by side with founders to take companies from zero to go-to-market, and from early traction to scale — pairing a structured consulting mindset with a <em>founder-like approach</em>: hands-on, direct and fully focused on results.",
  "about.p2": "At Unicorn Factory Lisboa (Financial Times top 10 in Europe, 2024) I helped scale a portfolio of 260+ startups through validation, go-to-market and growth, while building the systems that make it work at scale.",
  "about.p3": "My focus is simple: sharpen go-to-market, challenge assumptions and help ambitious teams move faster.",
  "path.title": "Experience", "now": "present",
  "ufl.1": "Leading the expansion of portfolio programs from a single incubation track to a multi-program structure (Incubation + Scaling Up), including the launch of Growth Memberships. Owns portfolio intelligence and cross-program prioritization.",
  "ufl.2": "Full ownership of a 260+ startup portfolio under a redesigned support model. Led a team and cross-functional initiatives (events, partnerships, introductions), guided 500+ founders and represented the organization in 6+ international ecosystems — Brazil, Finland, UAE, Canada.",
  "ufl.3": "Spotted gaps in the incubation model and co-designed a growth-oriented portfolio approach with a 9-dimension diagnostic framework (Pre-Seed to Series A). Customer success for 200+ startups.",
  "kpmg": "Process digitalization and European reporting in the Public Sector; strategy projects on sustainability and expansion in the automotive and energy industries.",
  "demium": "Supported the Head of Incubation in founder sessions (ideation and early stage) and in preparing investment documents; pre-screened startups for an acceleration program.",
  "180": "Market entry plan into Portugal for an NGO.",
  "path.earlier": "Early steps (2019 — 2021)",
  "jewc": "· organizing team of the 2021 conference for 250 entrepreneurs; partners and sponsors.",
  "tranq": "· benchmark and organizational model for a team of 7.",
  "ijc": "· evaluation system for 60 members, recruitment and career plans.",
  "neg": "· led a team of 4 on the Master's Guide; events such as “Meet the Founder”.",
  "edu.title": "Education",
  "edu.cat": "MSc Management — Strategy, Entrepreneurship & Impact · 18/20",
  "edu.thesis": "Thesis: “From Idea to Funding: Accelerators as Catalysts for Equity Investments in Start-ups” · 19/20",
  "edu.iscte": "BSc in Management · 16/20",
  "edu.prague": "Erasmus+ Program · Management",
  "contact.title": "Let's talk?",
  "contact.p": "Founders, investors and ecosystem partners — the best way to reach me is on LinkedIn."
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const PT = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.innerHTML]));
const btn = document.getElementById("lang");

function apply(lang) {
  const dict = lang === "en" ? EN : PT;
  nodes.forEach(n => { const v = dict[n.dataset.i18n]; if (v) n.innerHTML = v; });
  document.documentElement.lang = lang === "en" ? "en" : "pt-PT";
  btn.textContent = lang === "en" ? "PT" : "EN";
  localStorage.setItem("lang", lang);
}
btn.addEventListener("click", () => apply(document.documentElement.lang === "en" ? "pt" : "en"));
const saved = localStorage.getItem("lang") || (navigator.language.startsWith("pt") ? "pt" : "en");
if (saved === "en") apply("en");

document.getElementById("y").textContent = new Date().getFullYear();

const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".stats, .block, .contact").forEach(el => { el.classList.add("reveal"); io.observe(el); });
