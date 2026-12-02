import { EMPIRE_DATA } from "../data/empire";

export function initEmpireUI(): void {
  initRevealObserver();
  initScrollChrome();
  initMobileNav();
  initGalleryAndLightbox();
  initBookingModal();
  initCourseFilters();
  initPathSwitcher();
  initInstallmentCalc();
}

function initRevealObserver(): void {
  const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!nodes.length) return;

  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  nodes.forEach((el) => io.observe(el));
}

function initScrollChrome(): void {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  const stickyBar = document.querySelector<HTMLElement>("[data-sticky-bar]");
  const hero = document.querySelector<HTMLElement>("[data-hero]");

  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 28);
    };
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

function initMobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(open);
  });

  drawer.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a, [data-book]")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initGalleryAndLightbox(): void {
  const track = document.querySelector<HTMLElement>("[data-gallery-track]");
  const progress = document.querySelector<HTMLElement>("[data-gallery-progress]");
  const prevBtn = document.querySelector<HTMLButtonElement>("[data-gallery-prev]");
  const nextBtn = document.querySelector<HTMLButtonElement>("[data-gallery-next]");
  const dialog = document.getElementById("galleryLightbox") as HTMLDialogElement | null;

  if (track) {
    const updateProgress = () => {
      if (!progress) return;
      const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
      const ratio = track.scrollLeft / maxScroll;
      const pct = Math.min(100, Math.max(18, 18 + ratio * 82));
      progress.style.width = `${pct}%`;
    };

    track.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const stepSize = () => Math.max(260, Math.round(track.clientWidth * 0.72));
    prevBtn?.addEventListener("click", () => {
      track.scrollBy({ left: -stepSize(), behavior: "smooth" });
    });
    nextBtn?.addEventListener("click", () => {
      track.scrollBy({ left: stepSize(), behavior: "smooth" });
    });

    // Pointer drag-to-scroll without blocking card click
    let isDown = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;

    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      isDown = true;
      moved = false;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      track.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      track.scrollLeft = startLeft - dx;
    });

    window.addEventListener("pointerup", () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove("is-dragging");
      setTimeout(() => {
        moved = false;
      }, 40);
    });

    track.addEventListener("click", (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-gallery-index]");
      if (btn && dialog) {
        openLightbox(Number(btn.dataset.galleryIndex || "0"));
      }
    });
  }

  let currentIndex = 0;
  const lbImg = dialog?.querySelector<HTMLImageElement>("#lbImage");
  const lbCap = dialog?.querySelector<HTMLElement>("#lbCaption");
  const lbPrev = dialog?.querySelector<HTMLButtonElement>("#lbPrev");
  const lbNext = dialog?.querySelector<HTMLButtonElement>("#lbNext");
  const lbClose = dialog?.querySelector<HTMLButtonElement>("#lbClose");

  function renderLightbox(idx: number) {
    const items = EMPIRE_DATA.gallery;
    currentIndex = (idx + items.length) % items.length;
    const item = items[currentIndex];
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.alt;
    }
    if (lbCap) lbCap.textContent = `${item.label} (${currentIndex + 1} / ${items.length})`;
  }

  function openLightbox(idx: number) {
    if (!dialog) return;
    renderLightbox(idx);
    dialog.showModal();
  }

  lbPrev?.addEventListener("click", () => renderLightbox(currentIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(currentIndex + 1));
  lbClose?.addEventListener("click", () => dialog?.close("close"));

  dialog?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") renderLightbox(currentIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(currentIndex + 1);
  });

  if (dialog) enableClosedByFallback(dialog);
}

function initBookingModal(): void {
  const dialog = document.getElementById("bookingModal") as HTMLDialogElement | null;
  if (!dialog) return;

  const courseEl = dialog.querySelector<HTMLSelectElement>("#bmCourse");
  const payEl = dialog.querySelector<HTMLSelectElement>("#bmPayment");
  const chanEl = dialog.querySelector<HTMLSelectElement>("#bmChannel");
  const nameEl = dialog.querySelector<HTMLInputElement>("#bmName");
  const phoneEl = dialog.querySelector<HTMLInputElement>("#bmPhone");
  const previewEl = dialog.querySelector<HTMLElement>("#bookingPreviewText");
  const chanLabelEl = dialog.querySelector<HTMLElement>("#bmNotifChannel");
  const sendLink = dialog.querySelector<HTMLAnchorElement>("#bmSendLink");
  const sendLabel = dialog.querySelector<HTMLElement>("#bmSendText");
  const copyBtn = dialog.querySelector<HTMLButtonElement>("#bmCopyBtn");
  const copyStatus = dialog.querySelector<HTMLElement>("#bmCopyStatus");
  const closeBtn = dialog.querySelector<HTMLButtonElement>("#ebCloseModal");

  if (!courseEl || !payEl || !chanEl || !nameEl || !phoneEl || !previewEl || !sendLink || !sendLabel) return;

  const buildMessage = () => {
    const ime = nameEl.value.trim() || "zainteresirana polaznica";
    const tel = phoneEl.value.trim();
    const contact = tel ? ` (${tel})` : "";
    return `Pozdrav Olga! Zovem se ${ime}${contact}. Zanima me: ${courseEl.value}. Plan plaćanja: ${payEl.value}. Možete li mi poslati slobodne termine u Osijeku?`;
  };

  const updatePreview = () => {
    const msg = buildMessage();
    previewEl.textContent = msg;
    const chan = chanEl.value;
    if (chan === "whatsapp") {
      if (chanLabelEl) chanLabelEl.textContent = "WhatsApp obavijest za Empire Beauty, Osijek";
      sendLink.href = `https://wa.me/${EMPIRE_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      sendLink.target = "_blank";
      sendLabel.textContent = "Pošalji putem WhatsAppa";
    } else if (chan === "telegram") {
      if (chanLabelEl) chanLabelEl.textContent = "Telegram upit za @empire_hair";
      sendLink.href = EMPIRE_DATA.telegramUrl;
      sendLink.target = "_blank";
      sendLabel.textContent = "Otvori Telegram (@empire_hair)";
    } else {
      if (chanLabelEl) chanLabelEl.textContent = "Telefonski poziv u studio Osijek";
      sendLink.href = EMPIRE_DATA.phoneHref;
      sendLink.removeAttribute("target");
      sendLabel.textContent = `Nazovi ${EMPIRE_DATA.phoneDisplay}`;
    }
  };

  [courseEl, payEl, chanEl, nameEl, phoneEl].forEach((el) => {
    el.addEventListener("input", updatePreview);
    el.addEventListener("change", updatePreview);
  });

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      if (copyStatus) copyStatus.textContent = "Poruka je kopirana u međuspremnik.";
    } catch {
      if (copyStatus) copyStatus.textContent = "Kopirajte poruku iz pregleda iznad.";
    }
  });

  closeBtn?.addEventListener("click", () => dialog.close("close"));
  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
    if (copyStatus) copyStatus.textContent = "";
  });

  enableClosedByFallback(dialog);

  document.addEventListener("click", (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-book]");
    if (!trigger) return;
    e.preventDefault();
    const desiredCourse = trigger.dataset.course;
    const desiredPay = trigger.dataset.payment;

    if (desiredCourse) {
      const match = Array.from(courseEl.options).find((o) =>
        o.value.toLowerCase().includes(desiredCourse.toLowerCase())
      );
      if (match) courseEl.value = match.value;
    }
    if (desiredPay) {
      const matchPay = Array.from(payEl.options).find((o) =>
        o.value.toLowerCase().includes(desiredPay.toLowerCase())
      );
      if (matchPay) payEl.value = matchPay.value;
    }
    if (copyStatus) copyStatus.textContent = "";
    updatePreview();
    dialog.showModal();
    nameEl.focus();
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

  const PATHS: Record<string, { title: string; copy: string; ctaText: string; course: string; jumpText: string; jumpHref: string; img: string; alt: string }> = {
    edukacija: {
      title: "Postani certificirana majstorica u 1 do 3 dana",
      copy: "Praktična nastava u Osijeku s plaćanjem na 2 do 4 rate i prvim zaradama većim od 1.000 € mjesečno.",
      ctaText: "Prijavi se na edukaciju",
      course: "Profesionalna",
      jumpText: "Izračunaj ratu",
      jumpHref: "#kalkulator",
      img: "/assets/web/hero-rose.webp",
      alt: "Olga Kovtunets podučava polaznicu u studiju u Osijeku"
    },
    nadogradnja: {
      title: "Prirodna nadogradnja kose u Osijeku",
      copy: "Individualan odabir nijansi i neprimjetne keratinske mikro-kapsule koje čuvaju zdravlje tvoje kose.",
      ctaText: "Rezerviraj konzultaciju",
      course: "Nadogradnja",
      jumpText: "Pogledaj radove",
      jumpHref: "#radovi",
      img: "/assets/web/work-08.webp",
      alt: "Plava nadogradnja kose oblikovana u valove"
    },
    fransiza: {
      title: "Empire Franšiza za tvoj salon",
      copy: "Veleprodajni popusti 10% do 20%, besplatna obuka jedne metode, zamjena nijansi i diploma Ambassador Empire.",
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
    });
  });
}

function initInstallmentCalc(): void {
  const select = document.getElementById("calcCourse") as HTMLSelectElement | null;
  const pills = document.querySelectorAll<HTMLButtonElement>("[data-rate]");
  const labelEl = document.getElementById("calcSummaryLabel");
  const monthlyEl = document.getElementById("calcMonthly");
  const metaEl = document.getElementById("calcMeta");
  const bookBtn = document.getElementById("calcBookBtn");
  if (!select || !pills.length || !monthlyEl || !bookBtn) return;

  let activeRate = 4;

  const update = () => {
    const c = EMPIRE_DATA.courses[Number(select.value) || 0];
    if (!c) return;
    const perMonth = Math.round(c.priceEur / activeRate);
    if (labelEl) {
      labelEl.textContent = activeRate === 1 ? "Jednokratno plaćanje" : `Mjesečni iznos (${activeRate} rate)`;
    }
    monthlyEl.textContent = activeRate === 1 ? c.priceFormatted : `${perMonth} € / mj.`;
    if (metaEl) {
      metaEl.textContent = `Ukupno ${c.priceFormatted}, trajanje ${c.durationShort}, ${c.support}.`;
    }
    bookBtn.setAttribute("data-course", c.shortTitle);
    bookBtn.setAttribute("data-payment", activeRate === 1 ? "Jednokratno" : `Na ${activeRate} rate`);
  };

  select.addEventListener("change", update);
  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRate = Number(btn.dataset.rate || "4");
      pills.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      update();
    });
  });
  update();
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
