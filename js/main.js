/**
 * INFRATEC — Interações Gerais, Config Injection, Menu Mobile e Galeria/Lightbox
 */
(function initMain() {
  const cfg = window.INFRATEC_CONFIG;
  if (!cfg) return;

  // 1. Injeta links e textos dinâmicos vindos do config.js
  document.querySelectorAll("[data-whatsapp-default]").forEach((el) => {
    el.setAttribute("href", window.buildWhatsAppUrl(cfg.mensagensWhatsapp.padrao));
  });

  document.querySelectorAll("[data-whatsapp-venda]").forEach((el) => {
    el.setAttribute("href", window.buildWhatsAppUrl(cfg.mensagensWhatsapp.vendaAr));
  });

  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    el.setAttribute("href", cfg.contato.instagramUrl);
  });

  document.querySelectorAll("[data-google-review-link]").forEach((el) => {
    el.setAttribute("href", cfg.contato.googleAvaliacaoUrl);
  });

  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.setAttribute("href", cfg.contato.googleMapsBuscaUrl);
  });

  document.querySelectorAll("[data-whatsapp-display]").forEach((el) => {
    el.textContent = cfg.contato.whatsappExibicao;
  });

  document.querySelectorAll("[data-address-text]").forEach((el) => {
    el.textContent = cfg.empresa.endereco;
  });

  document.querySelectorAll("[data-hours-list]").forEach((container) => {
    if (!Array.isArray(cfg.empresa.horarios)) return;
    container.innerHTML = "";
    const ul = document.createElement("ul");
    ul.className = "hours-list";
    cfg.empresa.horarios.forEach((item) => {
      const li = document.createElement("li");
      const daySpan = document.createElement("span");
      daySpan.textContent = item.dias;
      const timeStrong = document.createElement("strong");
      timeStrong.textContent = item.horario;
      li.appendChild(daySpan);
      li.appendChild(timeStrong);
      ul.appendChild(li);
    });
    container.appendChild(ul);
    if (cfg.empresa.horariosObservacao) {
      const note = document.createElement("p");
      note.className = "hours-note";
      note.textContent = cfg.empresa.horariosObservacao;
      container.appendChild(note);
    }
  });

  document.querySelectorAll("[data-photo-notice]").forEach((el) => {
    el.textContent = cfg.empresa.avisoFotosWhatsapp;
  });

  const mapIframe = document.getElementById("company-map-iframe");
  if (mapIframe && !mapIframe.getAttribute("src")) {
    mapIframe.setAttribute("src", cfg.contato.googleMapsEmbedUrl);
  }

  // 2. Menu Mobile acessível
  const menuBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileMenu();
    });
  }

  // 3.5. Avaliações reais do Google a partir de config.js
  const reviewsGrid = document.getElementById("reviews-grid");
  if (reviewsGrid && Array.isArray(cfg.avaliacoes) && cfg.avaliacoes.length > 0) {
    reviewsGrid.innerHTML = "";
    cfg.avaliacoes.forEach((rev) => {
      const card = document.createElement("article");
      card.className = "review-card";

      const stars = document.createElement("div");
      stars.className = "review-stars";
      stars.setAttribute("aria-label", `Avaliação ${rev.nota} de 5 estrelas no Google`);
      for (let i = 0; i < (rev.nota || 5); i += 1) {
        stars.innerHTML +=
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
      }

      const quote = document.createElement("blockquote");
      quote.className = "review-quote";
      quote.textContent = `"${rev.texto}"`;

      const footer = document.createElement("div");
      footer.className = "review-footer";

      const authorWrap = document.createElement("div");
      authorWrap.className = "review-author";

      const initials = rev.autor
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join("");

      const avatar = document.createElement("span");
      avatar.className = "review-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = initials;

      const meta = document.createElement("div");
      const nameStrong = document.createElement("strong");
      nameStrong.textContent = rev.autor;
      const sourceSpan = document.createElement("span");
      sourceSpan.textContent = "Avaliação no Google";
      meta.appendChild(nameStrong);
      meta.appendChild(sourceSpan);

      authorWrap.appendChild(avatar);
      authorWrap.appendChild(meta);

      const link = document.createElement("a");
      link.className = "review-source-link";
      link.href = rev.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ver no Google ↗";

      footer.appendChild(authorWrap);
      footer.appendChild(link);

      card.appendChild(stars);
      card.appendChild(quote);
      card.appendChild(footer);
      reviewsGrid.appendChild(card);
    });
  }

  // 4. Galeria dinâmica a partir de config.js + Filtros + Lightbox
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxBadge = document.getElementById("lightbox-badge");
  const lightboxClose = document.getElementById("lightbox-close");

  let lastFocusedEl = null;

  function openLightbox(item) {
    if (!lightbox || !lightboxImg) return;
    lastFocusedEl = document.activeElement;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxImg.onerror = function handleLightboxErr() {
      if (lightboxImg.src.indexOf(item.fallback) === -1) {
        lightboxImg.src = item.fallback;
      }
    };
    if (lightboxTitle) lightboxTitle.textContent = item.titulo;
    if (lightboxBadge) {
      lightboxBadge.textContent = "";
      lightboxBadge.hidden = true;
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  if (galleryGrid && Array.isArray(cfg.galeria)) {
    galleryGrid.innerHTML = "";
    cfg.galeria.forEach((item) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.dataset.category = item.categoria;

      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "gallery-thumb-btn";
      thumbBtn.setAttribute("aria-label", `Ampliar: ${item.titulo}`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 640;
      img.height = 360;
      img.onerror = function handleImgErr() {
        if (!img.dataset.fallbackTried) {
          img.dataset.fallbackTried = "1";
          img.src = item.fallback;
        }
      };

      thumbBtn.appendChild(img);
      thumbBtn.addEventListener("click", () => openLightbox(item));

      const meta = document.createElement("div");
      meta.className = "gallery-meta";

      const cat = document.createElement("span");
      cat.className = "gallery-cat";
      cat.textContent = item.categoriaLabel;

      const title = document.createElement("h3");
      title.textContent = item.titulo;

      meta.appendChild(cat);
      meta.appendChild(title);

      card.appendChild(thumbBtn);
      card.appendChild(meta);
      galleryGrid.appendChild(card);
    });
  }

  // Filtros da galeria
  const filterBtns = document.querySelectorAll("[data-gallery-filter]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-gallery-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".gallery-card").forEach((card) => {
        const cat = card.dataset.category;
        card.hidden = target !== "todos" && cat !== target;
      });
    });
  });

  // Fallback seguro para imagens estáticas (hero / logo)
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      if (!img.dataset.fallbackTried) {
        img.dataset.fallbackTried = "1";
        img.src = img.getAttribute("data-fallback");
      }
    });
  });
})();
