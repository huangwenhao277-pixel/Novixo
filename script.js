const translations = {
  es: {},
  en: {
    navHome:"Home", navProducts:"Products", navAbout:"About us", navContact:"Contact",
    eyebrow:"SMALL APPLIANCES · EASIER LIVING",
    heroTitle:"Practical technology for every day.",
    heroText:"At Novixo, we select modern, functional and easy-to-use small appliances designed to simplify your daily routine.",
    discover:"Discover products", contactUs:"Contact us", market:"European market",
    response:"Business response", solutions:"Flexible solutions", featured:"Novixo selection",
    designed:"Designed for a simpler life", benefit1Title:"Functional selection",
    benefit1Text:"Useful, intuitive products made for the modern home.",
    benefit2Title:"Modern design", benefit2Text:"Clean aesthetics and compact solutions for every space.",
    benefit3Title:"Personal support", benefit3Text:"Direct communication in Spanish and English.",
    categoriesEyebrow:"OUR CATEGORIES", categoriesTitle:"Products made for everyday life",
    categoriesText:"A growing range of solutions for kitchen, comfort, personal care and home.",
    cat1Title:"Kitchen", cat1Text:"Fast, practical and efficient preparation for every day.",
    cat2Title:"Comfort", cat2Text:"Solutions for more pleasant and comfortable spaces.",
    cat3Title:"Personal care", cat3Text:"Simple devices for your wellbeing routine.",
    cat4Title:"Home", cat4Text:"Small solutions that make a big difference.",
    comingSoon:"Catalogue coming soon", brandLabel:"BRAND",
    brandCardText:"Functionality, design and trust.", simple:"Simple", useful:"Useful",
    aboutEyebrow:"ABOUT NOVIXO", aboutTitle:"Less hassle. More time for you.",
    aboutText1:"Novixo is an Altivo Market, S.L. brand focused on small appliances for the Spanish and European market.",
    aboutText2:"Our goal is to offer functional, modern and accessible products, supported by clear communication and responsible service.",
    value1:"Functionality", value1Text:"Every product should solve a real need.",
    value2:"Clarity", value2Text:"Simple information and direct support.",
    value3:"Evolution", value3Text:"A selection that grows with our customers.",
    contactEyebrow:"LET'S TALK", contactTitle:"Do you have a business enquiry?",
    contactText:"Contact us for product, distribution or partnership information.",
    languages:"Support in Spanish and English", registeredBrand:"Commercial brand",
    contactData:"Contact details", footerText:"Small appliances for a more practical life.",
    privacy:"Privacy", legalNotice:"Legal notice", rights:"All rights reserved.",
    privacyTitle:"Privacy policy",
    privacyText1:"Data voluntarily sent by email or telephone will only be used to respond to the enquiry received.",
    privacyText2:"Data controller: Altivo Market, S.L. · CIF B88826979 · novixoofficial@gmail.com.",
    legalTitle:"Legal notice",
    legalText:"This website is for informational purposes. Product information may be updated before final commercial launch."
  }
};

let currentLang = "es";
const originalText = {};

document.querySelectorAll("[data-i18n]").forEach(el => {
  originalText[el.dataset.i18n] = el.textContent;
});

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = lang === "en" ? translations.en[key] : originalText[key];
  });
  document.querySelector(".lang-es").classList.toggle("active", lang === "es");
  document.querySelector(".lang-en").classList.toggle("active", lang === "en");
  document.title = lang === "en"
    ? "Novixo | Practical technology for every day"
    : "Novixo | Tecnología práctica para cada día";
}

document.querySelector(".lang-switch").addEventListener("click", () => {
  setLanguage(currentLang === "es" ? "en" : "es");
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
});
document.querySelectorAll(".main-nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

document.querySelectorAll(".modal-link").forEach(btn => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById(btn.dataset.modal);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal || e.target.classList.contains("modal-close")) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  });
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach(m => m.classList.remove("open"));
});
document.getElementById("year").textContent = new Date().getFullYear();
