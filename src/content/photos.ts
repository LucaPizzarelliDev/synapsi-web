// Foto da Pexels (licenza libera, anche commerciale, senza obbligo di citazione). Mostrano situazioni di lavoro,
// non il nostro team né i nostri clienti: il testo alternativo descrive la scena, senza attribuirla a noi.
export const photoSrc = {
  interview: 7643894,
  role: 5439157,
  manager: 7993901,
  organization: 6340632,
  network: 8353820,
  sport: 6077804,
  notes: 3278767,
  studio: 1251860,
  report: 5668494,
  listening: 7176321,
} as const;

export type PhotoKey = keyof typeof photoSrc;

const it = {
  interview: "Due persone sedute ai lati di un tavolo: una parla, l'altra ascolta e prende appunti su una cartellina.",
  role: "Due colleghi in ufficio parlano faccia a faccia attorno a un tavolo.",
  manager: "Un manager ascolta un collaboratore durante un colloquio in ufficio.",
  organization: "Un gruppo di colleghi riunito attorno a un tavolo in una sala luminosa.",
  network: "Consulenti in giacca e cravatta esaminano dei documenti in ufficio.",
  sport: "Un allenatore parla alla squadra in cerchio, in campo durante l'allenamento.",
  notes: "Una mano scrive appunti su un quaderno aperto.",
  studio: "Due persone parlano a un tavolo in una stanza illuminata dal sole.",
  report: "Due persone a una scrivania sfogliano dei documenti stampati.",
  listening: "Una psicologa parla con calma a una persona seduta di fronte a lei.",
};

/** Didascalie brevi, in corsivo sulla foto: dicono cosa mostra la scena per il nostro lavoro */
const captionsIt = {
  interview: "Il colloquio",
  role: "Una persona nel suo ruolo",
  manager: "Il manager e chi lavora con lui",
  organization: "L'organizzazione, insieme",
  network: "La rete commerciale",
  sport: "Lo staff e la squadra",
  notes: "Gli appunti del colloquio",
  studio: "Ascoltare prima di giudicare",
  report: "Il report, letto insieme",
  listening: "Lo psicologo ascolta",
};

export const captions: { it: Record<PhotoKey, string>; en: Record<PhotoKey, string> } = {
  it: captionsIt,
  en: {
    interview: "The interview",
    role: "A person in their role",
    manager: "The manager and their team",
    organization: "The organization, together",
    network: "The sales network",
    sport: "The staff and the team",
    notes: "Interview notes",
    studio: "Listening before judging",
    report: "The report, read together",
    listening: "The psychologist listens",
  },
};

export const photos: { it: Record<PhotoKey, string>; en: Record<PhotoKey, string> } = {
  it,
  en: {
    interview: "Two people sitting across a table: one talks, the other listens and takes notes on a clipboard.",
    role: "Two colleagues in an office talking face to face across a table.",
    manager: "A manager listens to a team member during a one-to-one meeting in the office.",
    organization: "A group of colleagues gathered around a table in a bright room.",
    network: "Advisers in suits reviewing documents in an office.",
    sport: "A coach talks to the team in a circle on the pitch during training.",
    notes: "A hand writing notes in an open notebook.",
    studio: "Two people talking at a table in a sunlit room.",
    report: "Two people at a desk going through printed documents.",
    listening: "A psychologist calmly talking to a person sitting opposite her.",
  },
};

/** Indirizzo dell'immagine sul CDN di Pexels: next/image ne chiede la larghezza giusta */
export function photoUrl(key: PhotoKey) {
  const id = photoSrc[key];
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;
}
