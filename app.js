// إعدادات التواصل

const CONTACT = {

  whatsapp: "https://wa.me/249912606740",

  // ضع رابط حساب فيسبوك الحقيقي هنا
  facebook: "https://facebook.com/"

};


// عداد الزيارات المحلي

const visitorKey = "hassan-madani-visits";

let visits =
  Number(localStorage.getItem(visitorKey) || 0) + 1;

localStorage.setItem(visitorKey, visits);

const visitorCount =
  document.getElementById("visitorCount");

if (visitorCount) {
  visitorCount.textContent = visits.toLocaleString();
}


// روابط التواصل

const facebookLink =
  document.getElementById("facebookLink");

const whatsappLink =
  document.getElementById("whatsappLink");

if (facebookLink) {
  facebookLink.href = CONTACT.facebook;
}

if (whatsappLink) {
  whatsappLink.href = CONTACT.whatsapp;
}


// السنة الحالية

document.getElementById("year").textContent =
  new Date().getFullYear();


// تبديل اللغة

let currentLanguage = "ar";

const languageButton =
  document.getElementById("langBtn");

languageButton.addEventListener("click", () => {

  currentLanguage =
    currentLanguage === "ar" ? "en" : "ar";

  document.documentElement.lang = currentLanguage;

  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]")
    .forEach(element => {

      element.innerHTML =
        element.dataset[currentLanguage];

    });

  languageButton.textContent =
    currentLanguage === "ar" ? "English" : "العربية";

  document.title =
    currentLanguage === "ar"
      ? "حسن مدني عبد الله | محاسب محترف"
      : "Hassan Madani Abdullah | Professional Accountant";

});