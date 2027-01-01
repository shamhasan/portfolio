import { CORE_STACK, PROJECTS, UI_COPY } from "../data/portfolio-data.js";

const STACK_ICON_MAP = new Map(
  CORE_STACK.map((item) => [item.label.toLowerCase(), item.icon])
);

export const CV_LINK = "https://drive.google.com/file/d/1z94zfG9Y18sK2mOUYysXEW6uniho4vC9/view?usp=sharing";

const STACK_ICON_ALIASES = {
  "typescript": ["assets/stickers/typescript.webp"],
  "go (gin/gorm)": [
    "assets/stickers/go.webp",
    "assets/stickers/gin.webp",
    "assets/stickers/gorm.webp"
  ]
};

function resolveStackIcons(tech) {
  const key = tech.trim().toLowerCase();
  if (STACK_ICON_ALIASES[key]) return STACK_ICON_ALIASES[key];
  const direct = STACK_ICON_MAP.get(key);
  return direct ? [direct] : [];
}

let activeSourceCard = null;
let activeSourceMedia = null;
let isModalOpen = false;
let getCurrentLang = () => "en";

function buildMediaMarkup(project, isHero = false) {
  const labelSize = isHero ? "text-xs md:text-sm" : "text-[11px]";
  return `
    <div class="relative w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 flex items-center justify-center overflow-hidden">
      <div class="flex flex-col items-center justify-center text-center px-6 select-none">
        <span class="${labelSize} font-mono uppercase tracking-[0.26em] text-zinc-400">${project.category}</span>
        <span class="mt-2 ${isHero ? "text-3xl md:text-6xl" : "text-lg md:text-xl"} font-black tracking-tight text-white/90">${project.title}</span>
      </div>
      <img
        src="${project.thumbnailSrc}"
        alt="${project.title}"
        class="w-full h-full object-cover absolute inset-0"
        onerror="this.remove();"
      />
    </div>
  `;
}
function renderDetailContent(project, lang) {
  const container = document.getElementById("detail-content");
  if (!container || !project) return;

  const copy = UI_COPY[lang] || UI_COPY.en;

  const stackHtml = project.stack
    .map((tech) => {
      const icons = resolveStackIcons(tech);
      if (icons.length === 0) {
        return `<span class="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.06] text-zinc-200 border border-white/15">${tech}</span>`;
      }
      return icons
        .map(
          (src) => `
          <span class="inline-flex items-center justify-center shrink-0" title="${tech}">
            <img
              src="${src}"
              alt="${tech}"
              loading="lazy"
              class="h-10 md:h-12 w-auto object-contain opacity-90 hover:opacity-100 hover:scale-125 transition-all duration-300"
            />
          </span>`
        )
        .join("");
    })
    .join("");

  const highlightsHtml = project.highlights
    .map(
      (item) => `
      <div class="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
        <h4 class="text-base font-bold text-white mb-2">${item.title[lang]}</h4>
        <p class="text-sm text-zinc-400 leading-relaxed">${item.desc[lang]}</p>
      </div>`
    )
    .join("");

  const liveLabel = copy.modalLive || (lang === "id" ? "Buka Live" : "Live Demo");
  const liveButtonHtml = project.liveUrl
    ? `
        <a
          href="${project.liveUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 hover:border-white/30 text-sm font-semibold text-white transition-colors"
        >
          <span>${liveLabel}</span>
          <span aria-hidden="true">&nearr;</span>
        </a>`
    : "";

  container.innerHTML = `
    <div class="relative w-full h-[46vh] sm:h-[58vh] md:h-[78vh] overflow-hidden bg-zinc-900">
      ${buildMediaMarkup(project, true)}
      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/60 to-transparent"></div>
    </div>

    <div class="max-w-5xl mx-auto px-6 md:px-12 pb-24 pt-6 md:pt-10 space-y-12">
      <div class="detail-stagger space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <span class="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">${project.category}</span>
          <span class="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-zinc-300 text-xs font-mono">${project.year}</span>
        </div>
        <h2 class="text-4xl md:text-6xl font-black tracking-tight text-white">${project.title}</h2>
        <p class="text-lg md:text-2xl font-editorial italic text-zinc-300">${project.tagline[lang]}</p>
        <p class="text-sm md:text-base text-zinc-400 leading-relaxed max-w-3xl pt-2">${project.summary[lang]}</p>
      </div>

      <div class="detail-stagger">
        <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">${copy.modalHighlights}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${highlightsHtml}</div>
      </div>

      <div class="detail-stagger flex flex-col md:flex-row md:items-end justify-between gap-8 pt-6 border-t border-white/10">
        <div>
          <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3">${copy.modalStack}</h3>
          <div class="flex flex-wrap items-center gap-3 md:gap-4">${stackHtml}</div>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-auto">
          ${liveButtonHtml}
          <a
            href="${project.externalUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-metallic"
          >
            <span>${copy.modalVisit}</span>
            <span aria-hidden="true">&nearr;</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

function getHeroHeight() {
  const ratio = window.innerWidth >= 768 ? 0.78 : window.innerWidth >= 640 ? 0.58 : 0.46;
  return Math.round(window.innerHeight * ratio);
}

export function openProject(projectId, sourceCard) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const morphEl = document.getElementById("shared-morph");
  const detailView = document.getElementById("detail-view");
  if (!project || !morphEl || !detailView) return;

  const lang = getCurrentLang();
  activeSourceCard = sourceCard || null;
  activeSourceMedia = sourceCard ? sourceCard.querySelector("[data-project-media]") || sourceCard : null;
  isModalOpen = true;

  renderDetailContent(project, lang);
  detailView.scrollTop = 0;

  if (activeSourceMedia) {
    const rect = activeSourceMedia.getBoundingClientRect();
    const targetHeight = getHeroHeight();

    morphEl.innerHTML = buildMediaMarkup(project, false);
    morphEl.className = "block shadow-2xl";
    morphEl.style.top = `${rect.top}px`;
    morphEl.style.left = `${rect.left}px`;
    morphEl.style.width = `${rect.width}px`;
    morphEl.style.height = `${rect.height}px`;
    morphEl.style.borderRadius = "12px";
    morphEl.style.opacity = "1";

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        morphEl.style.top = "0px";
        morphEl.style.left = "0px";
        morphEl.style.width = "100vw";
        morphEl.style.height = `${targetHeight}px`;
        morphEl.style.borderRadius = "0px";
      });
    });

    setTimeout(() => {
      detailView.classList.add("is-open");
      detailView.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      morphEl.style.opacity = "0";
      setTimeout(() => {
        morphEl.className = "hidden";
        morphEl.innerHTML = "";
      }, 320);
    }, 480);
  } else {
    detailView.classList.add("is-open");
    detailView.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

export function closeProject() {
  if (!isModalOpen) return;
  const morphEl = document.getElementById("shared-morph");
  const detailView = document.getElementById("detail-view");
  if (!detailView) return;

  const projectId = activeSourceCard ? activeSourceCard.getAttribute("data-project-id") : null;
  const project = PROJECTS.find((p) => p.id === projectId);
  const targetRect = activeSourceMedia ? activeSourceMedia.getBoundingClientRect() : null;
  const heroHeight = getHeroHeight();

  detailView.classList.remove("is-open");
  detailView.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  isModalOpen = false;

  if (morphEl && targetRect && project) {
    morphEl.innerHTML = buildMediaMarkup(project, true);
    morphEl.className = "block shadow-2xl";
    morphEl.style.top = "0px";
    morphEl.style.left = "0px";
    morphEl.style.width = "100vw";
    morphEl.style.height = `${heroHeight}px`;
    morphEl.style.borderRadius = "0px";
    morphEl.style.opacity = "1";

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        morphEl.style.top = `${targetRect.top}px`;
        morphEl.style.left = `${targetRect.left}px`;
        morphEl.style.width = `${targetRect.width}px`;
        morphEl.style.height = `${targetRect.height}px`;
        morphEl.style.borderRadius = "12px";
        morphEl.style.opacity = "0";
      });
    });

    setTimeout(() => {
      morphEl.className = "hidden";
      morphEl.innerHTML = "";
    }, 560);
  }

  activeSourceCard = null;
  activeSourceMedia = null;
}

export function initProjectModal({ getLang } = {}) {
  if (typeof getLang === "function") {
    getCurrentLang = getLang;
  }

  const rack = document.getElementById("doc-rack");
  const backBtn = document.getElementById("detail-back-btn");
  const closeBtn = document.getElementById("detail-close-btn");

  if (rack) {
    rack.addEventListener("click", (e) => {
      const card = e.target.closest(".doc-card");
      if (!card) return;
      openProject(card.getAttribute("data-project-id"), card);
    });

    rack.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".doc-card");
        if (!card) return;
        e.preventDefault();
        openProject(card.getAttribute("data-project-id"), card);
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener("click", closeProject);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeProject);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isModalOpen) {
      closeProject();
    }
  });
}
