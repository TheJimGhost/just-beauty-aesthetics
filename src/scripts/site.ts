const BRAND_EMAIL = "justineaesthetican@gmail.com";

export function initSite(): void {
  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Treatment Filter Tabs
  const tabs = document.querySelectorAll<HTMLButtonElement>("[data-treatment-filter]");
  const cards = document.querySelectorAll<HTMLElement>("#treatments-grid .treatment-card");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.treatmentFilter ?? "all";
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Lightbox (covers both lookbook gallery and Aura Glow flyer trigger)
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const galleryTriggers = Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-lightbox-trigger]")
  );
  let activeIndex = 0;

  function renderLightbox(index: number): void {
    if (!galleryTriggers.length || !lbImg || !lbCaption) return;
    activeIndex = (index + galleryTriggers.length) % galleryTriggers.length;
    const item = galleryTriggers[activeIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
  }

  function openLightbox(item: HTMLButtonElement): void {
    const idx = galleryTriggers.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryTriggers.forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Booking & Waitlist Modal
  const modal = document.getElementById("booking-modal");
  const bookingForm = document.getElementById("booking-form") as HTMLFormElement | null;
  const formView = document.getElementById("booking-form-view");
  const confirmView = document.getElementById("booking-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const emailLaunchBtn = document.getElementById("email-launch-btn") as HTMLAnchorElement | null;
  const copyDmBtn = document.getElementById("copy-dm-btn");
  const copyStatus = document.getElementById("copy-status");
  const resetBtn = document.getElementById("booking-reset-btn");
  const errEl = document.getElementById("booking-error");
  const serviceSelect = document.getElementById("bk-service") as HTMLSelectElement | null;
  let lastMessageText = "";

  function openBookingModal(preselected?: string): void {
    if (!modal) return;
    if (preselected && serviceSelect) {
      serviceSelect.value = preselected;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    if (copyStatus) copyStatus.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeBookingModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-booking").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal(btn.dataset.service));
  });
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeBookingModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(bookingForm);
    const service = String(data.get("service") || "");
    const timing = String(data.get("timing") || "");
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = "Please enter your name so Justine knows who is reaching out.";
      document.getElementById("bk-name")?.focus();
      return;
    }
    if (errEl) errEl.textContent = "";

    const subject = `Just Beauty Aesthetics Inquiry — ${service} (${name})`;
    const lines = [
      `Hi Justine! My name is ${name}.`,
      `I'd love to inquire about: ${service}`,
      `Preferred timing: ${timing}`,
    ];
    if (contact) lines.push(`Best way to reach me: ${contact}`);
    if (notes) lines.push(`Skin goals / notes: ${notes}`);
    lastMessageText = lines.join("\n");

    if (emailLaunchBtn) {
      emailLaunchBtn.href = `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastMessageText)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        ["Name", name],
        ["Ritual / Request", service],
        ["Preferred Timing", timing],
      ];
      if (contact) rows.push(["Your Contact", contact]);
      if (notes) rows.push(["Notes", notes]);
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  copyDmBtn?.addEventListener("click", async () => {
    if (!lastMessageText) return;
    try {
      await navigator.clipboard.writeText(lastMessageText);
      if (copyStatus) copyStatus.textContent = "Copied! Paste directly into @justbeauty_aesthetics DMs.";
    } catch {
      if (copyStatus) copyStatus.textContent = "Ready to DM @justbeauty_aesthetics on Instagram.";
    }
  });

  // Keyboard Shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeBookingModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const yearEl = document.getElementById("copyright-year");
  if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
}
