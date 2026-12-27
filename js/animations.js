/**
 * INFRATEC — Animações GSAP + ScrollTrigger (Progressive Enhancement)
 * Regras:
 * 1. Todo conteúdo nasce visível no CSS (se o JS/CDN falhar, nada some).
 * 2. Entrada energizada no Hero (desenho dos circuitos + ignição da logo +
 *    revelação por palavra do título + foto da equipe).
 * 3. Em prefers-reduced-motion: reduce (comum no Windows quando efeitos de
 *    janela estão desligados), executa transição suave apenas por opacidade e
 *    brilho elétrico sem deslocamentos bruscos.
 */
(function initAnimations() {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isSmallScreen =
    window.matchMedia && window.matchMedia("(max-width: 959px)").matches;

  const bulbStage = document.querySelector(".hero-bulb-stage");

  // Micro-animações ao tocar em celulares/tablets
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

  // Trilha elétrica lateral sincronizada com a rolagem (desktop >= 1280px)
  const circuitFill = document.getElementById("scroll-circuit-fill");
  const circuitSpark = document.getElementById("scroll-circuit-spark");
  const circuitStops = document.querySelectorAll(".scroll-circuit-stop");

  function updateScrollCircuit() {
    if (!circuitFill || !circuitSpark) return;
    if (window.innerWidth < 1280) return;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
    circuitFill.style.height = `${pct}%`;
    circuitSpark.style.top = `${pct}%`;

    circuitStops.forEach((stop) => {
      const target = Number(stop.getAttribute("data-stop") || 0);
      stop.classList.toggle("is-energized", pct >= target - 1);
    });
  }

  window.addEventListener("scroll", updateScrollCircuit, { passive: true });
  window.addEventListener("resize", updateScrollCircuit, { passive: true });
  updateScrollCircuit();

  // Ativa brilho da logo mesmo se GSAP estiver offline
  if (typeof window.gsap === "undefined") {
    if (bulbStage) bulbStage.classList.add("is-lit");
    return;
  }

  const gsap = window.gsap;
  if (typeof window.ScrollTrigger !== "undefined") {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  // 1. Abertura energizada do Hero (funciona no desktop e no celular)
  try {
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    const paths = document.querySelectorAll(".hero-circuit-path");
    if (paths.length > 0) {
      paths.forEach((p) => {
        if (typeof p.getTotalLength === "function") {
          const len = p.getTotalLength();
          p.style.strokeDasharray = String(len);
          p.style.strokeDashoffset = String(len);
        }
      });

      heroTl.to(paths, {
        strokeDashoffset: 0,
        duration: prefersReduced ? 0.75 : 1.1,
        stagger: 0.06,
        ease: "power2.out",
        onComplete: () => {
          paths.forEach((p) => {
            p.style.strokeDasharray = "";
            p.style.strokeDashoffset = "";
          });
        },
      });
    }

    if (bulbStage) {
      heroTl.fromTo(
        bulbStage,
        {
          scale: prefersReduced ? 1 : 0.84,
          opacity: 0.4,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          clearProps: "transform,opacity",
          onComplete: () => bulbStage.classList.add("is-lit"),
        },
        "-=0.75"
      );
    }

    const words = document.querySelectorAll(".hero-title .word");
    if (words.length > 0) {
      heroTl.from(
        words,
        {
          y: prefersReduced ? 0 : isSmallScreen ? 14 : 26,
          opacity: 0,
          duration: 0.48,
          stagger: 0.06,
          clearProps: "transform,opacity",
        },
        "-=0.45"
      );
    }

    heroTl.from(
      ".hero-reveal",
      {
        y: prefersReduced ? 0 : 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        clearProps: "transform,opacity",
      },
      "-=0.35"
    );
  } catch (err) {
    if (bulbStage) bulbStage.classList.add("is-lit");
  }

  // 2. Rolagem com ScrollTrigger
  if (typeof window.ScrollTrigger === "undefined") return;

  try {
    const yOffset = prefersReduced ? 0 : isSmallScreen ? 16 : 26;

    // Cards de serviço com efeito escalonado
    const serviceCards = gsap.utils.toArray(".service-card");
    if (serviceCards.length > 0) {
      gsap.from(serviceCards, {
        y: yOffset,
        opacity: 0,
        duration: 0.55,
        stagger: isSmallScreen ? 0.07 : 0.11,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#servicos",
          start: "top 86%",
          once: true,
        },
      });
    }

    // Seções com fade + deslize curto
    gsap.utils.toArray(".reveal-section").forEach((el) => {
      gsap.from(el, {
        y: prefersReduced ? 0 : isSmallScreen ? 14 : 22,
        opacity: 0,
        duration: 0.55,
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
        y: yOffset,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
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
