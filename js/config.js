/**
 * INFRATEC — Configuração central da empresa
 * Edite este arquivo para atualizar contatos, textos, horários e galeria.
 * Campos marcados com [PREENCHER] aguardam dados reais da empresa.
 */
window.INFRATEC_CONFIG = {
  empresa: {
    nome: "INFRATEC",
    subtitulo: "Manutenção Elétrica Especializada",
    cidade: "Medianeira",
    estado: "PR",
    cidadeEstado: "Medianeira - PR",
    cep: "85884-000",
    endereco: "Av. Veranópolis, 2400 - Nazaré, Medianeira - PR, 85884-000",
    horarios: [
      { dias: "Segunda a sexta-feira", horario: "07:00 às 18:00" },
      { dias: "Sábado", horario: "07:00 às 12:00" },
      { dias: "Domingo", horario: "07:00 às 18:00" },
    ],
    horariosObservacao: "Em feriados os horários podem variar.",
    seloAtendimento: "Atendimento residencial e empresarial",
    seloAltura: "Equipe especializada em trabalhos em altura!",
    mensagemPrincipal: "Conforto, segurança e eficiência em um só lugar!",
    textoApoio:
      "Soluções completas para sua casa ou empresa. Trabalhamos com qualidade, responsabilidade e preços acessíveis.",
    avisoFotosWhatsapp:
      "Depois de enviar, anexe fotos do local ou do equipamento na conversa do WhatsApp.",
  },

  contato: {
    whatsappNumero: "5545991092400",
    whatsappExibicao: "(45) 9 9109-2400",
    whatsappBaseUrl: "https://wa.me/5545991092400",
    instagramUrl: "https://www.instagram.com/infratec4/",
    instagramHandle: "@infratec4",
    googleAvaliacaoUrl: "https://maps.app.goo.gl/kFp1nG2HhDHgRrx37",
    googleMapsBuscaUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.+Veran%C3%B3polis,+2400+-+Nazar%C3%A9,+Medianeira+-+PR,+85884-000",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Av.+Veran%C3%B3polis,+2400+-+Nazar%C3%A9,+Medianeira+-+PR,+85884-000&output=embed",
  },

  mensagensWhatsapp: {
    padrao:
      "Olá, INFRATEC! Vim pelo site e gostaria de solicitar um orçamento.",
    vendaAr:
      "Olá, INFRATEC! Vim pelo site e gostaria de consultar os modelos de ar-condicionado disponíveis (novos e usados).",
  },

  regiaoAtendimento: {
    cidadePadrao: "Medianeira",
    opcaoRegiao: "Região de Medianeira e arredores",
  },

  avaliacoes: [
    {
      autor: "Franciele Nering",
      nota: 5,
      texto:
        "A Infratec é a sua melhor opção para uma ótima execução de projetos elétricos, conta com profissionais altamente preparados para atender você e sua Empresa.",
      url: "https://maps.app.goo.gl/gU6ngfyUEsWUte2N8",
    },
    {
      autor: "Daniela Zanesco",
      nota: 5,
      texto:
        "Profissionais capacitados. Valor justo para o serviço. Atendimento agilizado.",
      url: "https://maps.app.goo.gl/EuiJktMnhrnUVvhf7",
    },
    {
      autor: "Cristi Cristi",
      nota: 5,
      texto: "Excelente",
      url: "https://maps.app.goo.gl/cPjEQi1XekDWdWFw7",
    },
  ],

  galeria: [
    {
      id: "equipe",
      titulo: "Equipe e sede da INFRATEC em Medianeira-PR",
      categoria: "equipe",
      categoriaLabel: "Equipe e Sede",
      src: "imagens-infratec/otimizadas/equipe.jpg",
      fallback: "imagens-infratec/equipe.jpg",
      alt: "Fachada da INFRATEC em Medianeira-PR com a equipe de técnicos uniformizados em frente à empresa",
    },
    {
      id: "ar-residencial",
      titulo: "Instalação de ar-condicionado split residencial",
      categoria: "ar-condicionado",
      categoriaLabel: "Ar-condicionado",
      src: "imagens-infratec/otimizadas/ar-residencial.jpg",
      fallback: "imagens-infratec/ar-residencial.jpg",
      alt: "Técnico instalando ar-condicionado split em sala residencial moderna",
    },
    {
      id: "ar-comercial",
      titulo: "Manutenção de climatização comercial",
      categoria: "ar-condicionado",
      categoriaLabel: "Ar-condicionado",
      src: "imagens-infratec/otimizadas/ar-comercial.jpg",
      fallback: "imagens-infratec/ar-comercial.jpg",
      alt: "Técnico realizando manutenção em ar-condicionado de teto em ambiente comercial",
    },
    {
      id: "ar-industrial",
      titulo: "Climatização industrial com EPI completo",
      categoria: "ar-condicionado",
      categoriaLabel: "Ar-condicionado",
      src: "imagens-infratec/otimizadas/ar-industrial.jpg",
      fallback: "imagens-infratec/ar-industrial.jpg",
      alt: "Técnico com capacete e EPI revisando unidades de climatização industrial",
    },
    {
      id: "cameras",
      titulo: "Instalação de câmeras de segurança CFTV",
      categoria: "seguranca",
      categoriaLabel: "Câmeras e Alarmes",
      src: "imagens-infratec/otimizadas/cameras.jpg",
      fallback: "imagens-infratec/cameras.jpg",
      alt: "Técnico instalando câmera de segurança no beiral de uma residência",
    },
    {
      id: "alarme",
      titulo: "Configuração de central de alarme e sensores",
      categoria: "seguranca",
      categoriaLabel: "Câmeras e Alarmes",
      src: "imagens-infratec/otimizadas/alarme.jpg",
      fallback: "imagens-infratec/alarme.jpg",
      alt: "Técnico configurando central de alarme e sensores em ambiente residencial",
    },
    {
      id: "eletrica-residencial",
      titulo: "Montagem e organização de quadro residencial",
      categoria: "eletrica",
      categoriaLabel: "Elétrica",
      src: "imagens-infratec/otimizadas/eletrica-residencial.jpg",
      fallback: "imagens-infratec/eletrica-residencial.jpg",
      alt: "Eletricista organizando quadro de disjuntores residencial com fiação etiquetada",
    },
    {
      id: "eletrica-comercial",
      titulo: "Diagnóstico elétrico comercial com multímetro",
      categoria: "eletrica",
      categoriaLabel: "Elétrica",
      src: "imagens-infratec/otimizadas/eletrica-comercial.jpg",
      fallback: "imagens-infratec/eletrica-comercial.jpg",
      alt: "Eletricista medindo quadro elétrico comercial com multímetro",
    },
    {
      id: "venda-ar",
      titulo: "Venda de ar-condicionado novo e usado com garantia",
      categoria: "venda",
      categoriaLabel: "Venda de Ar",
      src: "imagens-infratec/otimizadas/venda-ar.jpg",
      fallback: "imagens-infratec/venda-ar.jpg",
      alt: "Aparelhos de ar-condicionado split brancos expostos em ambiente organizado",
    },
  ],
};

/**
 * Helper global para montar link wa.me seguro e bem codificado.
 */
window.buildWhatsAppUrl = function buildWhatsAppUrl(message) {
  const base = window.INFRATEC_CONFIG.contato.whatsappBaseUrl;
  const text = (message || window.INFRATEC_CONFIG.mensagensWhatsapp.padrao).trim();
  return `${base}?text=${encodeURIComponent(text)}`;
};
