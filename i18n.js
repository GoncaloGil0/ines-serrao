const EN = {
  "nav.services": "How I help", "nav.proof": "Track record", "nav.path": "Experience", "nav.contact": "Let's talk",
  "hero.eyebrow": "Go-to-market · Startups & Scaleups",
  "hero.title": "I turn ambition into <em>traction</em>.",
  "hero.lead": "I help founders take their product from zero to market - and from early traction to scale. With the structure of a consultant and the pace of a founder.",
  "hero.cta": "Talk about your GTM", "hero.cta2": "How I can help",
  "hero.creds": "Ex-Unicorn Factory Lisboa · Ex-KPMG · MSc Católica Lisbon",
  "stat.label": "The portfolio I managed at Unicorn Factory Lisboa",
  "stat.founders": "founders supported", "stat.startups": "startups, Pre-Seed to Series A",
  "stat.raised": "raised (2023-25)", "stat.revenue": "in revenue (2025)", "stat.eco": "international ecosystems",
  "svc.title": "How I help",
  "svc.intro": "For startups that need to find their way to market, and scaleups that need to repeat it in new markets.",
  "svc.1.t": "GTM diagnostic",
  "svc.1.p": "Where the company stands and what's holding growth back. A structured diagnostic across dimensions - product, customer, channels, team, capital - that tells you what to tackle first.",
  "svc.2.t": "Go-to-market strategy",
  "svc.2.p": "ICP, value proposition, positioning, channels and priorities. Challenging assumptions before spending time and capital in the wrong market.",
  "svc.3.t": "Hands-on execution",
  "svc.3.p": "Side by side with the team: launches, partnerships, the right introductions and new-market entry - until traction becomes repeatable.",
  "about.title": "Why me",
  "about.p1": "In recent years I've been on the inside of hundreds of startups. At Unicorn Factory Lisboa (Financial Times top 10 in Europe, 2024) I owned a portfolio of 260+ companies and helped grow it from a single incubation program into a structure with Incubation, Scaling Up and Growth Memberships.",
  "about.p2": "Before that, at KPMG, I learned to structure hard problems. Today I bring both together: a consultant's rigour, a founder's mindset - direct, practical and focused on results.",
  "about.p3": "My focus is simple: sharpen go-to-market, challenge assumptions and help ambitious teams move faster.",
  "field.title": "In the field",
  "field.intro": "Stages, programs and ecosystems - from Lisbon to Rio de Janeiro and Vancouver.",
  "quote.p": "“In a space where many focus on visibility, Inês focuses on execution. And that's exactly what founders need.”",
  "quote.who": "Co-Founder & CEO, ROOTKey",
  "path.title": "Experience",
  "ufl.1": "Expanded a single incubation track into a multi-program structure (Incubation + Scaling Up) and launched Growth Memberships. Portfolio intelligence and cross-program prioritization.",
  "ufl.2": "Owned 260+ startups, led a team, guided 500+ founders and represented the organization in 6+ ecosystems - Brazil, Finland, UAE, Canada.",
  "ufl.3": "Co-designed the new portfolio model with a 9-dimension diagnostic framework (Pre-Seed to Series A). Customer success for 200+ startups.",
  "kpmg": "Public Sector process digitalization and strategy projects on sustainability and expansion in the automotive and energy industries.",
  "early": "Early-stage incubation, investment documents and a market-entry plan into Portugal for an NGO.",
  "edu.when": "Education",
  "edu.cat": "MSc Management - Strategy, Entrepreneurship & Impact · 18/20",
  "edu.thesis": "Thesis “From Idea to Funding: Accelerators as Catalysts for Equity Investments in Start-ups” (19/20). BSc in Management at ISCTE and Erasmus+ in Prague.",
  "contact.title": "Ready to take your product to market?",
  "contact.p": "If you're a startup or scaleup founder and go-to-market is your next step, let's talk.",
  "contact.cta": "Message me on LinkedIn →"
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const PT = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.innerHTML]));
const btn = document.getElementById("lang");
const titles = { pt: document.title, en: "Inês Serrão · Go-to-market for startups and scaleups" };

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
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
document.querySelectorAll(".stats, .services, .about, .field, .quote, .block, .contact").forEach(el => { el.classList.add("reveal"); io.observe(el); });
