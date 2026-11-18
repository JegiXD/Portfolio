document.documentElement.classList.add("js");

// Translations
const translations = {
    sl: {
        "menu.open": "Odpri meni",
        "nav.about": "O meni",
        "nav.skills": "Znanja",
        "nav.education": "Izobrazba",
        "nav.projects": "Projekti",
        "nav.contact": "Kontakt",
        "hero.kicker": "Junior developer / študent ITK VS",
        "hero.lead": "Razvijam spletne in programske rešitve ter povezujem znanje informatike z izkušnjami iz mehatronike.",
        "hero.projects": "Poglej projekte",
        "hero.cv": "Odpri CV ↗",
        "hero.status": "Odprt za študentske in junior priložnosti",
        "hero.featureLabel": "Izpostavljen projekt",
        "hero.featureDescription": "Majhni dnevni izzivi s prijatelji.",
        "about.label": "O meni",
        "about.title": "Tehnologija z uporabnim namenom.",
        "about.lead": "Sem študent programa Informatika in tehnologije komuniciranja na FERI ter tehnik mehatronike.",
        "about.body1": "Zanimajo me backend sistemi, spletni razvoj in podatkovne baze. Pri delu mi je pomembno, da je rešitev pregledna, razumljiva in uporabna.",
        "about.body2": "Znanje nadgrajujem s fakultetnimi in osebnimi projekti, kjer uporabljam programiranje, spletne tehnologije, elektroniko in prototipiranje.",
        "about.locationLabel": "Lokacija",
        "about.locationValue": "Slovenija",
        "about.studyLabel": "Študij",
        "about.languagesLabel": "Jeziki",
        "about.languagesValue": "SL / EN / DE",
        "skills.label": "Znanja",
        "skills.title": "Orodja, ki jih uporabljam.",
        "skills.programming": "Programiranje",
        "skills.web": "Spletni razvoj",
        "skills.data": "Podatki",
        "skills.tools": "Orodja",
        "skills.prototype": "Prototipiranje",
        "education.label": "Izobrazba",
        "education.title": "Od mehatronike do informatike.",
        "education.currentType": "Visokošolski študij",
        "education.currentText": "Programiranje, informacijski sistemi, uporabniški vmesniki, podatkovne baze in operacijski sistemi.",
        "education.previousType": "Srednješolsko izobraževanje",
        "education.previousTitle": "Tehnik mehatronike",
        "education.previousText": "Elektrotehnika, strojništvo, robotika, krmiljenje in izdelava praktičnih tehničnih rešitev.",
        "projects.label": "Projekti",
        "projects.title": "Izbrano delo.",
        "projects.intro": "Projekti, pri katerih sem povezal programiranje, načrtovanje in praktično izvedbo.",
        "project1.caption1": "3D model ohišja",
        "project1.caption2": "Elektronske komponente",
        "project1.caption3": "Flutter aplikacija",
        "project1.title": "Avtomatski hranilnik za domače živali",
        "project1.description": "Maturitetni projekt, ki omogoča ročno ali časovno nastavljeno hranjenje prek mobilne aplikacije. Sistem uporablja ESP8266, Wi-Fi komunikacijo, DC motor in 3D natisnjeno ohišje.",
        "project1.link": "Odpri dokumentacijo ↗",
        "project3.caption1": "Uvodna stran aplikacije",
        "project3.caption2": "Dnevni izziv",
        "project3.caption3": "Lestvica uporabnikov",
        "project3.title": "ComfortFriends",
        "project3.description": "Spletna aplikacija, ki spodbuja majhne vsakodnevne izzive, beleži napredek in povezuje prijatelje. Uporabniki opravljajo izzive, zbirajo točke ter spremljajo lestvico.",
        "project3.link": "Odpri aplikacijo ↗",
        "vineyard.gameplayCaption": "Prvoosebno igranje v vinogradu",
        "vineyard.environmentCaption": "Vaško okolje",
        "vineyard.menuCaption": "Glavni meni razvojne različice",
        "vineyard.badge": "V razvoju",
        "vineyard.description": "VineLife je prvoosebna simulacija vinogradništva in vinarstva, ki nastaja v Unity 6 in C#. Igra je še v razvoju in še ni izdana.",
        "vineyard.features": "Zasnova vključuje pridelavo grozdja, izdelavo vina, nadgrajevanje opreme, trgovanje z liki in širjenje vinograda. Načrtovan je tudi večigralski način za največ štiri igralce.",
        "vineyard.role": "Skrbim za programiranje igranja in razvoj igralnih mehanik.",
        "contact.label": "Kontakt",
        "contact.title": "Imaš projekt ali priložnost?",
        "contact.text": "Dosegljiv sem za študentsko delo, junior pozicije in sodelovanje pri zanimivih projektih.",
        "footer.top": "Na vrh ↑"
    },
    en: {
        "menu.open": "Open menu",
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.education": "Education",
        "nav.projects": "Projects",
        "nav.contact": "Contact",
        "hero.kicker": "Junior developer / ICT student",
        "hero.lead": "I build web and software solutions while combining computer science with my previous experience in mechatronics.",
        "hero.projects": "View projects",
        "hero.cv": "Open CV ↗",
        "hero.status": "Open to student and junior opportunities",
        "hero.featureLabel": "Featured project",
        "hero.featureDescription": "Small daily challenges with friends.",
        "about.label": "About",
        "about.title": "Technology with a practical purpose.",
        "about.lead": "I am an Informatics and Communication Technologies student at FERI with a background in mechatronics.",
        "about.body1": "I am interested in backend systems, web development and databases. I value solutions that are clear, understandable and useful.",
        "about.body2": "I improve my knowledge through university and personal projects involving programming, web technologies, electronics and prototyping.",
        "about.locationLabel": "Location",
        "about.locationValue": "Slovenia",
        "about.studyLabel": "Studies",
        "about.languagesLabel": "Languages",
        "about.languagesValue": "SL / EN / DE",
        "skills.label": "Skills",
        "skills.title": "Tools I work with.",
        "skills.programming": "Programming",
        "skills.web": "Web development",
        "skills.data": "Data",
        "skills.tools": "Tools",
        "skills.prototype": "Prototyping",
        "education.label": "Education",
        "education.title": "From mechatronics to computing.",
        "education.currentType": "Undergraduate studies",
        "education.currentText": "Programming, information systems, user interfaces, databases and operating systems.",
        "education.previousType": "Secondary education",
        "education.previousTitle": "Mechatronics technician",
        "education.previousText": "Electrical engineering, mechanical engineering, robotics, control systems and practical technical solutions.",
        "projects.label": "Projects",
        "projects.title": "Selected work.",
        "projects.intro": "Projects where I combined programming, planning and practical implementation.",
        "project1.caption1": "3D enclosure model",
        "project1.caption2": "Electronic components",
        "project1.caption3": "Flutter application",
        "project1.title": "Automatic pet feeder",
        "project1.description": "A graduation project supporting manual and scheduled feeding through a mobile application. The system uses an ESP8266, Wi-Fi communication, a DC motor and a 3D-printed enclosure.",
        "project1.link": "Open documentation ↗",
        "project3.caption1": "Application landing page",
        "project3.caption2": "Daily challenge",
        "project3.caption3": "User leaderboard",
        "project3.title": "ComfortFriends",
        "project3.description": "A web application that encourages small daily challenges, tracks progress and connects friends. Users complete challenges, collect points and follow the leaderboard.",
        "project3.link": "Open app ↗",
        "vineyard.gameplayCaption": "First-person vineyard gameplay",
        "vineyard.environmentCaption": "Village environment",
        "vineyard.menuCaption": "Development build main menu",
        "vineyard.badge": "Work in Progress",
        "vineyard.description": "VineLife is a first-person vineyard and winemaking simulation game being built with Unity 6 and C#. It is still in development and has not been released.",
        "vineyard.features": "The game is designed around growing grapes, making wine, upgrading equipment, trading with NPCs, and expanding the vineyard. Multiplayer support for up to four players is planned.",
        "vineyard.role": "I’m responsible for gameplay programming and developing the game mechanics.",
        "contact.label": "Contact",
        "contact.title": "Have a project or opportunity?",
        "contact.text": "I am available for student work, junior positions and collaboration on interesting projects.",
        "footer.top": "Back to top ↑"
    }
};

// Shared page elements and current language
const languageToggle = document.querySelector("#languageToggle");
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const currentYear = document.querySelector("#currentYear");
const scrollProgress = document.querySelector("#scrollProgress");
const portraitBlock = document.querySelector(".portrait-block");
const portraitImage = portraitBlock?.querySelector("img");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
const lightboxClose = document.querySelector("#lightboxClose");
const galleryControllers = [];
let currentLanguage = "sl";

try {
    currentLanguage = localStorage.getItem("portfolio-language") || "sl";
} catch {
    currentLanguage = "sl";
}

if (!translations[currentLanguage]) {
    currentLanguage = "sl";
}

// Language controls
function closeMenu() {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

function setLanguage(language) {
    const shouldAnimate = currentLanguage !== language;
    if (shouldAnimate) {
        document.body.classList.add("language-changing");
    }

    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        const value = translations[language][key];
        if (value) {
            element.textContent = value;
        }
    });

    languageToggle.textContent = language === "sl" ? "EN" : "SL";
    languageToggle.setAttribute("aria-label", language === "sl" ? "Switch to English" : "Preklopi na slovenščino");
    mainNav.setAttribute("aria-label", language === "sl" ? "Glavna navigacija" : "Main navigation");
    lightboxClose.setAttribute("aria-label", language === "sl" ? "Zapri" : "Close");

    galleryControllers.forEach((controller) => controller.updateLanguage());

    if (shouldAnimate) {
        window.setTimeout(() => document.body.classList.remove("language-changing"), 180);
    }

    try {
        localStorage.setItem("portfolio-language", language);
    } catch {
        return;
    }
}

// Project galleries
function initializeGallery(gallery) {
    const viewport = gallery.querySelector(".gallery-viewport");
    const slides = Array.from(gallery.querySelectorAll(".gallery-slide"));
    const previousButton = gallery.querySelector(".gallery-prev");
    const nextButton = gallery.querySelector(".gallery-next");
    const dotsContainer = gallery.querySelector(".gallery-dots");
    const count = gallery.querySelector(".gallery-count");
    let activeIndex = 0;
    let scrollTimer;

    const dots = slides.map((slide, index) => {
        const dot = document.createElement("button");
        dot.className = "gallery-dot";
        dot.type = "button";
        dot.addEventListener("click", () => showSlide(index));
        dotsContainer.appendChild(dot);

        slide.addEventListener("click", () => {
            const image = slide.querySelector("img");
            const caption = slide.querySelector("figcaption");
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightboxCaption.textContent = caption.textContent;
            lightbox.showModal();
        });

        return dot;
    });

    function updateControls() {
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === activeIndex);
            dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
        });
        previousButton.disabled = activeIndex === 0;
        nextButton.disabled = activeIndex === slides.length - 1;
        count.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }

    function showSlide(index, behavior = "smooth") {
        activeIndex = Math.max(0, Math.min(index, slides.length - 1));
        viewport.scrollTo({
            left: viewport.clientWidth * activeIndex,
            behavior
        });
        updateControls();
    }

    function updateLanguage() {
        const previousLabel = currentLanguage === "sl" ? "Prejšnja slika" : "Previous image";
        const nextLabel = currentLanguage === "sl" ? "Naslednja slika" : "Next image";
        const selectLabel = currentLanguage === "sl" ? "Izberi sliko" : "Select image";
        previousButton.setAttribute("aria-label", previousLabel);
        nextButton.setAttribute("aria-label", nextLabel);
        dotsContainer.setAttribute("aria-label", currentLanguage === "sl" ? "Izbira slike" : "Image selection");
        dots.forEach((dot, index) => dot.setAttribute("aria-label", `${selectLabel} ${index + 1}`));
    }

    previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
    nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

    viewport.addEventListener("scroll", () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            const newIndex = Math.round(viewport.scrollLeft / viewport.clientWidth);
            if (newIndex !== activeIndex) {
                activeIndex = Math.max(0, Math.min(newIndex, slides.length - 1));
                updateControls();
            }
        }, 60);
    }, { passive: true });

    window.addEventListener("resize", () => showSlide(activeIndex, "auto"));

    updateControls();
    galleryControllers.push({ updateLanguage });
}

// Navigation and portrait interactions
menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    mainNav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
});

if (portraitBlock && portraitImage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    portraitBlock.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") {
            return;
        }

        const bounds = portraitBlock.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        portraitImage.style.transform = `translate(${x * 8}px, ${y * 8}px) scale(1.015)`;
    });

    portraitBlock.addEventListener("pointerleave", () => {
        portraitImage.style.removeProperty("transform");
    });
}

mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "sl" ? "en" : "sl");
});

// Keyboard and scroll interactions
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

window.addEventListener("scroll", () => {
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = maximum > 0 ? (window.scrollY / maximum) * 100 : 0;
    scrollProgress.style.width = `${percentage}%`;
}, { passive: true });

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Active section navigation
const sections = document.querySelectorAll("main section[id]");
const navigationLinks = Array.from(mainNav.querySelectorAll("a[href^='#']"));

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navigationLinks.forEach((link) => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
                });
            }
        });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });

    sections.forEach((section) => sectionObserver.observe(section));
}

// Gallery and lightbox setup
document.querySelectorAll("[data-gallery]").forEach(initializeGallery);

lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

// Initial page state
currentYear.textContent = new Date().getFullYear();
setLanguage(currentLanguage);
