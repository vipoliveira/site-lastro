(() => {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Acervo: cópia literal de fixtures/corpus/*.json (18 documentos fictícios)
   * ------------------------------------------------------------------ */
  const CORPUS = [
    {
      id: "solar-observatorio-telhados",
      url: "https://observatorio-telhados.example/relatorios/energia-solar-residencial",
      title: "Panorama da energia solar residencial",
      publisher: "Observatório Telhados (fictício)",
      publishedAt: "2026-08-14",
      language: "pt-BR",
      content: "A adoção de energia solar em casa cresceu 18% em doze meses, segundo o levantamento feito com 2.400 domicílios. A maioria dos sistemas instalados tem entre quatro e oito painéis.\n\nO retorno do investimento em energia solar levou, em média, 5 anos nas casas pesquisadas. A economia mensal na conta de luz ficou em 62% para famílias que concentram o consumo durante o dia.\n\nO principal risco relatado foi o sombreamento do telhado, que reduziu a geração de energia em 21% das casas. Moradores de prédios citaram a energia solar por assinatura como alternativa ao telhado próprio.",
    },
    {
      id: "solar-revista-obra",
      url: "https://revista-obra-clara.example/energia/quanto-custa-solar",
      title: "Quanto custa instalar energia solar em casa",
      publisher: "Revista Obra Clara (fictícia)",
      publishedAt: "2026-03-02",
      language: "pt-BR",
      content: "O custo para instalar energia solar em uma casa de três quartos ficou em R$ 17.500 na cotação média da reportagem. O inversor responde por cerca de 20% do investimento e costuma ser trocado uma vez durante a vida útil do sistema.\n\nO retorno do investimento em energia solar levou, em média, 8 anos nas casas pesquisadas pela revista. A diferença entre orçamentos para a mesma casa chegou a 35%, por isso a revista recomenda comparar ao menos três propostas.\n\nA limpeza dos painéis foi o custo de manutenção mais citado, com gasto anual de R$ 280.",
    },
    {
      id: "solar-guia-consumidor",
      url: "https://guia-do-morador.example/energia-solar/passo-a-passo",
      title: "Guia do morador: energia solar passo a passo",
      publisher: "Guia do Morador (fictício)",
      publishedAt: "2025-11-20",
      language: "pt-BR",
      content: "O primeiro passo antes de instalar energia solar é levantar o consumo dos últimos doze meses na conta de luz. A segunda etapa é conferir a estrutura do telhado com um profissional habilitado.\n\nO guia recomenda exigir no contrato a estimativa de geração mensal de energia e a multa por atraso na instalação. O contrato deve separar a garantia do equipamento da garantia do serviço.\n\nUm risco comum é fechar a compra antes da autorização da distribuidora de energia, o que deixa o sistema solar parado no telhado.",
    },
    {
      id: "solar-norma-modelo",
      url: "https://normas-modelo.example/geracao-distribuida/regra-12",
      title: "Regra-modelo 12: conexão de geração solar residencial",
      publisher: "Conselho de Normas-Modelo (fictício)",
      publishedAt: "2026-01-15",
      language: "pt-BR",
      content: "A regra exige autorização da distribuidora antes de ligar o sistema de energia solar à rede. O prazo de resposta ao pedido de conexão de energia solar é de 30 dias.\n\nO registro do projeto por responsável técnico é obrigatório para qualquer potência. A norma também exige desligamento automático do sistema solar quando falta energia na rua.",
    },
    {
      id: "solar-cooperativa",
      url: "https://cooperativa-luz-comum.example/estudos/assinatura-ou-telhado",
      title: "Assinatura ou telhado próprio: comparação para famílias",
      publisher: "Cooperativa Luz Comum (fictícia)",
      publishedAt: "2026-05-09",
      language: "pt-BR",
      content: "A assinatura de energia solar é a alternativa para quem mora de aluguel ou não tem telhado adequado. Na comparação do estudo, a assinatura rendeu economia de 12% na conta de luz, sem investimento inicial.\n\nEm vez de instalar painéis, a família recebe créditos de uma usina solar compartilhada. O risco da assinatura está no contrato: 9% dos participantes relataram cobrança de multa por saída antecipada.",
    },
    {
      id: "solar-rooftop-review",
      url: "https://rooftop-review.example/notes/home-solar-limits",
      title: "What home solar panels do not solve",
      publisher: "Rooftop Review (fictitious)",
      publishedAt: "2024-09-30",
      language: "en",
      content: "Home solar systems without a battery stop working during a grid outage. In the review sample, adding a battery raised the total cost of home solar by 48%.\n\nThe main risk for buyers was oversizing the solar system, which extended the payback period. Community solar was the most cited alternative for renters.",
      keywords: ["energia solar", "casa", "instalar"],
    },
    {
      id: "pix-instituto-balcao",
      url: "https://instituto-balcao.example/pesquisas/pix-pequeno-varejo",
      title: "Pix no pequeno varejo: pesquisa anual",
      publisher: "Instituto Balcão (fictício)",
      publishedAt: "2026-07-22",
      language: "pt-BR",
      content: "O Pix já responde por 44% das vendas do pequeno varejo, segundo a pesquisa com 1.100 lojas de bairro. O uso do Pix cresceu mais entre mercearias e salões de beleza.\n\nA economia com tarifas foi o motivo mais citado para preferir o Pix ao cartão. Lojas que dão desconto no Pix relataram custo médio de 3% sobre o preço de venda.\n\nA falta de conciliação automática foi a principal limitação do Pix no varejo, apontada por 27% dos lojistas.",
    },
    {
      id: "pix-federacao-lojas",
      url: "https://federacao-lojas-de-rua.example/boletim/meios-de-pagamento",
      title: "Boletim de meios de pagamento",
      publisher: "Federação das Lojas de Rua (fictícia)",
      publishedAt: "2026-04-10",
      language: "pt-BR",
      content: "O Pix já responde por 31% das vendas do pequeno varejo, segundo o boletim com lojas de rua associadas. O cartão de crédito segue na frente nas compras acima de R$ 200.\n\nO custo do Pix para o varejo varia com o banco: a tarifa média informada foi de 0,9% por venda recebida. O boletim recomenda comparar a tarifa do Pix com a taxa do cartão antes de oferecer desconto.",
    },
    {
      id: "pix-cartilha-golpes",
      url: "https://caixa-seguro.example/cartilhas/golpes-pix-loja",
      title: "Cartilha: golpes com Pix no balcão da loja",
      publisher: "Projeto Caixa Seguro (fictício)",
      publishedAt: "2026-02-18",
      language: "pt-BR",
      content: "O golpe do comprovante falso de Pix foi o risco mais relatado por lojas do pequeno varejo. Em 16% das lojas ouvidas houve ao menos uma perda com Pix agendado e depois cancelado.\n\nA cartilha recomenda conferir o recebimento do Pix no aplicativo do banco antes de entregar o produto. Outra etapa é trocar o QR Code impresso por um código gerado a cada venda, o que reduz a fraude por adesivo colado no balcão.",
    },
    {
      id: "pix-norma-loja",
      url: "https://normas-modelo.example/pagamentos/regra-27",
      title: "Regra-modelo 27: recebimento por Pix em lojas",
      publisher: "Conselho de Normas-Modelo (fictício)",
      publishedAt: "2025-10-05",
      language: "pt-BR",
      content: "A regra exige que a loja informe o desconto do Pix em local visível, junto do preço no cartão. O prazo para devolver um Pix recebido em duplicidade é de 7 dias.\n\nO registro da venda por Pix é obrigatório no fechamento do caixa do pequeno varejo. O contrato com o banco deve informar a tarifa por Pix recebido.",
    },
    {
      id: "pix-jornal-comercio",
      url: "https://jornal-do-comercio-local.example/reportagens/pix-parcelado",
      title: "Pix parcelado disputa espaço com o cartão",
      publisher: "Jornal do Comércio Local (fictício)",
      publishedAt: "2026-09-03",
      language: "pt-BR",
      content: "O Pix parcelado surge como alternativa ao cartão de crédito para o pequeno varejo. Na comparação feita pela reportagem, a taxa do Pix parcelado foi de 4,2% por venda, contra 4,9% no cartão.\n\nLojistas dizem que o impacto do Pix no caixa é imediato, enquanto o cartão leva semanas para liberar o valor. O problema mais citado foi explicar ao cliente quem cobra os juros do Pix parcelado.",
    },
    {
      id: "pix-instant-notes",
      url: "https://instant-payments-notes.example/brazil/pix-small-shops",
      title: "Pix in small shops: field notes",
      publisher: "Instant Payments Notes (fictitious)",
      publishedAt: "2024-06-12",
      language: "en",
      content: "Small shops adopted Pix mainly to avoid card fees. Owners reported that Pix cost them 1.1% per sale on average.\n\nThe most common risk was accepting a screenshot as proof of a Pix payment. Shops that reconciled Pix sales daily lost less money to fraud.",
      keywords: ["pix", "pequeno varejo"],
    },
    {
      id: "hibrido-centro-trabalho",
      url: "https://centro-trabalho-e-cidade.example/pesquisas/trabalho-hibrido",
      title: "Trabalho híbrido em empresas médias",
      publisher: "Centro Trabalho e Cidade (fictício)",
      publishedAt: "2026-06-30",
      language: "pt-BR",
      content: "O trabalho híbrido é adotado por 52% das empresas médias ouvidas na pesquisa. O modelo mais comum prevê dois dias no escritório e três em casa.\n\nEquipes em trabalho híbrido registraram aumento de produtividade de 7% no primeiro ano, segundo a pesquisa. A economia com aluguel de escritório foi citada como o maior retorno financeiro do trabalho híbrido.\n\nA perda de contato entre áreas foi o risco mais citado por gestores de equipes híbridas.",
    },
    {
      id: "hibrido-laboratorio-gestao",
      url: "https://laboratorio-gestao-aberta.example/estudos/produtividade-hibrida",
      title: "Produtividade no trabalho híbrido: estudo de acompanhamento",
      publisher: "Laboratório Gestão Aberta (fictício)",
      publishedAt: "2026-02-11",
      language: "pt-BR",
      content: "Equipes em trabalho híbrido registraram aumento de produtividade de 2% no primeiro ano, segundo o estudo. O ganho desapareceu nas equipes sem dia fixo de encontro.\n\nO excesso de reuniões foi a principal limitação do trabalho híbrido, com 11 horas semanais por pessoa. O estudo recomenda começar por um piloto com poucas equipes e uma métrica definida antes do início.",
    },
    {
      id: "hibrido-guia-rh",
      url: "https://guia-rh-pratico.example/hibrido/implantacao",
      title: "Como implantar o trabalho híbrido em cinco etapas",
      publisher: "Guia RH Prático (fictício)",
      publishedAt: "2025-08-27",
      language: "pt-BR",
      content: "A primeira etapa do trabalho híbrido é mapear quais tarefas exigem presença. O guia recomenda escrever um acordo de equipe com dias fixos, horários de resposta e canais de contato.\n\nO custo inicial do trabalho híbrido ficou em R$ 1.900 por pessoa, somando cadeira, monitor e acessórios. Antes de reduzir o escritório, a empresa deve planejar um período de teste de 6 meses.",
    },
    {
      id: "hibrido-norma-modelo",
      url: "https://normas-modelo.example/trabalho/regra-41",
      title: "Regra-modelo 41: contrato de trabalho híbrido",
      publisher: "Conselho de Normas-Modelo (fictício)",
      publishedAt: "2025-12-01",
      language: "pt-BR",
      content: "A regra exige que o contrato de trabalho híbrido informe os dias presenciais e quem paga os equipamentos. O prazo de aviso para mudar o regime de trabalho é de 15 dias.\n\nO registro de jornada continua obrigatório nos dias de trabalho em casa. A norma pede acordo escrito para reembolso de internet e energia.",
    },
    {
      id: "hibrido-sindicato",
      url: "https://forum-dos-escritorios.example/notas/custos-trabalho-em-casa",
      title: "Quem paga a conta do trabalho em casa",
      publisher: "Fórum dos Escritórios (fictício)",
      publishedAt: "2026-04-25",
      language: "pt-BR",
      content: "O custo mensal de internet e energia no trabalho híbrido ficou em R$ 140 por pessoa. Só 38% das empresas com trabalho híbrido reembolsam esse gasto.\n\nO risco apontado pelo fórum é transferir o custo do escritório para o empregado sem contrato claro. Espaços de coworking aparecem como alternativa ao trabalho em casa para quem não tem cômodo adequado.",
    },
    {
      id: "hibrido-desk-report",
      url: "https://the-desk-report.example/hybrid/office-days",
      title: "Hybrid teams and the fixed office day",
      publisher: "The Desk Report (fictitious)",
      publishedAt: "2024-11-08",
      language: "en",
      content: "Hybrid teams with one fixed office day reported fewer scheduling conflicts. The main risk of hybrid work was uneven access to managers.\n\nCompared with fully remote teams, hybrid teams spent 14% more on travel. The report recommends reviewing the hybrid agreement every quarter.",
      keywords: ["trabalho híbrido", "equipe"],
    },
  ];

  /* ------------------------------------------------------------------ *
   * Texto (porta de src/lib/research/text.ts)
   * ------------------------------------------------------------------ */
  const STOPWORDS = new Set(
    `a o as os um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para pra com sem
    sobre entre ate e ou mas se que qual quais quem quando onde como porque quanto quanta quantos quantas
    ser sao foi foram esta estao tem ter ha isso este essa esse ao aos mais menos muito meu minha seu sua
    vale pena hoje brasil brasileiro brasileira devo posso preciso existe existem fazer faz
    instalar adotar usar comprar the of and to in is`.split(/\s+/),
  );

  const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const wordsOf = (text) => normalize(text).match(/[a-z0-9]+/g) ?? [];

  function stem(word) {
    if (word.length <= 3) return word;
    const singular = word
      .replace(/(o|a)es$/, "ao")
      .replace(/ais$/, "al")
      .replace(/([rz])es$/, "$1")
      .replace(/s$/, "");
    const root = singular.length >= 7 ? singular.replace(/(acao|ador|ado|ada|ar)$/, "") : singular;
    return root.length > 4 ? root.replace(/[aoe]$/, "") : root;
  }

  const tokenize = (text) =>
    wordsOf(text)
      .filter((word) => word.length > 1 && !STOPWORDS.has(word))
      .map(stem);

  const uniqueTerms = (text) => [...new Set(tokenize(text))];

  function termsWithPairs(text) {
    const words = wordsOf(text);
    const pairs = words.slice(1).flatMap((word, index) => {
      const pair = tokenize(`${words[index]} ${word}`);
      return pair.length === 2 ? [pair.join(" ")] : [];
    });
    return [...new Set([...tokenize(text), ...pairs])];
  }

  const splitSentences = (content) =>
    [...content.matchAll(/\S.*?(?:[.!?](?=\s|$)|$)/gm)].map((match) => ({
      text: match[0],
      start: match.index,
      end: match.index + match[0].length,
    }));

  const QUANTITY =
    /(R\$\s*)?(\d+(?:[.,]\d+)*)(%|\s+(?:anos?|years?|m[eê]s(?:es)?|months?|dias?|days?|horas?|hours?)(?!\p{L}))?/giu;

  function extractQuantities(text) {
    return [...text.matchAll(QUANTITY)].flatMap(([raw, currency, digits = "", suffix = ""]) => {
      const value = parseNumber(digits);
      if (currency) return [{ raw: raw.trim(), value, unit: "moeda" }];
      if (!suffix) return [];
      const isYears = /ano|year/i.test(suffix);
      return [{ raw: raw.trim(), value: isYears ? value * 12 : value, unit: unitOf(suffix) }];
    });
  }

  const extractNumbers = (text) => text.match(/\d+(?:[.,]\d+)*/g) ?? [];

  function unitOf(suffix) {
    const word = normalize(suffix.trim());
    if (word === "%") return "percentual";
    if (/^(ano|year|mes|month)/.test(word)) return "meses";
    return /^(dia|day)/.test(word) ? "dias" : "horas";
  }

  function parseNumber(digits) {
    const isThousands = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(digits);
    return Number(isThousands ? digits.replace(/\./g, "").replace(",", ".") : digits.replace(",", "."));
  }

  /* ------------------------------------------------------------------ *
   * 1. Planejamento (planner.ts, depth.ts)
   * ------------------------------------------------------------------ */
  const DEPTHS = {
    raso: { label: "rasa", subquestions: 2, resultsPerSearch: 3, excerptsPerSubquestion: 2 },
    medio: { label: "média", subquestions: 4, resultsPerSearch: 4, excerptsPerSubquestion: 3 },
    profundo: { label: "profunda", subquestions: 6, resultsPerSearch: 6, excerptsPerSubquestion: 4 },
  };

  const ANGLES = [
    ["panorama", "O que os levantamentos mostram?", "adoção adotado cresceu aumento maioria pesquisa levantamento estudo vendas produtividade impacto reported adopted sample"],
    ["custos", "Quanto custa e qual é o retorno?", "custo custa preço tarifa taxa investimento economia retorno gasto orçamento aluguel barato caro cost fees payback"],
    ["riscos", "Quais são os riscos e as limitações?", "risco golpe fraude perda limitação problema falha segurança seguro cuidado multa risk lost outage"],
    ["regras", "Que regras e exigências aparecem?", "regra norma lei exige exigir contrato prazo obrigatório autorização registro direito acordo rule agreement"],
    ["pratica", "Como colocar em prática?", "etapa passo recomenda conferir comparar começar implantar planejar mapear piloto recommends reviewing"],
    ["alternativas", "Quais são as alternativas?", "alternativa vez comparação assinatura cartão coworking escolher melhor opção alternative compared"],
  ].map(([id, text, cues]) => ({ id, text, terms: uniqueTerms(cues) }));

  function planResearch(question, depth) {
    const questionTerms = uniqueTerms(question);
    const allCues = new Set(ANGLES.flatMap((angle) => angle.terms));
    const subjectTerms = termsWithPairs(question).filter(
      (term) => !term.split(" ").some((word) => allCues.has(word)),
    );
    const topicTerms = subjectTerms.length > 0 ? subjectTerms : questionTerms;
    const isMentioned = (angle) => angle.terms.some((term) => questionTerms.includes(term));
    const ordered = [...ANGLES.filter(isMentioned), ...ANGLES.filter((angle) => !isMentioned(angle))];
    return ordered
      .slice(0, DEPTHS[depth].subquestions)
      .map(({ id, text, terms }) => ({ id, text, topicTerms, angleTerms: terms }));
  }

  /* ------------------------------------------------------------------ *
   * 2. Busca (fixture-search.ts)
   * ------------------------------------------------------------------ */
  const MIN_TOPIC_COVERAGE = 0.5;
  const ANGLE_WEIGHT = 2;

  const INDEX = CORPUS.map((document) => ({
    document,
    terms: new Set([document.title, document.content, ...(document.keywords ?? [])].flatMap(termsWithPairs)),
  }));

  const readDocument = (id) => CORPUS.find((document) => document.id === id) ?? null;

  function rarity(term) {
    const frequency = INDEX.filter(({ terms }) => terms.has(term)).length;
    return Math.log(1 + INDEX.length / (1 + frequency));
  }

  function coverage(queryTerms, documentTerms) {
    const weigh = (terms) => terms.reduce((sum, term) => sum + rarity(term), 0);
    const total = weigh(queryTerms);
    return total === 0 ? 0 : weigh(queryTerms.filter((term) => documentTerms.has(term))) / total;
  }

  function searchCorpus({ topicTerms, angleTerms }, limit) {
    return INDEX.map(({ document, terms }) => ({
      document,
      topic: coverage(topicTerms, terms),
      angle: coverage(angleTerms, terms),
    }))
      .filter(({ topic }) => topic >= MIN_TOPIC_COVERAGE)
      .map(({ document, topic, angle }) => ({ document, score: topic + ANGLE_WEIGHT * angle }))
      .sort((a, b) => b.score - a.score || a.document.id.localeCompare(b.document.id))
      .slice(0, limit)
      .map(({ document }) => document);
  }

  /* ------------------------------------------------------------------ *
   * 3. Extração (extractor.ts): só frases literais
   * ------------------------------------------------------------------ */
  const MAX_PER_SOURCE = 2;

  function extractExcerpts(subquestions, documentsBySubquestion, limit) {
    const best = new Map();
    subquestions.forEach((subquestion, index) => {
      for (const document of documentsBySubquestion[index]) {
        for (const excerpt of scoreSentences(document, subquestion)) {
          const current = best.get(excerpt.id);
          if (!current || excerpt.score > current.score) best.set(excerpt.id, excerpt);
        }
      }
    });
    return subquestions.flatMap(({ id }) =>
      selectTop([...best.values()].filter((excerpt) => excerpt.subquestionId === id), limit),
    );
  }

  function scoreSentences(document, { id, topicTerms, angleTerms }) {
    return splitSentences(document.content).flatMap((sentence) => {
      const terms = new Set(termsWithPairs(sentence.text));
      const angleMatches = angleTerms.filter((term) => terms.has(term)).length;
      if (angleMatches === 0) return [];
      const topicMatches = topicTerms.filter((term) => terms.has(term)).length;
      return [{
        id: `${document.id}:${sentence.start}`,
        sourceId: document.id,
        subquestionId: id,
        text: sentence.text,
        score: angleMatches * ANGLE_WEIGHT + topicMatches,
      }];
    });
  }

  function selectTop(excerpts, limit) {
    const perSource = new Map();
    const selected = [];
    for (const excerpt of excerpts.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))) {
      if (selected.length === limit) break;
      const used = perSource.get(excerpt.sourceId) ?? 0;
      if (used === MAX_PER_SOURCE) continue;
      perSource.set(excerpt.sourceId, used + 1);
      selected.push(excerpt);
    }
    return selected;
  }

  /* ------------------------------------------------------------------ *
   * 4. Divergências (divergence.ts) e montagem do relatório (mock-synthesis.ts)
   * ------------------------------------------------------------------ */
  const MIN_SHARED_TERMS = 4;
  const MIN_OVERLAP = 0.6;
  const MAX_SUMMARY_STATEMENTS = 4;

  function findDivergences(excerpts) {
    return excerpts.flatMap((first, index) =>
      excerpts.slice(index + 1).flatMap((second) => {
        if (first.sourceId === second.sourceId || !describesSamePoint(first, second)) return [];
        const values = conflictingValues(first, second);
        return values ? [{ first, second, ...values }] : [];
      }),
    );
  }

  function describesSamePoint(first, second) {
    const contentTerms = ({ text }) => new Set(tokenize(text).filter((term) => !/^\d+$/.test(term)));
    const a = contentTerms(first);
    const b = contentTerms(second);
    const shared = [...a].filter((term) => b.has(term)).length;
    return shared >= MIN_SHARED_TERMS && shared / Math.min(a.size, b.size) >= MIN_OVERLAP;
  }

  function conflictingValues(first, second) {
    const secondValues = extractQuantities(second.text);
    for (const firstValue of extractQuantities(first.text)) {
      const sameUnit = secondValues.filter(({ unit }) => unit === firstValue.unit);
      if (sameUnit.length > 0 && sameUnit.every(({ value }) => value !== firstValue.value)) {
        return { firstValue, secondValue: sameUnit[0] };
      }
    }
    return null;
  }

  function buildReport(question, subquestions, excerpts, divergences) {
    const sources = [...new Set(excerpts.map(({ sourceId }) => sourceId))].map((id, index) => {
      const { url, title, publisher, publishedAt, language } = readDocument(id);
      return { id, number: index + 1, url, title, publisher, publishedAt, language };
    });
    const sourceOf = ({ sourceId }) => sources.find(({ id }) => id === sourceId);
    const citations = excerpts.map((excerpt, index) => ({
      id: `c${index + 1}`,
      sourceNumber: sourceOf(excerpt).number,
      quote: excerpt.text,
    }));
    const write = (text, cited = [], language = "pt-BR") => ({
      text,
      language,
      citationIds: cited.map((excerpt) => `c${excerpts.indexOf(excerpt) + 1}`),
    });
    const quote = (excerpt) => write(excerpt.text, [excerpt], sourceOf(excerpt).language);

    const findings = subquestions.map(({ id, text }) => ({
      heading: text,
      statements: excerpts.filter(({ subquestionId }) => subquestionId === id).map(quote),
    }));
    const unanswered = findings.filter(({ statements }) => statements.length === 0);
    const oldest = [...sources].sort((a, b) => a.publishedAt.localeCompare(b.publishedAt))[0];

    const nextSteps = divergences.map(({ first, second }) =>
      write(
        `Comparar a amostra e o método de ${sourceOf(first).publisher} e ${sourceOf(second).publisher} antes de usar qualquer um dos valores.`,
        [first, second],
      ),
    );
    if (sources.length >= 2) {
      nextSteps.push(
        write(
          `Procurar dado mais recente que o de ${oldest.publisher}, a fonte mais antiga deste relatório.`,
          excerpts.filter(({ sourceId }) => sourceId === oldest.id).slice(0, 1),
        ),
      );
    }
    if (unanswered.length > 0) nextSteps.push(write("Buscar fontes novas para as subperguntas sem resposta."));

    return {
      question,
      findings,
      sources,
      citations,
      nextSteps,
      summary:
        excerpts.length === 0
          ? [write("Nenhum documento do acervo de demonstração trata desta pergunta.")]
          : findings.flatMap(({ statements }) => statements.slice(0, 1)).slice(0, MAX_SUMMARY_STATEMENTS),
      divergences: divergences.map(({ first, second, firstValue, secondValue }) => [
        write(
          `Duas fontes dão valores diferentes para o mesmo ponto: ${firstValue.raw} e ${secondValue.raw}.`,
          [first, second],
        ),
        quote(first),
        quote(second),
      ]),
      gaps: unanswered.map(({ heading }) => write(`O acervo não respondeu: “${heading}”`)),
    };
  }

  /* ------------------------------------------------------------------ *
   * 5. Verificação (verifier.ts): relê o documento original
   * ------------------------------------------------------------------ */
  function verifyReport(report) {
    const positions = new Map(report.citations.map((citation) => [citation.id, locateCitation(citation, report)]));
    const statements = [
      ...report.summary,
      ...report.findings.flatMap(({ statements }) => statements),
      ...report.divergences.flat(),
      ...report.gaps,
      ...report.nextSteps,
    ];
    const valid = [...positions.values()].filter(Boolean).length;
    return {
      positions,
      valid,
      broken: positions.size - valid,
      unsourced: statements.filter((statement) => statementIssue(statement, report) === "Sem fonte").length,
    };
  }

  function locateCitation({ sourceNumber, quote }, report) {
    const source = report.sources.find(({ number }) => number === sourceNumber);
    const document = source ? readDocument(source.id) : null;
    if (!document || source.url !== document.url || source.title !== document.title) return null;
    const start = quote.trim() === "" ? -1 : document.content.indexOf(quote);
    return start === -1 ? null : { start, end: start + quote.length };
  }

  function statementIssue({ text, citationIds }, report) {
    if (citationIds.length === 0) return "Sem fonte";
    const cited = citationIds.map((id) => report.citations.find((citation) => citation.id === id));
    if (cited.includes(undefined)) return "Citação inexistente";
    const quoted = new Set(cited.flatMap(({ quote }) => extractNumbers(quote)));
    return extractNumbers(text).every((number) => quoted.has(number)) ? null : "Número fora do trecho";
  }

  const STAGES = ["Planejamento", "Busca", "Extração", "Divergências", "Verificação"];

  function runResearch(question, depth) {
    const settings = DEPTHS[depth];
    const subquestions = planResearch(question, depth);
    const documents = subquestions.map((subquestion) => searchCorpus(subquestion, settings.resultsPerSearch));
    const excerpts = extractExcerpts(subquestions, documents, settings.excerptsPerSubquestion);
    const divergences = findDivergences(excerpts);
    const report = buildReport(question, subquestions, excerpts, divergences);
    const verification = verifyReport(report);
    return {
      depth,
      report,
      verification,
      stageDetails: [
        count(subquestions.length, "subpergunta", "subperguntas"),
        count(new Set(documents.flat()).size, "fonte encontrada", "fontes encontradas"),
        count(excerpts.length, "trecho selecionado", "trechos selecionados"),
        count(divergences.length, "divergência de valores", "divergências de valores"),
        verificationDetail(verification),
      ],
    };
  }

  function verificationDetail({ valid, broken }) {
    if (valid + broken === 0) return "nenhuma citação para conferir";
    return broken === 0 ? "nenhuma citação quebrada" : count(broken, "citação quebrada", "citações quebradas");
  }

  /* ------------------------------------------------------------------ *
   * Planos e indicação (plans.ts, referral.ts), valores em centavos
   * ------------------------------------------------------------------ */
  const PLANS = {
    gratis: { name: "Grátis", priceCents: 0, searches: 5, depths: ["raso", "medio"] },
    pro: { name: "Pro", priceCents: 4900, searches: 60, depths: ["raso", "medio", "profundo"] },
  };
  const REFERRAL_RATE_BPS = 2000;
  const ESTIMATED_FEE_BPS = 99;
  const BPS_TOTAL = 10000;
  const DEMO_PAYMENTS = [
    { referred: "Indicação A", amounts: [4900, 4900, 4900] },
    { referred: "Indicação B", amounts: [4900, 4900] },
  ];

  const shareCents = (amount, bps) => Math.floor((amount * bps + BPS_TOTAL / 2) / BPS_TOTAL);
  const netCents = (amount) => amount - shareCents(amount, ESTIMATED_FEE_BPS);
  const commissionCents = (amount) => shareCents(netCents(amount), REFERRAL_RATE_BPS);

  /* ------------------------------------------------------------------ *
   * Utilidades de interface
   * ------------------------------------------------------------------ */
  const byId = (id) => document.getElementById(id);
  const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const day = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });
  const formatMoney = (cents) => money.format(cents / 100);
  const formatDay = (isoDate) => day.format(new Date(`${isoDate}T00:00:00Z`));
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function count(total, singular, plural) {
    return `${total} ${total === 1 ? singular : plural}`;
  }

  /** Cria elementos sem innerHTML: o texto da pergunta nunca vira marcação. */
  function el(tag, attributes = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) {
      if (name === "onclick") node.addEventListener("click", value);
      else if (value !== null) node.setAttribute(name, value);
    }
    node.append(...children.flat());
    return node;
  }

  /* ------------------------------------------------------------------ *
   * Estado e navegação
   * ------------------------------------------------------------------ */
  const state = { plan: "gratis", used: 0 };
  const VIEWS = { pesquisar: "Pesquisar", planos: "Planos", indique: "Indique e Ganhe" };
  const RESEARCH_PANELS = ["stage-form", "stage-progress", "stage-report"];
  const form = byId("research-form");
  const questionField = byId("question");

  function showView(name) {
    for (const view of Object.keys(VIEWS)) {
      byId(`view-${view}`).hidden = view !== name;
      const link = document.querySelector(`[data-nav="${view}"]`);
      if (view === name) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    document.title = `${VIEWS[name]} | Lastro (demonstração)`;
  }

  function handleHash() {
    const name = location.hash.slice(1);
    if (!(name in VIEWS)) return; // "#conteudo" é o atalho de teclado, não uma tela.
    showView(name);
    focusHeading(byId(`view-${name}`));
  }

  function focusHeading(container) {
    const heading = [...container.querySelectorAll("h1")].find((title) => title.getClientRects().length > 0);
    if (!heading) return;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function showResearchPanel(id) {
    for (const panel of RESEARCH_PANELS) byId(panel).hidden = panel !== id;
    focusHeading(byId(id));
  }

  /* ------------------------------------------------------------------ *
   * Planos
   * ------------------------------------------------------------------ */
  function renderAccount() {
    const plan = PLANS[state.plan];
    const remaining = Math.max(0, plan.searches - state.used);

    byId("plan-status").textContent =
      `Você está no plano ${plan.name} e usou ${state.used} de ${plan.searches} pesquisas neste mês.`;
    for (const button of document.querySelectorAll("[data-plan]")) {
      const isCurrent = button.dataset.plan === state.plan;
      button.setAttribute("aria-disabled", String(isCurrent));
      button.textContent = isCurrent ? "Plano atual" : `Simular ${PLANS[button.dataset.plan].name}`;
    }

    byId("submit").disabled = remaining === 0;
    byId("remaining").textContent = remaining === 0
      ? "Você usou todas as pesquisas deste mês."
      : `${count(remaining, "pesquisa disponível", "pesquisas disponíveis")} neste mês.`;
    for (const radio of form.elements.depth) radio.disabled = !plan.depths.includes(radio.value);
    if (!plan.depths.includes(form.elements.depth.value)) form.elements.depth.value = "medio";
    byId("pro-only").hidden = plan.depths.includes("profundo");
  }

  /* ------------------------------------------------------------------ *
   * Pesquisa
   * ------------------------------------------------------------------ */
  function showFormError(message) {
    byId("form-error").textContent = message ?? "";
    byId("form-error").hidden = !message;
    questionField.setAttribute("aria-invalid", String(Boolean(message)));
    questionField.setAttribute("aria-describedby", message ? "form-error question-hint" : "question-hint");
  }

  async function submitResearch(event) {
    event.preventDefault();
    const question = questionField.value.trim();
    if (question.length < 10) {
      showFormError("Escreva uma pergunta com pelo menos 10 caracteres.");
      questionField.focus();
      return;
    }
    showFormError(null);

    const run = runResearch(question, form.elements.depth.value);
    state.used += 1;
    renderAccount();
    await playProgress(run);
    renderReport(run);
    showResearchPanel("stage-report");
  }

  /** O cálculo é instantâneo; a pausa existe só para mostrar cada etapa. */
  async function playProgress({ report, stageDetails }) {
    const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stageMs = prefersReducedMotion ? 250 : 800;
    byId("progress-title").textContent = report.question;
    renderStages(0, stageDetails);
    showResearchPanel("stage-progress");
    for (let done = 1; done <= STAGES.length; done += 1) {
      await wait(stageMs);
      renderStages(done, stageDetails);
    }
    await wait(stageMs / 2);
  }

  function renderStages(done, details) {
    byId("progress-status").textContent =
      done < STAGES.length ? `Etapa ${done + 1} de 5: ${STAGES[done].toLowerCase()}` : "Abrindo o relatório";
    byId("progress-fill").dataset.done = done;
    byId("progress-list").replaceChildren(
      ...STAGES.map((name, index) => {
        const status = index < done ? "done" : index === done ? "current" : "next";
        const detail = { done: details[index], current: "em andamento", next: "a seguir" }[status];
        return el(
          "li",
          { "data-state": status, "aria-current": status === "current" ? "step" : null },
          el("span", { class: "stage-dot", "aria-hidden": "true" }, status === "done" ? "✓" : String(index + 1)),
          el("span", { class: "stage-name" }, name),
          el("span", { class: "stage-detail" }, detail),
        );
      }),
    );
  }

  /* ------------------------------------------------------------------ *
   * Relatório
   * ------------------------------------------------------------------ */
  function renderReport({ depth, report, verification }) {
    const rows = (statements) =>
      el("ul", { class: "rows" }, statements.map((statement) => statementRow(statement, report, verification)));
    const empty = (text) => el("p", { class: "empty" }, text);
    const section = (title, ...children) =>
      el("section", { class: "report-section" }, el("h2", {}, title), ...children);

    byId("stage-report").replaceChildren(
      el("p", { class: "badge" }, "Relatório de demonstração, com dados fictícios"),
      el("h1", { tabindex: "-1" }, report.question),
      el("p", { class: "lead" }, `Pesquisa ${DEPTHS[depth].label} em 18 documentos do acervo local`),
      el(
        "div",
        { class: "actions" },
        el("button", { type: "button", class: "button button-primary", onclick: startOver }, "Nova pesquisa"),
      ),
      verificationSummary(verification),
      section("Resumo executivo", rows(report.summary)),
      section(
        "Achados por subpergunta",
        ...report.findings.map(({ heading, statements }) =>
          el(
            "section",
            { class: "report-group" },
            el("h3", {}, heading),
            statements.length > 0 ? rows(statements) : empty("Nenhum trecho encontrado."),
          ),
        ),
      ),
      section(
        "Divergências entre fontes",
        ...(report.divergences.length > 0
          ? report.divergences.map((statements) => el("div", { class: "report-group" }, rows(statements)))
          : [empty("Nenhuma divergência de valores encontrada.")]),
      ),
      section(
        "Lacunas",
        report.gaps.length > 0 ? rows(report.gaps) : empty("Todas as subperguntas tiveram ao menos um trecho."),
      ),
      section(
        "Próximos passos",
        report.nextSteps.length > 0 ? rows(report.nextSteps) : empty("Nenhum próximo passo sugerido."),
      ),
      section(
        "Fontes",
        report.sources.length > 0
          ? el("ol", { class: "rows" }, report.sources.map(sourceItem))
          : empty("Nenhuma fonte citada."),
      ),
    );
  }

  function verificationSummary({ valid, broken, unsourced }) {
    if (valid + broken === 0) {
      return el(
        "div",
        { class: "verification is-empty" },
        el("strong", {}, "O acervo não tem fonte para esta pergunta"),
        el("p", {}, "Em vez de inventar uma resposta, o Lastro marca cada frase abaixo como “sem fonte”."),
      );
    }
    const unsourcedText = unsourced === 0
      ? "Nenhuma frase ficou sem fonte."
      : `${count(unsourced, "frase está marcada", "frases estão marcadas")} como “sem fonte”.`;
    return el(
      "div",
      { class: "verification" },
      el("strong", {}, `${valid} de ${count(valid + broken, "citação encontrada", "citações encontradas")} no documento original`),
      el("p", {}, `${unsourcedText} A conferência prova que o trecho existe, não que o conteúdo dele esteja certo.`),
    );
  }

  function statementRow(statement, report, verification) {
    const issue = statementIssue(statement, report);
    return el(
      "li",
      { class: "statement" },
      el("p", { class: "statement-text", lang: statement.language }, statement.text),
      el(
        "div",
        { class: "statement-evidence" },
        issue ? el("span", { class: "no-source" }, issue) : [],
        statement.citationIds.map((id) => citationButton(id, report, verification)),
      ),
    );
  }

  function citationButton(citationId, report, verification) {
    const citation = report.citations.find(({ id }) => id === citationId);
    const source = report.sources.find(({ number }) => number === citation.sourceNumber);
    const position = verification.positions.get(citationId);
    if (!position) return el("span", { class: "no-source" }, "Trecho não encontrado");
    return el(
      "button",
      { type: "button", class: "link cite", "aria-haspopup": "dialog", onclick: () => openSource(source.id, position) },
      `Ver trecho na fonte [${source.number}]`,
      el("span", { class: "sr-only" }, `: ${source.title}`),
    );
  }

  function sourceItem(source) {
    const language = source.language === "en" ? ", em inglês" : "";
    return el(
      "li",
      { class: "source-item" },
      el("b", {}, `[${source.number}]`),
      el(
        "div",
        {},
        el(
          "button",
          { type: "button", class: "link", lang: source.language, "aria-haspopup": "dialog", onclick: () => openSource(source.id, null) },
          source.title,
        ),
        el("p", { class: "hint" }, `${source.publisher}, ${formatDay(source.publishedAt)}${language}`),
        el("p", { class: "source-url muted" }, source.url),
      ),
    );
  }

  function startOver() {
    questionField.value = "";
    showResearchPanel("stage-form");
    questionField.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------ *
   * Gaveta do documento
   * ------------------------------------------------------------------ */
  const dialog = byId("source-dialog");

  function openSource(sourceId, position) {
    const source = readDocument(sourceId);
    const { content, language } = source;
    byId("source-title").textContent = source.title;
    byId("source-title").lang = language;
    byId("source-meta").textContent =
      `${source.publisher}, ${formatDay(source.publishedAt)}${language === "en" ? ", em inglês" : ""}`;
    byId("source-url").textContent = `${source.url} (endereço fictício)`;
    byId("source-check").hidden = !position;

    const contentNode = byId("source-content");
    contentNode.lang = language;
    if (!position) {
      contentNode.replaceChildren(content);
    } else {
      const { start, end } = position;
      byId("source-check").textContent =
        `Trecho conferido: texto idêntico ao citado, nos caracteres ${start + 1} a ${end} do documento.`;
      contentNode.replaceChildren(
        content.slice(0, start),
        el("mark", {}, content.slice(start, end)),
        content.slice(end),
      );
    }

    dialog.showModal();
    byId("source-scroll").scrollTop = 0;
    contentNode.querySelector("mark")?.scrollIntoView({ block: "nearest" });
  }

  /* ------------------------------------------------------------------ *
   * Indique e Ganhe
   * ------------------------------------------------------------------ */
  function renderSimulator() {
    const referred = Number(byId("referred").value);
    const months = Number(byId("months").value);
    const price = PLANS.pro.priceCents;
    const monthlyCommission = commissionCents(price) * referred;

    byId("referred-value").textContent = referred;
    byId("months-value").textContent = months;
    byId("commission-month").textContent = formatMoney(monthlyCommission);

    const lines = [
      ["Indicados pagam por mês", price * referred],
      ["Taxa estimada (0,99%)", -(price - netCents(price)) * referred],
      ["Receita líquida por mês", netCents(price) * referred],
      [`Sua comissão em ${count(months, "mês", "meses")}`, monthlyCommission * months],
    ];
    byId("breakdown").replaceChildren(
      ...lines.map(([label, cents], index) =>
        el(
          "div",
          { class: index === lines.length - 1 ? "total" : null },
          el("dt", {}, label),
          el("dd", {}, formatMoney(cents)),
        ),
      ),
    );
  }

  function renderReferralStatement() {
    const sum = (values) => values.reduce((total, value) => total + value, 0);
    byId("referral-rows").replaceChildren(
      ...DEMO_PAYMENTS.map(({ referred, amounts }) =>
        el(
          "tr",
          {},
          el("th", { scope: "row" }, referred),
          el("td", {}, formatMoney(sum(amounts))),
          el("td", {}, formatMoney(sum(amounts.map(netCents)))),
          el("td", {}, formatMoney(sum(amounts.map(commissionCents)))),
        ),
      ),
    );
    byId("referral-total").textContent =
      formatMoney(sum(DEMO_PAYMENTS.flatMap(({ amounts }) => amounts.map(commissionCents))));
  }

  /* ------------------------------------------------------------------ *
   * Início
   * ------------------------------------------------------------------ */
  form.addEventListener("submit", submitResearch);
  for (const button of document.querySelectorAll("[data-example]")) {
    button.addEventListener("click", () => {
      questionField.value = button.textContent.trim();
      showFormError(null);
      questionField.focus();
    });
  }
  for (const button of document.querySelectorAll("[data-plan]")) {
    button.addEventListener("click", () => {
      if (button.dataset.plan === state.plan) return;
      state.plan = button.dataset.plan;
      renderAccount();
    });
  }
  byId("simulator").addEventListener("input", renderSimulator);
  byId("simulator").addEventListener("submit", (event) => event.preventDefault());
  byId("source-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close(); // Clique no fundo, fora da gaveta.
  });
  window.addEventListener("hashchange", handleHash);

  renderAccount();
  renderSimulator();
  renderReferralStatement();
  if (location.hash.slice(1) in VIEWS) showView(location.hash.slice(1));
})();
