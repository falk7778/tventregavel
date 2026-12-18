// ============================================================
// 1. DADOS VISUAIS DO ENTREGÁVEL (18 GRUPOS = 150+ SINTOMAS)
// ============================================================
const FAULTS_DATA = [
  {
    id: "tela-preta-som",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Tela Preta com Som Normal (Sem Imagem)",
    shortDesc: "TV liga, sai áudio dos canais/apps normalmente, mas a tela fica totalmente apagada. (14 variações Samsung, LG, TCL, Philco)",
    brands: "Samsung UN/TU/AU, LG UJ/UM/UP, TCL S615/P615, Philco PTV",
    suspected: "Barras de LED / Driver LED",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#030712"/><rect x="10" y="10" width="220" height="120" rx="4" fill="#0b1120" stroke="#1e293b"/><path d="M84 70h16l18-16v32l-18-16H84z" fill="#64748b"/><path d="M132 56c8 8 8 20 0 28M144 48c13 13 13 31 0 44" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/><text x="120" y="118" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">SOM NORMAL • BACKLIGHT APAGADO</text></svg>`,
    causes: [
      { name: "Barras de LED queimadas / LED aberto em série", pct: 76 },
      { name: "Circuito Driver LED na placa fonte / principal", pct: 18 },
      { name: "Cabo ou conector de alimentação do backlight oxidado", pct: 6 }
    ],
    voltages: [
      { name: "VLED+ (Saída Driver)", val: "60V a 180V DC (varia por modelo)" },
      { name: "PS-ON / BL-ON", val: "3.0V a 3.3V (ligada)" },
      { name: "PWM / Dimming", val: "1.5V a 3.3V" }
    ],
    steps: [
      "Faça o teste da lanterna encostando uma luz forte perto da tela em ambiente escuro: se enxergar o menu/imagem bem fraca no fundo, o display e a T-Con estão funcionando.",
      "Meça a tensão no conector dos LEDs na placa fonte logo ao ligar a TV: se subir para 120V-200V e cair rapidamente para 0V, o driver entrou em proteção por LED aberto.",
      "Use um testador de barras de LED diretamente no conector sem abrir a tela para confirmar consumo/tensão de cada ramo.",
      "Ao abrir o painel, substitua o kit completo de barras de LED (evite trocar só 1 LED) e reduza a corrente de backlight nas configurações/resistor de feedback."
    ],
    tip: "Em Samsung série NU/RU/TU/AU sem placa T-Con dedicada, confira também se o acrílico difusor trincou por superaquecimento antes de fechar o orçamento."
  },
  {
    id: "imagem-escura",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Escura, Sombreada ou Metade Apagada",
    shortDesc: "Parte da tela (metade esquerda/direita ou faixa inferior) está bem escura ou azulada, com imagem visível por baixo. (11 variações)",
    brands: "LG UJ65/UK65, Samsung NU7100, AOC Roku, Philips PUG",
    suspected: "Ramo de LEDs / Lentes Soltas",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="110" height="120" fill="#38bdf8" opacity="0.45"/><rect x="120" y="10" width="110" height="120" fill="#090d16"/><circle cx="70" cy="66" r="22" fill="#e0f2fe" opacity="0.7"/><circle cx="170" cy="66" r="22" fill="#1e293b" opacity="0.5"/><text x="120" y="118" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">METADE ESCURA / LEDS CANSADOS</text></svg>`,
    causes: [
      { name: "Um ramo inteiro de barras de LED em curto ou aberto", pct: 70 },
      { name: "LEDs desgastados emitindo luz roxa/azulada fraca", pct: 22 },
      { name: "Solda fria no retorno LED- (MOSFET dimmer)", pct: 8 }
    ],
    voltages: [
      { name: "LED1+ / LED2+", val: "Devem ser iguais entre si" },
      { name: "Retorno LED-", val: "0.4V a 2.5V em condução" }
    ],
    steps: [
      "Compare a tensão de retorno nos canais LED1- e LED2- no conector da fonte.",
      "Se um lado estiver escuro e a tensão nesse canal estiver zerada ou muito alta, há barra aberta naquele setor.",
      "Se a tela inteira estiver azulada/roxa e escura, o fósforo dos LEDs degradou — troque o jogo completo de barras."
    ],
    tip: "Nunca entregue uma TV só trocando uma barra queimada: as demais barras têm a mesma quantidade de horas de uso e costumam queimar em semanas."
  },
  {
    id: "linhas-na-tela",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Linhas Verticais Coloridas ou Finas na Tela",
    shortDesc: "Linhas fixas verticais (vermelhas, verdes, azuis ou pretas) de cima a baixo em um ponto da imagem. (12 variações)",
    brands: "Todas as marcas (painéis BOE, CSOT, AUO, LG Display)",
    suspected: "Flat COF / Oxidação V-Con",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e293b"/><rect x="10" y="10" width="220" height="120" fill="#0f172a"/><line x1="68" y1="10" x2="68" y2="130" stroke="#ef4444" stroke-width="3"/><line x1="73" y1="10" x2="73" y2="130" stroke="#22c55e" stroke-width="2"/><line x1="168" y1="10" x2="168" y2="130" stroke="#3b82f6" stroke-width="3"/><line x1="173" y1="10" x2="173" y2="130" stroke="#facc15" stroke-width="1.5"/></svg>`,
    causes: [
      { name: "Oxidação / descolamento do flat COF (Gate/Source Driver)", pct: 55 },
      { name: "Capacitor cerâmico em fuga na régua V-Con ou T-Con", pct: 25 },
      { name: "Mal contato no cabo flat LVDS entre Main e T-Con", pct: 20 }
    ],
    voltages: [
      { name: "VGH", val: "+25V a +30V" },
      { name: "VGL", val: "-5V a -8V" },
      { name: "VCOM", val: "5.5V a 7.0V" }
    ],
    steps: [
      "Limpe os contatos dos cabos flat LVDS com álcool isopropílico e borracha branca macia.",
      "Observe se as linhas somem ou mudam ao pressionar suavemente a região da régua V-Con (cuidado com descarga estática e sem dobrar o COF).",
      "Inspecione com lupa os flats COF em busca de pontos verdes/escuros de oxidação por líquido de limpeza na tela.",
      "Se houver apenas 1 a 3 linhas finas permanentes sem variação ao toque, trate-se de falha interna de coluna no vidro/COF (informar inviabilidade de reparo definitivo sem máquina ACF)."
    ],
    tip: "Pergunte sempre ao cliente se usou limpa-vidros direto na tela: o líquido escorre pela moldura e oxida exatamente os flats COF inferiores."
  },
  {
    id: "faixa-vertical-larga",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Faixa Vertical Larga Preta, Branca ou Colorida",
    shortDesc: "Bloco vertical inteiro (1/4 ou 1/6 da tela) apagado, branco ou cheio de listras coloridas. (8 variações)",
    brands: "Samsung, LG, Philco, Sony, Philips",
    suspected: "Cabo Flat / T-Con / COF",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="220" height="120" fill="#0ea5e9" opacity="0.25"/><rect x="148" y="10" width="44" height="120" fill="#020617" stroke="#ef4444" stroke-width="1.5"/><line x1="156" y1="10" x2="156" y2="130" stroke="#38bdf8" stroke-width="2"/><line x1="164" y1="10" x2="164" y2="130" stroke="#ef4444" stroke-width="2"/></svg>`,
    causes: [
      { name: "Mal contato em um dos dois cabos flat da T-Con para V-Con", pct: 48 },
      { name: "CI driver de coluna (COF) correspondente à faixa em curto", pct: 37 },
      { name: "Trilha rompida no conector FFC da régua", pct: 15 }
    ],
    voltages: [
      { name: "AVDD", val: "14V a 17V" },
      { name: "HAVDD", val: "7V a 8.5V" },
      { name: "VCC 3.3V", val: "3.28V a 3.33V" }
    ],
    steps: [
      "Desconecte e limpe os cabos flat entre a placa T-Con e a régua V-Con.",
      "Inverta os cabos flat (se forem simétricos) para verificar se a faixa muda de lado ou se o cabo está partido.",
      "Meça aquecimento no COF correspondente à faixa larga: se estiver fervendo (>70°C), o COF queimou."
    ],
    tip: "Faixas largas que ocupam exatamente a largura de um flat COF quase sempre apontam para aquele driver específico ou o pino correspondente no conector."
  },
  {
    id: "linhas-horizontais",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Linhas Horizontais ou Tela Congelando",
    shortDesc: "Riscos horizontais finos, barra escura horizontal ou imagem congelando na parte inferior. (10 variações)",
    brands: "Samsung NU/RU/TU, TCL, Sony Bravia, Philips",
    suspected: "Sinais CKV / Gate Driver",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="220" height="120" fill="#1e293b"/><line x1="10" y1="42" x2="230" y2="42" stroke="#facc15" stroke-width="2"/><line x1="10" y1="84" x2="230" y2="84" stroke="#ef4444" stroke-width="2.5"/><line x1="10" y1="90" x2="230" y2="90" stroke="#38bdf8" stroke-width="1.5"/><line x1="10" y1="104" x2="230" y2="104" stroke="#ffffff" stroke-width="1"/></svg>`,
    causes: [
      { name: "Curto interno nas linhas de clock lateral (CKV / CKVB) do painel", pct: 68 },
      { name: "Oscilação nas tensões VGH / VGL da T-Con", pct: 22 },
      { name: "Resistor série aberto na malha de gate", pct: 10 }
    ],
    voltages: [
      { name: "VGH", val: "+25V a +32V" },
      { name: "VGL", val: "-5V a -10V" },
      { name: "CKV1..CKV4", val: "Pulso entre VGL e VGH" }
    ],
    steps: [
      "Desconecte um lado da T-Con por vez (lado esquerdo, depois direito) para descobrir em qual metade está o curto de CKV.",
      "No lado defeituoso, identifique o grupo de trilhas CKV/CKVB/STVP no cabo flat.",
      "Aplique isolamento progressivo com fita Kapton estreita (3 a 6 vias) até estabilizar a imagem sem linhas nem aquecimento."
    ],
    tip: "Ao isolar vias CKV, observe a imagem por pelo menos 20 minutos contínuos para garantir que não há aquecimento excessivo no conversor DC-DC."
  },
  {
    id: "imagem-duplicada",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Duplicada (Ghost / Efeito Fantasma)",
    shortDesc: "Textos, logotipos e rostos aparecem duplicados verticalmente ou pulando em câmera lenta. (13 variações)",
    brands: "Samsung UN/TU/AU, LG, Philco, Sony, AOC",
    suspected: "Trilhas CKV / VGH / T-Con",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><circle cx="110" cy="64" r="28" fill="#38bdf8" opacity="0.85"/><circle cx="118" cy="76" r="28" fill="#f43f5e" opacity="0.55"/><text x="90" y="68" fill="#ffffff" font-size="14" font-weight="900">MENU</text><text x="96" y="79" fill="#fda4af" font-size="14" font-weight="900" opacity="0.7">MENU</text></svg>`,
    causes: [
      { name: "Fuga entre trilhas de clock (CKV / CKVB) dentro do vidro", pct: 74 },
      { name: "Desequilíbrio na tensão VGH/VGL", pct: 18 },
      { name: "Capacitor de filtro alterado na régua V-Con", pct: 8 }
    ],
    voltages: [
      { name: "VGH", val: "+27V estável (se cair, há curto)" },
      { name: "VGL", val: "-6V a -8V estável" }
    ],
    steps: [
      "Teste um lado do flat da T-Con de cada vez: o lado onde a imagem fica limpa indica que o outro lado está puxando o sinal para baixo.",
      "Meça resistência entre os pinos CKV1-CKV4 no lado com defeito: frequentemente há baixa resistência entre si.",
      "Faça o isolamento das trilhas CKV do lado defeituoso com fita Kapton (ou remova os resistores 0Ω correspondentes se o modelo permitir).",
      "Em alguns modelos Samsung sem T-Con, o isolamento é feito diretamente no cabo flat largo que sai da Main Board."
    ],
    tip: "Esse é um dos reparos mais lucrativos da bancada: custo de insumo próximo de zero e resolução em menos de 30 minutos com cliente satisfeito."
  },
  {
    id: "imagem-tremendo",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Tremendo, Piscando ou Pulando",
    shortDesc: "A imagem sobe e desce rapidamente, treme em intervalos de 2 segundos ou pisca com listras. (9 variações)",
    brands: "LG 43/49/55, Samsung, Sony, Toshiba",
    suspected: "VGH / T-Con / LVDS",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="16" y="20" width="208" height="18" fill="#3b82f6" opacity="0.7"/><rect x="24" y="48" width="200" height="16" fill="#60a5fa" opacity="0.5"/><rect x="12" y="74" width="212" height="18" fill="#2563eb" opacity="0.85"/><rect x="26" y="102" width="196" height="16" fill="#93c5fd" opacity="0.45"/></svg>`,
    causes: [
      { name: "Instabilidade nas vias CKV/STV entre lados esquerdo e direito", pct: 62 },
      { name: "Conversor DC-DC da T-Con entrando em micro-proteção", pct: 25 },
      { name: "Ripple alto na linha de 12V vindo da placa fonte/principal", pct: 13 }
    ],
    voltages: [
      { name: "VIN T-Con", val: "11.8V a 12.2V sem oscilação" },
      { name: "VGH", val: "Não pode ficar caindo de +28V para 0V" }
    ],
    steps: [
      "Monitore a tensão VGH com multímetro enquanto a imagem treme: se ela pulsar, há sobrecarga no display ou falha no CI DC-DC.",
      "Isole metade da tela desconectando um cabo flat para identificar qual lado causa o tremor.",
      "Verifique capacitores eletrolíticos de 12V na fonte se houver ripple audível ou visual."
    ],
    tip: "Se ao desconectar os dois flats do display a tensão VGH estabilizar em +28V na T-Con, a T-Con está boa e o problema está no painel/V-Con."
  },
  {
    id: "tela-branca",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Tela Totalmente Branca ou Lavada (Sem Imagem)",
    shortDesc: "O backlight acende forte, a tela fica toda branca leitosa sem caracteres nem menu. (8 variações)",
    brands: "LG, AOC, Philips, Semp, Philco, Samsung",
    suspected: "Fusível T-Con / Cabo LVDS",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#f8fafc"/><rect x="10" y="10" width="220" height="120" fill="#e2e8f0" opacity="0.65"/><text x="120" y="74" text-anchor="middle" fill="#64748b" font-size="13" font-weight="800">TELA BRANCA / SEM SINAL DE VÍDEO</text></svg>`,
    causes: [
      { name: "Fusível SMD da T-Con aberto (12V ausente)", pct: 58 },
      { name: "MOSFET chaveador de 12V do painel aberto na Placa Principal", pct: 24 },
      { name: "Cabo LVDS desconectado ou invertido", pct: 18 }
    ],
    voltages: [
      { name: "Entrada Fusível F1", val: "12.0V" },
      { name: "Saída Fusível F1", val: "12.0V (se 0V, fusível aberto)" },
      { name: "AVDD", val: "15V (zerado se F1 aberto)" }
    ],
    steps: [
      "Meça os 12V nos dois lados do fusível SMD (geralmente marcado como F1, F101) na entrada da placa T-Con.",
      "Se houver 12V na entrada e 0V na saída, NÃO troque o fusível antes de medir se há curto para o terra na saída (geralmente capacitor SMD em curto na linha de 12V ou AVDD).",
      "Se houver 0V antes mesmo do fusível, cheque o MOSFET Q-switch na placa principal que libera os 12V para a T-Con."
    ],
    tip: "Nunca faça jumper direto no fusível da T-Con: use sempre um fusível de mesma corrente (2A-3A) após remover qualquer capacitor em curto."
  },
  {
    id: "imagem-negativa",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Solarizada, Negativa ou Cores Lavadas",
    shortDesc: "Rostos ficam alaranjados/azulados com aspecto de raio-X ou filme negativo. (9 variações)",
    brands: "LG, Samsung, Philips, Sony, AOC",
    suspected: "CI Gama (AS15/RM51) / LVDS Mode",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e1b4b"/><circle cx="85" cy="70" r="32" fill="#f43f5e"/><circle cx="155" cy="70" r="32" fill="#22d3ee"/><rect x="30" y="96" width="180" height="18" fill="#a3e635" opacity="0.7"/><text x="120" y="109" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">SOLARIZADA / GAMA</text></svg>`,
    causes: [
      { name: "CI corretor de Gama com defeito (ex: AS15-F, AS15-G, MAX9668)", pct: 52 },
      { name: "Configuração JEIDA / VESA ou Project ID errado após troca de placa", pct: 34 },
      { name: "Falta de alguma tensão da escala VREF1..VREF14", pct: 14 }
    ],
    voltages: [
      { name: "VREF1 .. VREF14", val: "Escala decrescente suave de ~14V até ~0.5V" },
      { name: "VCOM", val: "~6.0V a 7.0V" }
    ],
    steps: [
      "Se o defeito apareceu após trocar a Placa Principal ou T-Con, acesse o Modo de Serviço da TV e altere o padrão LVDS (JEIDA ↔ VESA).",
      "Se apareceu do nada na TV original, toque com cuidado no CI de Gama na T-Con: se esquentar demais, substitua o CI de Gama ou a T-Con.",
      "Meça todos os pontos de teste GMA1/VREF em sequência — qualquer salto brusco de tensão confirma defeito na malha Gama."
    ],
    tip: "Antes de trocar o CI de Gama por conta própria, confira se um pino de seleção LVDS (pino 9 ou 21) na T-Con não foi apenas oxidado."
  },
  {
    id: "sem-vermelho-verde",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Falta uma Cor ou Tela Esverdeada/Roxa",
    shortDesc: "Toda a imagem puxa para o verde, magenta ou azul forte com contornos granulados. (6 variações)",
    brands: "Todas as marcas com cabo LVDS",
    suspected: "Cabo Flat LVDS / Conector",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#064e3b"/><rect x="16" y="16" width="208" height="108" fill="#10b981" opacity="0.35"/><circle cx="120" cy="66" r="30" fill="#34d399" opacity="0.6"/><text x="120" y="114" text-anchor="middle" fill="#a7f3d0" font-size="11" font-weight="800">FALHA EM PAR DIFERENCIAL LVDS</text></svg>`,
    causes: [
      { name: "Oxidação ou mau contato em um par diferencial do cabo LVDS", pct: 72 },
      { name: "Solda fria BGA no processador da Placa Principal", pct: 18 },
      { name: "Resistor array de 100Ω aberto na entrada da T-Con", pct: 10 }
    ],
    voltages: [
      { name: "Pares LVDS (RXO/RXE)", val: "1.1V a 1.3V DC em cada linha" }
    ],
    steps: [
      "Limpe bem os dois lados do cabo LVDS e os conectores na placa principal e T-Con.",
      "Meça a tensão contínua em cada pino dos pares diferenciais na entrada da T-Con (~1.2V). Se um par estiver em 0V ou diferente, há fio rompido no cabo.",
      "Teste o Menu de Serviço (Pattern Test da T-Con se disponível) para isolar se o problema vem da Main ou da T-Con."
    ],
    tip: "Mexer levemente no cabo LVDS com a TV ligada costuma revelar na hora se a cor volta ao normal."
  },
  {
    id: "tv-nao-liga",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Não Liga (LED Standby Apagado ou Piscando)",
    shortDesc: "TV não responde ao controle nem ao botão power; LED standby totalmente apagado ou pisca em código de erro. (15 variações)",
    brands: "LG, Samsung, Sony, Philco, TCL",
    suspected: "Placa Fonte / Curto Main",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#020617"/><circle cx="120" cy="118" r="5" fill="#ef4444"/><path d="M120 44v28M100 54a26 26 0 1 0 40 0" stroke="#475569" stroke-width="5" fill="none" stroke-linecap="round"/><text x="120" y="102" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">STANDBY APAGADO OU PISCANDO</text></svg>`,
    causes: [
      { name: "Diodo retificador / capacitor estufado / CI PWM no primário da fonte", pct: 55 },
      { name: "Curto na Placa Principal derrubando os 3.3V/5V de standby", pct: 30 },
      { name: "Curto na T-Con ou Display bloqueando o Power-On", pct: 15 }
    ],
    voltages: [
      { name: "Standby (A3.5V / A5V)", val: "3.3V ou 5.0V presente na tomada" },
      { name: "Capacitor Primário", val: "~170V (127V) ou ~310V (220V)" },
      { name: "PFC Ativo", val: "~380V a 400V após Power-On" }
    ],
    steps: [
      "Desconecte o cabo que vai da Placa Fonte para a Placa Principal: em muitas TVs Samsung/LG o backlight acende sozinho se a fonte estiver boa!",
      "Meça a tensão de Standby no conector da fonte sem a placa principal ligada.",
      "Se o standby voltar ao desconectar a placa principal, o curto está na placa principal (regulador DC-DC ou processador)."
    ],
    tip: "Em TVs Samsung e LG com fonte separada, desconectar o cabo da Main Board é o teste de ouro de 10 segundos para saber quem é o culpado."
  },
  {
    id: "reiniciando-logo",
    cat: "fonte",
    catLabel: "Fonte & Liga/Desliga",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "TV Liga, Mostra o Logo e Desliga / Fica Reiniciando",
    shortDesc: "Aparece o logotipo da marca por 2 segundos e a TV desliga ou entra em loop infinito. (12 variações)",
    brands: "Samsung UN/TU, Philco, TCL, AOC, Semp",
    suspected: "Memória NAND/eMMC / Proteção LED / Display",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#090d16"/><rect x="45" y="42" width="150" height="40" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/><text x="120" y="67" text-anchor="middle" fill="#60a5fa" font-size="14" font-weight="900">SMART TV...</text><path d="M106 102a14 14 0 1 1 4 10" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    causes: [
      { name: "Memória Flash (NAND/eMMC) corrompida precisando regravação/atualização", pct: 45 },
      { name: "Proteção por curto no display (T-Con / V-Con)", pct: 35 },
      { name: "Barra de LED entrando em proteção logo após pico de corrente", pct: 20 }
    ],
    voltages: [
      { name: "Sub-fontes Main (1.1V, 1.5V, 1.8V, 3.3V)", val: "Devem ficar estáveis sem queda" }
    ],
    steps: [
      "Desconecte o cabo flat da tela/T-Con e ligue a TV: se ela parar de reiniciar (o som continuar e o backlight ficar aceso), o curto está no display!",
      "Se continuar reiniciando mesmo sem a tela conectada, teste desconectar o módulo Wi-Fi/Bluetooth (muito comum em LG/Samsung causar bootloop).",
      "Se persistir, verifique as tensões das bobinas DC-DC na Placa Principal e considere atualização de firmware via USB ou troca da memória eMMC."
    ],
    tip: "Em Samsung séries TU7000/TU8000/AU7700, desligar a tela no cabo flat prova em segundos se o reinício vem de curto no painel."
  },
  {
    id: "mancha-escura-tela",
    cat: "backlight",
    catLabel: "Tela Preta & Backlight",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Bolinhas Brancas Muito Fortes ou Manchas na Tela",
    shortDesc: "Pontos redondos extremamente claros (efeito holofote) ou sombra circular localizada. (6 variações)",
    brands: "LG LB/LF/UJ, Samsung, AOC",
    suspected: "Lentes Difusoras Soltas",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#1e293b"/><rect x="10" y="10" width="220" height="120" fill="#0284c7" opacity="0.3"/><circle cx="70" cy="48" r="14" fill="#ffffff" opacity="0.95"/><circle cx="155" cy="86" r="14" fill="#ffffff" opacity="0.95"/><circle cx="190" cy="44" r="11" fill="#ffffff" opacity="0.85"/></svg>`,
    causes: [
      { name: "Lente acrílica difusora descolou da barra de LED", pct: 92 },
      { name: "Folha polarizadora/difusora interna queimada por calor", pct: 8 }
    ],
    voltages: [
      { name: "Tensão LED", val: "Normal (o LED acende, mas sem lente)" }
    ],
    steps: [
      "Ao abrir com segurança o display (use ventosas adequadas em TVs acima de 43\"), recolha as lentes soltas dentro da caixa de luz.",
      "Em vez de apenas colar lentes antigas em barras cansadas, avalie a troca do kit completo para evitar retrabalho.",
      "Se for recolar, use cola UV ou epóxi transparente alinhando exatamente nos 3 pontos de apoio para não gerar sombra."
    ],
    tip: "Nunca use supercola (cianoacrilato) comum dentro do backlight: o vapor esbranquiça a lente e cria mancha permanente!"
  },
  {
    id: "metade-tela-congelada",
    cat: "imagem",
    catLabel: "Imagem Duplicada / Tremendo",
    viability: "Reparo Moderado",
    viabilityClass: "viability-med",
    title: "Metade da Tela Normal e Metade Preta / Borrada",
    shortDesc: "Um lado exibe imagem perfeita e a outra metade fica preta, cinza ou com listras lentas. (7 variações)",
    brands: "TVs 4K 50\" a 65\" com T-Con dupla",
    suspected: "T-Con / V-Con Lado B",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="10" y="10" width="110" height="120" fill="#0284c7" opacity="0.45"/><circle cx="65" cy="70" r="24" fill="#bae6fd"/><rect x="120" y="10" width="110" height="120" fill="#334155"/><line x1="120" y1="10" x2="120" y2="130" stroke="#facc15" stroke-width="2"/></svg>`,
    causes: [
      { name: "Um dos flats entre T-Con e V-Con solto ou oxidado", pct: 46 },
      { name: "Curto em capacitor cerâmico no lado defeituoso da régua V-Con", pct: 34 },
      { name: "Falha em um dos canais de saída do processador da T-Con", pct: 20 }
    ],
    voltages: [
      { name: "AVDD / VGH Lado A vs Lado B", val: "Devem ser idênticas" }
    ],
    steps: [
      "Desconecte o lado com defeito e verifique se o lado bom continua perfeito.",
      "Meça todos os capacitores cerâmicos da régua V-Con do lado ruim na escala de continuidade/diodo buscando curto para o GND.",
      "Limpe o conector FFC e troque o cabo flat se houver trilha dobrada."
    ],
    tip: "Capacitor cerâmico em curto na régua V-Con é muito fácil de achar com fonte assimétrica de bancada (1V/2A) + câmera térmica ou álcool isopropílico."
  },
  {
    id: "sem-som",
    cat: "audio",
    catLabel: "Áudio & Sinais",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem Perfeita mas TV Totalmente Sem Som",
    shortDesc: "Imagem limpa em HDMI e TV aberta, mas não sai áudio nos alto-falantes internos. (5 variações)",
    brands: "LG, Samsung, Philco, AOC, TCL",
    suspected: "Amplificador Áudio / Alto-Falantes",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><rect x="14" y="14" width="212" height="112" rx="4" fill="#0ea5e9" opacity="0.22"/><path d="M84 70h16l18-16v32l-18-16H84z" fill="#f8fafc"/><line x1="132" y1="56" x2="156" y2="80" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><line x1="156" y1="56" x2="132" y2="80" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/></svg>`,
    causes: [
      { name: "Configuração travada em Saída Óptica / Bluetooth", pct: 40 },
      { name: "CI Amplificador Classe D sem alimentação (12V/24V) ou queimado", pct: 38 },
      { name: "Bobinas dos alto-falantes abertas", pct: 22 }
    ],
    voltages: [
      { name: "PVDD (Amplificador)", val: "12V a 24V DC" },
      { name: "Impedância Falante", val: "6Ω a 8Ω cada" }
    ],
    steps: [
      "Confira no menu da TV se a saída de áudio não está em Bluetooth/Fones/Óptica e teste o áudio pelo fone ou saída óptica.",
      "Meça a resistência ôhmica dos dois alto-falantes (devem dar entre 6Ω e 8Ω).",
      "Meça a alimentação PVDD (12V ou 18V/24V) no CI amplificador da Placa Principal."
    ],
    tip: "Muitos retornos simples são apenas o conector P2 do fone de ouvido travado mecanicamente achando que há um fone plugado!"
  },
  {
    id: "sem-sinal-hdmi",
    cat: "audio",
    catLabel: "Áudio & Sinais",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "HDMI Sem Sinal / Tela Azul de 'Sem Sinal'",
    shortDesc: "TV liga e mostra menus perfeitamente, mas todas ou algumas portas HDMI não reconhecem aparelhos. (6 variações)",
    brands: "Todas as marcas",
    suspected: "Proteção ESD / Placa Principal",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#172554"/><rect x="52" y="46" width="136" height="48" rx="8" fill="#1e3a8a" stroke="#60a5fa"/><text x="120" y="75" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">HDMI • SEM SINAL</text></svg>`,
    causes: [
      { name: "Diodos de proteção ESD na entrada HDMI em curto por raio/surto", pct: 55 },
      { name: "Conector HDMI quebrado / solda trincada", pct: 25 },
      { name: "Entrada HDMI do processador principal queimada", pct: 20 }
    ],
    voltages: [
      { name: "Pino 18 HDMI (5V)", val: "5.0V vindo do cabo conectado" },
      { name: "Hot Plug Detect (Pino 19)", val: "~3.3V a 5V" }
    ],
    steps: [
      "Inspecione o conector HDMI fisicamente com lupa buscando pinos amassados.",
      "Meça as linhas de dados HDMI em escala de diodo comparando uma porta boa com a porta ruim.",
      "Se houver diodo protetor ESD em curto para o terra na trilha HDMI, remova-o para testar se o sinal volta."
    ],
    tip: "Nunca ligue cabo HDMI de receptor/console com a TV e o aparelho ligados na tomada — descargas de aterramento queimam a porta na hora."
  },
  {
    id: "imagem-invertida",
    cat: "cores",
    catLabel: "Cores & Tela Branca",
    viability: "Alta Chance de Reparo",
    viabilityClass: "viability-high",
    title: "Imagem de Cabeça para Baixo (Invertida)",
    shortDesc: "Após troca de Placa Principal ou T-Con, toda a imagem e menus aparecem invertidos 180°. (5 variações)",
    brands: "LG, Samsung, Philco, AOC, Philips",
    suspected: "Configuração Modo Serviço / Mirror",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><g transform="rotate(180 120 70)"><text x="120" y="76" text-anchor="middle" fill="#38bdf8" font-size="18" font-weight="900">INVERTIDA</text></g></svg>`,
    causes: [
      { name: "Parâmetro Mirror / Flip Panel errado na memória da Placa Principal", pct: 85 },
      { name: "Resistores de configuração na T-Con diferentes do painel original", pct: 15 }
    ],
    voltages: [
      { name: "Todas as tensões", val: "Normais" }
    ],
    steps: [
      "Entre no Modo de Serviço da marca (usando controle remoto de serviço ou sequência de teclas).",
      "Localize a opção 'Mirror', 'Flip' ou 'Panel Option' e altere de ON para OFF (ou vice-versa).",
      "Salve e reinicie a TV da tomada. Se não houver opção no menu, atualize o Project ID / firmware exato do painel."
    ],
    tip: "Sempre fotografe a etiqueta completa do painel LCD antes de encomendar uma placa principal usada."
  },
  {
    id: "tela-trincada",
    cat: "linhas",
    catLabel: "Linhas & Faixas",
    viability: "Atenção: Risco de Painel",
    viabilityClass: "viability-risk",
    title: "Mancha Preta Tipo Tinta Derramada / Teia de Aranha",
    shortDesc: "Ponto de impacto com rachadura interna no cristal líquido e linhas saindo do centro. (6 variações)",
    brands: "Todas as marcas",
    suspected: "Display Quebrado (Dano Físico)",
    svg: `<svg viewBox="0 0 240 140"><rect width="240" height="140" fill="#0f172a"/><circle cx="152" cy="56" r="24" fill="#020617"/><path d="M152 56 L112 10 M152 56 L220 28 M152 56 L195 130 M152 56 L122 130 M152 56 L78 88" stroke="#f8fafc" stroke-width="1.8"/><rect x="138" y="10" width="28" height="120" fill="#ffffff" opacity="0.22"/></svg>`,
    causes: [
      { name: "Impacto mecânico quebrando o vidro do painel LCD/OLED", pct: 100 }
    ],
    voltages: [
      { name: "Diagnóstico Visual", val: "Sem reparo eletrônico — exige troca do display" }
    ],
    steps: [
      "Com a TV desligada e lanterna lateral, confirme a trinca interna no vidro (mesmo que o plástico externo não tenha arranhão).",
      "Mostre imediatamente ao cliente em foto/vídeo para evitar mal-entendidos de orçamento.",
      "Avalie se há display reposição viável ou se a TV deve ser comprada para aproveitamento de placas e barras de LED."
    ],
    tip: "Nunca faça orçamento de placa ou LED sem antes ligar a TV ou iluminar com lanterna para conferir se o vidro não está trincado."
  }
];

// ============================================================
// 2. BÔNUS 2 — DADOS DO GUIA DE COMPONENTES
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
  }
];

// ============================================================
// 3. BÔNUS 3 — DADOS DE FORNECEDORES & CANAIS DE COMPRA
// ============================================================
const SUPPLIERS_DATA = [
  {
    cat: "led",
    name: "Distribuidoras Especializadas em Kits de LED",
    region: "Envio Nacional (SP / PR / MG)",
    badge: "✓ Padrão Bancada",
    desc: "Fornecedores focados em kits completos de barras de LED novas em alumínio (melhor dissipação de calor que fibra) com fita térmica dupla-face já aplicada.",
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
    desc: "Testador digital de barras de LED (0-300V automático), testador de placa T-Con/LVDS com tela embutida, ventosas duplas para display e multímetro True RMS.",
    tags: ["Testador LED 300V", "Testador LVDS", "Ventosas Display", "Estação SMD"]
  },
  {
    cat: "insumos",
    name: "Fornecedores de Insumos de Bancada",
    region: "Atacado & Varejo Eletrônico",
    badge: "✓ Alta Rotatividade",
    desc: "Fita Kapton (3mm, 5mm e 10mm para isolamento CKV), álcool isopropílico 99.8%, pasta de solda, fluxo SMD, fusíveis SMD 2A/3A e capacitores cerâmicos.",
    tags: ["Fita Kapton", "Fusíveis SMD", "CIs Gama AS15", "Álcool 99,8%"]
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

  // Check hash (#bonus-1, #bonus-2, #bonus-3)
  const hash = window.location.hash.replace("#", "");
  if (["diagnostico", "bonus-1", "bonus-2", "bonus-3"].includes(hash)) {
    activateTab(hash);
  }

  // Check plan query param
  const params = new URLSearchParams(window.location.search);
  const plano = params.get("plano");
  const badge = document.getElementById("planStatusBadge");
  if (plano === "basico" && badge) {
    badge.textContent = "✓ Modo Demonstração (Plano Básico + Prévia Bônus)";
  }

  return activateTab;
}

function renderFaultCards(filterCat = "todos", query = "") {
  const grid = document.getElementById("faultsGrid");
  if (!grid) return;

  const q = query.trim().toLowerCase();
  const filtered = FAULTS_DATA.filter((item) => {
    const matchCat = filterCat === "todos" || item.cat === filterCat;
    const hay = `${item.title} ${item.shortDesc} ${item.brands} ${item.suspected} ${item.catLabel}`.toLowerCase();
    const matchQuery = !q || hay.includes(q);
    return matchCat && matchQuery;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="card-box" style="grid-column:1/-1;text-align:center;">Nenhum sintoma encontrado para "<strong>${query}</strong>". Tente palavras como <em>LED, T-Con, linhas, tela preta</em>.</div>`;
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
        <div style="font-size:0.8rem;color:#64748b;margin-top:8px;"><strong>Marcas/Linhas comuns:</strong> ${item.brands}</div>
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
  let currentQuery = "";

  const searchInput = document.getElementById("faultSearchInput");
  const pills = document.querySelectorAll("#faultCategoryPills .filter-pill");

  searchInput?.addEventListener("input", () => {
    currentQuery = searchInput.value;
    renderFaultCards(currentCat, currentQuery);
  });

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      currentCat = pill.getAttribute("data-cat");
      pills.forEach((p) => p.classList.toggle("active", p === pill));
      renderFaultCards(currentCat, currentQuery);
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

  // Open specific defect if passed in URL (?defeito=...)
  const params = new URLSearchParams(window.location.search);
  const defeitoParam = params.get("defeito");
  if (defeitoParam) {
    const match = FAULTS_DATA.find((f) => f.id === defeitoParam) || FAULTS_DATA[0];
    if (match) openFaultModal(match.id);
  }
}

// ============================================================
// BÔNUS 1 — CALCULADORA DE CUSTOS E LUCROS
// ============================================================
function formatBRL(val) {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function initCalculator() {
  const presets = {
    led: { name: 'Troca completa do kit de barras de LED — Smart TV 43"', parts: 145, shipping: 25, supplies: 15, fee: 4.5, hours: 2, price: 450 },
    tcon: { name: "Reparo de placa T-Con / Isolamento técnico de display", parts: 10, shipping: 0, supplies: 15, fee: 4.0, hours: 1, price: 280 },
    main: { name: "Substituição de Placa Principal + Atualização", parts: 240, shipping: 35, supplies: 10, fee: 4.5, hours: 1.5, price: 560 },
    fonte: { name: "Reparo de Placa Fonte (componentes primário/secundário)", parts: 55, shipping: 15, supplies: 15, fee: 4.0, hours: 1.5, price: 360 }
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

    const quoteText =
      `Olá! Segue o orçamento detalhado para sua Smart TV:\n` +
      `🔧 Serviço: ${fields.name.value}\n` +
      `💰 Valor total (peças + mão de obra): ${formatBRL(price)}\n` +
      `🛡️ Garantia do serviço: 90 dias\n` +
      `⏱️ Prazo estimado: 1 a 2 dias úteis após aprovação.\n` +
      `Podemos confirmar para iniciar o reparo?`;
    document.getElementById("quotePreviewBox").textContent = quoteText;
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
      copyBtn.textContent = "✓ Orçamento copiado com sucesso!";
      setTimeout(() => (copyBtn.textContent = old), 2200);
    } catch {
      alert("Orçamento pronto:\n\n" + text);
    }
  });

  recalculate();
}

// ============================================================
// BÔNUS 2 — GUIA DE COMPONENTES INTERATIVO
// ============================================================
function initComponentsGuide() {
  const grid = document.getElementById("componentsGrid");
  if (!grid) return;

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
    const targetCard = document.getElementById(`comp-card-${compId}`);
    targetCard?.classList.add("highlighted");
  }

  document.querySelectorAll(".tv-zone").forEach((zone) => {
    zone.addEventListener("click", () => {
      selectComponent(zone.getAttribute("data-comp"));
    });
  });

  selectComponent("tcon");
}

// ============================================================
// BÔNUS 3 — FORNECEDORES & CHECKLIST ANTI-ERRO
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
