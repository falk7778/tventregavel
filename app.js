// ============================================================
// 1. BANCO DE DIAGNÓSTICOS VISUAIS (30 FICHAS = 150+ SINTOMAS)
// ============================================================
const FAULTS_DATA = [
  {
    id: "tela-preta-som",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["samsung", "lg", "tcl", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Tela Preta com Som Normal (Sem Imagem)",
    shortDesc: "TV liga, sai áudio dos canais/apps normalmente, mas a tela fica totalmente apagada. (14 variações)",
    brands: "Samsung UN/TU/AU, LG UJ/UM/UP, TCL S615/P615, Philco PTV",
    suspected: "Barras de LED / Driver LED",
    tools: "Lanterna, Multímetro, Testador de LEDs",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#030712"/><rect x="10" y="10" width="220" height="120" rx="4" fill="#0b1120" stroke="#1e293b"/><path d="M84 70h16l18-16v32l-18-16H84z" fill="#64748b"/><path d="M132 56c8 8 8 20 0 28M144 48c13 13 13 31 0 44" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/><text x="120" y="118" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">SOM NORMAL • BACKLIGHT APAGADO</text></svg>`,
    causes: [
      { name: "Barras de LED queimadas / LED aberto em série", pct: 76 },
      { name: "Circuito Driver LED na placa fonte / principal", pct: 18 },
      { name: "Cabo ou conector do backlight oxidado", pct: 6 }
    ],
    voltages: [
      { name: "VLED+ (Saída Driver)", val: "60V a 180V DC" },
      { name: "PS-ON / BL-ON", val: "3.0V a 3.3V" },
      { name: "PWM / Dimming", val: "1.5V a 3.3V" }
    ],
    steps: [
      "Encoste uma lanterna forte na tela em ambiente escuro: se enxergar o menu ou imagem fraca no fundo, o display e a T-Con estão ok.",
      "Meça a tensão no conector dos LEDs ao ligar: se subir para 120V-200V e cair para 0V, o driver entrou em proteção por LED aberto.",
      "Use um testador de barras de LED diretamente no conector sem desmontar a tela para confirmar cada ramo.",
      "Substitua o kit completo de barras de LED em alumínio e reduza a corrente de backlight."
    ],
    tip: "Em Samsung série NU/RU/TU/AU sem placa T-Con dedicada, confira também se o acrílico difusor trincou por superaquecimento antes de fechar o orçamento."
  },
  {
    id: "imagem-escura",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["samsung", "lg", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Escura, Sombreada ou Metade Apagada",
    shortDesc: "Metade da tela ou faixa inferior fica escura/sombreada enquanto a outra parte ilumina normalmente. (11 variações)",
    brands: "LG UJ65/UK65, Samsung NU7100, AOC Roku, Philips PUG",
    suspected: "Ramo de LEDs / Retorno LED-",
    tools: "Multímetro, Testador de LEDs",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="110" height="120" fill="#38bdf8" opacity="0.45"/><rect x="120" y="10" width="110" height="120" fill="#090d16"/><circle cx="70" cy="66" r="22" fill="#e0f2fe" opacity="0.7"/><circle cx="170" cy="66" r="22" fill="#1e293b" opacity="0.5"/><text x="120" y="118" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">METADE ESCURA / LEDS CANSADOS</text></svg>`,
    causes: [
      { name: "Um ramo inteiro de barras de LED em curto ou aberto", pct: 70 },
      { name: "LEDs desgastados com brilho fraco", pct: 22 },
      { name: "MOSFET dimmer ou resistor de retorno aberto", pct: 8 }
    ],
    voltages: [
      { name: "LED1+ / LED2+", val: "Devem ser iguais entre si" },
      { name: "Retorno LED-", val: "0.4V a 2.5V" }
    ],
    steps: [
      "Compare a tensão nos pinos de retorno LED1- e LED2- no conector da placa fonte.",
      "Se um ramo estiver sem retorno, o defeito está nas barras daquele lado ou no MOSFET driver correspondente.",
      "Troque sempre o conjunto completo de barras para evitar desbalanceamento de cor e retorno."
    ],
    tip: "Em TVs Edge-LED (Samsung NU7100/RU7100), a barra fica na base inferior: quando metade apaga, quase sempre há conector derretido ou barra de um lado queimada."
  },
  {
    id: "tela-azulada-roxa",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["lg", "philco", "tcl"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Toda Azulada, Roxa ou Violeta",
    shortDesc: "A TV funciona normalmente, mas todo o branco da tela parece azul forte ou roxo. (8 variações)",
    brands: "LG 43UJ6565 / 49UJ / 43UK / 50UM, Philco, AOC",
    suspected: "Fósforo dos LEDs Degradado",
    tools: "Kit de Barras LED Novo, Ventosas",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e1b4b"/><rect x="10" y="10" width="220" height="120" fill="#4f46e5" opacity="0.55"/><circle cx="120" cy="66" r="28" fill="#818cf8" opacity="0.8"/><text x="120" y="118" text-anchor="middle" fill="#e0e7ff" font-size="10" font-weight="800">TELA ROXA / AZULADA (LED VELHO)</text></svg>`,
    causes: [
      { name: "Degradação da camada de fósforo amarelo nos LEDs SMD", pct: 95 },
      { name: "Temperatura de cor alterada no menu (raro)", pct: 5 }
    ],
    voltages: [
      { name: "Tensão LED", val: "Normal (o LED acende, mas na cor azul)" }
    ],
    steps: [
      "Confira rapidamente no Menu → Imagem se a temperatura não está em 'Frio extremo'.",
      "Se até o menu branco da TV estiver roxo/azulado, não é placa T-Con nem Main: são os LEDs do backlight.",
      "Substitua todas as barras de LED e reduza a luz de fundo para 75%."
    ],
    tip: "Muito clássico nas LG séries UJ e UK. Mostre ao cliente antes que as barras apaguem de vez — é um orçamento rápido e com altíssima aprovação."
  },
  {
    id: "backlight-piscando",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Tela Pisca / Backlight Apaga e Acende Sozinho",
    shortDesc: "Imagem aparece e pisca em flashes, ou apaga totalmente em cenas muito claras. (7 variações)",
    brands: "TCL, Philco, Samsung, LG",
    suspected: "LED com Solda Fria / Capacitor Fonte",
    tools: "Multímetro, Testador de LED, Ferro de Solda",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><rect x="16" y="16" width="208" height="108" fill="#fef08a" opacity="0.22" stroke="#facc15" stroke-dasharray="6 4"/><path d="M124 36l-18 32h18l-8 32 24-38h-18z" fill="#facc15"/><text x="120" y="118" text-anchor="middle" fill="#fde047" font-size="10" font-weight="800">BACKLIGHT PISCANDO</text></svg>`,
    causes: [
      { name: "LED intermitente abrindo circuito quando esquenta", pct: 65 },
      { name: "Capacitor eletrolítico esgotado na linha VLED da fonte", pct: 25 },
      { name: "Conector entre barras frouxo", pct: 10 }
    ],
    voltages: [
      { name: "VLED+", val: "Oscila no momento da piscada" }
    ],
    steps: [
      "Baixe o brilho/backlight do menu para 30%: se parar de piscar, confirma falha em LED intermitente ou capacitor de filtro do driver.",
      "Inspecione os capacitores do secundário do driver LED na fonte buscando ESR alto ou estufamento.",
      "Teste as barras com testador por pelo menos 3 minutos observando a corrente no visor."
    ],
    tip: "Se piscar só quando a imagem fica toda branca (pico de corrente), quase sempre há LEDs no limite da vida útil ou capacitor seco no driver."
  },
  {
    id: "mancha-escura-tela",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["lg", "samsung", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Bolinhas Brancas Muito Fortes (Efeito Holofote)",
    shortDesc: "Pontos redondos extremamente claros na tela, visíveis principalmente em fundos claros. (6 variações)",
    brands: "LG LB/LF/UJ, Samsung, AOC",
    suspected: "Lentes Difusoras Soltas",
    tools: "Ventosas, Cola UV / Kit LED Novo",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e293b"/><rect x="10" y="10" width="220" height="120" fill="#0284c7" opacity="0.3"/><circle cx="70" cy="48" r="14" fill="#ffffff" opacity="0.95"/><circle cx="155" cy="86" r="14" fill="#ffffff" opacity="0.95"/><circle cx="190" cy="44" r="11" fill="#ffffff" opacity="0.85"/></svg>`,
    causes: [
      { name: "Lente acrílica difusora descolou da barra de LED", pct: 92 },
      { name: "Folha difusora interna marcada por calor", pct: 8 }
    ],
    voltages: [
      { name: "Tensão LED", val: "Normal" }
    ],
    steps: [
      "Remova o vidro com ventosas e recolha as lentes soltas dentro do chassi.",
      "Avalie se as barras estão amareladas: se sim, recomende o kit completo novo.",
      "Se for recolar, use cola UV ou epóxi transparente sem vapor ácido."
    ],
    tip: "Nunca use supercola (cianoacrilato) comum: o vapor esbranquiça a lente e cria mancha permanente!"
  },
  {
    id: "linhas-na-tela",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    brandTags: ["samsung", "lg", "tcl", "philco", "sony"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Linhas Verticais Coloridas ou Finas na Tela",
    shortDesc: "Linhas fixas verticais (vermelhas, verdes, azuis ou pretas) de cima a baixo. (12 variações)",
    brands: "Painéis BOE, CSOT, AUO, LG Display",
    suspected: "Flat COF / Oxidação V-Con",
    tools: "Lupa, Álcool Isopropílico, Borracha Branca",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e293b"/><rect x="10" y="10" width="220" height="120" fill="#0f172a"/><line x1="68" y1="10" x2="68" y2="130" stroke="#ef4444" stroke-width="3"/><line x1="73" y1="10" x2="73" y2="130" stroke="#22c55e" stroke-width="2"/><line x1="168" y1="10" x2="168" y2="130" stroke="#3b82f6" stroke-width="3"/><line x1="173" y1="10" x2="173" y2="130" stroke="#facc15" stroke-width="1.5"/></svg>`,
    causes: [
      { name: "Oxidação / descolamento do flat COF inferior", pct: 55 },
      { name: "Capacitor cerâmico em fuga na régua V-Con", pct: 25 },
      { name: "Mal contato no cabo flat LVDS / FFC", pct: 20 }
    ],
    voltages: [
      { name: "VGH", val: "+25V a +30V" },
      { name: "VGL", val: "-5V a -8V" },
      { name: "VCOM", val: "5.5V a 7.0V" }
    ],
    steps: [
      "Limpe os contatos dos cabos flat com álcool isopropílico e borracha macia.",
      "Inspecione com lupa os flats COF inferiores buscando oxidação esverdeada por líquido de limpeza.",
      "Observe se pressionar levemente a aba do conector altera a linha."
    ],
    tip: "Pergunte sempre ao cliente se borrifou limpa-vidros direto na tela: o líquido escorre pela moldura e oxida exatamente os flats COF inferiores."
  },
  {
    id: "faixa-vertical-larga",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    brandTags: ["samsung", "lg", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Faixa Vertical Larga Preta, Branca ou Colorida",
    shortDesc: "Bloco vertical inteiro (1/4 ou 1/6 da tela) apagado, branco ou cheio de listras coloridas. (8 variações)",
    brands: "Samsung, LG, Philco, Sony, Philips",
    suspected: "Cabo Flat / T-Con / COF",
    tools: "Multímetro, Álcool Isopropílico",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="220" height="120" fill="#0ea5e9" opacity="0.25"/><rect x="148" y="10" width="44" height="120" fill="#020617" stroke="#ef4444" stroke-width="1.5"/><line x1="156" y1="10" x2="156" y2="130" stroke="#38bdf8" stroke-width="2"/><line x1="164" y1="10" x2="164" y2="130" stroke="#ef4444" stroke-width="2"/></svg>`,
    causes: [
      { name: "Mal contato em um dos dois cabos flat da T-Con para V-Con", pct: 48 },
      { name: "CI driver de coluna (COF) correspondente à faixa em curto", pct: 37 },
      { name: "Trilha rompida no conector FFC da régua", pct: 15 }
    ],
    voltages: [
      { name: "AVDD", val: "14V a 17V" },
      { name: "HAVDD", val: "7V a 8.5V" },
      { name: "VCC 3.3V", val: "3.3V" }
    ],
    steps: [
      "Desconecte e limpe os cabos flat entre a placa T-Con e a régua V-Con.",
      "Inverta os cabos flat (se forem simétricos) para saber se o defeito acompanha o cabo.",
      "Verifique aquecimento anormal no COF correspondente à faixa."
    ],
    tip: "Faixas largas que ocupam exatamente a largura de um flat COF apontam direto para aquele setor."
  },
  {
    id: "linhas-horizontais",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    brandTags: ["samsung", "tcl", "sony", "lg"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Linhas Horizontais ou Tela Congelando",
    shortDesc: "Riscos horizontais finos, barra escura horizontal ou parte inferior travando. (10 variações)",
    brands: "Samsung NU/RU/TU, TCL, Sony Bravia, Philips",
    suspected: "Sinais CKV / Gate Driver",
    tools: "Fita Kapton 3mm, Multímetro",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="220" height="120" fill="#1e293b"/><line x1="10" y1="42" x2="230" y2="42" stroke="#facc15" stroke-width="2"/><line x1="10" y1="84" x2="230" y2="84" stroke="#ef4444" stroke-width="2.5"/><line x1="10" y1="90" x2="230" y2="90" stroke="#38bdf8" stroke-width="1.5"/><line x1="10" y1="104" x2="230" y2="104" stroke="#ffffff" stroke-width="1"/></svg>`,
    causes: [
      { name: "Curto interno nas linhas de clock lateral (CKV / CKVB) do painel", pct: 68 },
      { name: "Oscilação nas tensões VGH / VGL", pct: 22 },
      { name: "Resistor série aberto na malha de gate", pct: 10 }
    ],
    voltages: [
      { name: "VGH", val: "+25V a +32V" },
      { name: "VGL", val: "-5V a -10V" },
      { name: "CKV1..CKV4", val: "Pulso entre VGL e VGH" }
    ],
    steps: [
      "Desconecte um lado da T-Con por vez para descobrir em qual metade está o curto de CKV.",
      "Identifique o grupo de trilhas CKV/CKVB/STVP no cabo flat do lado defeituoso.",
      "Isole progressivamente 3 a 6 vias com fita Kapton estreita até estabilizar."
    ],
    tip: "Deixe a TV em teste por 20 minutos após o isolamento para conferir se o CI conversor DC-DC não aquece."
  },
  {
    id: "cortina-colorida",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    brandTags: ["samsung", "tcl", "philco", "lg"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Tela Tipo Cortina Colorida / Listras que Somem aos Poucos",
    shortDesc: "Ao ligar, a tela aparece cheia de listras verticais coloridas que vão mudando conforme o conteúdo. (7 variações)",
    brands: "TCL, Philco, LG, Samsung",
    suspected: "Falta de VGH / Curto em AVDD",
    tools: "Multímetro, Fonte Assimétrica",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="14" y="12" width="18" height="116" fill="#ef4444" opacity="0.65"/><rect x="36" y="12" width="22" height="116" fill="#22c55e" opacity="0.55"/><rect x="64" y="12" width="28" height="116" fill="#3b82f6" opacity="0.6"/><rect x="100" y="12" width="18" height="116" fill="#eab308" opacity="0.55"/><rect x="128" y="12" width="32" height="116" fill="#a855f7" opacity="0.55"/><rect x="168" y="12" width="56" height="116" fill="#06b6d4" opacity="0.45"/></svg>`,
    causes: [
      { name: "Falta de tensão VGH (+28V) ou VGL (-6V) chegando aos transistores TFT", pct: 60 },
      { name: "Curto em capacitor SMD na linha AVDD da régua V-Con", pct: 28 },
      { name: "Defeito no CI DC-DC da placa T-Con", pct: 12 }
    ],
    voltages: [
      { name: "AVDD", val: "15V (se 0V, busque curto)" },
      { name: "VGH", val: "+27V" }
    ],
    steps: [
      "Meça AVDD, VGH e VGL na T-Con: se alguma estiver em 0V, desligue os dois flats do display e ligue a TV novamente.",
      "Se as tensões voltarem sem o display ligado, o curto está na régua V-Con ou no vidro.",
      "Procure capacitores cerâmicos em curto na régua com multímetro em diodo."
    ],
    tip: "Se desligar o display e VGH continuar zerado na T-Con, o defeito é na própria placa T-Con."
  },
  {
    id: "tela-trincada",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    brandTags: ["samsung", "lg", "tcl", "philco", "sony"],
    viability: "Atenção: Risco de Painel",
    viabilityClass: "viability-risk",
    title: "Mancha Preta Tipo Tinta Derramada / Teia de Aranha",
    shortDesc: "Ponto de impacto com rachadura interna no cristal líquido e linhas saindo do centro. (6 variações)",
    brands: "Todas as marcas",
    suspected: "Display Quebrado (Dano Físico)",
    tools: "Inspeção Visual com Lanterna",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><circle cx="152" cy="56" r="24" fill="#020617"/><path d="M152 56 L112 10 M152 56 L220 28 M152 56 L195 130 M152 56 L122 130 M152 56 L78 88" stroke="#f8fafc" stroke-width="1.8"/><rect x="138" y="10" width="28" height="120" fill="#ffffff" opacity="0.22"/></svg>`,
    causes: [
      { name: "Impacto mecânico quebrando o vidro interno do painel", pct: 100 }
    ],
    voltages: [
      { name: "Diagnóstico Visual", val: "Exige troca do display completo" }
    ],
    steps: [
      "Com a TV desligada e lanterna lateral, confirme a trinca interna no vidro.",
      "Fotografe e envie ao cliente antes de desmontar qualquer placa.",
      "Avalie viabilidade ou compra da sucata para aproveitamento de placas."
    ],
    tip: "Nunca faça orçamento de placa ou LED sem antes ligar a TV para conferir se o display não está trincado."
  },
  {
    id: "imagem-duplicada",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    brandTags: ["samsung", "lg", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Duplicada (Ghost / Efeito Fantasma)",
    shortDesc: "Textos, logotipos e rostos aparecem duplicados verticalmente ou pulando em câmera lenta. (13 variações)",
    brands: "Samsung UN/TU/AU, LG, Philco, Sony, AOC",
    suspected: "Trilhas CKV / VGH / T-Con",
    tools: "Fita Kapton, Multímetro, Lupa",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><circle cx="110" cy="64" r="28" fill="#38bdf8" opacity="0.85"/><circle cx="118" cy="76" r="28" fill="#f43f5e" opacity="0.55"/><text x="90" y="68" fill="#ffffff" font-size="14" font-weight="900">MENU</text><text x="96" y="79" fill="#fda4af" font-size="14" font-weight="900" opacity="0.7">MENU</text></svg>`,
    causes: [
      { name: "Fuga entre trilhas de clock (CKV / CKVB) dentro do vidro", pct: 74 },
      { name: "Desequilíbrio na tensão VGH/VGL", pct: 18 },
      { name: "Capacitor alterado na régua V-Con", pct: 8 }
    ],
    voltages: [
      { name: "VGH", val: "+27V estável" },
      { name: "VGL", val: "-6V a -8V estável" }
    ],
    steps: [
      "Teste um lado do flat da T-Con por vez para localizar qual metade está em fuga.",
      "Meça resistência entre os pinos CKV1-CKV4 no lado com defeito.",
      "Faça o isolamento das trilhas CKV do lado defeituoso com fita Kapton estreita.",
      "Em modelos Samsung sem T-Con, isole diretamente no flat largo da Main Board."
    ],
    tip: "Reparo de altíssima margem de lucro: custo de insumo mínimo e solução rápida na bancada."
  },
  {
    id: "imagem-tremendo",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    brandTags: ["lg", "samsung", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Tremendo, Piscando ou Pulando a cada 2s",
    shortDesc: "A imagem sobe e desce rapidamente ou treme em ciclos regulares de 1 a 2 segundos. (9 variações)",
    brands: "LG 43/49/55, Samsung, Sony",
    suspected: "VGH / CKV / T-Con",
    tools: "Multímetro, Fita Kapton",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="16" y="20" width="208" height="18" fill="#3b82f6" opacity="0.7"/><rect x="24" y="48" width="200" height="16" fill="#60a5fa" opacity="0.5"/><rect x="12" y="74" width="212" height="18" fill="#2563eb" opacity="0.85"/><rect x="26" y="102" width="196" height="16" fill="#93c5fd" opacity="0.45"/></svg>`,
    causes: [
      { name: "Instabilidade nas vias CKV/STV entre lados esquerdo e direito", pct: 62 },
      { name: "Conversor DC-DC da T-Con entrando em proteção cíclica", pct: 25 },
      { name: "Ripple na linha de 12V vindo da placa fonte", pct: 13 }
    ],
    voltages: [
      { name: "VIN T-Con", val: "12.0V sem oscilação" },
      { name: "VGH", val: "Não pode pulsar de +28V para 0V" }
    ],
    steps: [
      "Monitore VGH com multímetro enquanto a tela treme.",
      "Isole metade da tela desconectando um flat por vez.",
      "Aplique isolamento CKV/STVP no lado que estabilizar o tremor."
    ],
    tip: "Se VGH estabilizar ao soltar os flats da tela, a placa T-Con está perfeita."
  },
  {
    id: "imagem-lenta-rastro",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Lenta / Rastro de Movimento (Slow Motion)",
    shortDesc: "Os movimentos ficam borrados com rastro demorado na tela, como câmera lenta. (5 variações)",
    brands: "LG, Samsung, TCL, Philco",
    suspected: "Tensão VGL Ausente / CKV",
    tools: "Multímetro, Fita Kapton",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><circle cx="72" cy="70" r="22" fill="#38bdf8" opacity="0.22"/><circle cx="96" cy="70" r="22" fill="#38bdf8" opacity="0.42"/><circle cx="122" cy="70" r="22" fill="#38bdf8" opacity="0.65"/><circle cx="150" cy="70" r="22" fill="#e0f2fe" opacity="0.95"/><text x="120" y="120" text-anchor="middle" fill="#93c5fd" font-size="10" font-weight="800">RASTRO / SLOW MOTION (VGL)</text></svg>`,
    causes: [
      { name: "Tensão negativa VGL (-5V a -8V) fraca ou ausente", pct: 65 },
      { name: "Fuga nos sinais de descarga de pixel (CKV)", pct: 25 },
      { name: "Resistor ou diodo zener de VGL aberto na T-Con", pct: 10 }
    ],
    voltages: [
      { name: "VGL", val: "-5.5V a -8.5V (negativa!)" }
    ],
    steps: [
      "Meça o ponto VGL na T-Con: se estiver próximo de 0V ou positivo, os pixels não descarregam rápido.",
      "Teste com cada lado do painel desconectado para saber se há fuga derrubando VGL.",
      "Verifique o diodo/capacitor da bomba de carga negativa no DC-DC da T-Con."
    ],
    tip: "Sem a tensão negativa VGL, o cristal líquido demora para apagar o quadro anterior — gerando o clássico rastro."
  },
  {
    id: "metade-tela-congelada",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    brandTags: ["samsung", "lg", "sony", "tcl"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Metade da Tela Normal e Metade Preta / Borrada",
    shortDesc: "Um lado exibe imagem perfeita e a outra metade fica preta, cinza ou com listras lentas. (7 variações)",
    brands: "TVs 4K 50\" a 65\" com T-Con dupla",
    suspected: "T-Con / V-Con Lado B",
    tools: "Multímetro, Fonte Assimétrica",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="110" height="120" fill="#0284c7" opacity="0.45"/><circle cx="65" cy="70" r="24" fill="#bae6fd"/><rect x="120" y="10" width="110" height="120" fill="#334155"/><line x1="120" y1="10" x2="120" y2="130" stroke="#facc15" stroke-width="2"/></svg>`,
    causes: [
      { name: "Um dos flats entre T-Con e V-Con solto ou oxidado", pct: 46 },
      { name: "Curto em capacitor cerâmico no lado defeituoso da V-Con", pct: 34 },
      { name: "Falha em um canal do CI da T-Con", pct: 20 }
    ],
    voltages: [
      { name: "AVDD / VGH Lado A vs B", val: "Devem ser idênticas" }
    ],
    steps: [
      "Limpe e inverta os cabos flat da T-Con se forem iguais.",
      "Meça todos os capacitores cerâmicos da régua V-Con do lado ruim buscando curto para GND.",
      "Injete 1V na linha em curto com fonte assimétrica + álcool isopropílico para achar o capacitor que aquece."
    ],
    tip: "Em 4K grandes, um único capacitor SMD rachado na régua V-Con mata metade da tela."
  },
  {
    id: "tela-branca",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["lg", "samsung", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Tela Totalmente Branca ou Lavada (Sem Imagem)",
    shortDesc: "O backlight acende forte, a tela fica toda branca leitosa sem caracteres nem menu. (8 variações)",
    brands: "LG, AOC, Philips, Semp, Philco, Samsung",
    suspected: "Fusível T-Con / Cabo LVDS",
    tools: "Multímetro, Estação de Solda",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#f8fafc"/><rect x="10" y="10" width="220" height="120" fill="#e2e8f0" opacity="0.65"/><text x="120" y="74" text-anchor="middle" fill="#64748b" font-size="13" font-weight="800">TELA BRANCA / SEM SINAL DE VÍDEO</text></svg>`,
    causes: [
      { name: "Fusível SMD da T-Con aberto (12V ausente)", pct: 58 },
      { name: "MOSFET chaveador de 12V aberto na Placa Principal", pct: 24 },
      { name: "Cabo LVDS desconectado", pct: 18 }
    ],
    voltages: [
      { name: "Entrada Fusível F1", val: "12.0V" },
      { name: "Saída Fusível F1", val: "12.0V (se 0V, fusível aberto)" }
    ],
    steps: [
      "Meça os 12V nos dois lados do fusível SMD (F1/F101) na entrada da T-Con.",
      "Antes de trocar o fusível aberto, confira se não há curto para o terra na saída dele.",
      "Se houver 0V antes do fusível, teste o MOSFET Q-switch na placa principal."
    ],
    tip: "Nunca faça jumper com fio grosso no fusível da T-Con: use fusível de 2A–3A para proteger a placa principal."
  },
  {
    id: "imagem-negativa",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["lg", "samsung", "sony", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Solarizada, Negativa ou Cores Estouradas",
    shortDesc: "Rostos ficam alaranjados/azulados com aspecto de raio-X ou filme negativo. (9 variações)",
    brands: "LG, Samsung, Philips, Sony, AOC",
    suspected: "CI Gama (AS15/RM51) / LVDS Mode",
    tools: "Multímetro, Controle de Serviço, Estação Ar Quente",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e1b4b"/><circle cx="85" cy="70" r="32" fill="#f43f5e"/><circle cx="155" cy="70" r="32" fill="#22d3ee"/><rect x="30" y="96" width="180" height="18" fill="#a3e635" opacity="0.7"/><text x="120" y="109" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">SOLARIZADA / GAMA</text></svg>`,
    causes: [
      { name: "CI corretor de Gama com defeito (AS15-F/G, MAX9668)", pct: 52 },
      { name: "Configuração JEIDA / VESA ou Project ID errado", pct: 34 },
      { name: "Falha em resistor da escala VREF", pct: 14 }
    ],
    voltages: [
      { name: "VREF1 .. VREF14", val: "Escala decrescente de ~14V até ~0.5V" },
      { name: "VCOM", val: "~6.0V a 7.0V" }
    ],
    steps: [
      "Se ocorreu após trocar placa, entre no Modo de Serviço e altere LVDS (JEIDA ↔ VESA).",
      "Se ocorreu do nada, meça todos os pontos GMA/VREF em ordem: saltos bruscos condenam o CI de Gama.",
      "Substitua o CI de Gama ou a placa T-Con."
    ],
    tip: "Confira na aba 'Modo Serviço' deste aplicativo os códigos para alternar JEIDA/VESA sem trocar peças à toa."
  },
  {
    id: "sem-vermelho-verde",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Falta uma Cor ou Tela Esverdeada/Magenta",
    shortDesc: "Toda a imagem puxa para o verde, roxo ou azul forte com contornos granulados. (6 variações)",
    brands: "Todas as marcas com cabo LVDS",
    suspected: "Cabo Flat LVDS / Conector",
    tools: "Álcool Isopropílico, Multímetro",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#064e3b"/><rect x="16" y="16" width="208" height="108" fill="#10b981" opacity="0.35"/><circle cx="120" cy="66" r="30" fill="#34d399" opacity="0.6"/><text x="120" y="114" text-anchor="middle" fill="#a7f3d0" font-size="11" font-weight="800">FALHA EM PAR DIFERENCIAL LVDS</text></svg>`,
    causes: [
      { name: "Oxidação ou mau contato em par diferencial do cabo LVDS", pct: 72 },
      { name: "Solda fria BGA no processador da Placa Principal", pct: 18 },
      { name: "Resistor de 100Ω aberto na entrada da T-Con", pct: 10 }
    ],
    voltages: [
      { name: "Pares LVDS (RXO/RXE)", val: "1.1V a 1.3V DC" }
    ],
    steps: [
      "Limpe os contatos do cabo LVDS nas duas pontas.",
      "Meça ~1.2V em todos os pares diferenciais na entrada da T-Con.",
      "Se um pino estiver em 0V ou aberto, substitua o cabo LVDS."
    ],
    tip: "Mexer levemente no cabo LVDS com a TV ligada costuma revelar na hora se a cor normaliza."
  },
  {
    id: "imagem-invertida",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["lg", "samsung", "philco", "tcl"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem de Cabeça para Baixo (Invertida 180°)",
    shortDesc: "Após troca de Placa Principal ou T-Con, toda a imagem e menus aparecem invertidos. (5 variações)",
    brands: "LG, Samsung, Philco, AOC, Philips",
    suspected: "Configuração Modo Serviço / Mirror",
    tools: "Controle Remoto / Controle de Serviço",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><g transform="rotate(180 120 70)"><text x="120" y="76" text-anchor="middle" fill="#38bdf8" font-size="18" font-weight="900">INVERTIDA</text></g></svg>`,
    causes: [
      { name: "Parâmetro Mirror / Flip Panel errado na memória", pct: 85 },
      { name: "Resistores de configuração na T-Con diferentes", pct: 15 }
    ],
    voltages: [
      { name: "Todas as tensões", val: "Normais" }
    ],
    steps: [
      "Acesse o Modo de Serviço da marca (veja na aba 'Modo Serviço').",
      "Localize 'Mirror', 'HV Flip' ou 'Panel Setting' e altere.",
      "Reinicie a TV da tomada para gravar a configuração."
    ],
    tip: "Em TCL/Philco Android, conferir também o Project ID correto para o código do painel."
  },
  {
    id: "imagem-mosaico",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Imagem Pixelada / Blocos Quadriculados (Mosaico)",
    shortDesc: "A tela inteira exibe quadradinhos coloridos ou imagem embaralhada inclusive no menu da TV. (6 variações)",
    brands: "Samsung, LG, TCL, Philco",
    suspected: "Memória RAM / BGA Main / T-Con",
    tools: "Estação de Ar Quente, Multímetro",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="20" y="20" width="40" height="30" fill="#3b82f6" opacity="0.7"/><rect x="65" y="20" width="40" height="30" fill="#ef4444" opacity="0.6"/><rect x="110" y="20" width="40" height="30" fill="#22c55e" opacity="0.6"/><rect x="40" y="60" width="45" height="30" fill="#facc15" opacity="0.6"/><rect x="95" y="60" width="55" height="30" fill="#a855f7" opacity="0.65"/><text x="120" y="122" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="800">MOSAICO / ERRO DE MEMÓRIA DDR</text></svg>`,
    causes: [
      { name: "Solda fria BGA na memória RAM DDR ou processador da Main Board", pct: 58 },
      { name: "Defeito no chip controlador da placa T-Con", pct: 27 },
      { name: "Tensão de 1.5V/1.35V da memória DDR com ripple", pct: 15 }
    ],
    voltages: [
      { name: "VDD_DDR", val: "1.35V ou 1.50V sem ripple" }
    ],
    steps: [
      "Teste se os quadrados aparecem também no Menu nativo da TV (se aparecer só no canal RF, é sinal de antena fraco).",
      "Meça a tensão da memória DDR na Main Board.",
      "Faça reflow controlado / reballing ou substituição da Placa Principal."
    ],
    tip: "Se o menu da TV estiver perfeito e só o vídeo do YouTube/HDMI pixelar, foque em software ou HDMI, não na T-Con."
  },
  {
    id: "tv-nao-liga",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "lg", "tcl", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Não Liga (Standby Apagado ou Piscando)",
    shortDesc: "TV não responde ao controle nem ao botão power; LED standby apagado ou pisca em código. (15 variações)",
    brands: "LG, Samsung, Sony, Philco, TCL",
    suspected: "Placa Fonte / Curto Main",
    tools: "Multímetro, Lâmpada Série, Capacímetro",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#020617"/><circle cx="120" cy="118" r="5" fill="#ef4444"/><path d="M120 44v28M100 54a26 26 0 1 0 40 0" stroke="#475569" stroke-width="5" fill="none" stroke-linecap="round"/><text x="120" y="102" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">STANDBY APAGADO OU PISCANDO</text></svg>`,
    causes: [
      { name: "Diodo retificador / capacitor / CI PWM no primário da fonte", pct: 55 },
      { name: "Curto na Placa Principal derrubando os 3.3V/5V de standby", pct: 30 },
      { name: "Curto na T-Con ou Display bloqueando Power-On", pct: 15 }
    ],
    voltages: [
      { name: "Standby (A3.5V / A5V)", val: "3.3V ou 5.0V" },
      { name: "Capacitor Primário", val: "~170V (127V) ou ~310V (220V)" },
      { name: "PFC Ativo", val: "~380V a 400V" }
    ],
    steps: [
      "Desconecte o cabo que vai da Placa Fonte para a Placa Principal: em muitas Samsung/LG o backlight acende sozinho se a fonte estiver boa.",
      "Meça o Standby na fonte desconectada da Main.",
      "Se o standby normalizar, investigue curto nos reguladores da Placa Principal."
    ],
    tip: "Desconectar o cabo da Main Board leva 10 segundos e separa na hora defeito de Fonte de defeito de Main."
  },
  {
    id: "reiniciando-logo",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Liga, Mostra o Logo e Reinicia em Loop",
    shortDesc: "Aparece o logotipo da marca por 2 segundos e a TV desliga ou entra em loop infinito. (12 variações)",
    brands: "Samsung UN/TU, Philco, TCL, AOC, Semp",
    suspected: "NAND/eMMC / Curto no Painel / LED",
    tools: "Multímetro, Pendrive USB, Gravador eMMC",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><rect x="45" y="42" width="150" height="40" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/><text x="120" y="67" text-anchor="middle" fill="#60a5fa" font-size="14" font-weight="900">SMART TV...</text><path d="M106 102a14 14 0 1 1 4 10" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    causes: [
      { name: "Memória Flash (NAND/eMMC) corrompida precisando firmware", pct: 45 },
      { name: "Proteção por curto no display (T-Con / V-Con)", pct: 35 },
      { name: "Barra de LED abrindo ao atingir pico de corrente", pct: 20 }
    ],
    voltages: [
      { name: "Sub-fontes Main", val: "1.1V, 1.5V, 1.8V, 3.3V estáveis" }
    ],
    steps: [
      "Desconecte o flat da tela e ligue a TV: se parar de reiniciar (ficar som e backlight acesos), o curto está na tela.",
      "Teste desconectar a plaquinha Wi-Fi/Bluetooth.",
      "Se continuar reiniciando sem tela e sem Wi-Fi, faça atualização via USB ou regravação da eMMC."
    ],
    tip: "Em Samsung TU7000/TU8000/AU7700, desligar o cabo flat da tela prova imediatamente se o bootloop vem de curto no vidro."
  },
  {
    id: "desliga-apos-minutos",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Funciona Normal e Desliga Após 10 a 30 Minutos",
    shortDesc: "O aparelho liga perfeito, mas depois de aquecer desliga sozinho ou trava a imagem. (7 variações)",
    brands: "LG, Samsung, TCL, Philco",
    suspected: "Superaquecimento / BGA / Solda Fria",
    tools: "Spray Congelante, Termômetro IR, Pasta Térmica",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><circle cx="120" cy="64" r="28" fill="#dc2626" opacity="0.25" stroke="#ef4444" stroke-width="2"/><text x="120" y="70" text-anchor="middle" fill="#fca5a5" font-size="14" font-weight="900">15 min → OFF</text><text x="120" y="118" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">PROTEÇÃO TÉRMICA / SOLDA FRIA</text></svg>`,
    causes: [
      { name: "Dissipador do processador solto ou pasta térmica seca", pct: 40 },
      { name: "Solda fria no primário da fonte / regulador DC-DC", pct: 35 },
      { name: "LED esquentando e abrindo circuito termicamente", pct: 25 }
    ],
    voltages: [
      { name: "Temperatura CPU", val: "Não deve passar de ~85°C" }
    ],
    steps: [
      "Deixe a TV aberta com ventilador apontado para a Placa Principal: se não desligar mais, o problema é térmico na Main.",
      "Troque pasta térmica / thermal pad do processador.",
      "Se desligar só o backlight mantendo o som, o defeito térmico está nas barras de LED."
    ],
    tip: "Use o dedo (com cuidado) ou termômetro infravermelho no regulador de 1.1V e no processador logo antes de desligar."
  },
  {
    id: "estalos-fonte",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "lg", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Fonte Estalando / Barulho de 'Tic-Tic' Sem Ligar",
    shortDesc: "Ao colocar na tomada, ouve-se um estalo contínuo vindo de trás e a TV não liga. (5 variações)",
    brands: "Todas as marcas",
    suspected: "Curto no Secundário da Fonte",
    tools: "Multímetro, Lâmpada Série",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#020617"/><rect x="65" y="34" width="110" height="72" rx="8" fill="#451a03" stroke="#f59e0b" stroke-width="2"/><text x="120" y="75" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="900">TIC • TIC • TIC</text><text x="120" y="122" text-anchor="middle" fill="#fb923c" font-size="10" font-weight="700">PROTEÇÃO CONTRA CURTO</text></svg>`,
    causes: [
      { name: "Diodo Schottky do secundário (12V/24V) em curto", pct: 55 },
      { name: "Curto na Placa Principal sobrecarregando a fonte", pct: 30 },
      { name: "Capacitor cerâmico em curto no snubber do primário", pct: 15 }
    ],
    voltages: [
      { name: "Secundário 12V / 5V", val: "Pulsa junto com o 'tic-tic'" }
    ],
    steps: [
      "Desconecte o cabo que vai para a Placa Principal: se o 'tic-tic' parar, o curto está na Placa Principal.",
      "Se continuar estalando sozinha, teste todos os diodos rápidos do dissipador secundário da fonte.",
      "Verifique o capacitor de VCC do CI oscilador PWM (geralmente 22uF/50V seco)."
    ],
    tip: "Um simples capacitor eletrolítico de 10uF–47uF seco perto do CI PWM da fonte causa exatamente esse 'tic-tic' de tentativa de partida."
  },
  {
    id: "sem-som",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["lg", "samsung", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Perfeita mas TV Totalmente Sem Som",
    shortDesc: "Imagem limpa em HDMI e TV aberta, mas não sai áudio nos alto-falantes internos. (5 variações)",
    brands: "LG, Samsung, Philco, AOC, TCL",
    suspected: "Amplificador Áudio / Falantes",
    tools: "Multímetro, Alto-Falante Teste",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="14" y="14" width="212" height="112" rx="4" fill="#0ea5e9" opacity="0.22"/><path d="M84 70h16l18-16v32l-18-16H84z" fill="#f8fafc"/><line x1="132" y1="56" x2="156" y2="80" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><line x1="156" y1="56" x2="132" y2="80" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/></svg>`,
    causes: [
      { name: "Configuração travada em Saída Óptica / Bluetooth / Fone P2", pct: 40 },
      { name: "CI Amplificador Classe D sem alimentação PVDD ou queimado", pct: 38 },
      { name: "Alto-falantes abertos", pct: 22 }
    ],
    voltages: [
      { name: "PVDD (Amplificador)", val: "12V a 24V DC" },
      { name: "Impedância Falante", val: "6Ω a 8Ω" }
    ],
    steps: [
      "Confira no menu se não está em Bluetooth/Óptica e teste o P2.",
      "Meça a resistência dos dois alto-falantes.",
      "Meça a alimentação PVDD no CI de áudio da Placa Principal."
    ],
    tip: "Muitos retornos simples são apenas o conector P2 de fone travado mecanicamente!"
  },
  {
    id: "sem-sinal-hdmi",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["samsung", "lg", "tcl", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "HDMI Sem Sinal / Tela Azul de 'Sem Sinal'",
    shortDesc: "TV liga e mostra menus perfeitamente, mas portas HDMI não reconhecem aparelhos. (6 variações)",
    brands: "Todas as marcas",
    suspected: "Proteção ESD / Main Board",
    tools: "Multímetro, Lupa, Estação Solda",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#172554"/><rect x="52" y="46" width="136" height="48" rx="8" fill="#1e3a8a" stroke="#60a5fa"/><text x="120" y="75" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">HDMI • SEM SINAL</text></svg>`,
    causes: [
      { name: "Diodos de proteção ESD na entrada HDMI em curto", pct: 55 },
      { name: "Conector HDMI quebrado / solda trincada", pct: 25 },
      { name: "Porta HDMI do processador queimada", pct: 20 }
    ],
    voltages: [
      { name: "Pino 18 HDMI (5V)", val: "5.0V vindo do cabo" },
      { name: "Hot Plug Detect (Pino 19)", val: "3.3V a 5V" }
    ],
    steps: [
      "Inspecione os pinos do conector HDMI com lupa.",
      "Meça as linhas de dados em escala de diodo comparando uma porta boa e uma ruim.",
      "Remova diodos ESD em curto se estiverem matando a linha."
    ],
    tip: "Nunca conecte cabos HDMI com TV e aparelho ligados na tomada."
  },
  {
    id: "sem-wifi-bluetooth",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["lg", "samsung", "tcl"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Não Conecta Wi-Fi / Controle Smart Não Pareia",
    shortDesc: "TV não encontra nenhuma rede Wi-Fi, MAC zerado ou trava ao tentar ligar Wi-Fi/Bluetooth. (6 variações)",
    brands: "LG WebOS, Samsung TU/AU, TCL",
    suspected: "Módulo Wi-Fi / Cabo Flat Wi-Fi",
    tools: "Multímetro, Álcool Isopropílico",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><path d="M82 62a54 54 0 0 1 76 0M96 76a34 34 0 0 1 48 0M110 90a14 14 0 0 1 20 0" stroke="#64748b" stroke-width="4" fill="none" stroke-linecap="round"/><line x1="90" y1="44" x2="150" y2="104" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/><text x="120" y="124" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="800">MÓDULO WI-FI / BT COM FALHA</text></svg>`,
    causes: [
      { name: "Cabo flat do módulo Wi-Fi dobrado/oxidado (clássico LG)", pct: 48 },
      { name: "Módulo Wi-Fi/BT queimado ou em curto nos 3.3V", pct: 42 },
      { name: "Regulador de 3.3V do Wi-Fi na Main Board aberto", pct: 10 }
    ],
    voltages: [
      { name: "VCC Módulo Wi-Fi", val: "3.3V (ou 5V em alguns modelos)" }
    ],
    steps: [
      "Desconecte, limpe e reposicione o cabo flat do módulo Wi-Fi (em LG UM/UN ele costuma dobrar na tampa traseira).",
      "Meça 3.3V no conector do módulo na Placa Principal.",
      "Se o módulo estiver esquentando muito, substitua a plaquinha Wi-Fi."
    ],
    tip: "Módulo Wi-Fi em curto chega a travar a TV inteira ou impedir o controle Bluetooth de funcionar."
  },
  {
    id: "trava-apps-lenta",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["tcl", "philco", "samsung", "lg"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Smart TV Lenta, Apps Fechando ou Sem Espaço",
    shortDesc: "YouTube/Netflix fecham sozinhos, sistema congela por segundos ou pede reset constante. (5 variações)",
    brands: "TCL Android, Philco, Samsung, LG",
    suspected: "eMMC Desgastada / Cache / Firmware",
    tools: "Pendrive USB, Controle Remoto",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="50" y="38" width="140" height="64" rx="10" fill="#1e293b" stroke="#f59e0b"/><text x="120" y="68" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">APP PAROU / TRAVOU</text><rect x="70" y="80" width="100" height="8" rx="4" fill="#334155"/><rect x="70" y="80" width="38" height="8" rx="4" fill="#f59e0b"/></svg>`,
    causes: [
      { name: "Memória eMMC com setores ruins (bad blocks)", pct: 55 },
      { name: "Sistema desatualizado ou cache corrompido", pct: 35 },
      { name: "Tensão de 1.8V/3.3V da eMMC oscilando", pct: 10 }
    ],
    voltages: [
      { name: "VCCQ eMMC", val: "1.8V ou 3.3V" }
    ],
    steps: [
      "Execute Factory Reset completo e atualize o firmware oficial via USB.",
      "Se após resetar continuar perdendo configurações ao tirar da tomada, a eMMC está gasta (exige troca e gravação)."
    ],
    tip: "Se a eMMC já estiver desgastada, apenas resetar resolve por poucos dias; o definitivo é trocar a memória ou a Main Board."
  },
  {
    id: "bordas-claras-vazamento",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["samsung", "lg", "tcl"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Vazamento de Luz Forte nas Bordas / Acrílico Trincado",
    shortDesc: "Feixes brancos muito intensos subindo da borda inferior (como fachos de lanterna). (5 variações)",
    brands: "Samsung NU7100 / RU7100 / TU7000 (Edge LED)",
    suspected: "Guia de Luz Acrílico Trincado",
    tools: "Inspeção Interna / Troca de Acrílico",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><polygon points="50,130 32,45 68,45" fill="#ffffff" opacity="0.5"/><polygon points="140,130 116,35 164,35" fill="#ffffff" opacity="0.65"/><text x="120" y="28" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="800">ACRÍLICO QUEIMADO / TRINCADO</text></svg>`,
    causes: [
      { name: "Barras Edge-LED superaqueceram e derreteram/trincaram a borda do acrílico guia de luz", pct: 95 }
    ],
    voltages: [
      { name: "VLED", val: "Normal ou elevado" }
    ],
    steps: [
      "Ao abrir a tela, inspecione toda a borda inferior do acrílico grosso (LGP) em busca de pontos derretidos ou rachaduras.",
      "Em casos leves, lixe/polimento fino reduz o feixe; em casos profundos, é necessária a troca do acrílico LGP."
    ],
    tip: "Sempre avise o cliente da série NU/RU antes da abertura total do display sobre o possível dano térmico no acrílico."
  },
  {
    id: "imagem-borrada-umidade",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["lg", "samsung", "philco", "sony"],
    viability: "Atenção: Risco de Painel",
    viabilityClass: "viability-risk",
    title: "Manchas Escuras Irregulares / Mofo / Umidade Interna",
    shortDesc: "Manchas tipo nuvem escura, mapa ou respingo seco visíveis entre as camadas da tela. (4 variações)",
    brands: "Todas as marcas (regiões litorâneas / limpeza com pano molhado)",
    suspected: "Folhas Polarizadoras / Umidade",
    tools: "Limpeza Cuidadosa de Folhas Ópticas",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e293b"/><ellipse cx="90" cy="82" rx="34" ry="20" fill="#090d16" opacity="0.7"/><ellipse cx="164" cy="96" rx="26" ry="18" fill="#090d16" opacity="0.65"/><text x="120" y="34" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="800">UMIDADE / FOLHAS ÓPTICAS</text></svg>`,
    causes: [
      { name: "Infiltração de água/limpa-vidros entre as películas difusoras", pct: 70 },
      { name: "Película polarizadora enrugada por calor/sol", pct: 30 }
    ],
    voltages: [
      { name: "Tensões", val: "Normais" }
    ],
    steps: [
      "Desmonte cuidadosamente observando a ordem exata das folhas ópticas.",
      "Limpe manchas superficiais com pano microfibra levemente umedecido em álcool isopropílico apenas nas folhas não-prismáticas (teste antes na ponta).",
      "Se o vidro/polarizador estiver manchado por dentro, avalie troca de película."
    ],
    tip: "Nunca misture a ordem nem vire o lado das folhas prismáticas ao remontar."
  },
  {
    id: "tela-cinza-sem-osd",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    brandTags: ["tcl", "philco", "lg", "samsung"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Backlight Aceso, Tela Cinza Escura (Sem OSD/Menu)",
    shortDesc: "A tela ilumina levemente (fica cinza escura), tem som, mas não aparece menu nem vídeo. (6 variações)",
    brands: "TCL, Philco, LG, AOC, Samsung",
    suspected: "T-Con Sem 12V ou Sem Sinal LVDS",
    tools: "Multímetro, Osciloscópio (opcional)",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="12" y="12" width="216" height="116" fill="#334155"/><text x="120" y="74" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="800">BACKLIGHT OK • TELA CINZA SEM MENU</text></svg>`,
    causes: [
      { name: "Falta de 12V na T-Con / V-Con (fusível ou MOSFET aberto)", pct: 55 },
      { name: "Curto em capacitor da linha AVDD/VGH desligando o DC-DC", pct: 30 },
      { name: "Cabo LVDS / V-by-One sem comunicação com a Main Board", pct: 15 }
    ],
    voltages: [
      { name: "VIN 12V", val: "12.0V na T-Con" },
      { name: "AVDD / VGH / VGL", val: "Presentes se DC-DC estiver bom" }
    ],
    steps: [
      "Meça 12V no fusível da T-Con/V-Con.",
      "Meça AVDD (~15V), VGH (~28V), VGL (~-6V) e VCC 3.3V.",
      "Se todas as tensões da T-Con estiverem ok, verifique os pares diferenciais LVDS vindo da Placa Principal."
    ],
    tip: "Diferente da tela branca (comum em painéis TN antigos), painéis IPS/VA modernos ficam cinza-escuro quando falta tensão na T-Con."
  },
  {
    id: "sem-sinal-antena",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["lg", "samsung", "philco", "tcl"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "HDMI e Apps Funcionam, Mas Antena RF Não Sintoniza",
    shortDesc: "TV funciona tudo via internet/HDMI, mas na entrada de antena não acha nenhum canal. (4 variações)",
    brands: "Todas as marcas",
    suspected: "Tuner (Varicap) / Tensão 3.3V Tuner",
    tools: "Multímetro, Estação Solda",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="46" y="42" width="148" height="56" rx="8" fill="#1e293b" stroke="#64748b"/><text x="120" y="68" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">SEM SINAL TV ABERTA</text><text x="120" y="86" text-anchor="middle" fill="#94a3b8" font-size="10">HDMI / WI-FI OK</text></svg>`,
    causes: [
      { name: "Conector coaxial frouxo / pino central quebrado por puxão", pct: 45 },
      { name: "CI demodulador / Tuner queimado por raio na antena", pct: 40 },
      { name: "Falta de 3.3V ou 5V no pino de alimentação do Tuner", pct: 15 }
    ],
    voltages: [
      { name: "VCC Tuner", val: "3.3V (ou 5V conforme modelo)" }
    ],
    steps: [
      "Confira solda do pino central do conector RF.",
      "Meça a tensão de alimentação do Tuner na placa principal.",
      "Se o Tuner estiver em curto ou aberto, substitua o módulo Tuner ou a Main Board."
    ],
    tip: "Comum após temporais quando o cliente usa antena externa sem aterramento."
  },
  {
    id: "imagem-chuvisco-colorido",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["lg", "samsung", "sony", "tcl"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Chuvisco Colorido / Pontos Cintilantes na Imagem",
    shortDesc: "Pontos verdes ou vermelhos piscando sobre áreas escuras ou contornos da imagem. (5 variações)",
    brands: "LG, Samsung, Sony, Philips",
    suspected: "Cabo LVDS / VCOM / Bit Depth",
    tools: "Álcool Isopropílico, Controle de Serviço",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><circle cx="52" cy="40" r="2" fill="#22c55e"/><circle cx="88" cy="54" r="2" fill="#ef4444"/><circle cx="134" cy="42" r="2" fill="#22c55e"/><circle cx="164" cy="78" r="2" fill="#22c55e"/><circle cx="110" cy="88" r="2" fill="#ef4444"/><circle cx="72" cy="96" r="2" fill="#22c55e"/><text x="120" y="120" text-anchor="middle" fill="#86efac" font-size="10" font-weight="800">RUÍDO DIGITAL LVDS / BIT DEPTH</text></svg>`,
    causes: [
      { name: "Mau contato ou blindagem rompida no cabo LVDS / V-by-One", pct: 60 },
      { name: "Configuração de 8-bit vs 10-bit LVDS errada no Modo Serviço", pct: 25 },
      { name: "Solda fria no processador de vídeo", pct: 15 }
    ],
    voltages: [
      { name: "GND Blindagem LVDS", val: "0Ω ao chassi" }
    ],
    steps: [
      "Limpe os cabos LVDS e verifique o aterramento metálico da fita.",
      "Confira no Modo de Serviço a opção 8bit/10bit ou JEIDA/VESA.",
      "Teste outro cabo LVDS se disponível."
    ],
    tip: "Se o chuvisco só aparecer em uma porta HDMI específica, troque o cabo HDMI antes de abrir a TV."
  },
  {
    id: "controle-nao-funciona",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Não Responde ao Controle Remoto (Botão Local OK)",
    shortDesc: "Os botões da TV funcionam normalmente, mas o controle não atua (mesmo controle novo). (4 variações)",
    brands: "Todas as marcas",
    suspected: "Sensor IR / Capacitor em Fuga",
    tools: "Multímetro, Câmera do Celular",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="92" y="30" width="56" height="80" rx="8" fill="#1e293b" stroke="#64748b"/><circle cx="120" cy="48" r="5" fill="#ef4444"/><text x="120" y="126" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">SENSOR IR / RECEPÇÃO</text></svg>`,
    causes: [
      { name: "Capacitor cerâmico em fuga na plaquinha do sensor IR matando o sinal", pct: 45 },
      { name: "Receptor IR queimado ou oxidado", pct: 35 },
      { name: "Chicote do sensor rompido", pct: 20 }
    ],
    voltages: [
      { name: "VCC Sensor IR", val: "3.3V" },
      { name: "Pino Data IR", val: "3.3V em repouso (pulsa ao apertar tecla)" }
    ],
    steps: [
      "Aponte o controle para a câmera do celular para confirmar que o controle emite luz infravermelha.",
      "Meça os 3.3V e o pino DATA do receptor IR na TV enquanto aperta teclas.",
      "Se o pino DATA ficar travado em nível baixo, remova/teste o capacitor SMD paralelo na plaquinha do sensor."
    ],
    tip: "Em controles Bluetooth (Samsung/LG Smart Magic), apenas o botão Power usa IR — o resto depende do módulo Bluetooth!"
  }
];

// ============================================================
// 2. BÔNUS 2 — COMPONENTES & DICIONÁRIO DE SIGLAS
// ============================================================
const COMPONENTS_DATA = [
  {
    id: "fonte",
    name: "Placa Fonte (Power Supply)",
    code: "BN44 / EAY / 715G",
    desc: "Converte a tensão alternada da tomada (127V/220V) nas tensões contínuas reguladas: Standby (3.3V/5V), 12V para áudio/lógica e alta tensão para o driver dos LEDs.",
    voltages: "Standby 3.3V–5V | 12V–13V | VLED 60V–180V | PFC ~390V",
    symptoms: "TV não liga, LED standby apagado, estalos, sem iluminação de backlight.",
    caution: "Descarregue o capacitor grande do primário (até 400V) com lâmpada ou resistor de potência antes de tocar!"
  },
  {
    id: "main",
    name: "Placa Principal (Main Board)",
    code: "BN41 / BN94 / EAX / TPD",
    desc: "O cérebro da Smart TV. Recebe HDMI, USB, Wi-Fi, sintonizador e processa o sistema operacional (Tizen, WebOS, Android TV), enviando o sinal digital LVDS/eDP para a tela.",
    voltages: "1.1V Core | 1.5V DDR | 1.8V eMMC | 3.3V Lógica | 12V Painel",
    symptoms: "Travada no logo, sem HDMI, sem som, não conecta Wi-Fi, não obedece controle.",
    caution: "Evite soldar próximo ao processador BGA sem proteger os componentes vizinhos com fita Kapton."
  },
  {
    id: "tcon",
    name: "Placa T-Con (Timing Controller)",
    code: "TCON / V15 / RUNTK / BN95",
    desc: "Traduz o sinal LVDS/V-by-One vindo da Placa Principal em sinais sincronizados de linhas e colunas para o painel, além de gerar VGH, VGL, AVDD e VCOM.",
    voltages: "VIN 12V | VCC 3.3V | AVDD 15V–17V | VGH +26V a +30V | VGL -6V",
    symptoms: "Tela branca, imagem duplicada, negativa/solarizada, metade da tela apagada.",
    caution: "Em muitas TVs modernas (Samsung 4K recentes), a T-Con já vem integrada na própria Placa Principal!"
  },
  {
    id: "lvds",
    name: "Cabos Flat LVDS / eDP / V-by-One",
    code: "FFC 30/51/60/96 vias",
    desc: "Conduzem os pares diferenciais de vídeo em alta velocidade e os 12V de alimentação da Placa Principal até a T-Con ou diretamente até a régua V-Con.",
    voltages: "12V nos pinos de potência | ~1.2V nos pares diferenciais",
    symptoms: "Falta de cor, imagem com chuvisco colorido, tela branca, intermitência ao mexer.",
    caution: "Sempre destrave a trava flip do conector antes de puxar o cabo para não rasgar as trilhas douradas."
  },
  {
    id: "vcon",
    name: "Régua V-Con + Flats COF",
    code: "Régua de Vidro / Tab Drivers",
    desc: "Fica presa na borda inferior do vidro do display através dos delicados filmes flexíveis COF que contêm os microchips drivers de linha e coluna.",
    voltages: "VGH, VGL, CKV, STV, VCOM, sinais de dados gama",
    symptoms: "Linhas verticais finas, imagem tremendo, faixa preta vertical, tela congelando.",
    caution: "JAMAIS dobre, puxe ou molhe os flats COF. Qualquer micro-trinca no COF é irreversível sem estação ACF."
  },
  {
    id: "backlight",
    name: "Barras de LED (Backlight)",
    code: "Kit LED 3V / 6V Alumínio",
    desc: "Fileiras de LEDs SMD atrás do painel LCD que geram a luz branca através das folhas difusoras para tornar a imagem visível.",
    voltages: "3V ou 6V por LED individual (ligados em série/paralelo)",
    symptoms: "Tela totalmente preta com som normal, metade escura, tela azulada, pontos brancos fortes.",
    caution: "Ao remover o vidro da tela para acessar os LEDs, trabalhe sobre bancada plana, limpa e com ventosas."
  },
  {
    id: "wifi",
    name: "Módulo Wi-Fi / Bluetooth & Sensor IR",
    code: "WCK / LGSBW / IR-Key",
    desc: "Plaquinha auxiliar conectada por chicote à Placa Principal responsável pela rede sem fio, pareamento de controle Bluetooth e recepção infravermelha.",
    voltages: "3.3V (ou 5V) | Pinos USB D+ / D- (~0V a 3.3V)",
    symptoms: "Não acha rede Wi-Fi, controle mágico não pareia, travamento ou bootloop por curto no módulo.",
    caution: "Desconecte o módulo Wi-Fi sempre que pegar uma TV travando no logo para descartar curto no barramento USB interno."
  }
];

const GLOSSARY_TERMS = [
  { sigla: "VIN / VCC 12V", desc: "Alimentação principal que entra pelo cabo LVDS e passa pelo fusível SMD da T-Con." },
  { sigla: "AVDD (14V–17V)", desc: "Alimentação analógica dos drivers de coluna e da escala Gama. Se zerar, tela fica cinza/escura." },
  { sigla: "VGH / VON (+25V a +32V)", desc: "Tensão positiva alta que abre a porta dos transistores TFT do vidro. Essencial para aparecer imagem." },
  { sigla: "VGL / VOFF (-5V a -10V)", desc: "Tensão negativa que fecha/descarrega os pixels. Se faltar, dá imagem lenta com rastro." },
  { sigla: "VCOM (~5.5V–7V)", desc: "Tensão de referência comum do cristal líquido. Erro aqui causa cintilação ou cores lavadas." },
  { sigla: "CKV / CKVB / STVP", desc: "Pulsos de clock vertical das linhas do display. Fuga entre eles causa imagem duplicada e tremor." },
  { sigla: "VDD / VDDD (3.3V)", desc: "Alimentação lógica digital do chip processador da T-Con." },
  { sigla: "PS-ON / PWR-ON", desc: "Sinal de 3.3V que a Placa Principal manda para a Fonte acordar os 12V/24V." },
  { sigla: "BL-ON / ENA", desc: "Sinal de 3.3V que habilita o circuito inversor/driver das barras de LED." }
];

// ============================================================
// 3. BÔNUS 3 — FORNECEDORES
// ============================================================
const SUPPLIERS_DATA = [
  {
    cat: "led",
    name: "Distribuidoras Especializadas em Kits de LED",
    region: "Envio Nacional (SP / PR / MG)",
    badge: "✓ Padrão Bancada",
    desc: "Fornecedores focados em kits completos de barras de LED novas em alumínio (melhor dissipação de calor) com fita térmica dupla-face já aplicada.",
    tags: ["Barras em Alumínio", "3V e 6V", "Kit Completo", "Fita Térmica"]
  },
  {
    cat: "placas",
    name: "Centrais de Placas Testadas (Retiradas & Novas)",
    region: "Todo Brasil • Garantia 90 dias",
    badge: "✓ Lote Testado",
    desc: "Lojas técnicas especializadas em placas T-Con, Fonte e Principal retiradas de TVs com tela quebrada na garantia e testadas em bancada antes do envio.",
    tags: ["T-Con", "Placa Principal", "Placa Fonte", "Selo de Teste"]
  },
  {
    cat: "ferramentas",
    name: "Importadores de Testadores & Estações",
    region: "Marketplaces & Distribuidoras",
    badge: "✓ Ferramental",
    desc: "Testador digital de barras de LED (0-300V automático), testador de T-Con/LVDS com tela embutida, ventosas duplas para display e multímetro True RMS.",
    tags: ["Testador LED 300V", "Testador LVDS", "Ventosas Display", "Estação SMD"]
  },
  {
    cat: "insumos",
    name: "Fornecedores de Insumos, CIs & Memórias",
    region: "Atacado & Varejo Eletrônico",
    badge: "✓ Alta Rotatividade",
    desc: "Fita Kapton (3mm/5mm para isolamento CKV), álcool isopropílico 99.8%, pasta de solda, fusíveis SMD 2A/3A, CIs Gama AS15 e memórias eMMC gravadas.",
    tags: ["Fita Kapton", "eMMC Gravada", "CIs Gama AS15", "Fusíveis SMD"]
  }
];

// ============================================================
// INICIALIZAÇÃO DE ABAS E CONTEÚDO
// ============================================================
function initTabs() {
  const buttons = document.querySelectorAll(".app-tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  function activateTab(tabId) {
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-tab") === tabId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    panels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${tabId}`);
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");
      activateTab(tabId);
      history.replaceState(null, "", `#${tabId}`);
    });
  });

  const hash = window.location.hash.replace("#", "");
  if (["diagnostico", "bonus-1", "bonus-2", "bonus-3", "servico"].includes(hash)) {
    activateTab(hash);
  }

  const params = new URLSearchParams(window.location.search);
  const plano = params.get("plano");
  const badge = document.getElementById("planStatusBadge");
  if (plano === "basico" && badge) {
    badge.textContent = "✓ Modo Demonstração (Plano Básico)";
  }
}

function renderFaultCards(filterCat = "todos", brandFilter = "todas", query = "") {
  const grid = document.getElementById("faultsGrid");
  const countEl = document.getElementById("resultsCountLabel");
  if (!grid) return;

  const q = query.trim().toLowerCase();
  const filtered = FAULTS_DATA.filter((item) => {
    const matchCat = filterCat === "todos" || item.cat === filterCat;
    const matchBrand = brandFilter === "todas" || item.brandTags.includes(brandFilter);
    const hay = `${item.title} ${item.shortDesc} ${item.brands} ${item.suspected} ${item.catLabel} ${item.tip}`.toLowerCase();
    const matchQuery = !q || hay.includes(q);
    return matchCat && matchBrand && matchQuery;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "ficha encontrada" : "fichas encontradas"}`;
  }

  if (!filtered.length) {
    grid.innerHTML = `<div class="card-box" style="grid-column:1/-1;text-align:center;">Nenhum sintoma encontrado para "<strong>${query}</strong>". Tente palavras como <em>LED, T-Con, CKV, linhas, tela preta</em>.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="fault-card" data-fault-id="${item.id}" tabindex="0">
        <div class="fault-screen-preview">${item.svg}</div>
        <div class="fault-card-body">
          <div class="fault-badges">
            <span class="cat-badge">${item.catLabel}</span>
            <span class="viability-badge ${item.viabilityClass}">${item.viability}</span>
          </div>
          <h3 class="fault-card-title">${item.title}</h3>
          <p class="fault-card-desc">${item.shortDesc}</p>
          <div class="fault-card-footer">
            <span>Suspeita: ${item.suspected}</span>
            <span>Ver passo a passo →</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".fault-card").forEach((card) => {
    const open = () => openFaultModal(card.getAttribute("data-fault-id"));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function openFaultModal(faultId) {
  const item = FAULTS_DATA.find((f) => f.id === faultId);
  if (!item) return;

  const modal = document.getElementById("diagModal");
  document.getElementById("diagModalCat").textContent = `${item.catLabel} • ${item.viability}`;
  document.getElementById("diagModalTitle").textContent = item.title;

  const body = document.getElementById("diagModalBody");
  body.innerHTML = `
    <div class="diag-top-split">
      <div class="diag-visual-box">
        ${item.svg}
        <div style="font-size:0.74rem;color:#94a3b8;margin-top:8px;">Visualização típica na tela</div>
      </div>
      <div>
        <h4 style="font-size:0.86rem;font-weight:900;text-transform:uppercase;color:#1d4ed8;margin-bottom:10px;">Probabilidade das Causas</h4>
        ${item.causes
          .map(
            (c) => `
          <div class="cause-bar-row">
            <div class="cause-bar-label"><span>${c.name}</span><span>${c.pct}%</span></div>
            <div class="cause-bar-track"><div class="cause-bar-fill" style="width:${c.pct}%"></div></div>
          </div>
        `
          )
          .join("")}
        <div style="font-size:0.8rem;color:#475569;margin-top:8px;"><strong>Marcas/Linhas:</strong> ${item.brands}</div>
        <div style="font-size:0.8rem;color:#1d4ed8;margin-top:4px;"><strong>Ferramentas úteis:</strong> ${item.tools}</div>
      </div>
    </div>

    <div class="diag-section-box">
      <h4>⚡ Medições de Referência na Bancada</h4>
      <div class="voltages-grid">
        ${item.voltages
          .map(
            (v) => `
          <div class="voltage-pill">
            <div class="voltage-name">${v.name}</div>
            <div class="voltage-val">${v.val}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="diag-section-box">
      <h4>🔧 Passo a Passo Prático (Marque conforme testar)</h4>
      <div class="steps-checklist">
        ${item.steps
          .map(
            (step, idx) => `
          <label class="step-check-item">
            <input type="checkbox" class="diag-step-cb" />
            <span><strong>Passo ${idx + 1}:</strong> ${step}</span>
          </label>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="gold-tip-box">
      <strong>💡 Dica de Ouro da Bancada:</strong> ${item.tip}
    </div>
  `;

  body.querySelectorAll(".diag-step-cb").forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.closest(".step-check-item").classList.toggle("checked", cb.checked);
    });
  });

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function initDiagnosticControls() {
  let currentCat = "todos";
  let currentBrand = "todas";
  let currentQuery = "";

  const searchInput = document.getElementById("faultSearchInput");
  const brandSelect = document.getElementById("faultBrandFilter");
  const pills = document.querySelectorAll("#faultCategoryPills .filter-pill");

  searchInput?.addEventListener("input", () => {
    currentQuery = searchInput.value;
    renderFaultCards(currentCat, currentBrand, currentQuery);
  });

  brandSelect?.addEventListener("change", () => {
    currentBrand = brandSelect.value;
    renderFaultCards(currentCat, currentBrand, currentQuery);
  });

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      currentCat = pill.getAttribute("data-cat");
      pills.forEach((p) => p.classList.toggle("active", p === pill));
      renderFaultCards(currentCat, currentBrand, currentQuery);
    });
  });

  const modal = document.getElementById("diagModal");
  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  };
  document.getElementById("diagModalClose")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  renderFaultCards();

  const params = new URLSearchParams(window.location.search);
  const defeitoParam = params.get("defeito");
  if (defeitoParam) {
    const match = FAULTS_DATA.find((f) => f.id === defeitoParam) || FAULTS_DATA[0];
    if (match) openFaultModal(match.id);
  }
}

// ============================================================
// BÔNUS 1 — CALCULADORA + HISTÓRICO + PARCELAMENTO
// ============================================================
function formatBRL(val) {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function initCalculator() {
  const STORAGE_KEY = "tv_display_pro_quotes_v1";
  const presets = {
    led43: { name: 'Troca completa do kit de barras de LED — Smart TV 43"', parts: 145, shipping: 25, supplies: 15, fee: 4.5, hours: 2, price: 450 },
    led55: { name: 'Troca completa kit barras de LED — Smart TV 55" 4K', parts: 240, shipping: 35, supplies: 20, fee: 4.5, hours: 2.5, price: 680 },
    tcon: { name: "Reparo de placa T-Con / Isolamento técnico de display", parts: 10, shipping: 0, supplies: 15, fee: 4.0, hours: 1, price: 280 },
    main: { name: "Substituição de Placa Principal + Atualização", parts: 240, shipping: 35, supplies: 10, fee: 4.5, hours: 1.5, price: 560 },
    fonte: { name: "Reparo de Placa Fonte (componentes primário/secundário)", parts: 55, shipping: 15, supplies: 15, fee: 4.0, hours: 1.5, price: 360 },
    emmc: { name: "Troca e Regravação de Memória eMMC / NAND", parts: 65, shipping: 20, supplies: 20, fee: 4.5, hours: 2, price: 420 }
  };

  const fields = {
    name: document.getElementById("calcServiceName"),
    parts: document.getElementById("calcParts"),
    shipping: document.getElementById("calcShipping"),
    supplies: document.getElementById("calcSupplies"),
    fee: document.getElementById("calcFee"),
    hours: document.getElementById("calcHours"),
    price: document.getElementById("calcPrice")
  };

  function recalculate() {
    const parts = parseFloat(fields.parts.value) || 0;
    const shipping = parseFloat(fields.shipping.value) || 0;
    const supplies = parseFloat(fields.supplies.value) || 0;
    const feePct = (parseFloat(fields.fee.value) || 0) / 100;
    const hours = Math.max(0.5, parseFloat(fields.hours.value) || 1);
    const price = parseFloat(fields.price.value) || 0;

    const directCosts = parts + shipping + supplies;
    const feeAmount = price * feePct;
    const totalCost = directCosts + feeAmount;
    const netProfit = price - totalCost;
    const marginPct = price > 0 ? (netProfit / price) * 100 : 0;
    const hourly = netProfit / hours;
    const suggested = (1 - feePct) > 0.5 ? directCosts / (0.5 - feePct) : directCosts * 2.2;

    document.getElementById("kpiTotalCost").textContent = formatBRL(totalCost);
    const profitEl = document.getElementById("kpiNetProfit");
    profitEl.textContent = formatBRL(netProfit);
    profitEl.style.color = netProfit >= 0 ? "#16a34a" : "#dc2626";

    document.getElementById("kpiHourly").textContent = formatBRL(hourly);
    document.getElementById("kpiSuggested").textContent = formatBRL(Math.max(0, suggested));

    const clampedMargin = Math.max(0, Math.min(100, marginPct));
    const marginLabel = document.getElementById("kpiMarginLabel");
    const marginBar = document.getElementById("kpiMarginBar");
    marginLabel.textContent = `${marginPct.toFixed(1)}%`;
    marginLabel.style.color = marginPct >= 35 ? "#16a34a" : marginPct >= 15 ? "#d97706" : "#dc2626";
    marginBar.style.width = `${clampedMargin}%`;

    // Sugestão de repasse de taxa para parcelamento sem perder margem
    const p3 = price * 1.06;
    const p6 = price * 1.10;
    const p10 = price * 1.15;
    document.getElementById("installmentsStrip").innerHTML = `
      <div class="inst-box">3x s/ perder margem<strong>3x de ${formatBRL(p3 / 3)}</strong></div>
      <div class="inst-box">6x s/ perder margem<strong>6x de ${formatBRL(p6 / 6)}</strong></div>
      <div class="inst-box">10x s/ perder margem<strong>10x de ${formatBRL(p10 / 10)}</strong></div>
    `;

    const quoteText =
      `Olá! Segue o orçamento detalhado para sua Smart TV:\n` +
      `🔧 Serviço: ${fields.name.value}\n` +
      `💰 Valor à vista / PIX: ${formatBRL(price)}\n` +
      `💳 Cartão (até 3x): 3x de ${formatBRL(p3 / 3)}\n` +
      `🛡️ Garantia do serviço: 90 dias\n` +
      `⏱️ Prazo estimado: 1 a 2 dias úteis após aprovação.\n` +
      `Podemos confirmar para iniciar o reparo?`;
    document.getElementById("quotePreviewBox").textContent = quoteText;

    return { name: fields.name.value, price, netProfit };
  }

  function renderSavedQuotes() {
    const listEl = document.getElementById("savedQuotesList");
    if (!listEl) return;
    let items = [];
    try {
      items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      items = [];
    }

    if (!items.length) {
      listEl.innerHTML = `<div style="font-size:0.8rem;color:#94a3b8;">Nenhum orçamento salvo ainda. Clique em "Salvar no Histórico" para guardar.</div>`;
      return;
    }

    listEl.innerHTML = items
      .slice(0, 5)
      .map(
        (it, i) => `
      <div class="saved-quote-item">
        <div>
          <strong>${it.name}</strong>
          <div style="color:#64748b;font-size:0.75rem;">Cobrado: ${formatBRL(it.price)} • Lucro: <span style="color:#16a34a;font-weight:700;">${formatBRL(it.netProfit)}</span></div>
        </div>
        <button type="button" class="preset-btn" data-del-quote="${i}" style="background:#fef2f2;border-color:#fecaca;color:#dc2626;">Remover</button>
      </div>
    `
      )
      .join("");

    listEl.querySelectorAll("[data-del-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-del-quote"), 10);
        items.splice(idx, 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        renderSavedQuotes();
      });
    });
  }

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = presets[btn.getAttribute("data-preset")];
      if (!p) return;
      fields.name.value = p.name;
      fields.parts.value = p.parts;
      fields.shipping.value = p.shipping;
      fields.supplies.value = p.supplies;
      fields.fee.value = p.fee;
      fields.hours.value = p.hours;
      fields.price.value = p.price;
      recalculate();
    });
  });

  Object.values(fields).forEach((el) => el?.addEventListener("input", recalculate));

  const copyBtn = document.getElementById("copyQuoteBtn");
  copyBtn?.addEventListener("click", async () => {
    const text = document.getElementById("quotePreviewBox").textContent;
    try {
      await navigator.clipboard.writeText(text);
      const old = copyBtn.textContent;
      copyBtn.textContent = "✓ Copiado!";
      setTimeout(() => (copyBtn.textContent = old), 2000);
    } catch {
      alert("Orçamento:\n\n" + text);
    }
  });

  document.getElementById("saveQuoteBtn")?.addEventListener("click", () => {
    const current = recalculate();
    let items = [];
    try {
      items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      items = [];
    }
    items.unshift(current);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 10)));
    renderSavedQuotes();
  });

  recalculate();
  renderSavedQuotes();
}

// ============================================================
// BÔNUS 2 — COMPONENTES & DICIONÁRIO DE SIGLAS
// ============================================================
function initComponentsGuide() {
  const grid = document.getElementById("componentsGrid");
  if (grid) {
    grid.innerHTML = COMPONENTS_DATA.map(
      (c) => `
      <article class="comp-card" id="comp-card-${c.id}">
        <div class="comp-header">
          <h3 style="font-size:1.04rem;font-weight:800;">${c.name}</h3>
          <span class="comp-code-pill">${c.code}</span>
        </div>
        <p style="font-size:0.88rem;color:#475569;">${c.desc}</p>
        <div class="comp-meta-list">
          <div><strong>⚡ Tensões típicas:</strong> ${c.voltages}</div>
          <div><strong>🚨 Sintomas de falha:</strong> ${c.symptoms}</div>
          <div style="color:#b45309;"><strong>⚠️ Cuidado:</strong> ${c.caution}</div>
        </div>
      </article>
    `
    ).join("");
  }

  const glossaryEl = document.getElementById("glossaryGrid");
  if (glossaryEl) {
    glossaryEl.innerHTML = GLOSSARY_TERMS.map(
      (g) => `
      <div class="glossary-card">
        <div class="glossary-sigla">${g.sigla}</div>
        <p style="font-size:0.82rem;color:#475569;">${g.desc}</p>
      </div>
    `
    ).join("");
  }

  function selectComponent(compId) {
    const c = COMPONENTS_DATA.find((item) => item.id === compId);
    if (!c) return;

    document.getElementById("focusCompTitle").textContent = `${c.name} (${c.code})`;
    document.getElementById("focusCompDesc").textContent = c.desc;
    document.getElementById("focusCompDetails").innerHTML = `
      <div class="comp-meta-list">
        <div class="voltage-pill"><div class="voltage-name">Tensões de Referência</div><div class="voltage-val">${c.voltages}</div></div>
        <div><strong>Sintomas clássicos:</strong> ${c.symptoms}</div>
        <div class="gold-tip-box" style="padding:10px 12px;margin-top:4px;"><strong>⚠️ Segurança:</strong> ${c.caution}</div>
      </div>
    `;

    document.querySelectorAll(".comp-card").forEach((el) => el.classList.remove("highlighted"));
    document.getElementById(`comp-card-${compId}`)?.classList.add("highlighted");
  }

  document.querySelectorAll(".tv-zone").forEach((zone) => {
    zone.addEventListener("click", () => {
      selectComponent(zone.getAttribute("data-comp"));
    });
  });

  selectComponent("tcon");
}

// ============================================================
// BÔNUS 3 — FORNECEDORES & CHECKLIST
// ============================================================
function initSuppliers(cat = "todos") {
  const grid = document.getElementById("suppliersGrid");
  if (!grid) return;

  const list = SUPPLIERS_DATA.filter((s) => cat === "todos" || s.cat === cat);
  grid.innerHTML = list
    .map(
      (s) => `
      <article class="supplier-card">
        <div class="supplier-top">
          <div>
            <h3 style="font-size:1.05rem;font-weight:800;">${s.name}</h3>
            <div style="font-size:0.78rem;color:#64748b;font-weight:600;margin-top:2px;">📍 ${s.region}</div>
          </div>
          <span class="verified-pill">${s.badge}</span>
        </div>
        <p style="font-size:0.88rem;color:#475569;">${s.desc}</p>
        <div class="supplier-tags">
          ${s.tags.map((t) => `<span class="supplier-tag">${t}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function initSupplierControls() {
  const pills = document.querySelectorAll("#supplierCategoryPills .filter-pill");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.toggle("active", p === pill));
      initSuppliers(pill.getAttribute("data-scat"));
    });
  });
  initSuppliers("todos");

  document.querySelectorAll("#buyingChecklist input").forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.closest(".step-check-item").classList.toggle("checked", cb.checked);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initDiagnosticControls();
  initCalculator();
  initComponentsGuide();
  initSupplierControls();
});
