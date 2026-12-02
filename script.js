document.documentElement.classList.add("js");

// Translations
const translations = {
    sl: {
        "approach.prototypeLabel": "Prototipiranje in iterativni razvoj",
        "approach.persistenceLabel": "Vztrajnost pri reševanju problemov",
        "approach.learningLabel": "Radovednost in učenje",
        "project3.contribution": "ComfortFriends sem sam zasnoval in izdelal od ideje in arhitekture do aplikacije, API-ja in baze SQLite. Vgradil sem zajem fotografij s kamero, prijavne seje in omejil dostop do skupinskih fotografij na člane.",
        "approach.title": "Kako se lotim dela",
        "approach.learning": "Rad raziskujem teme, ki me pritegnejo, in se ob njih učim.",
        "approach.persistence": "Ko me problem pritegne, pri njem vztrajam, dokler rešitev ne deluje.",
        "approach.prototype": "Idejo najprej preizkusim z zgodnjim prototipom. Če se pristop izkaže za obetavnega, ga razvijam naprej.",
        "education.currentTitle": "Informatika in tehnologije komuniciranja",
        "education.currentPlace": "Fakulteta za elektrotehniko, računalništvo in informatiko (FERI), Univerza v Mariboru",
        "education.previousPlace": "Tehniški šolski center Maribor",
        "education.present": "Danes",
        "about.studyValue": "Informatika in tehnologije komuniciranja, FERI",
        "skills.dataValue": "MySQL / SQL Server / SQLite / podatkovne baze",
        "skills.prototypeValue": "ESP8266 / Arduino / Flutter / Dart / Tinkercad / 3D tisk",
        "project1.printTag": "3D tisk",
        "vineyard.animationTag": "Proceduralna animacija",
        "hero.email": "E-pošta ↗",
        "nav.homeLabel": "Tilen Jäger - domov",
        "nav.label": "Glavna navigacija",
        "hero.socialLabel": "Družbena omrežja",
        "gallery.selectLabel": "Izbira slike",
        "gallery.previousLabel": "Prejšnja slika",
        "gallery.nextLabel": "Naslednja slika",
        "project.technologiesLabel": "Uporabljene tehnologije",
        "lightbox.close": "Zapri",
        "project3.homeAlt": "Začetna stran aplikacije ComfortFriends",
        "project3.challengeAlt": "Dnevni izziv v aplikaciji ComfortFriends",
        "project3.leaderboardAlt": "Lestvica uporabnikov v aplikaciji ComfortFriends",
        "project1.modelAlt": "3D model avtomatskega hranilnika",
        "project1.electronicsAlt": "Elektronske komponente avtomatskega hranilnika",
        "project1.appAlt": "Mobilna aplikacija za upravljanje hranilnika",
        "vineyard.menuAlt": "Glavni meni igre VineLife pred vinogradom ob sončnem zahodu",
        "vineyard.gameplayAlt": "Prvoosebni pogled na vinograd z vedrom in vrstico z orodjem",
        "vineyard.environmentAlt": "Vaška pot med vinogradom, stojnicami in liki",
        "menu.close": "Zapri meni",
        "gallery.selectImage": "Izberi sliko",
        "menu.open": "Odpri meni",
        "nav.about": "O meni",
        "nav.skills": "Znanja",
        "nav.education": "Izobrazba",
        "nav.projects": "Projekti",
        "nav.contact": "Kontakt",
        "hero.kicker": "Študent informatike · razvoj programske opreme",
        "hero.lead": "Študiram informatiko na FERI. Iščem študentsko delo ali začetno vlogo na področju zalednega razvoja, spletnih aplikacij ali podatkovnih baz.",
        "hero.projects": "Poglej projekte",
        "hero.cv": "Odpri CV v angleščini (PDF) ↗",
        "hero.status": "Odprt za študentske in junior priložnosti",
        "hero.featureLabel": "Izpostavljen projekt",
        "hero.featureDescription": "Dnevni izzivi, točke in lestvica prijateljev.",
        "about.label": "O meni",
        "about.title": "Od mehatronike do razvoja programske opreme",
        "about.lead": "Sem študent programa Informatika in tehnologije komuniciranja na FERI ter tehnik mehatronike.",
        "about.body1": "Pri avtomatskem hranilniku sem povezal mobilno aplikacijo Flutter s krmilnikom ESP8266 prek Wi-Fi-ja.",
        "about.body2": "Pri projektu VineLife razvijam igralne mehanike v C# in Unityju.",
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
        "education.currentType": "Visokošolski strokovni študij prve stopnje",
        "education.currentText": "Programiranje, informacijski sistemi, uporabniški vmesniki, podatkovne baze in operacijski sistemi.",
        "education.previousType": "Srednješolsko izobraževanje",
        "education.previousTitle": "Tehnik mehatronike",
        "education.previousText": "Elektrotehnika, strojništvo, robotika, krmiljenje in izdelava praktičnih tehničnih rešitev.",
        "projects.label": "Projekti",
        "projects.title": "Izbrani projekti",
        "projects.intro": "Spletna aplikacija, vgrajeni sistem in igra v razvoju.",
        "project1.caption1": "3D model ohišja",
        "project1.caption2": "Elektronske komponente",
        "project1.caption3": "Flutter aplikacija",
        "project1.title": "Avtomatski hranilnik za domače živali",
        "project1.description": "Hranilnik omogoča ročno ali časovno nastavljeno hranjenje prek lokalnega omrežja Wi-Fi. Za maturitetni projekt sem izdelal napravo z ESP8266, DC-motorjem in 3D-natisnjenim ohišjem ter povezal aplikacijo Flutter s krmilnikom prek Wi-Fi-ja.",
        "project1.link": "Odpri dokumentacijo ↗",
        "project3.caption1": "Uvodna stran aplikacije",
        "project3.caption2": "Dnevni izziv",
        "project3.caption3": "Lestvica uporabnikov",
        "project3.title": "ComfortFriends",
        "project3.description": "Aplikacija za dnevne izzive s prijatelji združuje fotografije kot dokazila, skupinski vir objav, točke in lestvico.",
        "project3.link": "Odpri spletni predogled ↗",
        "vineyard.gameplayCaption": "Prvoosebno igranje v vinogradu",
        "vineyard.environmentCaption": "Vaško okolje",
        "vineyard.menuCaption": "Glavni meni razvojne različice",
        "vineyard.badge": "V razvoju",
        "vineyard.description": "Prvoosebna simulacija vinogradništva in vinarstva v razvoju.",
        "vineyard.implemented": "Razvojna različica brez spletne povezave omogoča sajenje trt, trgatev, predelavo grozdja v vino in stekleničenje. Vključuje inventar, shranjevanje sveta in trgovanje z likom.",
        "vineyard.planned": "V načrtu sta sodelovalni večigralski način za največ štiri igralce in napredovanje z razširjanjem posestva.",
        "vineyard.role": "Programiram igralne mehanike v C# in Unityju. Pri razvoju uporabljam GitHub Copilot.",
        "contact.label": "Kontakt",
        "contact.title": "Kontakt za zaposlitvene priložnosti",
        "contact.text": "Iščem študentsko delo ali začetno vlogo v razvoju programske opreme.",
        "footer.top": "Na vrh ↑"
    },
    en: {
        "approach.prototypeLabel": "Prototyping and iterative development",
        "approach.persistenceLabel": "Persistence in problem-solving",
        "approach.learningLabel": "Curiosity and learning",
        "project3.contribution": "I designed and built ComfortFriends end to end, from the concept and architecture to the app, API and SQLite database. I implemented camera capture, sign-in sessions and member-only access to group photos.",
        "approach.title": "How I work",
        "approach.learning": "I enjoy exploring topics that catch my interest and learning as I go.",
        "approach.persistence": "When a problem interests me, I keep working on it until the solution works.",
        "approach.prototype": "I test an idea with an early prototype first. If the approach looks promising, I develop it further.",
        "education.currentTitle": "Informatics and Technologies of Communication",
        "education.currentPlace": "Faculty of Electrical Engineering and Computer Science (FERI), University of Maribor",
        "education.previousPlace": "Technical School Centre Maribor",
        "education.present": "Present",
        "about.studyValue": "Informatics and Technologies of Communication, FERI",
        "skills.dataValue": "MySQL / SQL Server / SQLite / databases",
        "skills.prototypeValue": "ESP8266 / Arduino / Flutter / Dart / Tinkercad / 3D printing",
        "project1.printTag": "3D printing",
        "vineyard.animationTag": "Procedural animation",
        "hero.email": "Email ↗",
        "nav.homeLabel": "Tilen Jäger - home",
        "nav.label": "Main navigation",
        "hero.socialLabel": "Social links",
        "gallery.selectLabel": "Image selection",
        "gallery.previousLabel": "Previous image",
        "gallery.nextLabel": "Next image",
        "project.technologiesLabel": "Technologies used",
        "lightbox.close": "Close",
        "project3.homeAlt": "ComfortFriends home screen",
        "project3.challengeAlt": "A daily challenge in ComfortFriends",
        "project3.leaderboardAlt": "ComfortFriends user leaderboard",
        "project1.modelAlt": "3D model of the automatic feeder",
        "project1.electronicsAlt": "Electronic components of the automatic feeder",
        "project1.appAlt": "Mobile app for controlling the feeder",
        "vineyard.menuAlt": "VineLife main menu with a vineyard at sunset",
        "vineyard.gameplayAlt": "First-person vineyard view with a bucket and toolbar",
        "vineyard.environmentAlt": "Village path with a vineyard, stalls and characters",
        "menu.close": "Close menu",
        "gallery.selectImage": "Select image",
        "menu.open": "Open menu",
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.education": "Education",
        "nav.projects": "Projects",
        "nav.contact": "Contact",
        "hero.kicker": "Informatics student · software development",
        "hero.lead": "I study informatics at FERI and am looking for student or junior roles in backend development, web applications, or databases.",
        "hero.projects": "View projects",
        "hero.cv": "Open English CV (PDF) ↗",
        "hero.status": "Open to student and junior opportunities",
        "hero.featureLabel": "Featured project",
        "hero.featureDescription": "Daily challenges, points, and a leaderboard.",
        "about.label": "About",
        "about.title": "From mechatronics to software development",
        "about.lead": "I am an Informatics and Technologies of Communication student at FERI with a background in mechatronics.",
        "about.body1": "For my automatic pet feeder, I connected a Flutter mobile app to an ESP8266 controller over Wi-Fi.",
        "about.body2": "On VineLife, I develop gameplay mechanics in C# and Unity.",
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
        "education.currentType": "First-cycle professional study programme",
        "education.currentText": "Programming, information systems, user interfaces, databases and operating systems.",
        "education.previousType": "Secondary education",
        "education.previousTitle": "Mechatronics technician",
        "education.previousText": "Electrical engineering, mechanical engineering, robotics, control systems and practical technical solutions.",
        "projects.label": "Projects",
        "projects.title": "Selected projects",
        "projects.intro": "A web app, an embedded system, and a game in development.",
        "project1.caption1": "3D enclosure model",
        "project1.caption2": "Electronic components",
        "project1.caption3": "Flutter application",
        "project1.title": "Automatic pet feeder",
        "project1.description": "The feeder lets users feed pets manually or on a schedule over the local Wi-Fi network. For my graduation project, I built the device with an ESP8266, a DC motor and a 3D-printed enclosure, and connected a Flutter app to the controller over Wi-Fi.",
        "project1.link": "Open documentation ↗",
        "project3.caption1": "Application landing page",
        "project3.caption2": "Daily challenge",
        "project3.caption3": "User leaderboard",
        "project3.title": "ComfortFriends",
        "project3.description": "A daily challenge app for friends with photo evidence, a group feed, points and a leaderboard.",
        "project3.link": "Open web preview ↗",
        "vineyard.gameplayCaption": "First-person vineyard gameplay",
        "vineyard.environmentCaption": "Village environment",
        "vineyard.menuCaption": "Development build main menu",
        "vineyard.badge": "Work in Progress",
        "vineyard.description": "A first-person vineyard and winemaking simulation in development.",
        "vineyard.implemented": "The offline development build supports planting vines, harvesting grapes, making and bottling wine. It includes inventory, world saves and trading with an NPC.",
        "vineyard.planned": "Co-op for up to four players and progression through estate expansion are planned.",
        "vineyard.role": "I develop gameplay mechanics in C# and Unity, using GitHub Copilot as a coding aid.",
        "contact.label": "Contact",
        "contact.title": "Get in touch about a role",
        "contact.text": "I’m available for student work and junior software development roles.",
        "footer.top": "Back to top ↑"
    }
};

// Shared page elements and current language
const languageToggle = document.querySelector("#languageToggle");
const menuToggle = document.querySelector("#menuToggle");
const mobileNavigation = window.matchMedia("(max-width: 860px)");
const menuLabel = menuToggle.querySelector(".sr-only");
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

if (currentLanguage !== "sl" && currentLanguage !== "en") {
    currentLanguage = "sl";
}

function updateMenuLabel() {
    const key = menuToggle.getAttribute("aria-expanded") === "true" ? "menu.close" : "menu.open";
    menuLabel.textContent = translations[currentLanguage][key];
}

function setMenuOpen(open) {
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
    updateMenuLabel();
}

// Language controls
function setLanguage(language) {
    const shouldAnimate = currentLanguage !== language;
    if (shouldAnimate) {
        document.body.classList.add("language-changing");
    }

    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = translations[language][element.dataset.i18n];
    });

    ["aria-label", "alt"].forEach((attribute) => {
        const marker = "data-i18n-" + attribute;
        document.querySelectorAll("[" + marker + "]").forEach((element) => {
            element.setAttribute(attribute, translations[language][element.getAttribute(marker)]);
        });
    });

    languageToggle.textContent = language === "sl" ? "EN" : "SL";
    languageToggle.setAttribute("aria-label", language === "sl" ? "Switch to English" : "Preklopi na slovenščino");
    languageToggle.lang = language === "sl" ? "en" : "sl";
    updateMenuLabel();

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
    const previews = slides.map((slide) => slide.querySelector(".gallery-preview"));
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
            previews[index].focus({ preventScroll: true });
            lightbox.showModal();
        });

        return dot;
    });

    function updateControls() {
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === activeIndex);
            dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
        });
        previews.forEach((preview, index) => { preview.tabIndex = index === activeIndex ? 0 : -1; });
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
        const selectLabel = translations[currentLanguage]["gallery.selectImage"];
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
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileNavigation.addEventListener("change", (event) => {
    if (!event.matches) {
        setMenuOpen(false);
    }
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
    link.addEventListener("click", () => {
        if (menuToggle.getAttribute("aria-expanded") === "true") {
            const destination = document.querySelector(link.hash);
            destination.tabIndex = -1;
            destination.focus({ preventScroll: true });
            setMenuOpen(false);
        }
    });
});

languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "sl" ? "en" : "sl");
});

// Keyboard and scroll interactions
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true" && !lightbox.open) {
        setMenuOpen(false);
        menuToggle.focus();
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
