import type { Code } from "@/lib/site";

const it = {
  meta: {
    description:
      "Psicologi del lavoro e intelligenza artificiale. Valutiamo persone, manager e organizzazioni con colloqui e consegniamo report chiari e firmati, per decidere chi scegliere, chi far crescere e dove intervenire.",
  },
  hero: {
    kicker: "Psicologi del lavoro per le aziende · Brescia",
    title: { before: "Valutiamo le persone della vostra azienda ", mark: "con colloqui di psicologi", code: "AC" as Code, after: "." },
    lead: "Uno psicologo ascolta le persone su episodi reali di lavoro e vi consegna un report firmato, con la prova di ogni conclusione. Per decidere chi scegliere, chi far crescere e dove intervenire.",
    uses: "Per cosa ci chiamano",
    steps: {
      title: "Come funziona",
      items: [
        ["Colloquio", "45–60 minuti con ogni persona, su fatti di lavoro"],
        ["Lettura", "l'AI trascrive, lo psicologo analizza"],
        ["Report firmato", "conclusioni e prove, poi ne parliamo a voce"],
      ],
    },
    primary: "Parliamo del vostro caso",
    secondary: "Cosa possiamo fare per voi",
  },
  manifesto: {
    label: "Il principio da cui partiamo",
    before: "Un questionario vi dà un numero. ",
    mark: "Un colloquio vi dice perché.",
    code: "PS" as Code,
    note: "In questo sito, come nei nostri report, le affermazioni che contano sono sottolineate nel colore del loro codice di evidenza.",
  },
  facts: [
    ["45–60", "minuti di colloquio per persona, su episodi reali di lavoro"],
    ["4", "codici di evidenza per ogni frase: osservabile, schema, competenza, ipotesi"],
    ["7", "fattori letti nella Scouting Card di Viseria"],
    ["12", "aree dell'organizzazione lette da Chimeria"],
  ],
  services: {
    label: "Cosa possiamo fare per voi",
    title: "Partite dalla vostra domanda.",
    what: "Cosa facciamo",
    get: "Cosa ricevete",
    intro: "Quattro domande che ci fanno spesso. Scegliete la vostra: per ognuna sapete cosa facciamo e cosa vi consegniamo.",
    more: "Scopri",
  },
  report: {
    label: "Cosa ricevete",
    title: "Un report che si legge in cinque minuti.",
    text: "Ogni conclusione ha accanto l’episodio da cui nasce. Lo firma uno psicologo iscritto all’Albo, poi ne parliamo insieme a voce.",
    portal: "Nell'area clienti vedete a che punto sono i colloqui e trovate i report firmati, persona per persona.",
  },
  how: {
    label: "Come funziona",
    title: "Tre passaggi, sempre gli stessi.",
    steps: [
      { n: "1", title: "Ci dite cosa dovete decidere", text: "Un primo incontro: la domanda, le persone coinvolte, i tempi. Vi diciamo se e come possiamo aiutarvi." },
      { n: "2", title: "Uno psicologo ascolta le persone", text: "Colloqui di 45–60 minuti su episodi reali di lavoro. L'AI trascrive e organizza il materiale, lo psicologo lo legge." },
      { n: "3", title: "Ricevete un report e ne parliamo", text: "Un documento chiaro, firmato da uno psicologo, con la prova di ogni conclusione. Poi una restituzione a voce." },
    ],
  },
  trust: {
    label: "Perché fidarvi",
    title: { before: "Non vi diamo un punteggio. ", mark: "Vi diamo le prove.", code: "OB" as Code },
    reasons: [
      ["Fatti, non opinioni", "Chiediamo cosa è successo, non cosa la persona pensa di sé. Un questionario vi dà un numero, un colloquio vi dice perché."],
      ["Ogni conclusione ha la sua prova", "Nel report, accanto a ogni giudizio, c'è l'episodio da cui nasce. Potete sempre verificare."],
      ["Firma di uno psicologo", "L'AI rende il lavoro veloce. Il giudizio e la firma restano di uno psicologo iscritto all'Albo."],
      ["Confini chiari", "Niente test di personalità, diagnosi cliniche o classifiche fra persone. La decisione resta vostra."],
    ],
    link: "Come lavoriamo, nel dettaglio",
    example: "Un esempio: dalla frase al report",
  },
  about: {
    label: "Chi siamo",
    title: "Due psicologi. Due specialisti AI.",
    text: "Chi conduce i colloqui lavora accanto a chi costruisce gli strumenti. Il metodo è stato oggetto di una tesi all’Università Cattolica di Brescia, applicato in un’azienda reale.",
    link: "Conosci lo studio",
  },
  cta: { label: "Il primo passo è un incontro", title: "Avete una decisione da prendere su una persona o un'organizzazione?", button: "Parliamone" },
};

export type HomeContent = typeof it;

const en: HomeContent = {
  meta: {
    description:
      "Work psychologists and artificial intelligence. We assess people, managers and organisations through interviews and deliver clear, signed reports, so you can decide who to choose, who to develop and where to act.",
  },
  hero: {
    kicker: "Work psychologists for companies · Brescia",
    title: { before: "We assess the people in your company ", mark: "through interviews with psychologists", code: "AC", after: "." },
    lead: "A psychologist listens to people about real work episodes and gives you a signed report, with the proof behind every conclusion. So you can decide who to choose, who to develop and where to act.",
    uses: "What companies call us for",
    steps: {
      title: "How it works",
      items: [
        ["Interview", "45–60 minutes with each person, about work facts"],
        ["Reading", "AI transcribes, the psychologist analyses"],
        ["Signed report", "conclusions and proof, then we talk it through"],
      ],
    },
    primary: "Tell us about your case",
    secondary: "What we can do for you",
  },
  manifesto: {
    label: "The principle we start from",
    before: "A questionnaire gives you a number. ",
    mark: "An interview tells you why.",
    code: "PS",
    note: "On this site, as in our reports, the statements that matter are underlined in the colour of their evidence code.",
  },
  facts: [
    ["45–60", "minutes of interview per person, about real work episodes"],
    ["4", "evidence codes for every sentence: observable, pattern, competence, hypothesis"],
    ["7", "factors read in the Viseria Scouting Card"],
    ["12", "areas of the organisation read by Chimeria"],
  ],
  services: {
    label: "What we can do for you",
    title: "Start from your question.",
    what: "What we do",
    get: "What you receive",
    intro: "Four questions we are often asked. Pick yours: for each one you know what we do and what we deliver.",
    more: "Find out more",
  },
  report: {
    label: "What you receive",
    title: "A report you can read in five minutes.",
    text: "Every conclusion sits next to the episode it comes from. It is signed by a registered psychologist, then we talk it through with you.",
    portal: "In the client area you see where each interview stands and find the signed reports, person by person.",
  },
  how: {
    label: "How it works",
    title: "Three steps, always the same.",
    steps: [
      { n: "1", title: "You tell us what you need to decide", text: "A first meeting: the question, the people involved, the timing. We tell you whether and how we can help." },
      { n: "2", title: "A psychologist listens to your people", text: "45–60 minute interviews about real work episodes. AI transcribes and organises the material, the psychologist reads it." },
      { n: "3", title: "You receive a report and we discuss it", text: "A clear document, signed by a psychologist, with the proof behind every conclusion. Then a spoken debrief." },
    ],
  },
  trust: {
    label: "Why trust us",
    title: { before: "We don't give you a score. ", mark: "We give you the evidence.", code: "OB" },
    reasons: [
      ["Facts, not opinions", "We ask what happened, not what people think of themselves. A questionnaire gives you a number, an interview tells you why."],
      ["Every conclusion has its proof", "In the report, next to every judgement, is the episode it comes from. You can always check."],
      ["Signed by a psychologist", "AI makes the work fast. The judgement and the signature stay with a registered psychologist."],
      ["Clear boundaries", "No personality tests, clinical diagnoses or rankings of people. The decision stays yours."],
    ],
    link: "How we work, in detail",
    example: "An example: from a sentence to the report",
  },
  about: {
    label: "About us",
    title: "Two psychologists. Two AI specialists.",
    text: "The people who run the interviews work alongside the people who build the tools. The method was the subject of a thesis at the Università Cattolica in Brescia, applied in a real company.",
    link: "Meet the studio",
  },
  cta: { label: "The first step is a meeting", title: "Do you have a decision to make about a person or an organisation?", button: "Let's talk" },
};

export const home = { it, en };
