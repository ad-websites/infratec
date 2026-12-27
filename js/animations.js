/**
 * INFRATEC — Animações GSAP + ScrollTrigger (Progressive Enhancement)
 * Regras de segurança:
 * 1. Todo conteúdo já nasce visível no CSS.
 * 2. Se prefers-reduced-motion estiver ativo ou GSAP não carregar, nada fica oculto.
 * 3. Efeitos mais leves em telas menores (mobile) para manter fluidez.
 */
(function initAnimations() {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isMobile = window.matchMedia && window.matchMedia("(max-width: 959px)").matches;
  const bulbStage = document.querySelector(".hero-bulb-stage");

  // Suporte a toque nas micro-animações dos cards de serviço
  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener(
      "touchstart",
      () => {
        card.classList.add("is-touched");
        clearTimeout(card._touchTimer);
        card._touchTimer = setTimeout(() => {
          card.classList.remove("is-touched");
        }, 1600);
      },
      { passive: true }
    );
  });

  // Trilha elétrica acompanhando rolagem (atualiza dinamicamente ao rolar e redimensionar)
  const circuitFill = document.getElementById("scroll-circuit-fill");
  const circuitSpark = document.getElementById("scroll-circuit-spark");

  function updateScrollCircuit() {
    if (!circuitFill || !circuitSpark || prefersReduced) return;
    if (window.innerWidth < 1280) return;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
    circuitFill.style.height = `${pct}%`;
    circuitSpark.style.top = `${pct}%`;
  }

  if (!prefersReduced) {
    window.addEventListener("scroll", updateScrollCircuit, { passive: true });
    window.addEventListener("resize", updateScrollCircuit, { passive: true });
    updateScrollCircuit();
  }

  if (prefersReduced) {
    if (bulbStage) bulbStage.classList.add("is-lit");
    return;
  }

  // Se GSAP não carregou (offline ou bloqueio de CDN), acende brilho CSS suave e encerra sem quebrar nada
  if (typeof window.gsap === "undefined") {
    if (bulbStage) bulbStage.classList.add("is-lit");
    return;
  }

  const gsap = window.gsap;
  if (typeof window.ScrollTrigger !== "undefined") {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  // 1. Abertura (Hero): linhas de circuito desenham em laranja até a logo, que acende; título revela por palavra
  try {
    const heroTl = gsap.timeline({ defaults: { ease: "power2.out" } });

    const paths = document.querySelectorAll(".hero-circuit-path");
    if (paths.length > 0 && !isMobile) {
      paths.forEach((p) => {
        if (typeof p.getTotalLength === "function") {
          const len = p.getTotalLength();
          p.style.strokeDasharray = String(len);
          p.style.strokeDashoffset = String(len);
        }
      });

      heroTl.to(paths, {
        strokeDashoffset: 0,
        duration: 1.0,
        stagger: 0.08,
      });
    }

    if (bulbStage) {
      heroTl.fromTo(
        bulbStage,
        { scale: 0.92 },
        {
          scale: 1,
          duration: 0.45,
          onComplete: () => bulbStage.classList.add("is-lit"),
        },
        isMobile ? 0 : "-=0.45"
      );
    }

    const words = document.querySelectorAll(".hero-title .word");
    if (words.length > 0) {
      heroTl.from(
        words,
        {
          y: isMobile ? 12 : 20,
          opacity: 0,
          duration: 0.42,
          stagger: 0.05,
          clearProps: "transform,opacity",
        },
        isMobile ? 0.05 : "-=0.3"
      );
    }

    heroTl.from(
      ".hero-reveal",
      {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        clearProps: "transform,opacity",
      },
      "-=0.2"
    );
  } catch (err) {
    if (bulbStage) bulbStage.classList.add("is-lit");
  }

  // 2. Rolagem com ScrollTrigger (leve no celular, suave no desktop)
  if (typeof window.ScrollTrigger === "undefined") return;

  try {
    // Cards de serviços com efeito escalonado
    const serviceCards = gsap.utils.toArray(".service-card");
    if (serviceCards.length > 0) {
      gsap.from(serviceCards, {
        y: isMobile ? 16 : 24,
        opacity: 0,
        duration: 0.48,
        stagger: isMobile ? 0.06 : 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#servicos",
          start: "top 86%",
          once: true,
        },
      });
    }

    // Seções gerais com fade + deslize curto
    gsap.utils.toArray(".reveal-section").forEach((el) => {
      gsap.from(el, {
        y: isMobile ? 14 : 22,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });

    // Etapas "Como funciona" escalonadas
    const stepCards = gsap.utils.toArray(".step-card");
    if (stepCards.length > 0) {
      gsap.from(stepCards, {
        y: isMobile ? 12 : 20,
        opacity: 0,
        duration: 0.45,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#como-funciona",
          start: "top 85%",
          once: true,
        },
      });
    }
  } catch (err) {
    // Fallback silencioso: conteúdo permanece visível
  }
})();
