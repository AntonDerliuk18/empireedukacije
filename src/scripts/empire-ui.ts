import { EMPIRE_DATA } from "../data/empire";

export function initEmpireUI(): void {
  initMotion();
  initRevealObserver();
  initScrollChrome();
  initReadingProgress();
  initEditorialScrollProgress();
  initScrollSpy();
  initMobileNav();
  initEditorialLookbook();
  initObsidianSpotlight();
  initObsidianTestimonials();
  initRoseGalleryFilter();
  initFranchiseToggle();
  initEditorialFranchise();
  initBoutiqueB2BCalc();
  initFoilTilt();
  initMagneticButtons();
  initSpringPills();
  initSignatureScene();
  initFaqAccordion();
  initGalleryAndLightbox();
  initCustomSelects();
  initBookingModal();
  initRoseSheetDrag();
  initCourseFilters();
  initPathSwitcher();
  initInstallmentCalc();
  initCountUp();
  initHeroParallax();
  initAmbientGlow();
}

function initRevealObserver(): void {
  const pending = new Set(
    Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-editorial-reveal], [data-curtain], [data-split]"))
  );
  if (!pending.size) return;

  const reveal = (el: HTMLElement) => {
    el.classList.add("is-visible");
    pending.delete(el);
  };

  if (!("IntersectionObserver" in window)) {
    pending.forEach(reveal);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          reveal(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -9% 0px" }
  );
  pending.forEach((el) => io.observe(el));

  const sweep = () => {
    if (!pending.size) return;
    const vh = window.innerHeight || 900;
    pending.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        reveal(el);
        io.unobserve(el);
      }
    });
  };
  sweep();
  window.addEventListener("scroll", sweep, { passive: true });
}

function initReadingProgress(): void {
  const bar = document.querySelector<HTMLElement>("[data-read-progress]");
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.setProperty("--read-progress", ratio.toFixed(4));
    ticking = false;
  };
  update();
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

function initEditorialScrollProgress(): void {
  const bar = document.querySelector<HTMLElement>("[data-ed-scroll-progress]");
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    ticking = false;
  };
  update();
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

function initScrollChrome(): void {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  const stickyBar = document.querySelector<HTMLElement>("[data-sticky-bar]");
  const hero = document.querySelector<HTMLElement>("[data-hero]");

  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 28);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (stickyBar && hero && "IntersectionObserver" in window) {
    const barObserver = new IntersectionObserver(
      (entries) => {
        const heroVisible = entries[0]?.isIntersecting ?? true;
        stickyBar.classList.toggle("is-visible", !heroVisible);
      },
      { threshold: 0.05 }
    );
    barObserver.observe(hero);
  }
}

function initScrollSpy(): void {
  const nav = document.querySelector<HTMLElement>("[data-scrollspy-nav]");
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const indicator = nav.querySelector<HTMLElement>("[data-nav-indicator]");
  const sections = links
    .map((l) => {
      const id = l.getAttribute("href")?.slice(1) || "";
      if (!id || id === "vrh") return { link: l, target: null };
      return { link: l, target: document.getElementById(id) };
    })
    .filter((item): item is { link: HTMLAnchorElement; target: HTMLElement } => Boolean(item.target));

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const moveIndicator = (activeLink: HTMLAnchorElement) => {
    if (!indicator) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width === 0) return;
    const x = linkRect.left - navRect.left;
    indicator.style.opacity = "1";
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${x}px)`;
  };

  const setActive = (link: HTMLAnchorElement) => {
    links.forEach((l) => l.classList.toggle("is-active", l === link));
    moveIndicator(link);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length) {
        const hit = sections.find((s) => s.target === visible[0].target);
        if (hit) setActive(hit.link);
      }
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25] }
  );

  sections.forEach((s) => io.observe(s.target));
  window.addEventListener("resize", () => {
    const active = nav.querySelector<HTMLAnchorElement>("a.is-active");
    if (active) moveIndicator(active);
  });
}

function initMobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const closeBtns = drawer.querySelectorAll<HTMLButtonElement>("[data-nav-close]");
  const isFullscreen = drawer.classList.contains("ed-fs-menu") || drawer.classList.contains("ob-fs-menu");

  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
    if (isFullscreen) {
      document.body.classList.toggle("nav-locked", open);
    }
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(open);
  });

  closeBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      setOpen(false);
      toggle.focus();
    })
  );

  drawer.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a, [data-book]")) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initSignatureScene(): void {
  const scene = document.querySelector<HTMLElement>("[data-signature-scene]");
  if (!scene) return;

  const stage = scene.querySelector<HTMLElement>("[data-loupe-stage]");
  const pins = Array.from(scene.querySelectorAll<HTMLButtonElement>("[data-hotspot-btn]"));
  const specs = Array.from(scene.querySelectorAll<HTMLButtonElement>("[data-hotspot-spec]"));
  const zoomBtn = scene.querySelector<HTMLButtonElement>("[data-rq-zoom]");
  const zoomLabel = scene.querySelector<HTMLElement>("[data-rq-zoom-label]");

  const syncZoomOrigin = (el?: HTMLElement) => {
    if (!stage || !el) return;
    const x = el.dataset.x || "50";
    const y = el.dataset.y || "50";
    stage.style.setProperty("--zx", `${x}%`);
    stage.style.setProperty("--zy", `${y}%`);
  };

  const activate = (id: string) => {
    let matchedEl: HTMLElement | undefined;
    pins.forEach((p) => {
      const match = p.dataset.hotspotBtn === id;
      p.classList.toggle("is-active", match);
      p.setAttribute("aria-pressed", String(match));
      if (match) matchedEl = p;
    });
    specs.forEach((s) => {
      const match = s.dataset.hotspotSpec === id;
      s.classList.toggle("is-active", match);
      s.setAttribute("aria-pressed", String(match));
    });
    syncZoomOrigin(matchedEl);
  };

  pins.forEach((p) => p.addEventListener("click", () => activate(p.dataset.hotspotBtn || "")));
  specs.forEach((s) => s.addEventListener("click", () => activate(s.dataset.hotspotSpec || "")));
  syncZoomOrigin(pins.find((p) => p.classList.contains("is-active")) || pins[0]);

  if (zoomBtn && stage) {
    zoomBtn.addEventListener("click", () => {
      const activePin = pins.find((p) => p.classList.contains("is-active")) || pins[0];
      syncZoomOrigin(activePin);
      const nextZoom = !stage.classList.contains("is-zoomed");
      stage.classList.toggle("is-zoomed", nextZoom);
      zoomBtn.setAttribute("aria-pressed", String(nextZoom));
      if (zoomLabel) {
        zoomLabel.textContent = nextZoom ? "Vrati prikaz" : "Povećaj spoj";
      }
    });
  }

  const loupe = scene.querySelector<HTMLElement>("[data-macro-loupe]");
  if (stage && loupe && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    stage.addEventListener("pointermove", (e) => {
      if ((e.target as HTMLElement).closest("[data-hotspot-btn], [data-rq-zoom]")) {
        stage.classList.remove("is-loupe-active");
        return;
      }
      if (stage.classList.contains("is-zoomed")) return;
      const rect = stage.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const px = (lx / rect.width) * 100;
      const py = (ly / rect.height) * 100;
      loupe.style.setProperty("--lx", `${lx.toFixed(1)}px`);
      loupe.style.setProperty("--ly", `${ly.toFixed(1)}px`);
      loupe.style.backgroundPosition = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
      stage.classList.add("is-loupe-active");
    });
    stage.addEventListener("pointerleave", () => stage.classList.remove("is-loupe-active"));
  }
}

function initFaqAccordion(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-faq-item]"));
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>("[data-faq-trigger]");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      items.forEach((other) => {
        const otherBtn = other.querySelector<HTMLButtonElement>("[data-faq-trigger]");
        const panelId = otherBtn?.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        other.classList.remove("is-open");
        otherBtn?.setAttribute("aria-expanded", "false");
        panel?.setAttribute("aria-hidden", "true");
      });
      if (!isOpen) {
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel?.setAttribute("aria-hidden", "false");
      }
    });
  });
}

function initEditorialLookbook(): void {
  const root = document.querySelector<HTMLElement>("[data-editorial-lookbook]");
  if (!root) return;

  const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-lb-row]"));
  const triggers = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-lookbook-trigger]"));
  const imgEl = document.getElementById("edLbImg") as HTMLImageElement | null;
  const captionEl = document.getElementById("edLbCaption");
  const levelEl = document.getElementById("edLbLevel");
  const priceEl = document.getElementById("edLbPrice");
  const titleEl = document.getElementById("edLbTitle");
  const summaryEl = document.getElementById("edLbSummary");
  const highlightsEl = document.getElementById("edLbHighlights");
  const syllabusCountEl = document.getElementById("edLbSyllabusCount");
  const syllabusListEl = document.getElementById("edLbSyllabusList");
  const installEl = document.getElementById("edLbInstallments");
  const supportEl = document.getElementById("edLbSupport");
  const ctaEl = document.getElementById("edLbCta");

  if (!rows.length || !triggers.length) return;

  let activeIdx = 0;
  let fadeTimer = 0;

  const syncStage = (idx: number, courseId: string) => {
    const course = EMPIRE_DATA.courses.find((c) => c.id === courseId);
    if (!course) return;

    if (captionEl) captionEl.textContent = `0${idx + 1} / 0${rows.length}, ${course.duration}`;
    if (levelEl) levelEl.textContent = course.levelLabel;
    if (priceEl) priceEl.textContent = course.priceFormatted;
    if (titleEl) titleEl.textContent = course.title;
    if (summaryEl) summaryEl.textContent = course.summary;
    if (installEl) installEl.textContent = `${course.installmentNote} (${course.monthlyFrom})`;
    if (supportEl) supportEl.textContent = course.support;
    if (ctaEl) ctaEl.setAttribute("data-course", course.shortTitle);

    if (highlightsEl) {
      highlightsEl.innerHTML = course.highlights.map((h) => `<li>${h}</li>`).join("");
    }
    if (syllabusCountEl) {
      syllabusCountEl.textContent = `Cijeli program (${course.syllabus.length} cjelina)`;
    }
    if (syllabusListEl) {
      syllabusListEl.innerHTML = course.syllabus.map((s) => `<li>${s}</li>`).join("");
    }

    if (imgEl && imgEl.getAttribute("src") !== course.image) {
      window.clearTimeout(fadeTimer);
      imgEl.classList.add("is-fading");
      fadeTimer = window.setTimeout(() => {
        imgEl.src = course.image;
        imgEl.alt = course.title;
        imgEl.style.objectPosition = course.imagePosition;
        imgEl.classList.remove("is-fading");
      }, 140);
    }
  };

  const setActiveRow = (idx: number, toggleMobile = false) => {
    const targetRow = rows[idx];
    const trigger = triggers[idx];
    if (!targetRow || !trigger) return;

    const isDesktop = window.matchMedia("(min-width: 960px)").matches;
    if (!isDesktop && toggleMobile && targetRow.classList.contains("is-active")) {
      targetRow.classList.remove("is-active");
      trigger.setAttribute("aria-expanded", "false");
      return;
    }

    activeIdx = idx;
    rows.forEach((r, i) => r.classList.toggle("is-active", i === idx));
    triggers.forEach((t, i) => t.setAttribute("aria-expanded", String(i === idx)));
    syncStage(idx, trigger.dataset.courseId || "");
  };

  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  triggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => setActiveRow(idx, true));
    if (isFinePointer) {
      btn.addEventListener("pointerenter", () => {
        if (window.matchMedia("(min-width: 960px)").matches && activeIdx !== idx) {
          setActiveRow(idx, false);
        }
      });
    }
  });
}

function initObsidianSpotlight(): void {
  const stage = document.querySelector<HTMLElement>("[data-obsidian-stage]");
  if (!stage) return;

  const thumbs = Array.from(stage.querySelectorAll<HTMLButtonElement>("[data-stage-thumb]"));
  const prevBtn = stage.querySelector<HTMLButtonElement>("[data-stage-prev]");
  const nextBtn = stage.querySelector<HTMLButtonElement>("[data-stage-next]");
  const openBtn = document.getElementById("obStageOpenBtn");
  const expandBtn = document.getElementById("obStageExpandBtn");
  const imgEl = document.getElementById("obStageImg") as HTMLImageElement | null;
  const counterEl = document.getElementById("obStageCounter");
  const indexEl = document.getElementById("obStageIndex");
  const techEl = document.getElementById("obStageTech");
  const titleEl = document.getElementById("obStageTitle");
  const detailEl = document.getElementById("obStageDetail");

  const items = EMPIRE_DATA.gallery;
  if (!items.length) return;

  let active = 0;
  let swapTimer = 0;

  const render = (idx: number) => {
    active = (idx + items.length) % items.length;
    const item = items[active];
    const num = `0${active + 1}`;

    if (counterEl) counterEl.textContent = `${num} / 0${items.length}`;
    if (indexEl) indexEl.textContent = num;
    if (techEl) techEl.textContent = item.technique;
    if (titleEl) titleEl.textContent = item.label;
    if (detailEl) detailEl.textContent = item.detail;
    openBtn?.setAttribute("data-gallery-index", String(active));
    openBtn?.setAttribute("aria-label", `Povećaj fotografiju: ${item.label}`);
    expandBtn?.setAttribute("data-gallery-index", String(active));

    thumbs.forEach((t, i) => t.setAttribute("aria-pressed", String(i === active)));

    if (imgEl && imgEl.getAttribute("src") !== item.src) {
      window.clearTimeout(swapTimer);
      imgEl.classList.add("is-fading");
      swapTimer = window.setTimeout(() => {
        imgEl.src = item.src;
        imgEl.alt = item.alt;
        imgEl.style.objectPosition = item.objectPosition || "50% 22%";
        imgEl.classList.remove("is-fading");
      }, 130);
    }
  };

  thumbs.forEach((t, idx) => t.addEventListener("click", () => render(idx)));
  prevBtn?.addEventListener("click", () => render(active - 1));
  nextBtn?.addEventListener("click", () => render(active + 1));
}

function initRoseGalleryFilter(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-work-filter]"));
  const grid = document.querySelector<HTMLElement>("[data-rq-work-grid]");
  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-work-cat]"));
  const promo = document.querySelector<HTMLElement>("[data-work-promo]");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.workFilter || "all";
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      cards.forEach((card) => {
        const show = cat === "all" || card.dataset.workCat === cat;
        card.hidden = !show;
        card.classList.remove("is-entering");
        if (show) {
          void card.offsetWidth;
          card.classList.add("is-entering");
        }
      });
      if (promo) promo.hidden = cat !== "all";
      if (grid && grid.scrollWidth > grid.clientWidth) {
        grid.scrollTo({ left: 0, behavior: "smooth" });
      }
    });
  });
}

function initGalleryAndLightbox(): void {
  const dialog = document.getElementById("galleryLightbox") as HTMLDialogElement | null;
  if (!dialog) return;

  let currentIndex = 0;
  const lbImg = dialog.querySelector<HTMLImageElement>("#lbImage");
  const lbCap = dialog.querySelector<HTMLElement>("#lbCaption");
  const lbDetail = dialog.querySelector<HTMLElement>("#lbDetail");
  const lbPrev = dialog.querySelector<HTMLButtonElement>("#lbPrev");
  const lbNext = dialog.querySelector<HTMLButtonElement>("#lbNext");
  const lbClose = dialog.querySelector<HTMLButtonElement>("#lbClose");

  function renderLightbox(idx: number) {
    const items = EMPIRE_DATA.gallery;
    currentIndex = (idx + items.length) % items.length;
    const item = items[currentIndex];
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.alt;
    }
    if (lbCap) lbCap.textContent = `${item.label} (${currentIndex + 1} / ${items.length})`;
    if (lbDetail) lbDetail.textContent = `${item.technique}: ${item.detail}`;
  }

  function openLightbox(idx: number) {
    renderLightbox(idx);
    dialog.showModal();
  }

  document.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-gallery-index]");
    if (!btn) return;
    e.preventDefault();
    openLightbox(Number(btn.dataset.galleryIndex || "0"));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(currentIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(currentIndex + 1));
  lbClose?.addEventListener("click", () => dialog.close("close"));

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") renderLightbox(currentIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(currentIndex + 1);
  });

  // Touch swipe inside Lightbox
  let touchStartX = 0;
  dialog.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0]?.clientX ?? 0;
  }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
    if (Math.abs(dx) > 48) {
      renderLightbox(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });
  enableClosedByFallback(dialog);
}

/* Custom Accessible Combobox Controller (Zero Native <select>) */
function closeAllCustomSelects(except?: Element): void {
  document.querySelectorAll<HTMLElement>("[data-custom-select]").forEach((root) => {
    if (root === except) return;
    const trig = root.querySelector<HTMLButtonElement>("[data-cs-trigger]");
    const list = root.querySelector<HTMLElement>("[data-cs-list]");
    trig?.setAttribute("aria-expanded", "false");
    if (list) list.hidden = true;
  });
}

function setCustomSelectByPredicate(id: string, matchFn: (value: string, label: string) => boolean): void {
  const input = document.getElementById(id) as HTMLInputElement | null;
  const root = input?.closest<HTMLElement>("[data-custom-select]");
  if (!input || !root) return;

  const opts = Array.from(root.querySelectorAll<HTMLElement>("[data-cs-option]"));
  const target = opts.find((o) => matchFn(o.dataset.value || "", o.dataset.label || ""));
  if (!target) return;

  input.value = target.dataset.value || "";
  opts.forEach((o) => o.setAttribute("aria-selected", String(o === target)));

  const disp = root.querySelector<HTMLElement>("[data-cs-display]");
  const meta = root.querySelector<HTMLElement>("[data-cs-meta]");
  if (disp) disp.textContent = target.dataset.label || "";
  if (meta) meta.textContent = target.dataset.meta || "";

  input.dispatchEvent(new Event("change", { bubbles: true }));
}

function initCustomSelects(): void {
  const roots = Array.from(document.querySelectorAll<HTMLElement>("[data-custom-select]"));
  if (!roots.length) return;

  roots.forEach((root) => {
    const id = root.dataset.customSelect || "";
    const trigger = root.querySelector<HTMLButtonElement>("[data-cs-trigger]");
    const list = root.querySelector<HTMLElement>("[data-cs-list]");
    const options = Array.from(root.querySelectorAll<HTMLElement>("[data-cs-option]"));
    if (!trigger || !list || !options.length) return;

    const openList = () => {
      closeAllCustomSelects(root);
      list.hidden = false;
      list.classList.add("is-entering");
      requestAnimationFrame(() => list.classList.remove("is-entering"));
      trigger.setAttribute("aria-expanded", "true");
    };

    const closeList = (restoreFocus = false) => {
      trigger.setAttribute("aria-expanded", "false");
      list.hidden = true;
      if (restoreFocus) trigger.focus();
    };

    const choose = (opt: HTMLElement) => {
      setCustomSelectByPredicate(id, (v) => v === (opt.dataset.value || ""));
      closeList(true);
    };

    trigger.addEventListener("click", () => {
      if (trigger.getAttribute("aria-expanded") === "true") {
        closeList();
      } else {
        openList();
        const active = options.find((o) => o.getAttribute("aria-selected") === "true") || options[0];
        active.focus();
      }
    });

    options.forEach((opt, idx) => {
      opt.addEventListener("click", () => choose(opt));
      opt.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          options[(idx + 1) % options.length].focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          options[(idx - 1 + options.length) % options.length].focus();
        } else if (e.key === "Home") {
          e.preventDefault();
          options[0].focus();
        } else if (e.key === "End") {
          e.preventDefault();
          options[options.length - 1].focus();
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          choose(opt);
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          closeList(true);
        }
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!(e.target as HTMLElement).closest("[data-custom-select]")) {
      closeAllCustomSelects();
    }
  });
}

function initBookingModal(): void {
  const dialog = document.getElementById("bookingModal") as HTMLDialogElement | null;
  if (!dialog) return;

  const courseInput = dialog.querySelector<HTMLInputElement>("#bmCourse");
  const payInput = dialog.querySelector<HTMLInputElement>("#bmPayment");
  const chanInput = dialog.querySelector<HTMLInputElement>("#bmChannel");
  const payBtns = Array.from(dialog.querySelectorAll<HTMLButtonElement>("[data-bm-pay]"));
  const chanBtns = Array.from(dialog.querySelectorAll<HTMLButtonElement>("[data-bm-channel]"));
  const nameEl = dialog.querySelector<HTMLInputElement>("#bmName");
  const phoneEl = dialog.querySelector<HTMLInputElement>("#bmPhone");
  const previewEl = dialog.querySelector<HTMLElement>("#bookingPreviewText");
  const chanLabelEl = dialog.querySelector<HTMLElement>("#bmNotifChannel");
  const sendLink = dialog.querySelector<HTMLAnchorElement>("#bmSendLink");
  const sendLabel = dialog.querySelector<HTMLElement>("#bmSendText");
  const copyBtn = dialog.querySelector<HTMLButtonElement>("#bmCopyBtn");
  const copyIcon = dialog.querySelector<SVGElement>("#bmCopyIcon");
  const copiedIcon = dialog.querySelector<SVGElement>("#bmCopiedIcon");
  const copyLabel = dialog.querySelector<HTMLElement>("#bmCopyLabel");
  const closeBtn = dialog.querySelector<HTMLButtonElement>("#ebCloseModal");
  const panel1 = dialog.querySelector<HTMLElement>('[data-bm-panel="1"]');
  const panel2 = dialog.querySelector<HTMLElement>('[data-bm-panel="2"]');
  const stepBtns = Array.from(dialog.querySelectorAll<HTMLButtonElement>("[data-bm-step]"));
  const nextBtn = dialog.querySelector<HTMLButtonElement>("[data-bm-next]");
  const backBtn = dialog.querySelector<HTMLButtonElement>("[data-bm-back]");
  const stepSummaryEl = dialog.querySelector<HTMLElement>("#bmStep1Summary");

  if (!courseInput || !payInput || !chanInput || !nameEl || !phoneEl || !previewEl || !sendLink || !sendLabel) return;

  const syncStepSummary = () => {
    if (!stepSummaryEl) return;
    const courseDisplay = dialog.querySelector<HTMLElement>('[data-custom-select="bmCourse"] [data-cs-display]')?.textContent?.trim();
    stepSummaryEl.textContent = `${courseDisplay || courseInput.value}, ${payInput.value}`;
  };

  const setBookingStep = (step: 1 | 2) => {
    if (!panel1 || !panel2) return;
    const isStep1 = step === 1;
    panel1.hidden = !isStep1;
    panel2.hidden = isStep1;
    stepBtns.forEach((btn) => {
      const match = Number(btn.dataset.bmStep) === step;
      btn.setAttribute("aria-selected", String(match));
    });
    syncStepSummary();
    if (!isStep1) {
      updatePreview();
      nameEl.focus();
    }
  };

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.dataset.bmStep) === 2 ? 2 : 1;
      setBookingStep(target);
    });
  });
  nextBtn?.addEventListener("click", () => setBookingStep(2));
  backBtn?.addEventListener("click", () => setBookingStep(1));

  const setPayment = (val: string) => {
    payInput.value = val;
    payBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.bmPay === val)));
    syncStepSummary();
  };

  const setChannel = (val: string) => {
    chanInput.value = val;
    chanBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.bmChannel === val)));
  };

  const resetCopyBtn = () => {
    if (!copyBtn) return;
    copyBtn.removeAttribute("data-copied");
    if (copyIcon) copyIcon.removeAttribute("hidden");
    if (copiedIcon) copiedIcon.setAttribute("hidden", "");
    if (copyLabel) copyLabel.textContent = "Kopiraj poruku";
  };

  let extraNote = "";
  const buildMessage = () => {
    const ime = nameEl.value.trim();
    const tel = phoneEl.value.trim();
    const intro = ime ? `Ja sam ${ime}${tel ? ` (${tel})` : ""}. ` : tel ? `Moj broj je ${tel}. ` : "";
    const notePart = extraNote ? `, ${extraNote}` : "";
    const pay = payInput.value.trim();
    const payPart = pay && pay !== "Po dogovoru" ? ` Plaćanje: ${pay.charAt(0).toLowerCase()}${pay.slice(1)}.` : pay === "Po dogovoru" ? " Plaćanje bih dogovorila naknadno." : "";
    const course = courseInput.value.trim();
    const courseText = /^Empire/.test(course) ? course : course.charAt(0).toLowerCase() + course.slice(1);
    return `Dobar dan, Olga! ${intro}Zanima me ${courseText}${notePart}.${payPart} Možete li mi javiti prve slobodne termine u Osijeku? Hvala!`;
  };

  const updatePreview = () => {
    const msg = buildMessage();
    previewEl.textContent = msg;
    const chan = chanInput.value;
    if (chan === "whatsapp") {
      if (chanLabelEl) chanLabelEl.textContent = "WhatsApp, najbrži odgovor";
      sendLink.href = `https://wa.me/${EMPIRE_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      sendLink.target = "_blank";
      sendLabel.textContent = "Pošalji putem WhatsAppa";
    } else if (chan === "telegram") {
      if (chanLabelEl) chanLabelEl.textContent = "Telegram, @empire_hair";
      sendLink.href = EMPIRE_DATA.telegramUrl;
      sendLink.target = "_blank";
      sendLabel.textContent = "Otvori Telegram";
    } else {
      if (chanLabelEl) chanLabelEl.textContent = "Poziv, izravan razgovor";
      sendLink.href = EMPIRE_DATA.phoneHref;
      sendLink.removeAttribute("target");
      sendLabel.textContent = `Nazovi ${EMPIRE_DATA.phoneDisplay}`;
    }
  };

  payBtns.forEach((b) =>
    b.addEventListener("click", () => {
      setPayment(b.dataset.bmPay || "Jednokratno");
      updatePreview();
    })
  );
  chanBtns.forEach((b) =>
    b.addEventListener("click", () => {
      setChannel(b.dataset.bmChannel || "whatsapp");
      updatePreview();
    })
  );

  [courseInput, nameEl, phoneEl].forEach((el) => {
    el.addEventListener("input", updatePreview);
    el.addEventListener("change", updatePreview);
  });

  let copyTimer: number | undefined;
  copyBtn?.addEventListener("click", () => {
    const msg = buildMessage();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(msg).catch(() => {});
    }
    copyBtn.setAttribute("data-copied", "true");
    if (copyIcon) copyIcon.setAttribute("hidden", "");
    if (copiedIcon) copiedIcon.removeAttribute("hidden");
    if (copyLabel) copyLabel.textContent = "Kopirano";
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(resetCopyBtn, 2600);
  });

  closeBtn?.addEventListener("click", () => dialog.close("close"));
  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
    closeAllCustomSelects();
    resetCopyBtn();
  });

  enableClosedByFallback(dialog);

  document.addEventListener("click", (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-book]");
    if (!trigger) return;
    e.preventDefault();
    const desiredCourse = trigger.dataset.course;
    const desiredPay = trigger.dataset.payment;
    extraNote = trigger.dataset.note || "";

    if (desiredCourse) {
      setCustomSelectByPredicate("bmCourse", (v, l) =>
        v.toLowerCase().includes(desiredCourse.toLowerCase()) ||
        l.toLowerCase().includes(desiredCourse.toLowerCase())
      );
    }
    if (desiredPay) {
      const matchPay = payBtns.find((b) => (b.dataset.bmPay || "").toLowerCase() === desiredPay.toLowerCase());
      if (matchPay) setPayment(matchPay.dataset.bmPay || "Jednokratno");
    }
    resetCopyBtn();
    setBookingStep(1);
    updatePreview();
    dialog.showModal();
    if (!panel1) {
      nameEl.focus();
    } else {
      dialog.querySelector<HTMLButtonElement>('[data-custom-select="bmCourse"] [data-cs-trigger]')?.focus();
    }
  });

  updatePreview();
}

function initCourseFilters(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
  const cards = document.querySelectorAll<HTMLElement>("[data-course-group]");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter || "all";
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      cards.forEach((card) => {
        card.hidden = target !== "all" && card.dataset.courseGroup !== target;
      });
    });
  });
}

function initPathSwitcher(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-path]");
  if (!buttons.length) return;

  const titleEl = document.getElementById("pathTitle");
  const copyEl = document.getElementById("pathCopy");
  const ctaEl = document.getElementById("pathCta");
  const jumpEl = document.getElementById("pathJump") as HTMLAnchorElement | null;
  const imgEl = document.getElementById("pathImg") as HTMLImageElement | null;
  const heroTextWrap = document.getElementById("pathTextWrap");

  const PATHS: Record<string, { title: string; copy: string; ctaText: string; course: string; jumpText: string; jumpHref: string; img: string; alt: string }> = {
    edukacija: {
      title: "Postani certificirana majstorica za 1 do 3 dana",
      copy: "Praktična nastava u Osijeku, mentorska podrška nakon tečaja i plaćanje na 2 do 4 rate. Mnoge polaznice već s prvim klijenticama zarađuju više od 1.000 € mjesečno.",
      ctaText: "Prijavi se na edukaciju",
      course: "Profesionalna",
      jumpText: "Izračunaj ratu",
      jumpHref: "#kalkulator",
      img: "/assets/web/hero-rose.webp",
      alt: "Olga Kovtunets podučava polaznicu u studiju u Osijeku"
    },
    nadogradnja: {
      title: "Prirodna nadogradnja kose u Osijeku",
      copy: "Nijansu biramo zajedno, a keratinske mikro-kapsule ostaju neprimjetne i čuvaju zdravlje tvoje prirodne kose.",
      ctaText: "Rezerviraj konzultaciju",
      course: "Nadogradnja",
      jumpText: "Pogledaj radove",
      jumpHref: "#radovi",
      img: "/assets/web/work-08.webp",
      alt: "Plava nadogradnja kose oblikovana u valove"
    },
    fransiza: {
      title: "Empire Franšiza za tvoj salon",
      copy: "Veleprodajni rabat od 10% do 20%, besplatna edukacija jedne metode, zamjena nijansi i diploma Ambassador Empire.",
      ctaText: "Zatraži B2B ponudu",
      course: "Franšiza",
      jumpText: "Uvjeti ugovora",
      jumpHref: "#fransiza",
      img: "/assets/web/course-02-napredna.webp",
      alt: "Olga Kovtunets predstavlja prirodnu kosu za partnere Empire Franšize"
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.path || "edukacija";
      const cfg = PATHS[key];
      if (!cfg) return;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

      heroTextWrap?.classList.add("is-switching");
      imgEl?.classList.add("is-switching");

      window.setTimeout(() => {
        if (titleEl) titleEl.textContent = cfg.title;
        if (copyEl) copyEl.textContent = cfg.copy;
        if (ctaEl) {
          ctaEl.textContent = cfg.ctaText;
          ctaEl.setAttribute("data-course", cfg.course);
        }
        if (jumpEl) {
          jumpEl.textContent = cfg.jumpText;
          jumpEl.href = cfg.jumpHref;
        }
        if (imgEl) {
          imgEl.src = cfg.img;
          imgEl.alt = cfg.alt;
        }
        heroTextWrap?.classList.remove("is-switching");
        imgEl?.classList.remove("is-switching");
      }, 150);
    });
  });
}

function initInstallmentCalc(): void {
  const input = document.getElementById("calcCourse") as HTMLInputElement | null;
  const pills = document.querySelectorAll<HTMLButtonElement>("[data-rate]");
  const labelEl = document.getElementById("calcSummaryLabel");
  const monthlyEl = document.getElementById("calcMonthly");
  const metaEl = document.getElementById("calcMeta");
  const bookBtn = document.getElementById("calcBookBtn");
  if (!input || !pills.length || !monthlyEl || !bookBtn) return;

  let activeRate = 4;
  let currentAmount = 375;
  let rafId = 0;

  const animateAmount = (target: number, isSingle: boolean, formattedTotal: string) => {
    cancelAnimationFrame(rafId);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || isSingle) {
      currentAmount = target;
      monthlyEl.textContent = isSingle ? formattedTotal : `${target}\u00a0€/mj.`;
      return;
    }
    const startVal = currentAmount;
    const startTime = performance.now();
    const duration = 260;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(startVal + (target - startVal) * eased);
      monthlyEl.textContent = `${val}\u00a0€/mj.`;
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        currentAmount = target;
      }
    };
    rafId = requestAnimationFrame(step);
  };

  const livePrices = Array.from(document.querySelectorAll<HTMLElement>("[data-rq-live-price]"));
  const rqBookBtns = Array.from(document.querySelectorAll<HTMLElement>("[data-rq-book-btn]"));
  const syncCalcBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-sync-calc]"));
  const calcSection = document.getElementById("kalkulator");
  const calcBox = calcSection?.querySelector<HTMLElement>(".calc-box");

  const syncCourseCards = () => {
    const payAttr = activeRate === 1 ? "Jednokratno" : `Na ${activeRate} rate`;
    livePrices.forEach((node) => {
      const priceEur = Number(node.dataset.priceEur || "0");
      if (!priceEur) return;
      if (activeRate === 1) {
        const formatted = priceEur >= 1000
          ? `${Math.floor(priceEur / 1000)}.${String(priceEur % 1000).padStart(3, "0")} €`
          : `${priceEur} €`;
        node.textContent = formatted;
      } else {
        node.textContent = `${Math.round(priceEur / activeRate)}\u00a0€/mj.`;
      }
    });
    rqBookBtns.forEach((btn) => btn.setAttribute("data-payment", payAttr));
  };

  const roiClientsEl = document.getElementById("calcRoiClients");
  const roiFillEl = document.getElementById("calcRoiFill");

  const update = (immediate = false) => {
    const c = EMPIRE_DATA.courses[Number(input.value) || 0];
    if (!c) return;
    const perMonth = Math.round(c.priceEur / activeRate);
    if (labelEl) {
      labelEl.textContent = activeRate === 1 ? "Jednokratno plaćanje" : `Mjesečni iznos (${activeRate} rate)`;
    }
    if (immediate) {
      currentAmount = perMonth;
      monthlyEl.textContent = activeRate === 1 ? c.priceFormatted : `${perMonth}\u00a0€/mj.`;
    } else {
      animateAmount(perMonth, activeRate === 1, c.priceFormatted);
    }
    if (metaEl) {
      metaEl.textContent = `Ukupno ${c.priceFormatted}, trajanje ${c.durationShort}, ${c.support}.`;
    }
    if (roiClientsEl) {
      roiClientsEl.textContent = `~${c.roiClients} klijentica`;
    }
    if (roiFillEl) {
      const pct = Math.min(100, Math.max(25, Math.round((c.roiClients / 8) * 100)));
      roiFillEl.style.transform = `scaleX(${(pct / 100).toFixed(3)})`;
    }
    bookBtn.setAttribute("data-course", c.shortTitle);
    bookBtn.setAttribute("data-payment", activeRate === 1 ? "Jednokratno" : `Na ${activeRate} rate`);
    syncCourseCards();
  };

  input.addEventListener("change", () => update(false));
  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRate = Number(btn.dataset.rate || "4");
      pills.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      update(false);
    });
  });

  syncCalcBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.syncCalc || "0";
      setCustomSelectByPredicate("calcCourse", (v) => v === idx);
      calcSection?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (calcBox) {
        calcBox.classList.remove("is-synced");
        void calcBox.offsetWidth;
        calcBox.classList.add("is-synced");
        window.setTimeout(() => calcBox.classList.remove("is-synced"), 1100);
      }
    });
  });

  update(true);
}

function initCountUp(): void {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
  if (!nodes.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        const target = Number(el.dataset.count || "0");
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const dur = 760;

        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.max(1, Math.round(target * eased))}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = `${target}${suffix}`;
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.35 }
  );

  nodes.forEach((n) => io.observe(n));
}

function initHeroParallax(): void {
  const target = document.querySelector<HTMLElement>("[data-parallax]");
  if (!target) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(min-width: 900px)").matches) return;

  let ticking = false;
  const update = () => {
    const shift = Math.min(18, Math.max(-18, window.scrollY * 0.045));
    target.style.transform = `translate3d(0, ${shift}px, 0) scale(1.03)`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

function initAmbientGlow(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-glow-card]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

function initFranchiseToggle(): void {
  const box = document.querySelector<HTMLElement>("[data-franchise-box]");
  if (!box) return;

  const btns = Array.from(box.querySelectorAll<HTMLButtonElement>("[data-fr-term]"));
  const statusEl = box.querySelector<HTMLElement>("[data-fr-status]");
  const discountEl = box.querySelector<HTMLElement>("[data-fr-discount]");
  const badgeEl = box.querySelector<HTMLElement>("[data-fr-badge]");
  const savingsEl = box.querySelector<HTMLElement>("[data-fr-savings]");
  const netEl = box.querySelector<HTMLElement>("[data-fr-net]");
  const barEl = box.querySelector<HTMLElement>("[data-fr-bar]");
  const ctaEl = box.querySelector<HTMLElement>("[data-fr-cta]");

  if (!btns.length) return;

  const applyTier = (termId: string) => {
    const tier = EMPIRE_DATA.franchise.tiers.find((t) => t.id === termId);
    if (!tier) return;

    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.frTerm === termId)));
    if (statusEl) statusEl.textContent = tier.statusTitle;
    if (discountEl) discountEl.textContent = `${tier.discountPct}%`;
    if (badgeEl) badgeEl.textContent = tier.badge;
    if (savingsEl) savingsEl.textContent = tier.savingsFormatted;
    if (netEl) netEl.textContent = tier.netCostFormatted;
    if (barEl) barEl.style.transform = tier.id === "2y" ? "scaleX(1)" : "scaleX(0.5)";
    if (ctaEl) ctaEl.setAttribute("data-note", tier.bookingNote);
  };

  btns.forEach((btn) => {
    btn.addEventListener("click", () => applyTier(btn.dataset.frTerm || "2y"));
  });
}

function initEditorialFranchise(): void {
  const root = document.querySelector<HTMLElement>("[data-editorial-franchise]");
  if (!root) return;

  const rows = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-ed-term]"));
  const cta = root.querySelector<HTMLElement>("[data-ed-fr-cta]");
  if (!rows.length) return;

  rows.forEach((row) => {
    row.addEventListener("click", () => {
      const id = row.dataset.edTerm || "2y";
      const tier = EMPIRE_DATA.franchise.tiers.find((t) => t.id === id);
      rows.forEach((r) => r.setAttribute("aria-pressed", String(r === row)));
      if (tier && cta) {
        cta.setAttribute("data-note", tier.bookingNote);
      }
    });
  });
}

function initBoutiqueB2BCalc(): void {
  const root = document.querySelector<HTMLElement>("[data-b2b-calc]");
  if (!root) return;

  const volBtns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-b2b-vol]"));
  const termBtns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-b2b-term]"));
  const savingsEl = document.getElementById("b2bSavings");
  const netEl = document.getElementById("b2bNet");
  const rateLabelEl = document.getElementById("b2bRateLabel");
  const bookBtn = document.getElementById("b2bBookBtn");
  if (!volBtns.length || !termBtns.length || !savingsEl) return;

  let volume = 5000;
  let pct = 20;
  let currentSavings = 1000;
  let rafId = 0;

  const formatEur = (n: number) =>
    n >= 1000
      ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, "0")}\u00a0€`
      : `${n}\u00a0€`;

  const render = (immediate = false) => {
    const savings = Math.round((volume * pct) / 100);
    const net = volume - savings;
    const years = pct === 20 ? "2 godine" : "1 godina";

    if (rateLabelEl) rateLabelEl.textContent = `${pct}% veleprodajnog rabata`;
    if (netEl) netEl.textContent = `${formatEur(net)}/god.`;
    if (bookBtn) {
      bookBtn.setAttribute(
        "data-note",
        `Odabrani B2B paket: nabava ${formatEur(volume)}/god., ugovor ${years} (${pct}% rabata, ušteda ${formatEur(savings)})`
      );
    }

    cancelAnimationFrame(rafId);
    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentSavings = savings;
      savingsEl.textContent = formatEur(savings);
      return;
    }

    const startVal = currentSavings;
    const startTime = performance.now();
    const dur = 240;
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(startVal + (savings - startVal) * eased);
      savingsEl.textContent = formatEur(val);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentSavings = savings;
      }
    };
    rafId = requestAnimationFrame(tick);
  };

  volBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      volume = Number(btn.dataset.b2bVol || "5000");
      volBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      render(false);
    });
  });

  termBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      pct = Number(btn.dataset.b2bTerm || "20");
      termBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      render(false);
    });
  });

  render(true);
}

function initFoilTilt(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-tilt-card]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      const rx = (0.5 - ny) * 8;
      const ry = (nx - 0.5) * 10;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      card.style.setProperty("--foil-x", `${(nx * 100).toFixed(1)}%`);
      card.style.setProperty("--foil-y", `${(ny * 100).toFixed(1)}%`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      card.style.setProperty("--foil-x", "80%");
      card.style.setProperty("--foil-y", "20%");
    });
  });
}

function initSpringPills(): void {
  const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-pill-group]"));
  if (!groups.length) return;

  const syncGroup = (group: HTMLElement) => {
    const thumb = group.querySelector<HTMLElement>("[data-pill-thumb]");
    const active = group.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!thumb || !active || active.offsetWidth === 0) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.height = `${active.offsetHeight}px`;
    thumb.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  };

  groups.forEach((group) => {
    requestAnimationFrame(() => syncGroup(group));
    group.addEventListener("click", (e) => {
      if ((e.target as HTMLElement).closest("button")) {
        requestAnimationFrame(() => syncGroup(group));
      }
    });
  });

  window.addEventListener("resize", () => groups.forEach(syncGroup));
}

function enableClosedByFallback(dialog: HTMLDialogElement): void {
  if ("closedBy" in HTMLDialogElement.prototype) return;
  let pressedOutside = false;
  const isOutside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  dialog.addEventListener("pointerdown", (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener("pointerup", (e) => {
    if (pressedOutside && isOutside(e)) dialog.close("backdrop");
  });
}

function initMagneticButtons(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = Array.from(
    document.querySelectorAll<HTMLElement>("[data-magnetic], .theme-obsidian .btn-primary")
  );
  if (!targets.length) return;

  targets.forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const dx = Math.max(-6, Math.min(6, nx * 12));
      const dy = Math.max(-4, Math.min(4, ny * 8));
      btn.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
      btn.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.setProperty("--mag-x", "0px");
      btn.style.setProperty("--mag-y", "0px");
    });
  });
}

function initObsidianTestimonials(): void {
  const stage = document.querySelector<HTMLElement>("[data-ob-testi-stage]");
  if (!stage) return;

  const tabs = Array.from(stage.querySelectorAll<HTMLButtonElement>("[data-ob-testi-btn]"));
  const panels = Array.from(stage.querySelectorAll<HTMLElement>("[data-ob-testi-panel]"));
  if (!tabs.length || !panels.length) return;

  const selectTab = (idx: number) => {
    tabs.forEach((t) => {
      const match = Number(t.dataset.obTestiBtn) === idx;
      t.setAttribute("aria-selected", String(match));
    });
    panels.forEach((p) => {
      const match = Number(p.dataset.obTestiPanel) === idx;
      p.hidden = !match;
      p.classList.toggle("is-active", match);
    });
  };

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectTab(Number(btn.dataset.obTestiBtn || 0));
    });
  });
}


/* Rose 2-step sheet: drag the grabber/header down to dismiss, like a native iOS sheet */
function initRoseSheetDrag(): void {
  const dialog = document.querySelector<HTMLDialogElement>("dialog#bookingModal.bm-sheet-rq");
  const handle = dialog?.querySelector<HTMLElement>(".bm-head");
  if (!dialog || !handle) return;
  const mq = window.matchMedia("(max-width: 639px)");
  let startY = 0;
  let dy = 0;
  let dragging = false;

  handle.addEventListener("touchstart", (e) => {
    if (!mq.matches || (e.target as HTMLElement).closest("button")) return;
    dragging = true;
    startY = e.touches[0].clientY;
    dy = 0;
    dialog.classList.remove("is-settling");
    dialog.classList.add("is-dragging");
  }, { passive: true });

  handle.addEventListener("touchmove", (e) => {
    if (!dragging) return;
    dy = Math.max(0, e.touches[0].clientY - startY);
    dialog.style.transform = `translate3d(0, ${dy}px, 0)`;
  }, { passive: true });

  const end = () => {
    if (!dragging) return;
    dragging = false;
    dialog.classList.remove("is-dragging");
    dialog.classList.add("is-settling");
    if (dy > 110) {
      dialog.style.transform = "translate3d(0, 100%, 0)";
      window.setTimeout(() => {
        dialog.close("close");
        dialog.style.transform = "";
        dialog.classList.remove("is-settling");
      }, 240);
    } else {
      dialog.style.transform = "";
      window.setTimeout(() => dialog.classList.remove("is-settling"), 280);
    }
  };
  handle.addEventListener("touchend", end);
  handle.addEventListener("touchcancel", end);
}


/* Motion layer: split headings into rising words, slow-settle imagery on scroll */
function initMotion(): void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const headings = document.querySelectorAll<HTMLElement>(
    "main .sec-head h2, .ft-ed-cta h2, .ft-ob-banner h2, .ft-rq-head h2"
  );
  headings.forEach((h) => {
    if (h.dataset.split !== undefined) return;
    const nodes = Array.from(h.childNodes);
    if (nodes.some((n) => n.nodeType === 1 && (n as HTMLElement).tagName !== "EM")) return;
    const frag = document.createDocumentFragment();
    let i = 0;
    const addWord = (content: Node) => {
      const outer = document.createElement("span");
      outer.className = "mw";
      const inner = document.createElement("span");
      inner.className = "mwi";
      inner.style.setProperty("--wi", String(i++));
      inner.appendChild(content);
      outer.appendChild(inner);
      frag.appendChild(outer);
    };
    nodes.forEach((n) => {
      if (n.nodeType === 3) {
        const parts = (n.textContent || "").split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(" "));
          else addWord(document.createTextNode(part));
        });
      } else {
        addWord(n.cloneNode(true));
      }
    });
    h.setAttribute("aria-label", h.textContent?.replace(/\s+/g, " ").trim() || "");
    h.textContent = "";
    h.appendChild(frag);
    h.removeAttribute("data-editorial-reveal");
    h.dataset.split = "";
  });

  if (!("IntersectionObserver" in window)) return;
  const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("main img, footer img")).filter((img) => {
    if (img.closest("[data-hero], dialog, .ob-testi-avatar, .ft-ob-avatar, .rq-promo-head, .ob-thumb-btn")) return false;
    if (img.hasAttribute("data-parallax")) return false;
    const w = img.getBoundingClientRect().width || img.width;
    return w >= 160;
  });
  const vh = window.innerHeight || 900;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -6% 0px" }
  );
  imgs.forEach((img) => {
    if (img.getBoundingClientRect().top < vh * 0.9) return;
    img.classList.add("mx-img");
    io.observe(img);
  });
}
