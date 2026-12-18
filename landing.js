// ============================================================
// CONFIGURAÇÃO DE CHECKOUT (substitua pelos seus links reais)
// ============================================================
const CHECKOUT_LINKS = {
  basico: "",   // Ex: "https://pay.seucheckout.com/basico-9-90"
  upsell: "",   // Ex: "https://pay.seucheckout.com/completo-14-90"
  completo: ""  // Ex: "https://pay.seucheckout.com/completo-24-90"
};

// ============================================================
// 1. MARQUEE INTERATIVO DO SMARTPHONE (9 DEFEITOS VISUAIS)
// ============================================================
const PHONE_FAULTS = [
  {
    id: "imagem-escura",
    tag: "Backlight",
    title: "Diagnóstico: Imagem escura ou com pouco brilho",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#090d16"/><rect x="5" y="5" width="56" height="34" fill="#172033"/><circle cx="33" cy="22" r="9" fill="#1e293b"/><path d="M12 34 L25 22 L38 30 L54 16" stroke="#334155" stroke-width="2" fill="none"/></svg>`
  },
  {
    id: "nao-liga",
    tag: "Fonte / Standby",
    title: "Diagnóstico: TV não liga (LED piscando)",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#020617"/><circle cx="33" cy="38" r="2.8" fill="#ef4444"/><path d="M33 14v9M27 17a8 8 0 1 0 12 0" stroke="#475569" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
  },
  {
    id: "imagem-tremendo",
    tag: "T-Con / V-Con",
    title: "Diagnóstico: Imagem tremendo ou piscando",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#0f172a"/><rect x="4" y="6" width="58" height="6" fill="#3b82f6" opacity="0.7"/><rect x="8" y="15" width="54" height="5" fill="#60a5fa" opacity="0.5"/><rect x="2" y="24" width="58" height="6" fill="#2563eb" opacity="0.8"/><rect x="9" y="33" width="52" height="5" fill="#93c5fd" opacity="0.45"/></svg>`
  },
  {
    id: "tela-preta-som",
    tag: "Barras LED",
    title: "Diagnóstico: Tela preta com som normal",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#030712"/><path d="M20 22h5l6-5v10l-6-5h-5z" fill="#64748b"/><path d="M36 18c2 2 2 6 0 8M40 15c3.5 3.5 3.5 10.5 0 14" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
  },
  {
    id: "tela-branca",
    tag: "LVDS / Fusível",
    title: "Diagnóstico: Tela branca ou lavada",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#f8fafc"/><rect x="4" y="4" width="58" height="36" fill="#e2e8f0" opacity="0.65"/><line x1="10" y1="10" x2="56" y2="34" stroke="#cbd5e1" stroke-width="1.5"/></svg>`
  },
  {
    id: "sem-som",
    tag: "Áudio / Main",
    title: "Diagnóstico: TV com imagem normal mas sem som",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#1e293b"/><rect x="6" y="6" width="54" height="32" rx="2" fill="#0ea5e9" opacity="0.2"/><path d="M22 22h4l5-4v8l-5-4h-4z" fill="#f8fafc"/><line x1="36" y1="18" x2="44" y2="26" stroke="#ef4444" stroke-width="2.2"/><line x1="44" y1="18" x2="36" y2="26" stroke="#ef4444" stroke-width="2.2"/></svg>`
  },
  {
    id: "imagem-duplicada",
    tag: "Sinais CKV",
    title: "Diagnóstico: Imagem duplicada (Ghost)",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#0f172a"/><circle cx="29" cy="21" r="9" fill="#38bdf8" opacity="0.85"/><circle cx="35" cy="24" r="9" fill="#f43f5e" opacity="0.55"/></svg>`
  },
  {
    id: "linhas-na-tela",
    tag: "Display / COF",
    title: "Diagnóstico: Linhas verticais ou horizontais",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#0f172a"/><line x1="16" y1="0" x2="16" y2="44" stroke="#ef4444" stroke-width="2"/><line x1="19" y1="0" x2="19" y2="44" stroke="#22c55e" stroke-width="1.5"/><line x1="48" y1="0" x2="48" y2="44" stroke="#3b82f6" stroke-width="2.5"/><line x1="0" y1="29" x2="66" y2="29" stroke="#facc15" stroke-width="1.2"/></svg>`
  },
  {
    id: "reiniciando",
    tag: "Memória / Fonte",
    title: "Diagnóstico: TV liga e desliga sozinha",
    svg: `<svg viewBox="0 0 66 44" width="66" height="44"><rect width="66" height="44" fill="#020617"/><path d="M24 22a9 9 0 1 1 2.6 6.4" stroke="#f59e0b" stroke-width="2.4" fill="none" stroke-linecap="round"/><polyline points="20 26 24 22 28 25" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/></svg>`
  }
];

function renderPhoneMarquee() {
  const track = document.getElementById("phoneMarqueeTrack");
  if (!track) return;

  const cardsHtml = PHONE_FAULTS.map(
    (item) => `
      <a href="entregavel.html?defeito=${encodeURIComponent(item.id)}" class="phone-fault-card" title="Abrir ${item.title}">
        <div class="phone-fault-thumb">${item.svg}</div>
        <div class="phone-fault-info">
          <span class="phone-fault-tag">${item.tag}</span>
          <div class="phone-fault-title">${item.title}</div>
        </div>
      </a>
    `
  ).join("");

  // Duplicate for seamless vertical infinite scroll
  track.innerHTML = cardsHtml + cardsHtml;
}

// ============================================================
// 2. ABA DE DEPOIMENTOS ESTILO WHATSAPP
// ============================================================
function initWhatsAppTabs() {
  const tabs = document.querySelectorAll(".wa-tab-btn");
  const cards = document.querySelectorAll(".wa-phone-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-wa-tab");
      tabs.forEach((t) => {
        const active = t === btn;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      cards.forEach((card) => {
        const cats = (card.getAttribute("data-wa-cat") || "").split(" ");
        const shouldShow = target === "todos" || cats.includes(target);
        card.classList.toggle("hidden-tab", !shouldShow);
      });
    });
  });
}

// ============================================================
// 3. FAQ ACCORDION (11 PERGUNTAS)
// ============================================================
const FAQ_ITEMS = [
  {
    q: "O que é o aplicativo TV Display Pro?",
    a: "É um aplicativo web de consulta técnica que reúne mais de 150 defeitos de tela de Smart TVs, organizados por imagens, sintomas, possíveis causas, medições de bancada e orientações de diagnóstico passo a passo."
  },
  {
    q: "Preciso ter experiência avançada em eletrônica?",
    a: "O material apresenta os conteúdos de maneira visual e organizada, sendo útil tanto para estudantes e iniciantes quanto para profissionais experientes. Intervenções elétricas e reparos devem ser realizados com atenção às normas de segurança."
  },
  {
    q: "Serve para quais marcas de Smart TV?",
    a: "O aplicativo é organizado por sintomas e defeitos de imagem encontrados nas principais marcas do mercado (Samsung, LG, TCL, Philco, AOC, Philips, Sony, Semp e outras). A aplicação de cada diagnóstico considera o modelo e as características da placa."
  },
  {
    q: "Qual a diferença entre o Plano Básico e o Plano Completo?",
    a: "O Plano Básico (R$ 9,90) oferece acesso à versão essencial da biblioteca de diagnósticos. O Plano Completo (R$ 24,90 ou R$ 14,90 na oferta exclusiva de upgrade) disponibiliza os mais de 150 defeitos completos, atualizações gratuitas, garantia de 14 dias e os 3 bônus exclusivos."
  },
  {
    q: "Preciso instalar o aplicativo?",
    a: "Não. O TV Display Pro funciona diretamente pelo navegador do celular, tablet ou computador, sem ocupar espaço de armazenamento."
  },
  {
    q: "Quais são os três bônus exclusivos?",
    a: "Você recebe a Calculadora Interativa de Custos e Lucros, o Guia Visual de Identificação de Componentes de Smart TVs e a Lista Organizada de Fornecedores de Peças para TVs."
  },
  {
    q: "Como recebo o acesso após a compra?",
    a: "Após a confirmação do pagamento, você recebe imediatamente as informações e o link de acesso pelo WhatsApp e e-mail cadastrados."
  },
  {
    q: "Posso utilizar o aplicativo dentro da minha assistência técnica?",
    a: "Sim. Você poderá consultar o material pelo celular, tablet ou computador durante toda a sua rotina de bancada e orçamentos."
  },
  {
    q: "Vou precisar pagar mensalidade?",
    a: "Não. O pagamento é único, com acesso vitalício conforme o plano escolhido."
  },
  {
    q: "O aplicativo substitui uma formação em eletrônica?",
    a: "Não. Trata-se de uma ferramenta prática complementar de consulta técnica visual e apoio ao diagnóstico profissional na bancada."
  },
  {
    q: "Como funciona a garantia?",
    a: "Você pode solicitar o reembolso integral dentro do prazo de garantia informado no plano adquirido (7 dias no Básico ou 14 dias no Plano Completo)."
  }
];

function renderFaq() {
  const list = document.getElementById("faqList");
  if (!list) return;

  list.innerHTML = FAQ_ITEMS.map(
    (item, idx) => `
      <div class="faq-item" data-faq-index="${idx}">
        <button type="button" class="faq-question" aria-expanded="false">
          <span>${item.q}</span>
          <span class="faq-chevron" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </span>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">${item.a}</div>
        </div>
      </div>
    `
  ).join("");

  list.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".faq-item");
      const answer = parent.querySelector(".faq-answer");
      const isOpen = parent.classList.contains("open");

      list.querySelectorAll(".faq-item.open").forEach((openItem) => {
        if (openItem !== parent) {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          openItem.querySelector(".faq-answer").style.maxHeight = null;
        }
      });

      parent.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      answer.style.maxHeight = !isOpen ? `${answer.scrollHeight}px` : null;
    });
  });
}

// ============================================================
// 4. MODAIS: UPSELL (R$ 14,90), FOOTER E LIBERAÇÃO DE ACESSO
// ============================================================
const FOOTER_TEXTS = {
  termos: {
    title: "Termos de Uso",
    body: "O TV Display Pro é uma ferramenta digital complementar de consulta técnica destinada a apoiar a análise de sintomas e defeitos de imagem em Smart TVs. O acesso é pessoal e intransferível, sendo vedada a revenda ou distribuição sem autorização."
  },
  privacidade: {
    title: "Política de Privacidade",
    body: "Os dados informados no momento da compra (nome, e-mail e WhatsApp) são utilizados exclusivamente para envio imediato dos links de acesso ao aplicativo e suporte ao cliente, em conformidade com a LGPD."
  },
  suporte: {
    title: "Suporte ao Cliente",
    body: "Precisa de ajuda com o seu acesso ou garantia? Entre em contato respondendo ao e-mail ou à mensagem de WhatsApp recebida após a confirmação do pedido e nossa equipe responderá em horário comercial."
  }
};

function initModals() {
  const upsellModal = document.getElementById("upsellModal");
  const infoModal = document.getElementById("infoModal");
  const infoTitle = document.getElementById("infoModalTitle");
  const infoBody = document.getElementById("infoModalBody");
  const infoActionArea = document.getElementById("infoModalActionArea");

  const openModal = (el) => {
    if (!el) return;
    el.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeModal = (el) => {
    if (!el) return;
    el.classList.remove("active");
    document.body.style.overflow = "";
  };

  // Plano Básico (R$ 9,90) abre o Pop-up de Upgrade (R$ 14,90)
  document.getElementById("btnPlanoBasico")?.addEventListener("click", () => {
    openModal(upsellModal);
  });

  document.getElementById("closeUpsellModal")?.addEventListener("click", () => {
    closeModal(upsellModal);
  });

  upsellModal?.addEventListener("click", (e) => {
    if (e.target === upsellModal) closeModal(upsellModal);
  });

  function handleCheckout(planKey, planLabel, priceLabel) {
    const externalUrl = CHECKOUT_LINKS[planKey];
    if (externalUrl) {
      window.location.href = externalUrl;
      return;
    }

    closeModal(upsellModal);
    infoTitle.textContent = `Pedido Selecionado: ${planLabel}`;
    infoBody.innerHTML = `
      <p style="margin-bottom:10px;">
        Você selecionou o <strong>${planLabel}</strong> no valor único de <strong style="color:#16a34a;">${priceLabel}</strong>.
      </p>
      <p style="font-size:0.86rem;color:#64748b;">
        Em produção, este botão redireciona para o seu gateway de pagamento (PIX/Cartão). Como estamos em ambiente de demonstração local, você já pode acessar o entregável completo agora mesmo:
      </p>
    `;
    infoActionArea.innerHTML = `
      <a href="entregavel.html?plano=${encodeURIComponent(planKey)}" class="cta-button-primary full-width" style="margin-bottom:10px;">
        ACESSAR ENTREGÁVEL AGORA →
      </a>
      <button type="button" class="upsell-decline" id="closeCheckoutPreview">Fechar</button>
    `;
    openModal(infoModal);
    document.getElementById("closeCheckoutPreview")?.addEventListener("click", () => closeModal(infoModal));
  }

  // Botão Aceitar Upsell (R$ 14,90)
  document.getElementById("btnUpsellAccept")?.addEventListener("click", () => {
    handleCheckout("upsell", "Plano Completo (Oferta de Upgrade)", "R$ 14,90");
  });

  // Botão Recusar Upsell (Continuar com Básico R$ 9,90)
  document.getElementById("btnUpsellDecline")?.addEventListener("click", () => {
    handleCheckout("basico", "Plano Básico", "R$ 9,90");
  });

  // Botão Plano Completo Direto (R$ 24,90)
  document.getElementById("btnPlanoCompleto")?.addEventListener("click", () => {
    handleCheckout("completo", "Plano Completo + 3 Bônus", "R$ 24,90");
  });

  // Botões do Footer
  document.querySelectorAll("[data-info-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-info-modal");
      const content = FOOTER_TEXTS[key];
      if (!content) return;

      infoTitle.textContent = content.title;
      infoBody.textContent = content.body;
      infoActionArea.innerHTML = `<button type="button" class="cta-button-basic" id="infoModalOkBtnDynamic">Entendi</button>`;
      openModal(infoModal);
      document.getElementById("infoModalOkBtnDynamic")?.addEventListener("click", () => closeModal(infoModal));
    });
  });

  document.getElementById("closeInfoModal")?.addEventListener("click", () => closeModal(infoModal));
  infoModal?.addEventListener("click", (e) => {
    if (e.target === infoModal) closeModal(infoModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(upsellModal);
      closeModal(infoModal);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderPhoneMarquee();
  initWhatsAppTabs();
  renderFaq();
  initModals();
});
