/**
 * INFRATEC — Formulário de Orçamento em 5 Etapas
 * Validações completas, múltiplos serviços simultâneos, preservação de estado ao voltar,
 * destaque URGENTE para emergência elétrica e geração de link wa.me bem codificado.
 */
(function initQuoteForm() {
  const SERVICE_CATALOG = {
    "ar-condicionado": {
      id: "ar-condicionado",
      label: "Ar-condicionado",
      emoji: "❄️",
      fields: [
        {
          key: "tipo",
          label: "Qual serviço de ar-condicionado você precisa?",
          type: "single",
          required: true,
          options: ["Instalação", "Manutenção", "Limpeza", "Conserto", "Não sei"],
        },
        {
          key: "quantidade",
          label: "Quantidade de aparelhos",
          type: "single",
          required: true,
          options: ["1 aparelho", "2 aparelhos", "3 aparelhos", "4 ou mais", "Não sei"],
        },
        {
          key: "btus",
          label: "Potência em BTUs",
          type: "single",
          required: true,
          options: [
            "9.000 BTUs",
            "12.000 BTUs",
            "18.000 BTUs",
            "24.000 BTUs",
            "30.000+ BTUs",
            "Não sei",
          ],
        },
        {
          key: "ambiente",
          label: "Tipo de ambiente",
          type: "single",
          required: true,
          options: ["Residencial", "Comercial", "Industrial", "Não sei"],
        },
        {
          key: "equipamento",
          label: "Sobre o aparelho",
          type: "single",
          required: true,
          options: ["Já tenho o aparelho", "Vou comprar", "Não sei"],
        },
      ],
    },

    "cameras-alarmes": {
      id: "cameras-alarmes",
      label: "Câmeras e alarmes",
      emoji: "📹",
      fields: [
        {
          key: "sistema",
          label: "O que você deseja instalar ou revisar?",
          type: "single",
          required: true,
          options: ["Câmeras", "Alarme", "Os dois", "Não sei"],
        },
        {
          key: "qtdCameras",
          label: "Quantidade aproximada de câmeras",
          type: "single",
          required: true,
          skipWhen: (answers) => answers.sistema === "Alarme",
          options: ["1 a 2 câmeras", "3 a 4 câmeras", "5 a 8 câmeras", "Mais de 8", "Não sei"],
        },
        {
          key: "area",
          label: "Área de instalação",
          type: "single",
          required: true,
          options: ["Interna", "Externa", "Ambas", "Não sei"],
        },
        {
          key: "celular",
          label: "Precisa acompanhar pelo celular?",
          type: "single",
          required: true,
          options: ["Sim", "Não", "Não sei"],
        },
        {
          key: "equipamento",
          label: "Sobre os equipamentos",
          type: "single",
          required: true,
          options: ["Já tenho equipamento", "Preciso comprar", "Não sei"],
        },
      ],
    },

    "manutencao-eletrica": {
      id: "manutencao-eletrica",
      label: "Manutenção elétrica",
      emoji: "⚡",
      fields: [
        {
          key: "tipos",
          label: "Qual tipo de serviço elétrico? (pode marcar mais de um)",
          type: "multi",
          required: true,
          options: [
            "Tomadas",
            "Disjuntores",
            "Quadro de energia",
            "Fiação",
            "Iluminação",
            "Outro",
            "Não sei",
          ],
        },
        {
          key: "ambiente",
          label: "Tipo de imóvel",
          type: "single",
          required: true,
          options: ["Residencial", "Comercial", "Não sei"],
        },
        {
          key: "urgencia",
          label: "Qual a urgência?",
          type: "single",
          required: true,
          options: ["Emergência", "Esta semana", "Sem pressa", "Não sei"],
        },
      ],
    },

    "comprar-ar": {
      id: "comprar-ar",
      label: "Comprar ar-condicionado",
      emoji: "🛒",
      fields: [
        {
          key: "condicao",
          label: "Preferência de aparelho",
          type: "single",
          required: true,
          options: ["Novo", "Usado", "Tanto faz", "Não sei"],
        },
        {
          key: "capacidade",
          label: "BTUs ou tamanho aproximado do ambiente",
          type: "single",
          required: true,
          options: [
            "9.000 BTUs (até 12 m²)",
            "12.000 BTUs (até 20 m²)",
            "18.000 BTUs (até 30 m²)",
            "24.000+ BTUs (acima de 30 m²)",
            "Não sei",
          ],
        },
        {
          key: "instalacao",
          label: "Deseja instalação junto?",
          type: "single",
          required: true,
          options: ["Sim, quero com instalação", "Não, só o aparelho", "Não sei"],
        },
      ],
    },
  };

  const STEP_TITLES = [
    "Etapa 1 de 5 — Serviço",
    "Etapa 2 de 5 — Detalhes",
    "Etapa 3 de 5 — Local",
    "Etapa 4 de 5 — Contato",
    "Etapa 5 de 5 — Resumo",
  ];

  const state = {
    currentStep: 1,
    services: [],
    details: {
      "ar-condicionado": {},
      "cameras-alarmes": {},
      "manutencao-eletrica": { tipos: [] },
      "comprar-ar": {},
    },
    location: {
      usarRegiao: false,
      cidade: window.INFRATEC_CONFIG
        ? window.INFRATEC_CONFIG.regiaoAtendimento.cidadePadrao
        : "Medianeira",
      bairro: "",
    },
    contact: {
      nome: "",
      observacao: "",
    },
  };

  const formRoot = document.getElementById("quote-form");
  if (!formRoot) return;

  const progressFill = document.getElementById("quote-progress-fill");
  const progressBar = document.getElementById("quote-progressbar");
  const stepLabelEl = document.getElementById("quote-step-label");
  const stepPercentEl = document.getElementById("quote-step-percent");
  const errorEl = document.getElementById("quote-error");
  const dynamicContainer = document.getElementById("dynamic-step-fields");
  const summaryContainer = document.getElementById("quote-summary");
  const btnPrev = document.getElementById("quote-prev");
  const btnNext = document.getElementById("quote-next");
  const btnSend = document.getElementById("quote-send");
  const btnCopy = document.getElementById("quote-copy");

  const inputCidade = document.getElementById("input-cidade");
  const inputBairro = document.getElementById("input-bairro");
  const checkRegiao = document.getElementById("check-regiao");
  const bairroRequiredMark = document.getElementById("bairro-required-mark");
  const inputNome = document.getElementById("input-nome");
  const inputObs = document.getElementById("input-observacao");

  if (inputCidade) {
    inputCidade.value = state.location.cidade;
  }

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
    errorEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function clearError() {
    if (!errorEl) return;
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function isElectricalEmergency() {
    return (
      state.services.includes("manutencao-eletrica") &&
      state.details["manutencao-eletrica"].urgencia === "Emergência"
    );
  }

  function syncServiceCardsUI() {
    formRoot.querySelectorAll("[data-service-option]").forEach((btn) => {
      const id = btn.getAttribute("data-service-option");
      const selected = state.services.includes(id);
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
  }

  function toggleService(serviceId) {
    if (!SERVICE_CATALOG[serviceId]) return;
    const idx = state.services.indexOf(serviceId);
    if (idx === -1) {
      state.services.push(serviceId);
    } else {
      state.services.splice(idx, 1);
    }
    syncServiceCardsUI();
    clearError();
  }

  function renderStep2() {
    if (!dynamicContainer) return;
    dynamicContainer.innerHTML = "";

    state.services.forEach((serviceId) => {
      const def = SERVICE_CATALOG[serviceId];
      if (!def) return;
      const answers = state.details[serviceId] || {};

      const group = document.createElement("div");
      group.className = "dynamic-service-group";
      group.dataset.serviceGroup = serviceId;

      const heading = document.createElement("h4");
      heading.textContent = def.label;
      group.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "field-grid";

      def.fields.forEach((field) => {
        if (typeof field.skipWhen === "function" && field.skipWhen(answers)) {
          return;
        }

        const block = document.createElement("div");
        block.className = "field-block";

        const label = document.createElement("span");
        label.className = "field-label";
        label.innerHTML = `${field.label} ${
          field.required ? '<span class="field-required" aria-hidden="true">*</span>' : ""
        }`;
        block.appendChild(label);

        const chips = document.createElement("div");
        chips.className = "chip-group";
        chips.setAttribute("role", "group");
        chips.setAttribute("aria-label", field.label);

        field.options.forEach((opt) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "chip-btn";
          if (serviceId === "manutencao-eletrica" && field.key === "urgencia" && opt === "Emergência") {
            chip.classList.add("chip-btn--urgent");
          }
          chip.textContent = opt;
          chip.dataset.service = serviceId;
          chip.dataset.field = field.key;
          chip.dataset.value = opt;

          const isSelected =
            field.type === "multi"
              ? Array.isArray(answers[field.key]) && answers[field.key].includes(opt)
              : answers[field.key] === opt;

          chip.classList.toggle("is-selected", isSelected);
          chip.setAttribute("aria-pressed", String(isSelected));

          chip.addEventListener("click", () => {
            clearError();
            if (field.type === "multi") {
              if (!Array.isArray(state.details[serviceId][field.key])) {
                state.details[serviceId][field.key] = [];
              }
              const list = state.details[serviceId][field.key];
              const pos = list.indexOf(opt);
              if (pos === -1) {
                if (opt === "Não sei") {
                  state.details[serviceId][field.key] = ["Não sei"];
                } else {
                  const cleaned = list.filter((item) => item !== "Não sei");
                  cleaned.push(opt);
                  state.details[serviceId][field.key] = cleaned;
                }
              } else {
                list.splice(pos, 1);
              }
            } else {
              state.details[serviceId][field.key] = opt;
              if (serviceId === "cameras-alarmes" && field.key === "sistema" && opt === "Alarme") {
                delete state.details[serviceId].qtdCameras;
              }
            }
            renderStep2();
          });

          chips.appendChild(chip);
        });

        block.appendChild(chips);

        if (
          serviceId === "manutencao-eletrica" &&
          field.key === "urgencia" &&
          answers.urgencia === "Emergência"
        ) {
          const alert = document.createElement("div");
          alert.className = "urgent-alert";
          alert.setAttribute("role", "status");
          alert.textContent =
            "Atenção: sua solicitação será enviada com destaque URGENTE no WhatsApp para priorizar o atendimento.";
          block.appendChild(alert);
        }

        grid.appendChild(block);
      });

      group.appendChild(grid);
      dynamicContainer.appendChild(group);
    });
  }

  function buildWhatsAppMessage() {
    const lines = [];
    const urgent = isElectricalEmergency();

    if (urgent) {
      lines.push("URGENTE - EMERGÊNCIA ELÉTRICA");
      lines.push("==============================");
      lines.push("");
    }

    lines.push("Olá, INFRATEC! Gostaria de solicitar um orçamento pelo site.");
    lines.push("");

    const serviceNames = state.services
      .map((id) => SERVICE_CATALOG[id] && SERVICE_CATALOG[id].label)
      .filter(Boolean);

    if (serviceNames.length > 0) {
      lines.push(`Serviços selecionados: ${serviceNames.join(", ")}`);
    }

    state.services.forEach((serviceId) => {
      const def = SERVICE_CATALOG[serviceId];
      if (!def) return;
      const answers = state.details[serviceId] || {};
      const detailLines = [];

      def.fields.forEach((field) => {
        if (typeof field.skipWhen === "function" && field.skipWhen(answers)) {
          return;
        }
        const val = answers[field.key];
        const cleanLabel = field.label.replace(" (pode marcar mais de um)", "");
        if (Array.isArray(val) && val.length > 0) {
          detailLines.push(`- ${cleanLabel}: ${val.join(", ")}`);
        } else if (typeof val === "string" && val.trim() !== "") {
          const formatted =
            serviceId === "manutencao-eletrica" && field.key === "urgencia" && val === "Emergência"
              ? "URGENTE (Emergência)"
              : val;
          detailLines.push(`- ${cleanLabel}: ${formatted}`);
        }
      });

      if (detailLines.length > 0) {
        lines.push("");
        lines.push(`${def.label.toUpperCase()}`);
        detailLines.forEach((dl) => lines.push(dl));
      }
    });

    lines.push("");
    lines.push("LOCAL DO ATENDIMENTO");
    if (state.location.usarRegiao) {
      lines.push(`- Região: ${window.INFRATEC_CONFIG.regiaoAtendimento.opcaoRegiao}`);
      if (state.location.cidade.trim()) {
        lines.push(`- Cidade: ${state.location.cidade.trim()}`);
      }
      if (state.location.bairro.trim()) {
        lines.push(`- Bairro: ${state.location.bairro.trim()}`);
      }
    } else {
      if (state.location.bairro.trim()) {
        lines.push(`- Bairro: ${state.location.bairro.trim()}`);
      }
      if (state.location.cidade.trim()) {
        lines.push(`- Cidade: ${state.location.cidade.trim()}`);
      }
    }

    lines.push("");
    lines.push("CONTATO");
    if (state.contact.nome.trim()) {
      lines.push(`- Nome: ${state.contact.nome.trim()}`);
    }
    if (state.contact.observacao.trim()) {
      lines.push(`- Observação: ${state.contact.observacao.trim()}`);
    }

    lines.push("");
    lines.push("Vou enviar fotos do local/equipamento aqui na conversa, se necessário.");

    return lines.join("\n");
  }

  function renderStep5Summary() {
    if (!summaryContainer) return;
    summaryContainer.innerHTML = "";

    if (isElectricalEmergency()) {
      const urgentBanner = document.createElement("div");
      urgentBanner.className = "summary-urgent-banner";
      urgentBanner.textContent = "URGENTE — Emergência elétrica destacada na mensagem";
      summaryContainer.appendChild(urgentBanner);
    }

    state.services.forEach((serviceId) => {
      const def = SERVICE_CATALOG[serviceId];
      if (!def) return;
      const answers = state.details[serviceId] || {};

      const sec = document.createElement("div");
      sec.className = "summary-section";

      const h4 = document.createElement("h4");
      h4.textContent = def.label;
      sec.appendChild(h4);

      const ul = document.createElement("ul");
      ul.className = "summary-list";

      def.fields.forEach((field) => {
        if (typeof field.skipWhen === "function" && field.skipWhen(answers)) return;
        const val = answers[field.key];
        const textVal = Array.isArray(val) ? val.join(", ") : val;
        if (!textVal || !String(textVal).trim()) return;

        const li = document.createElement("li");
        const cleanLabel = field.label.replace(" (pode marcar mais de um)", "");
        li.innerHTML = `<strong>${cleanLabel}:</strong> `;
        li.appendChild(document.createTextNode(textVal));
        ul.appendChild(li);
      });

      sec.appendChild(ul);
      summaryContainer.appendChild(sec);
    });

    // Local
    const locSec = document.createElement("div");
    locSec.className = "summary-section";
    locSec.innerHTML = "<h4>Local do atendimento</h4>";
    const locUl = document.createElement("ul");
    locUl.className = "summary-list";

    if (state.location.usarRegiao) {
      const li = document.createElement("li");
      li.innerHTML = "<strong>Área:</strong> ";
      li.appendChild(document.createTextNode(window.INFRATEC_CONFIG.regiaoAtendimento.opcaoRegiao));
      locUl.appendChild(li);
    }
    if (state.location.bairro.trim()) {
      const li = document.createElement("li");
      li.innerHTML = "<strong>Bairro:</strong> ";
      li.appendChild(document.createTextNode(state.location.bairro.trim()));
      locUl.appendChild(li);
    }
    if (state.location.cidade.trim()) {
      const li = document.createElement("li");
      li.innerHTML = "<strong>Cidade:</strong> ";
      li.appendChild(document.createTextNode(state.location.cidade.trim()));
      locUl.appendChild(li);
    }
    locSec.appendChild(locUl);
    summaryContainer.appendChild(locSec);

    // Contato
    const contactSec = document.createElement("div");
    contactSec.className = "summary-section";
    contactSec.innerHTML = "<h4>Contato</h4>";
    const contactUl = document.createElement("ul");
    contactUl.className = "summary-list";

    const nameLi = document.createElement("li");
    nameLi.innerHTML = "<strong>Nome:</strong> ";
    nameLi.appendChild(document.createTextNode(state.contact.nome.trim()));
    contactUl.appendChild(nameLi);

    if (state.contact.observacao.trim()) {
      const obsLi = document.createElement("li");
      obsLi.innerHTML = "<strong>Observação:</strong> ";
      obsLi.appendChild(document.createTextNode(state.contact.observacao.trim()));
      contactUl.appendChild(obsLi);
    }
    contactSec.appendChild(contactUl);
    summaryContainer.appendChild(contactSec);

    // Atualiza link real do botão WhatsApp
    const msg = buildWhatsAppMessage();
    const url = window.buildWhatsAppUrl(msg);
    if (btnSend) {
      btnSend.setAttribute("href", url);
    }
  }

  function validateStep(step) {
    clearError();

    if (step === 1) {
      if (state.services.length === 0) {
        showError("Selecione pelo menos um serviço para continuar.");
        return false;
      }
      return true;
    }

    if (step === 2) {
      for (const serviceId of state.services) {
        const def = SERVICE_CATALOG[serviceId];
        const answers = state.details[serviceId] || {};
        for (const field of def.fields) {
          if (typeof field.skipWhen === "function" && field.skipWhen(answers)) {
            continue;
          }
          if (!field.required) continue;
          const val = answers[field.key];
          const missing =
            field.type === "multi"
              ? !Array.isArray(val) || val.length === 0
              : !val || String(val).trim() === "";
          if (missing) {
            showError(
              `Em "${def.label}", responda: ${field.label.replace(
                " (pode marcar mais de um)",
                ""
              )} (você pode escolher "Não sei").`
            );
            return false;
          }
        }
      }
      return true;
    }

    if (step === 3) {
      state.location.usarRegiao = Boolean(checkRegiao && checkRegiao.checked);
      state.location.cidade = inputCidade ? inputCidade.value.trim() : "";
      state.location.bairro = inputBairro ? inputBairro.value.trim() : "";

      if (!state.location.usarRegiao) {
        if (!state.location.cidade) {
          showError("Informe a cidade ou marque a opção Região de Medianeira e arredores.");
          if (inputCidade) inputCidade.focus();
          return false;
        }
        if (!state.location.bairro) {
          showError("Informe o bairro para continuarmos (ou marque Região de Medianeira e arredores).");
          if (inputBairro) inputBairro.focus();
          return false;
        }
      }
      return true;
    }

    if (step === 4) {
      state.contact.nome = inputNome ? inputNome.value.trim() : "";
      state.contact.observacao = inputObs ? inputObs.value.trim() : "";

      if (state.contact.nome.length < 2) {
        showError("Informe seu nome para preparar o resumo do orçamento.");
        if (inputNome) inputNome.focus();
        return false;
      }
      return true;
    }

    return true;
  }

  function goToStep(stepNumber) {
    state.currentStep = Math.max(1, Math.min(5, stepNumber));
    clearError();

    if (state.currentStep === 2) {
      renderStep2();
    } else if (state.currentStep === 5) {
      renderStep5Summary();
    }

    formRoot.querySelectorAll(".form-step").forEach((el) => {
      const s = Number(el.getAttribute("data-step"));
      el.classList.toggle("is-active", s === state.currentStep);
    });

    const pct = state.currentStep * 20;
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(pct));
    if (stepLabelEl) stepLabelEl.textContent = STEP_TITLES[state.currentStep - 1];
    if (stepPercentEl) stepPercentEl.textContent = `${pct}%`;

    formRoot.querySelectorAll(".progress-dot").forEach((dot) => {
      const s = Number(dot.getAttribute("data-step-dot"));
      dot.classList.toggle("is-active", s === state.currentStep);
      dot.classList.toggle("is-done", s < state.currentStep);
    });

    if (btnPrev) btnPrev.hidden = state.currentStep === 1;
    if (btnNext) btnNext.hidden = state.currentStep === 5;
    if (btnSend) btnSend.hidden = state.currentStep !== 5;
    if (btnCopy) btnCopy.hidden = state.currentStep !== 5;
  }

  // Bindings Etapa 1
  formRoot.querySelectorAll("[data-service-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleService(btn.getAttribute("data-service-option"));
    });
  });

  // Bindings Etapa 3
  if (checkRegiao) {
    checkRegiao.addEventListener("change", () => {
      state.location.usarRegiao = checkRegiao.checked;
      if (bairroRequiredMark) {
        bairroRequiredMark.hidden = checkRegiao.checked;
      }
      clearError();
    });
  }
  if (inputCidade) {
    inputCidade.addEventListener("input", () => {
      state.location.cidade = inputCidade.value;
    });
  }
  if (inputBairro) {
    inputBairro.addEventListener("input", () => {
      state.location.bairro = inputBairro.value;
    });
  }

  // Bindings Etapa 4
  if (inputNome) {
    inputNome.addEventListener("input", () => {
      state.contact.nome = inputNome.value;
    });
  }
  if (inputObs) {
    inputObs.addEventListener("input", () => {
      state.contact.observacao = inputObs.value;
    });
  }

  // Navegação
  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (validateStep(state.currentStep)) {
        goToStep(state.currentStep + 1);
      }
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      goToStep(state.currentStep - 1);
    });
  }

  if (btnCopy) {
    btnCopy.addEventListener("click", () => {
      const text = buildWhatsAppMessage();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          const prevText = btnCopy.textContent;
          btnCopy.textContent = "Mensagem copiada!";
          setTimeout(() => {
            btnCopy.textContent = prevText;
          }, 2200);
        });
      }
    });
  }

  // Botões nos cards de serviço pré-selecionam o serviço e rolam para o orçamento
  document.querySelectorAll("[data-preselect-service]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const serviceId = trigger.getAttribute("data-preselect-service");
      if (serviceId && !state.services.includes(serviceId)) {
        state.services.push(serviceId);
        syncServiceCardsUI();
      }
      if (state.currentStep !== 1) {
        goToStep(1);
      }
    });
  });

  // Inicializa Etapa 1
  goToStep(1);

  // API pública para auditoria e testes automatizados
  window.INFRATEC_FORM = {
    getState: () => JSON.parse(JSON.stringify(state)),
    buildWhatsAppMessage,
    buildWhatsAppUrl: () => window.buildWhatsAppUrl(buildWhatsAppMessage()),
    goToStep,
    toggleService,
    validateStep,
  };
})();
