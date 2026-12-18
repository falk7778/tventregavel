// ============================================================
// 1. BANCO DE DIAGNÓSTICOS VISUAIS (150+ SINTOMAS AGRUPADOS)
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
    shortDesc: "TV liga, sai áudio normalmente, mas a tela fica totalmente apagada. (14 variações)",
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
      "Encoste uma lanterna forte na tela em ambiente escuro: se enxergar o menu ou imagem fraca no fundo, o display e a T-Con estão funcionando.",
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
    shortDesc: "Metade da tela ou faixa inferior fica escura/sombreada enquanto a outra parte ilumina. (11 variações)",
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
      "Troque sempre o conjunto completo de barras para evitar desbalanceamento."
    ],
    tip: "Em TVs Edge-LED (Samsung NU7100/RU7100), quando metade apaga, quase sempre há conector derretido ou barra de um lado queimada."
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
      { name: "Tensão LED", val: "Normal (o LED acende azul)" }
    ],
    steps: [
      "Confira no Menu → Imagem se a temperatura não está em 'Frio extremo'.",
      "Se até o menu branco da TV estiver roxo/azulado, são os LEDs do backlight.",
      "Substitua todas as barras de LED e reduza a luz de fundo para 75%."
    ],
    tip: "Muito clássico nas LG séries UJ e UK. Mostre ao cliente antes que as barras apaguem de vez."
  },
  {
    id: "backlight-piscando",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Tela Pisca / Backlight Apaga e Acende Sozinho",
    shortDesc: "Imagem aparece e pisca em flashes, ou apaga totalmente em cenas claras. (7 variações)",
    brands: "TCL, Philco, Samsung, LG",
    suspected: "LED com Solda Fria / Capacitor Fonte",
    tools: "Multímetro, Testador de LED, Ferro de Solda",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><rect x="16" y="16" width="208" height="108" fill="#fef08a" opacity="0.22" stroke="#facc15" stroke-dasharray="6 4"/><path d="M124 36l-18 32h18l-8 32 24-38h-18z" fill="#facc15"/><text x="120" y="118" text-anchor="middle" fill="#fde047" font-size="10" font-weight="800">BACKLIGHT PISCANDO</text></svg>`,
    causes: [
      { name: "LED intermitente abrindo circuito quando esquenta", pct: 65 },
      { name: "Capacitor eletrolítico esgotado na linha VLED", pct: 25 },
      { name: "Conector entre barras frouxo", pct: 10 }
    ],
    voltages: [
      { name: "VLED+", val: "Oscila no momento da piscada" }
    ],
    steps: [
      "Baixe o brilho/backlight do menu para 30%: se parar de piscar, confirma LED intermitente ou capacitor de filtro.",
      "Inspecione os capacitores do secundário do driver LED buscando ESR alto.",
      "Teste as barras com testador por 3 minutos observando a corrente."
    ],
    tip: "Se piscar só quando a imagem fica toda branca (pico de corrente), há LEDs no limite da vida útil."
  },
  {
    id: "mancha-escura-tela",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["lg", "samsung", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Bolinhas Brancas Muito Fortes (Efeito Holofote)",
    shortDesc: "Pontos redondos extremamente claros na tela, visíveis em fundos claros. (6 variações)",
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
    tip: "Nunca use supercola comum: o vapor esbranquiça a lente e cria mancha permanente!"
  },
  {
    id: "bordas-claras-vazamento",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    brandTags: ["samsung", "lg", "tcl"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Vazamento de Luz Forte nas Bordas / Acrílico Trincado",
    shortDesc: "Feixes brancos intensos subindo da borda inferior (como fachos de lanterna). (5 variações)",
    brands: "Samsung NU7100 / RU7100 / TU7000 (Edge LED)",
    suspected: "Guia de Luz Acrílico Trincado",
    tools: "Inspeção Interna / Troca de Acrílico",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><polygon points="50,130 32,45 68,45" fill="#ffffff" opacity="0.5"/><polygon points="140,130 116,35 164,35" fill="#ffffff" opacity="0.65"/><text x="120" y="28" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="800">ACRÍLICO QUEIMADO / TRINCADO</text></svg>`,
    causes: [
      { name: "Barras Edge-LED derreteram/trincaram a borda do acrílico guia de luz", pct: 95 }
    ],
    voltages: [
      { name: "VLED", val: "Normal ou elevado" }
    ],
    steps: [
      "Ao abrir a tela, inspecione toda a borda inferior do acrílico grosso (LGP).",
      "Em casos leves, polimento fino reduz o feixe; em casos profundos, troque o acrílico LGP."
    ],
    tip: "Avise o cliente da série NU/RU antes da abertura sobre possível dano térmico no acrílico."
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
      "Inspecione com lupa os flats COF inferiores buscando oxidação esverdeada.",
      "Observe se pressionar levemente a aba do conector altera a linha."
    ],
    tip: "Pergunte se o cliente borrifou limpa-vidros direto na tela: o líquido escorre e oxida os flats COF inferiores."
  },
  {
    id: "faixa-vertical-larga",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    brandTags: ["samsung", "lg", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Faixa Vertical Larga Preta, Branca ou Colorida",
    shortDesc: "Bloco vertical inteiro (1/4 ou 1/6 da tela) apagado, branco ou cheio de listras. (8 variações)",
    brands: "Samsung, LG, Philco, Sony, Philips",
    suspected: "Cabo Flat / T-Con / COF",
    tools: "Multímetro, Álcool Isopropílico",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="220" height="120" fill="#0ea5e9" opacity="0.25"/><rect x="148" y="10" width="44" height="120" fill="#020617" stroke="#ef4444" stroke-width="1.5"/><line x1="156" y1="10" x2="156" y2="130" stroke="#38bdf8" stroke-width="2"/><line x1="164" y1="10" x2="164" y2="130" stroke="#ef4444" stroke-width="2"/></svg>`,
    causes: [
      { name: "Mal contato em um dos dois cabos flat da T-Con para V-Con", pct: 48 },
      { name: "CI driver de coluna (COF) correspondente à faixa em curto", pct: 37 },
      { name: "Trilha rompida no conector FFC", pct: 15 }
    ],
    voltages: [
      { name: "AVDD", val: "14V a 17V" },
      { name: "HAVDD", val: "7V a 8.5V" },
      { name: "VCC 3.3V", val: "3.3V" }
    ],
    steps: [
      "Desconecte e limpe os cabos flat entre T-Con e V-Con.",
      "Inverta os cabos flat (se forem simétricos) para saber se o defeito acompanha o cabo.",
      "Verifique aquecimento anormal no COF correspondente."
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
      { name: "Curto interno nas linhas de clock lateral (CKV / CKVB)", pct: 68 },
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
    title: "Tela Tipo Cortina Colorida / Listras que Somem",
    shortDesc: "Ao ligar, a tela aparece cheia de listras verticais coloridas tipo cortina. (7 variações)",
    brands: "TCL, Philco, LG, Samsung",
    suspected: "Falta de VGH / Curto em AVDD",
    tools: "Multímetro, Fonte Assimétrica",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="14" y="12" width="18" height="116" fill="#ef4444" opacity="0.65"/><rect x="36" y="12" width="22" height="116" fill="#22c55e" opacity="0.55"/><rect x="64" y="12" width="28" height="116" fill="#3b82f6" opacity="0.6"/><rect x="100" y="12" width="18" height="116" fill="#eab308" opacity="0.55"/><rect x="128" y="12" width="32" height="116" fill="#a855f7" opacity="0.55"/><rect x="168" y="12" width="56" height="116" fill="#06b6d4" opacity="0.45"/></svg>`,
    causes: [
      { name: "Falta de tensão VGH (+28V) ou VGL (-6V)", pct: 60 },
      { name: "Curto em capacitor SMD na linha AVDD da V-Con", pct: 28 },
      { name: "Defeito no CI DC-DC da T-Con", pct: 12 }
    ],
    voltages: [
      { name: "AVDD", val: "15V (se 0V, busque curto)" },
      { name: "VGH", val: "+27V" }
    ],
    steps: [
      "Meça AVDD, VGH e VGL na T-Con: se alguma estiver em 0V, desligue os flats do display.",
      "Se as tensões voltarem sem o display ligado, o curto está na régua V-Con.",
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
    title: "Mancha Preta Tipo Tinta Derramada / Teia",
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
      "Fotografe e envie ao cliente antes de desmontar qualquer placa."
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
    shortDesc: "Textos, logotipos e rostos aparecem duplicados verticalmente ou pulando. (13 variações)",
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
      "Faça o isolamento das trilhas CKV do lado defeituoso com fita Kapton estreita."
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
    shortDesc: "A imagem sobe e desce rapidamente ou treme em ciclos regulares de 1 a 2s. (9 variações)",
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
    shortDesc: "Os movimentos ficam borrados com rastro demorado na tela. (5 variações)",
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
      "Meça o ponto VGL na T-Con: se estiver próximo de 0V, os pixels não descarregam rápido.",
      "Teste com cada lado do painel desconectado para saber se há fuga derrubando VGL."
    ],
    tip: "Sem a tensão negativa VGL, o cristal líquido demora para apagar o quadro anterior."
  },
  {
    id: "metade-tela-congelada",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    brandTags: ["samsung", "lg", "sony", "tcl"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Metade da Tela Normal e Metade Preta / Borrada",
    shortDesc: "Um lado exibe imagem perfeita e a outra metade fica preta, cinza ou borrada. (7 variações)",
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
      "Meça todos os capacitores cerâmicos da régua V-Con do lado ruim buscando curto para GND."
    ],
    tip: "Em 4K grandes, um único capacitor SMD rachado na régua V-Con mata metade da tela."
  },
  {
    id: "tela-cinza-sem-osd",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    brandTags: ["tcl", "philco", "lg", "samsung"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Backlight Aceso, Tela Cinza Escura (Sem Menu)",
    shortDesc: "A tela ilumina levemente (cinza escura), tem som, mas não aparece menu. (6 variações)",
    brands: "TCL, Philco, LG, AOC, Samsung",
    suspected: "T-Con Sem 12V ou Sem Sinal LVDS",
    tools: "Multímetro",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="12" y="12" width="216" height="116" fill="#334155"/><text x="120" y="74" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="800">BACKLIGHT OK • TELA CINZA SEM MENU</text></svg>`,
    causes: [
      { name: "Falta de 12V na T-Con / V-Con (fusível ou MOSFET aberto)", pct: 55 },
      { name: "Curto em capacitor da linha AVDD/VGH desligando o DC-DC", pct: 30 },
      { name: "Cabo LVDS / V-by-One sem comunicação com a Main Board", pct: 15 }
    ],
    voltages: [
      { name: "VIN 12V", val: "12.0V na T-Con" },
      { name: "AVDD / VGH / VGL", val: "Presentes se DC-DC estiver ok" }
    ],
    steps: [
      "Meça 12V no fusível da T-Con/V-Con.",
      "Meça AVDD (~15V), VGH (~28V), VGL (~-6V) e VCC 3.3V."
    ],
    tip: "Painéis IPS/VA modernos ficam cinza-escuro quando falta tensão na T-Con."
  },
  {
    id: "tela-branca",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["lg", "samsung", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Tela Totalmente Branca ou Lavada (Sem Imagem)",
    shortDesc: "O backlight acende forte, a tela fica toda branca leitosa sem menu. (8 variações)",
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
      "Antes de trocar o fusível aberto, confira se não há curto para o terra na saída dele."
    ],
    tip: "Nunca faça jumper com fio grosso no fusível da T-Con: use fusível de 2A–3A."
  },
  {
    id: "imagem-negativa",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["lg", "samsung", "sony", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Solarizada, Negativa ou Cores Estouradas",
    shortDesc: "Rostos ficam alaranjados/azulados com aspecto de raio-X ou negativo. (9 variações)",
    brands: "LG, Samsung, Philips, Sony, AOC",
    suspected: "CI Gama (AS15/RM51) / LVDS Mode",
    tools: "Multímetro, Controle de Serviço, Ar Quente",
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
      "Se ocorreu do nada, meça os pontos GMA/VREF em ordem: saltos bruscos condenam o CI de Gama."
    ],
    tip: "Confira na aba 'Modo Serviço' deste app os códigos para alternar JEIDA/VESA."
  },
  {
    id: "sem-vermelho-verde",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Falta uma Cor ou Tela Esverdeada/Magenta",
    shortDesc: "Toda a imagem puxa para o verde, roxo ou azul forte. (6 variações)",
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
      "Meça ~1.2V em todos os pares diferenciais na entrada da T-Con."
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
    shortDesc: "Após troca de Placa Principal ou T-Con, tudo aparece invertido. (5 variações)",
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
      "Acesse o Modo de Serviço da marca (aba 'Modo Serviço').",
      "Localize 'Mirror', 'HV Flip' ou 'Panel Setting' e altere."
    ],
    tip: "Em TCL/Philco Android, confira também o Project ID correto para o código do painel."
  },
  {
    id: "imagem-mosaico",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Imagem Pixelada / Blocos Quadriculados (Mosaico)",
    shortDesc: "A tela exibe quadradinhos coloridos ou imagem embaralhada inclusive no menu. (6 variações)",
    brands: "Samsung, LG, TCL, Philco",
    suspected: "Memória RAM / BGA Main / T-Con",
    tools: "Estação de Ar Quente, Multímetro",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="20" y="20" width="40" height="30" fill="#3b82f6" opacity="0.7"/><rect x="65" y="20" width="40" height="30" fill="#ef4444" opacity="0.6"/><rect x="110" y="20" width="40" height="30" fill="#22c55e" opacity="0.6"/><rect x="40" y="60" width="45" height="30" fill="#facc15" opacity="0.6"/><rect x="95" y="60" width="55" height="30" fill="#a855f7" opacity="0.65"/><text x="120" y="122" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="800">MOSAICO / ERRO DE MEMÓRIA DDR</text></svg>`,
    causes: [
      { name: "Solda fria BGA na memória RAM DDR da Main Board", pct: 58 },
      { name: "Defeito no chip controlador da placa T-Con", pct: 27 },
      { name: "Tensão de 1.5V/1.35V da memória DDR com ripple", pct: 15 }
    ],
    voltages: [
      { name: "VDD_DDR", val: "1.35V ou 1.50V sem ripple" }
    ],
    steps: [
      "Teste se os quadrados aparecem também no Menu nativo da TV.",
      "Meça a tensão da memória DDR na Main Board."
    ],
    tip: "Se o menu da TV estiver perfeito e só o vídeo pixelar, foque em software/HDMI."
  },
  {
    id: "tv-nao-liga",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "lg", "tcl", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Não Liga (Standby Apagado ou Piscando)",
    shortDesc: "TV não responde ao controle nem ao botão power; LED apagado ou pisca. (15 variações)",
    brands: "LG, Samsung, Sony, Philco, TCL",
    suspected: "Placa Fonte / Curto Main",
    tools: "Multímetro, Lâmpada Série, Capacímetro",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#020617"/><circle cx="120" cy="118" r="5" fill="#ef4444"/><path d="M120 44v28M100 54a26 26 0 1 0 40 0" stroke="#475569" stroke-width="5" fill="none" stroke-linecap="round"/><text x="120" y="102" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">STANDBY APAGADO OU PISCANDO</text></svg>`,
    causes: [
      { name: "Diodo retificador / capacitor / CI PWM no primário da fonte", pct: 55 },
      { name: "Curto na Placa Principal derrubando 3.3V/5V de standby", pct: 30 },
      { name: "Curto na T-Con ou Display bloqueando Power-On", pct: 15 }
    ],
    voltages: [
      { name: "Standby (A3.5V / A5V)", val: "3.3V ou 5.0V" },
      { name: "Capacitor Primário", val: "~170V (127V) / ~310V (220V)" },
      { name: "PFC Ativo", val: "~380V a 400V" }
    ],
    steps: [
      "Desconecte o cabo que vai da Placa Fonte para a Placa Principal: em muitas Samsung/LG o backlight acende sozinho.",
      "Meça o Standby na fonte desconectada da Main.",
      "Se o standby normalizar, investigue curto nos reguladores da Placa Principal."
    ],
    tip: "Desconectar o cabo da Main Board leva 10 segundos e separa defeito de Fonte de defeito de Main."
  },
  {
    id: "reiniciando-logo",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Liga, Mostra o Logo e Reinicia em Loop",
    shortDesc: "Aparece o logotipo da marca por 2 segundos e a TV desliga ou entra em loop. (12 variações)",
    brands: "Samsung UN/TU, Philco, TCL, AOC, Semp",
    suspected: "NAND/eMMC / Curto no Painel / LED",
    tools: "Multímetro, Pendrive USB, Gravador eMMC",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><rect x="45" y="42" width="150" height="40" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/><text x="120" y="67" text-anchor="middle" fill="#60a5fa" font-size="14" font-weight="900">SMART TV...</text><path d="M106 102a14 14 0 1 1 4 10" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    causes: [
      { name: "Memória Flash (NAND/eMMC) corrompida", pct: 45 },
      { name: "Proteção por curto no display (T-Con / V-Con)", pct: 35 },
      { name: "Barra de LED abrindo ao atingir pico de corrente", pct: 20 }
    ],
    voltages: [
      { name: "Sub-fontes Main", val: "1.1V, 1.5V, 1.8V, 3.3V estáveis" }
    ],
    steps: [
      "Desconecte o flat da tela e ligue a TV: se parar de reiniciar, o curto está na tela.",
      "Teste desconectar a plaquinha Wi-Fi/Bluetooth.",
      "Se continuar reiniciando, faça atualização via USB ou regravação da eMMC."
    ],
    tip: "Em Samsung TU7000/TU8000/AU7700, desligar o cabo flat da tela prova imediatamente se o bootloop vem do vidro."
  },
  {
    id: "desliga-apos-minutos",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "lg", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Funciona Normal e Desliga Após 10 a 30 Minutos",
    shortDesc: "O aparelho liga perfeito, mas depois de aquecer desliga sozinho. (7 variações)",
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
      "Deixe a TV aberta com ventilador apontado para a Placa Principal.",
      "Troque pasta térmica / thermal pad do processador.",
      "Se desligar só o backlight mantendo o som, o defeito térmico está nas barras de LED."
    ],
    tip: "Use termômetro infravermelho no regulador de 1.1V e no processador logo antes de desligar."
  },
  {
    id: "estalos-fonte",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    brandTags: ["samsung", "lg", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Fonte Estalando / Barulho de 'Tic-Tic' Sem Ligar",
    shortDesc: "Ao colocar na tomada, ouve-se estalo contínuo vindo de trás e a TV não liga. (5 variações)",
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
      "Desconecte o cabo da Placa Principal: se o 'tic-tic' parar, o curto está na Main.",
      "Se continuar estalando sozinha, teste todos os diodos rápidos do secundário."
    ],
    tip: "Um capacitor eletrolítico de 10uF–47uF seco perto do CI PWM da fonte também causa esse sintoma."
  },
  {
    id: "sem-som",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["lg", "samsung", "tcl", "philco"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Perfeita mas TV Totalmente Sem Som",
    shortDesc: "Imagem limpa em HDMI e TV aberta, mas não sai áudio nos alto-falantes. (5 variações)",
    brands: "LG, Samsung, Philco, AOC, TCL",
    suspected: "Amplificador Áudio / Falantes",
    tools: "Multímetro, Alto-Falante Teste",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="14" y="14" width="212" height="112" rx="4" fill="#0ea5e9" opacity="0.22"/><path d="M84 70h16l18-16v32l-18-16H84z" fill="#f8fafc"/><line x1="132" y1="56" x2="156" y2="80" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><line x1="156" y1="56" x2="132" y2="80" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/></svg>`,
    causes: [
      { name: "Configuração travada em Saída Óptica / Bluetooth / P2", pct: 40 },
      { name: "CI Amplificador Classe D sem alimentação PVDD", pct: 38 },
      { name: "Alto-falantes abertos", pct: 22 }
    ],
    voltages: [
      { name: "PVDD (Amplificador)", val: "12V a 24V DC" },
      { name: "Impedância Falante", val: "6Ω a 8Ω" }
    ],
    steps: [
      "Confira no menu se não está em Bluetooth/Óptica e teste o P2.",
      "Meça a resistência dos dois alto-falantes e PVDD no CI de áudio."
    ],
    tip: "Muitos retornos simples são apenas o conector P2 do fone travado mecanicamente!"
  },
  {
    id: "sem-sinal-hdmi",
    cat: "audio",
    catLabel: "Áudio, HDMI & Smart",
    brandTags: ["samsung", "lg", "tcl", "philco", "sony"],
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "HDMI Sem Sinal / Tela Azul de 'Sem Sinal'",
    shortDesc: "TV liga e mostra menus perfeitamente, mas portas HDMI não reconhecem. (6 variações)",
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
      { name: "Pino 18 HDMI (5V)", val: "5.0V" },
      { name: "Hot Plug Detect (Pino 19)", val: "3.3V a 5V" }
    ],
    steps: [
      "Inspecione os pinos do conector HDMI com lupa.",
      "Meça as linhas de dados em diodo comparando com uma porta boa.",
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
    shortDesc: "TV não encontra redes Wi-Fi ou trava ao tentar ligar Wi-Fi/Bluetooth. (6 variações)",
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
      { name: "VCC Módulo Wi-Fi", val: "3.3V (ou 5V)" }
    ],
    steps: [
      "Desconecte, limpe e reposicione o cabo flat do módulo Wi-Fi.",
      "Meça 3.3V no conector do módulo na Placa Principal."
    ],
    tip: "Módulo Wi-Fi em curto chega a travar a TV inteira no logotipo."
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
    desc: "Converte a tensão alternada da tomada (127V/220V) nas tensões contínuas reguladas: Standby (3.3V/5V), 12V e alta tensão para os LEDs.",
    voltages: "Standby 3.3V–5V | 12V–13V | VLED 60V–180V | PFC ~390V",
    symptoms: "TV não liga, LED standby apagado, estalos, sem iluminação de backlight.",
    caution: "Descarregue o capacitor grande do primário (até 400V) com lâmpada ou resistor antes de tocar!"
  },
  {
    id: "main",
    name: "Placa Principal (Main Board)",
    code: "BN41 / BN94 / EAX / TPD",
    desc: "O cérebro da Smart TV. Recebe HDMI, USB, Wi-Fi, sintonizador e envia o sinal digital LVDS/eDP para a tela.",
    voltages: "1.1V Core | 1.5V DDR | 1.8V eMMC | 3.3V Lógica | 12V Painel",
    symptoms: "Travada no logo, sem HDMI, sem som, não conecta Wi-Fi.",
    caution: "Proteja componentes próximos ao BGA com fita Kapton antes de usar ar quente."
  },
  {
    id: "tcon",
    name: "Placa T-Con (Timing Controller)",
    code: "TCON / V15 / RUNTK / BN95",
    desc: "Traduz o sinal LVDS/V-by-One vindo da Placa Principal em sinais de linhas e colunas, gerando VGH, VGL, AVDD e VCOM.",
    voltages: "VIN 12V | VCC 3.3V | AVDD 15V–17V | VGH +26V a +30V | VGL -6V",
    symptoms: "Tela branca, imagem duplicada, negativa/solarizada, metade apagada.",
    caution: "Em muitas Samsung 4K recentes, a T-Con já vem integrada na Placa Principal!"
  },
  {
    id: "lvds",
    name: "Cabos Flat LVDS / eDP / V-by-One",
    code: "FFC 30/51/60/96 vias",
    desc: "Conduzem os pares diferenciais de vídeo em alta velocidade e os 12V de alimentação até a T-Con/V-Con.",
    voltages: "12V nos pinos de potência | ~1.2V nos pares diferenciais",
    symptoms: "Falta de cor, chuvisco colorido, tela branca, intermitência.",
    caution: "Destrave sempre a trava flip do conector antes de puxar o cabo."
  },
  {
    id: "vcon",
    name: "Régua V-Con + Flats COF",
    code: "Régua de Vidro / Tab Drivers",
    desc: "Fica presa na borda inferior do vidro do display através dos filmes flexíveis COF com os drivers de linha e coluna.",
    voltages: "VGH, VGL, CKV, STV, VCOM, sinais gama",
    symptoms: "Linhas verticais finas, imagem tremendo, faixa preta vertical.",
    caution: "JAMAIS dobre, puxe ou molhe os flats COF."
  },
  {
    id: "backlight",
    name: "Barras de LED (Backlight)",
    code: "Kit LED 3V / 6V Alumínio",
    desc: "Fileiras de LEDs SMD atrás do painel LCD que geram a iluminação branca para tornar a imagem visível.",
    voltages: "3V ou 6V por LED individual",
    symptoms: "Tela preta com som normal, metade escura, tela azulada/roxa.",
    caution: "Ao remover o vidro da tela, use bancada plana e ventosas."
  },
  {
    id: "wifi",
    name: "Módulo Wi-Fi / Bluetooth & Sensor IR",
    code: "WCK / LGSBW / IR-Key",
    desc: "Plaquinha auxiliar conectada à Placa Principal responsável por Wi-Fi, Bluetooth e controle remoto.",
    voltages: "3.3V (ou 5V) | Pinos USB D+ / D-",
    symptoms: "Não acha rede Wi-Fi, controle mágico não pareia, travamento no logo.",
    caution: "Desconecte o módulo Wi-Fi ao pegar TV em bootloop para descartar curto."
  }
];

const GLOSSARY_TERMS = [
  { sigla: "VIN / VCC 12V", desc: "Alimentação principal que entra pelo cabo LVDS e passa pelo fusível SMD da T-Con." },
  { sigla: "AVDD (14V–17V)", desc: "Alimentação analógica dos drivers de coluna e da escala Gama. Se zerar, tela fica cinza/escura." },
  { sigla: "VGH / VON (+25V a +32V)", desc: "Tensão positiva alta que abre a porta dos transistores TFT do vidro." },
  { sigla: "VGL / VOFF (-5V a -10V)", desc: "Tensão negativa que fecha/descarrega os pixels. Se faltar, dá imagem lenta com rastro." },
  { sigla: "VCOM (~5.5V–7V)", desc: "Tensão de referência comum do cristal líquido. Erro aqui causa cintilação ou cores lavadas." },
  { sigla: "CKV / CKVB / STVP", desc: "Pulsos de clock vertical das linhas do display. Fuga entre eles causa imagem duplicada." },
  { sigla: "VDD / VDDD (3.3V)", desc: "Alimentação lógica digital do chip processador da T-Con." },
  { sigla: "PS-ON / PWR-ON", desc: "Sinal de 3.3V que a Placa Principal manda para a Fonte acordar os 12V/24V." },
  { sigla: "BL-ON / ENA", desc: "Sinal de 3.3V que habilita o circuito driver das barras de LED." }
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
    desc: "Fornecedores focados em kits completos de barras de LED novas em alumínio com fita térmica dupla-face já aplicada.",
    tags: ["Barras em Alumínio", "3V e 6V", "Kit Completo", "Fita Térmica"]
  },
  {
    cat: "placas",
    name: "Centrais de Placas Testadas (Retiradas & Novas)",
    region: "Todo Brasil • Garantia 90 dias",
    badge: "✓ Lote Testado",
    desc: "Lojas técnicas especializadas em placas T-Con, Fonte e Principal retiradas de TVs novas com tela quebrada e testadas antes do envio.",
    tags: ["T-Con", "Placa Principal", "Placa Fonte", "Selo de Teste"]
  },
  {
    cat: "ferramentas",
    name: "Importadores de Testadores & Estações",
    region: "Marketplaces & Distribuidoras",
    badge: "✓ Ferramental",
    desc: "Testador digital de barras de LED (0-300V), testador de T-Con/LVDS com tela, ventosas duplas para display e multímetro True RMS.",
    tags: ["Testador LED 300V", "Testador LVDS", "Ventosas Display", "Estação SMD"]
  },
  {
    cat: "insumos",
    name: "Fornecedores de Insumos, CIs & Memórias",
    region: "Atacado & Varejo Eletrônico",
    badge: "✓ Alta Rotatividade",
    desc: "Fita Kapton (3mm/5mm para isolamento CKV), álcool isopropílico 99.8%, fusíveis SMD 2A/3A, CIs Gama AS15 e eMMC gravadas.",
    tags: ["Fita Kapton", "eMMC Gravada", "CIs Gama AS15", "Fusíveis SMD"]
  }
];

const SCREEN_META = {
  inicio: { title: "Painel da Bancada", sub: "Triagem rápida, atalhos e ferramentas" },
  diagnostico: { title: "Diagnóstico Visual", sub: "150+ sintomas organizados por imagem" },
  favoritos: { title: "Salvos na Bancada", sub: "Seus defeitos fixados para consulta rápida" },
  "bonus-1": { title: "Calculadora de Lucros", sub: "Bônus #1 • Custos, margem e orçamento WhatsApp" },
  "bonus-2": { title: "Placas & Siglas", sub: "Bônus #2 • Mapa traseiro e tensões de referência" },
  "bonus-3": { title: "Fornecedores & LEDs", sub: "Bônus #3 • Compras sem erro e guia LED 3V/6V" },
  servico: { title: "Modo Serviço & Códigos", sub: "Sequências secretas e códigos de piscadas" }
};

// ============================================================
// FAVORITOS & TOAST
// ============================================================
const FAV_KEY = "tv_display_pro_favs_v1";

function getFavs() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); }
  catch { return []; }
}

function saveFavs(list) {
  localStorage.setItem(FAV_KEY, JSON.stringify(list));
  updateFavCounters();
}

function updateFavCounters() {
  const count = getFavs().length;
  const s = document.getElementById("sidebarFavCount");
  const t = document.getElementById("topbarFavCount");
  if (s) s.textContent = count;
  if (t) t.textContent = count;
}

function showToast(msg) {
  const toast = document.getElementById("appToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

// ============================================================
// NAVEGAÇÃO ESTILO APP (SIDEBAR + BOTTOM NAV + ATALHOS)
// ============================================================
let switchAppScreen;

function initNavigation() {
  const allTabBtns = document.querySelectorAll("[data-tab]");
  const screens = document.querySelectorAll(".app-screen");
  const topTitle = document.getElementById("topbarTitle");
  const topSub = document.getElementById("topbarSubtitle");

  switchAppScreen = function (tabId) {
    if (!SCREEN_META[tabId]) tabId = "inicio";

    allTabBtns.forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabId;
      btn.classList.toggle("active", active);
    });

    screens.forEach((sc) => {
      sc.classList.toggle("active", sc.id === `panel-${tabId}`);
    });

    if (topTitle) topTitle.textContent = SCREEN_META[tabId].title;
    if (topSub) topSub.textContent = SCREEN_META[tabId].sub;

    if (tabId === "favoritos") renderFavoritesGrid();

    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", `#${tabId}`);
  };

  allTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchAppScreen(btn.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchAppScreen(btn.getAttribute("data-jump-tab"));
    });
  });

  // Home Quick Search jumps directly to Diagnostic Catalog
  const homeSearch = document.getElementById("homeQuickSearch");
  homeSearch?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const mainSearch = document.getElementById("faultSearchInput");
      if (mainSearch) {
        mainSearch.value = homeSearch.value;
        mainSearch.dispatchEvent(new Event("input"));
      }
      switchAppScreen("diagnostico");
    }
  });

  // Triagem de 1 clique
  document.querySelectorAll("[data-triage-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-triage-cat");
      switchAppScreen("diagnostico");
      const targetPill = document.querySelector(`#faultCategoryPills .filter-pill[data-cat="${cat}"]`);
      targetPill?.click();
    });
  });

  const hash = window.location.hash.replace("#", "");
  const params = new URLSearchParams(window.location.search);
  if (params.get("defeito")) {
    switchAppScreen("diagnostico");
  } else if (hash && SCREEN_META[hash]) {
    switchAppScreen(hash);
  }

  const plano = params.get("plano");
  const badge = document.getElementById("planStatusBadge");
  if (plano === "basico" && badge) {
    badge.textContent = "✓ Modo Demonstração (Básico)";
  }

  // Modal "Usar no Celular"
  const installModal = document.getElementById("installGuideModal");
  document.getElementById("btnAppGuide")?.addEventListener("click", () => {
    installModal?.classList.add("active");
  });
  document.getElementById("installGuideClose")?.addEventListener("click", () => {
    installModal?.classList.remove("active");
  });
  installModal?.addEventListener("click", (e) => {
    if (e.target === installModal) installModal.classList.remove("active");
  });
}

// ============================================================
// RENDERIZAÇÃO DOS CARTÕES & FAVORITOS
// ============================================================
function buildFaultCardHtml(item, favs) {
  const isFav = favs.includes(item.id);
  return `
    <article class="fault-card" data-fault-id="${item.id}" tabindex="0">
      <button type="button" class="fav-star-btn ${isFav ? "saved" : ""}" data-fav-id="${item.id}" title="${isFav ? "Remover dos salvos" : "Salvar na bancada"}">
        ${isFav ? "★" : "☆"}
      </button>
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
          <span>Abrir ficha →</span>
        </div>
      </div>
    </article>
  `;
}

function attachCardEvents(container, rerenderFn) {
  container.querySelectorAll(".fav-star-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-fav-id");
      const favs = getFavs();
      const idx = favs.indexOf(id);
      if (idx >= 0) {
        favs.splice(idx, 1);
        showToast("Removido dos salvos");
      } else {
        favs.push(id);
        showToast("⭐ Salvo na aba Bancada!");
      }
      saveFavs(favs);
      rerenderFn();
    });
  });

  container.querySelectorAll(".fault-card").forEach((card) => {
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

function renderFavoritesGrid() {
  const grid = document.getElementById("favoritesGrid");
  if (!grid) return;
  const favs = getFavs();
  const items = FAULTS_DATA.filter((f) => favs.includes(f.id));

  if (!items.length) {
    grid.innerHTML = `
      <div class="card-box" style="grid-column:1/-1;text-align:center;padding:34px 20px;">
        <div style="font-size:2rem;margin-bottom:8px;">⭐</div>
        <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:6px;">Nenhum sintoma salvo ainda</h3>
        <p style="font-size:0.86rem;color:#64748b;margin-bottom:14px;">Toque na estrela (☆) de qualquer defeito no Diagnóstico Visual para fixar aqui.</p>
        <button type="button" class="secondary-action-btn" style="max-width:240px;margin:0 auto;" onclick="switchAppScreen('diagnostico')">Explorar Sintomas</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map((it) => buildFaultCardHtml(it, favs)).join("");
  attachCardEvents(grid, renderFavoritesGrid);
}

let lastCat = "todos";
let lastBrand = "todas";
let lastQuery = "";

function renderFaultCards(filterCat = lastCat, brandFilter = lastBrand, query = lastQuery) {
  lastCat = filterCat;
  lastBrand = brandFilter;
  lastQuery = query;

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
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "ficha" : "fichas"}`;
  }

  if (!filtered.length) {
    grid.innerHTML = `<div class="card-box" style="grid-column:1/-1;text-align:center;">Nenhum sintoma encontrado para "<strong>${query}</strong>". Tente palavras como <em>LED, T-Con, CKV, linhas, tela preta</em>.</div>`;
    return;
  }

  const favs = getFavs();
  grid.innerHTML = filtered.map((item) => buildFaultCardHtml(item, favs)).join("");
  attachCardEvents(grid, () => renderFaultCards());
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
        <div style="font-size:0.72rem;color:#94a3b8;margin-top:8px;">Visualização típica na tela</div>
      </div>
      <div>
        <h4 style="font-size:0.84rem;font-weight:900;text-transform:uppercase;color:#1d4ed8;margin-bottom:10px;">Probabilidade das Causas</h4>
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
        <div style="font-size:0.78rem;color:#475569;margin-top:8px;"><strong>Marcas:</strong> ${item.brands}</div>
        <div style="font-size:0.78rem;color:#1d4ed8;margin-top:3px;"><strong>Ferramentas:</strong> ${item.tools}</div>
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
  const searchInput = document.getElementById("faultSearchInput");
  const brandSelect = document.getElementById("faultBrandFilter");
  const pills = document.querySelectorAll("#faultCategoryPills .filter-pill");

  searchInput?.addEventListener("input", () => {
    renderFaultCards(lastCat, lastBrand, searchInput.value);
  });

  brandSelect?.addEventListener("change", () => {
    renderFaultCards(lastCat, brandSelect.value, lastQuery);
  });

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.getAttribute("data-cat");
      pills.forEach((p) => p.classList.toggle("active", p === pill));
      renderFaultCards(cat, lastBrand, lastQuery);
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
    try { items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
    catch { items = []; }

    if (!items.length) {
      listEl.innerHTML = `<div style="font-size:0.78rem;color:#94a3b8;">Nenhum orçamento salvo ainda.</div>`;
      return;
    }

    listEl.innerHTML = items
      .slice(0, 5)
      .map(
        (it, i) => `
      <div class="saved-quote-item">
        <div>
          <strong>${it.name}</strong>
          <div style="color:#64748b;font-size:0.74rem;">Cobrado: ${formatBRL(it.price)} • Lucro: <span style="color:#16a34a;font-weight:700;">${formatBRL(it.netProfit)}</span></div>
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
        showToast("Orçamento removido");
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
      showToast("Modelo aplicado");
    });
  });

  Object.values(fields).forEach((el) => el?.addEventListener("input", recalculate));

  document.getElementById("copyQuoteBtn")?.addEventListener("click", async () => {
    const text = document.getElementById("quotePreviewBox").textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast("✓ Orçamento copiado para o WhatsApp!");
    } catch {
      showToast("Selecione e copie o texto acima");
    }
  });

  document.getElementById("saveQuoteBtn")?.addEventListener("click", () => {
    const current = recalculate();
    let items = [];
    try { items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
    catch { items = []; }
    items.unshift(current);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 10)));
    renderSavedQuotes();
    showToast("💾 Orçamento salvo no histórico!");
  });

  recalculate();
  renderSavedQuotes();
}

// ============================================================
// BÔNUS 2 — COMPONENTES & DICIONÁRIO
// ============================================================
function initComponentsGuide() {
  const grid = document.getElementById("componentsGrid");
  if (grid) {
    grid.innerHTML = COMPONENTS_DATA.map(
      (c) => `
      <article class="comp-card" id="comp-card-${c.id}">
        <div class="comp-header">
          <h3 style="font-size:1.02rem;font-weight:800;">${c.name}</h3>
          <span class="comp-code-pill">${c.code}</span>
        </div>
        <p style="font-size:0.86rem;color:#475569;">${c.desc}</p>
        <div class="comp-meta-list">
          <div><strong>⚡ Tensões:</strong> ${c.voltages}</div>
          <div><strong>🚨 Sintomas:</strong> ${c.symptoms}</div>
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
        <p style="font-size:0.8rem;color:#475569;">${g.desc}</p>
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
            <h3 style="font-size:1.02rem;font-weight:800;">${s.name}</h3>
            <div style="font-size:0.76rem;color:#64748b;font-weight:600;margin-top:2px;">📍 ${s.region}</div>
          </div>
          <span class="verified-pill">${s.badge}</span>
        </div>
        <p style="font-size:0.86rem;color:#475569;">${s.desc}</p>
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
  updateFavCounters();
  initNavigation();
  initDiagnosticControls();
  initCalculator();
  initComponentsGuide();
  initSupplierControls();
});
