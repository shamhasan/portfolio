import { CORE_STACK, EXPERIENCE, PARTNERS, PROFILE, PROJECTS, UI_COPY } from "./data/portfolio-data.js";
import { CV_LINK, initProjectModal } from "./components/project-modal.js";

let currentLang = "en";

function getStoredLang() {
  const saved = localStorage.getItem("lang");
  return saved === "id" || saved === "en" ? saved : "en";
}

function applyTranslations(lang) {
  const copy = UI_COPY[lang] || UI_COPY.en;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (copy[key]) {
      el.textContent = copy[key];
    }
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const isSelected = btn.getAttribute("data-lang-btn") === lang;
    btn.classList.toggle("bg-white", isSelected);
    btn.classList.toggle("text-black", isSelected);
    btn.classList.toggle("text-zinc-400", !isSelected);
  });
}

let heroTypingTimer = null;

function startHeroTyping(lang, initialDelay = 0) {
  const line1El = document.querySelector("[data-i18n='heroCaptionLine1']");
  const line2El = document.querySelector("[data-i18n='heroCaptionLine2']");
  if (!line1El || !line2El) return;

  if (heroTypingTimer) {
    clearTimeout(heroTypingTimer);
    heroTypingTimer = null;
  }

  document.querySelectorAll(".typing-cursor").forEach((el) => el.remove());

  const copy = UI_COPY[lang] || UI_COPY.en;
  const text1 = copy.heroCaptionLine1 || "";
  const text2 = copy.heroCaptionLine2 || "";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    line1El.textContent = text1;
    line2El.textContent = text2;
    return;
  }

  const cursor = document.createElement("span");
  cursor.className = "typing-cursor";
  cursor.setAttribute("aria-hidden", "true");

  line1El.textContent = "";
  line2El.textContent = "";
  line1El.after(cursor);

  const speed = 26;
  let i = 0;

  const typeLine2 = () => {
    line2El.after(cursor);
    let j = 0;
    const step2 = () => {
      if (j < text2.length) {
        line2El.textContent += text2[j++];
        heroTypingTimer = setTimeout(step2, speed);
      } else {
        heroTypingTimer = setTimeout(() => {
          cursor.classList.add("is-done");
        }, 900);
      }
    };
    step2();
  };

  const step1 = () => {
    if (i < text1.length) {
      line1El.textContent += text1[i++];
      heroTypingTimer = setTimeout(step1, speed);
    } else {
      heroTypingTimer = setTimeout(typeLine2, 140);
    }
  };

  heroTypingTimer = setTimeout(step1, initialDelay);
}

function initLanguage() {
  currentLang = getStoredLang();
  applyTranslations(currentLang);

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.getAttribute("data-lang-btn");
      if (nextLang && nextLang !== currentLang) {
        currentLang = nextLang;
        localStorage.setItem("lang", currentLang);
        applyTranslations(currentLang);
        renderProjects();
        renderExperience();
        startHeroTyping(currentLang, 0);
      }
    });
  });
}

function renderPartnerMarquee() {
  const track = document.getElementById("partner-marquee-track");
  if (!track) return;

  const buildGroup = (isHidden) => {
    const group = document.createElement("div");
    group.className = "flex items-center gap-10 shrink-0";
    if (isHidden) group.setAttribute("aria-hidden", "true");

    PARTNERS.forEach((partner) => {
      const nameSpan = document.createElement("span");
      nameSpan.textContent = partner;
      const dotSpan = document.createElement("span");
      dotSpan.className = "text-zinc-700";
      dotSpan.textContent = "•";
      group.append(nameSpan, dotSpan);
    });
    return group;
  };

  track.replaceChildren(buildGroup(false), buildGroup(true));
}

function initHeroScroll() {
  const heroSticky = document.getElementById("hero-sticky");
  const workSection = document.getElementById("work");
  const spotlight = document.querySelector(".overhead-spotlight");
  if (!heroSticky || !workSection) return;

  const onScroll = () => {
    const workTop = workSection.getBoundingClientRect().top;
    const startFade = window.innerHeight * 0.75;
    const endFade = window.innerHeight * 0.18;
    const progress = Math.min(Math.max((startFade - workTop) / (startFade - endFade), 0), 1);
    const opacity = 1 - progress;

    heroSticky.style.opacity = String(opacity);
    heroSticky.style.transform = `scale(${1 - progress * 0.06}) translateY(${-progress * 18}px)`;
    heroSticky.style.visibility = progress >= 1 ? "hidden" : "visible";

    if (spotlight) {
      spotlight.classList.toggle("is-scrolled", window.scrollY > 40);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function renderProjects() {
  const rack = document.getElementById("doc-rack");
  if (!rack) return;

  rack.replaceChildren();
  PROJECTS.forEach((project, idx) => {
    const card = document.createElement("article");
    const marginClass = "";
    card.className = `doc-card relative ${marginClass} rounded-2xl bg-white overflow-hidden`;
    card.setAttribute("data-layer", String(idx));
    card.setAttribute("data-project-id", project.id);
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${project.title} - ${project.category}`);

    card.innerHTML = `
      <div data-project-media class="relative w-full h-[270px] sm:h-[360px] md:h-[400px] overflow-hidden bg-white">
        <img
          src="${project.thumbnailSrc}"
          alt="${project.title}"
          class="absolute inset-0 w-full h-full object-cover"
          onerror="this.remove();"
        />

        <!-- Bar title frosted glass di dalam container media -->
        <div class="relative z-20 flex items-center justify-center w-full h-11 md:h-12 bg-white/55 backdrop-blur-md border-b border-white/40 select-none">
          <h3 class="text-xs md:text-sm font-semibold tracking-[0.14em] uppercase text-zinc-950">
            ${project.title}
          </h3>
        </div>
      </div>
    `;

    rack.appendChild(card);
  });
}

function initDocumentRackHover() {
  const rack = document.getElementById("doc-rack");
  if (!rack || window.matchMedia("(hover: none)").matches) return;

  rack.addEventListener("mouseover", (e) => {
    const card = e.target.closest(".doc-card");
    if (!card) return;
    rack.classList.add("has-hover");
    rack.querySelectorAll(".doc-card").forEach((c) => c.classList.toggle("is-active", c === card));
  });

  rack.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".doc-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
  });

  rack.addEventListener("mouseleave", () => {
    rack.classList.remove("has-hover");
    rack.querySelectorAll(".doc-card").forEach((c) => c.classList.remove("is-active"));
  });
}

function renderExperience() {
  const list = document.getElementById("experience-list");
  if (!list) return;

  list.replaceChildren();
  EXPERIENCE.forEach((exp) => {
    const item = document.createElement("div");
    item.className = "relative z-10 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-7 first:pt-6 last:pb-6";
    item.innerHTML = `
      <div class="md:col-span-4 min-w-0 space-y-1">
        <h4 class="text-base font-bold text-white tracking-tight break-words">${exp.company}</h4>
        <p class="text-xs font-mono text-zinc-500">${exp.period[currentLang]}</p>
      </div>
      <div class="md:col-span-8 min-w-0 space-y-2">
        <p class="text-sm font-medium text-zinc-200">${exp.role[currentLang]}</p>
        <p class="text-sm text-zinc-400 leading-relaxed max-w-2xl">${exp.summary[currentLang]}</p>
      </div>
    `;
    list.appendChild(item);
  });
}

function initAboutScrollLine() {
  const about = document.getElementById("about");
  const trackPath = document.getElementById("about-scroll-track");
  const path = document.getElementById("about-scroll-line");
  const dot = document.getElementById("about-scroll-dot");
  if (!about || !path) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    path.style.strokeDasharray = "none";
    path.style.strokeDashoffset = "0";
    path.style.opacity = "1";
    if (trackPath) trackPath.style.opacity = "1";
    if (dot) dot.style.opacity = "0";
    return;
  }

  const length = path.getTotalLength();
  path.style.strokeDasharray = String(length);
  path.style.strokeDashoffset = String(length);
  path.style.opacity = "0";

  const update = () => {
    const rect = about.getBoundingClientRect();
    const vh = window.innerHeight;

    // Mulai menggambar saat atas #about melewati 65% tinggi viewport
    const start = vh * 0.65;
    const end = vh * 0.55;
    const total = Math.max(rect.height - (end - start), 1);
    const progressed = start - rect.top;
    const progress = Math.min(Math.max(progressed / total, 0), 1);

    const visible = progress > 0.015;
    if (trackPath) trackPath.style.opacity = rect.top < vh * 0.85 ? "1" : "0";
    path.style.opacity = visible ? "1" : "0";

    const drawLength = length * progress;
    path.style.strokeDashoffset = String(length - drawLength);

    if (dot) {
      if (!visible || progress >= 0.999) {
        dot.style.opacity = "0";
      } else {
        const pt = path.getPointAtLength(drawLength);
        dot.setAttribute("cx", String(pt.x));
        dot.setAttribute("cy", String(pt.y));
        dot.style.opacity = "1";

        if (progress < 0.35) {
          dot.setAttribute("fill", "#fcd34d");
        } else if (progress < 0.65) {
          dot.setAttribute("fill", "#f87171");
        } else {
          dot.setAttribute("fill", "#e0f2fe");
        }
      }
    }
  };

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function initAboutObserver() {
  const about = document.getElementById("about");
  if (!about) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        about.classList.toggle("in-view", entry.isIntersecting);
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(about);
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const copy = UI_COPY[currentLang] || UI_COPY.en;
    const labelEl = btn.querySelector("[data-i18n='footerCopy']");
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      if (labelEl) labelEl.textContent = copy.footerCopied;
    } catch {
      if (labelEl) labelEl.textContent = copy.footerCopyFailed;
    }
    setTimeout(() => {
      const latestCopy = UI_COPY[currentLang] || UI_COPY.en;
      if (labelEl) labelEl.textContent = latestCopy.footerCopy;
    }, 2000);
  });
}

function initSmoothScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let rafId = null;

  const ease = 0.045;
  const speed = 0.65;

  const isModalActive = () => {
    const detail = document.getElementById("detail-view");
    return Boolean(detail && detail.classList.contains("is-open"));
  };

  const clampTarget = () => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    targetY = Math.min(Math.max(targetY, 0), maxScroll);
  };

  const step = () => {
    const diff = targetY - currentY;
    currentY += diff * ease;
    window.scrollTo({ top: currentY, behavior: "instant" });

    if (Math.abs(diff) > 0.25) {
      rafId = requestAnimationFrame(step);
    } else {
      currentY = targetY;
      window.scrollTo({ top: currentY, behavior: "instant" });
      rafId = null;
    }
  };

  window.addEventListener(
    "wheel",
    (e) => {
      if (isModalActive() || e.ctrlKey) return;
      e.preventDefault();
      targetY += e.deltaY * speed;
      clampTarget();
      if (!rafId) {
        rafId = requestAnimationFrame(step);
      }
    },
    { passive: false }
  );

  window.addEventListener(
    "scroll",
    () => {
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    },
    { passive: true }
  );
}

function initGithubCtaPop() {
  const cta = document.querySelector(".github-cta-pop");
  if (!cta) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          cta.classList.add("is-popped");
          observer.unobserve(cta);
        }
      });
    },
    {
      threshold: 0.1, // Cukup 10% terlihat langsung pop
      rootMargin: "0px 0px -20px 0px",
    }
  );

  observer.observe(cta);
}

function initContactSection() {
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    const contactObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          contactSection.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );
    contactObserver.observe(contactSection);

    contactSection.addEventListener("mousemove", (e) => {
      const rect = contactSection.getBoundingClientRect();
      contactSection.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      contactSection.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  const contactCopyBtn = document.getElementById("contact-copy-email-btn");
  if (contactCopyBtn) {
    contactCopyBtn.addEventListener("click", async () => {
      const span = contactCopyBtn.querySelector("span");
      const originalText = span ? span.textContent : "";
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        if (span) span.textContent = "Copied!";
      } catch {
        if (span) span.textContent = "Failed";
      }
      setTimeout(() => {
        if (span) span.textContent = originalText;
      }, 1800);
    });
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      const strength = 0.28;
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }
}

function initBottomBlurVeil() {
  const veil = document.getElementById("bottom-blur-veil");
  const footer = document.querySelector("footer");
  if (!veil || !footer) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        veil.classList.toggle("is-hidden", entry.isIntersecting);
      });
    },
    { threshold: 0.05 }
  );

  observer.observe(footer);
}

function initNavSpy() {
  const workLink = document.querySelector("header nav a[href='#work']");
  const aboutLink = document.querySelector("header nav a[href='#about']");
  const aboutSection = document.getElementById("about");
  if (!workLink || !aboutLink || !aboutSection) return;

  const setActive = (active) => {
    const isAbout = active === "about";

    workLink.classList.toggle("bg-white/10", !isAbout);
    workLink.classList.toggle("text-white", !isAbout);
    workLink.classList.toggle("text-zinc-400", isAbout);

    aboutLink.classList.toggle("bg-white/10", isAbout);
    aboutLink.classList.toggle("text-white", isAbout);
    aboutLink.classList.toggle("text-zinc-400", !isAbout);
  };

  const updateOnScroll = () => {
    const marker = window.scrollY + window.innerHeight * 0.35;
    const aboutTop = aboutSection.getBoundingClientRect().top + window.scrollY;
    setActive(marker >= aboutTop ? "about" : "work");
  };

  workLink.addEventListener("click", () => setActive("work"));
  aboutLink.addEventListener("click", () => setActive("about"));
  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();
}

function createStackItemHTML(item = {}) {
  return `
    <div class="flex items-center justify-center shrink-0 group cursor-default" title="${item.label || ""}">
      <img
        src="${item.icon || ""}"
        alt="${item.label || ""}"
        loading="lazy"
        class="h-9 md:h-11 w-auto object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
      />
    </div>
  `;
}

function initTechMarquee() {
  const track = document.getElementById("tech-marquee-track");
  if (!track) return;

  const itemsHTML = CORE_STACK.map(createStackItemHTML).join("");
  const buildGroup = (isHidden) => {
    const group = document.createElement("div");
    group.className = "flex items-center gap-8 md:gap-10 shrink-0";
    if (isHidden) group.setAttribute("aria-hidden", "true");
    group.innerHTML = itemsHTML;
    return group;
  };

  track.replaceChildren(buildGroup(false), buildGroup(true));
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const openIcon = document.getElementById("mobile-menu-icon-open");
  const closeIcon = document.getElementById("mobile-menu-icon-close");
  if (!btn || !menu) return;

  const setOpen = (isOpen) => {
    menu.classList.toggle("hidden", !isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
    if (openIcon) openIcon.classList.toggle("hidden", isOpen);
    if (closeIcon) closeIcon.classList.toggle("hidden", !isOpen);
  };

  btn.addEventListener("click", () => {
    const isCurrentlyOpen = !menu.classList.contains("hidden");
    setOpen(!isCurrentlyOpen);
  });

  menu.querySelectorAll("[data-mobile-nav]").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 640) setOpen(false);
  }, { passive: true });
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top-btn");
  const footer = document.querySelector("footer");
  if (!btn || !footer) return;

  const setVisible = (visible) => {
    btn.classList.toggle("opacity-100", visible);
    btn.classList.toggle("translate-y-0", visible);
    btn.classList.toggle("pointer-events-auto", visible);
    btn.classList.toggle("opacity-0", !visible);
    btn.classList.toggle("translate-y-4", !visible);
    btn.classList.toggle("pointer-events-none", !visible);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => setVisible(entry.isIntersecting));
    },
    { threshold: 0.15 }
  );

  observer.observe(footer);

  btn.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initMobileMenu();
  initBackToTop();
  startHeroTyping(currentLang, 650);
  renderPartnerMarquee();
  initHeroScroll();
  renderProjects();
  initDocumentRackHover();
  initProjectModal({ getLang: () => currentLang });
  const cvLink = document.getElementById("cv-link");
  if (cvLink) cvLink.href = CV_LINK;
  renderExperience();
  initAboutObserver();
  initCopyEmail();
  initSmoothScroll();
  initContactSection();
  initGithubCtaPop();
  initNavSpy();
  initBottomBlurVeil();
  initTechMarquee();
  initAboutScrollLine();

  const heroTitle = document.querySelector(".hero-title-unblur");
  if (heroTitle) {
    heroTitle.addEventListener(
      "animationend",
      () => {
        heroTitle.classList.add("is-settled");
      },
      { once: true }
    );
  }
});