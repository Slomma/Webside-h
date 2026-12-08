// =====================================
// HMA ACCOUNTANT - MAIN JAVASCRIPT
// Hassan Madani Abdullah
// =====================================

// CONTACT SETTINGS

const CONTACT = {
whatsapp: "249912606740",
facebook: "https://www.facebook.com/share/1EE2HsGYRF/"
};

// =====================================
// LANGUAGE SYSTEM
// =====================================

let currentLanguage = localStorage.getItem("hma-language") || "ar";

const langButton = document.getElementById("langBtn");

function translatePage(language) {

currentLanguage = language;

document.documentElement.lang = language;

document.documentElement.dir =
language === "ar" ? "rtl" : "ltr";

// Translate all elements

document.querySelectorAll("[data-ar][data-en]")
.forEach(element => {

  element.textContent =
    element.dataset[language];

});

// Translate placeholders

document.getElementById("clientName").placeholder =
language === "ar" ? "الاسم" : "Name";

document.getElementById("clientPhone").placeholder =
language === "ar" ? "رقم الهاتف" : "Phone Number";

document.getElementById("clientMessage").placeholder =
language === "ar" ? "تفاصيل الطلب" : "Request Details";

// Button

langButton.textContent =
language === "ar" ? "English" : "العربية";

// Page title

document.title =
language === "ar"
? "حسن مدني عبد الله | محاسب محترف"
: "Hassan Madani Abdullah | Professional Accountant";

localStorage.setItem("hma-language", language);
}

// Language button

langButton.addEventListener("click", () => {

const newLanguage =
currentLanguage === "ar" ? "en" : "ar";

translatePage(newLanguage);

});

// Load saved language

translatePage(currentLanguage);

// =====================================
// WHATSAPP SERVICE REQUEST FORM
// =====================================

const serviceForm =
document.getElementById("serviceForm");

serviceForm.addEventListener("submit", function(event) {

event.preventDefault();

const name =
document.getElementById("clientName").value.trim();

const phone =
document.getElementById("clientPhone").value.trim();

const service =
document.getElementById("serviceType").value;

const message =
document.getElementById("clientMessage").value.trim();

if (!name || !phone || !service || !message) {

alert(
  currentLanguage === "ar"
    ? "يرجى إكمال جميع البيانات."
    : "Please complete all fields."
);

return;

}

const whatsappMessage =

currentLanguage === "ar"

? `طلب خدمة جديد - HMA

الاسم: ${name}

رقم الهاتف: ${phone}

الخدمة المطلوبة: ${service}

تفاصيل الطلب:
${message}`

: `New Service Request - HMA

Name: ${name}

Phone: ${phone}

Requested Service: ${service}

Request Details:
${message}`;

const whatsappURL =
"https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(whatsappMessage)}";

window.open(whatsappURL, "_blank", "noopener,noreferrer");

});

// =====================================
// CONTACT LINKS
// =====================================

document.querySelectorAll('a[href*="wa.me"]').forEach(link => {

link.href = "https://wa.me/${CONTACT.whatsapp}";

});

document.querySelectorAll('a[href*="facebook.com"]').forEach(link => {

link.href = CONTACT.facebook;

});

// =====================================
// COPYRIGHT YEAR
// =====================================

const yearElement =
document.getElementById("year");

if (yearElement) {

yearElement.textContent =
new Date().getFullYear();

}

// =====================================
// SECTION REVEAL ANIMATION
// =====================================

const sections =
document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

const observer = new IntersectionObserver(

entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

},

{
  threshold: 0.08
}

);

sections.forEach(section => {

observer.observe(section);

});

}

// =====================================
// BACK TO TOP
// =====================================

const backTop =
document.querySelector(".back-top");

window.addEventListener("scroll", () => {

if (window.scrollY > 400) {

backTop.classList.add("show");

} else {

backTop.classList.remove("show");

}

});

// =====================================
// CONSOLE MESSAGE
// =====================================

console.log(
"HMA Accountant Website Loaded Successfully."
);
