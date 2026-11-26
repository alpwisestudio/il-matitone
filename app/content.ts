// Tutti i testi e i dati del sito. Ogni voce ha una fonte in 01-ricerca/scheda.md.
// Per aggiornare orari, contatti o recensioni si tocca solo questo file.

export const shop = {
  name: "Il Matitone",
  owner: "Daniela",
  address: "Via Postcastello 8",
  city: "21013 Gallarate (VA)",
  phone: "0331 701580",
  phoneHref: "tel:+390331701580",
  whatsapp: "379 219 4829",
  whatsappHref:
    "https://wa.me/393792194829?text=" +
    encodeURIComponent("Ciao Daniela! Ti scrivo dal sito del Matitone."),
  whatsappSchoolHref:
    "https://wa.me/393792194829?text=" +
    encodeURIComponent("Ciao Daniela! Vorrei prenotare libri e materiale per la scuola. Ti mando l'elenco."),
  email: "ilmatitone20@gmail.com",
  instagram: "ilmatitone_cartoleria",
  instagramHref: "https://www.instagram.com/ilmatitone_cartoleria/",
  facebookHref: "https://www.facebook.com/IlMatitone2.0",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Cartoleria Il Matitone, Via Postcastello 8, Gallarate"),
  mapsEmbed:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent("Cartoleria Il Matitone, Via Postcastello 8, 21013 Gallarate") +
    "&z=17&output=embed",
  rating: "4,7",
  reviewCount: 42,
};

// Google Maps, 26/11/2026
export const hours = [
  { day: "Lunedì", time: "15:30 – 19:00" },
  { day: "Martedì", time: "9:30 – 12:30 · 15:30 – 19:00" },
  { day: "Mercoledì", time: "9:30 – 12:30 · 15:30 – 19:00" },
  { day: "Giovedì", time: "9:30 – 12:30 · 15:30 – 19:00" },
  { day: "Venerdì", time: "9:30 – 12:30 · 15:30 – 19:00" },
  { day: "Sabato", time: "9:30 – 12:30 · 15:30 – 19:00" },
  { day: "Domenica", time: "Chiuso" },
];

// Il servizio più lodato nelle recensioni (Chiara N., Silvia F.)
export const schoolSteps = [
  {
    title: "Mandaci l'elenco",
    text: "Una foto della lista dei libri e del materiale, su WhatsApp. Anche a ridosso del primo giorno.",
  },
  {
    title: "Prenotiamo e prepariamo",
    text: "Ordiniamo i libri di testo e mettiamo da parte tutto il materiale dell'elenco, pezzo per pezzo.",
  },
  {
    title: "Passi a ritirare",
    text: "Quando è tutto pronto entri e ritiri. Se vuoi, ti ricopriamo anche i libri.",
  },
];

// Foto reali dal profilo Google del negozio
export const gallery = [
  {
    src: "/foto/stabilo-pastel.webp",
    alt: "Evidenziatori Stabilo Boss in colori pastello appoggiati su un foglio, su un banco di legno",
    caption: "Evidenziatori in tutte le tinte, anche pastello",
    w: 1400,
    h: 1050,
    accent: "var(--c-yellow)",
  },
  {
    src: "/foto/scaffale-zaini.webp",
    alt: "Scaffale con zaini, astucci, borracce e peluche di Stitch e Spider-Man",
    caption: "Zaini, astucci e borracce per il nuovo anno",
    w: 600,
    h: 800,
    accent: "var(--c-pink)",
  },
  {
    src: "/foto/tombow-lettering.webp",
    alt: "Set di pennarelli Tombow per il lettering su un fondo verde",
    caption: "Pennarelli Tombow per lettering e bullet journal",
    w: 1400,
    h: 1050,
    accent: "var(--c-green)",
  },
  {
    src: "/foto/quaderni.webp",
    alt: "Scaffali di legno con pile di quaderni colorati e blocchi da disegno",
    caption: "Quaderni di ogni rigatura e colore",
    w: 600,
    h: 800,
    accent: "var(--c-teal)",
  },
  {
    src: "/foto/stabilo-schemi.webp",
    alt: "Quaderno a quadretti con uno schema colorato fatto con i pennarelli Stabilo Point 88, circondato dai pennarelli",
    caption: "Stabilo Point 88: schemi che si fanno guardare",
    w: 1400,
    h: 1050,
    accent: "var(--c-orange)",
  },
];

export const prints = ["Inviti", "Partecipazioni", "Stampe nascita", "Tag e bigliettini", "Biglietti da visita"];

// Dal vecchio sito Tecnolibro&oltre: da confermare con Daniela
export const counterServices = [
  "Fotocopie in bianco e nero e a colori",
  "Stampe e scansioni da chiavetta o da mail",
  "Rilegature a spirale",
  "Plastificazioni A4 e A3",
  "Copertine per i libri di scuola",
];

// Recensioni Google, testo integrale, lette il 26/11/2026
export const reviews = [
  {
    author: "Silvia F.",
    text: "Il Matitone, da anni ormai rappresenta il mio punto di riferimento per tutti gli acquisti legati alla scuola e non solo. Daniela poi non ha bisogno di presentazioni.. Posso solo dire che non ho mai incontrato una persona così competente, gentile e professionale.",
    accent: "var(--c-teal)",
  },
  {
    author: "Chiara N.",
    text: "Ricevuto l'elenco dei materiali necessari a ridosso dell'inizio della scuola, la cartoleria mi ha preparato tutto quanto in elenco, con un grandissimo risparmio di tempo.",
    accent: "var(--c-pink)",
  },
  {
    author: "Tia T.",
    text: "Cartoleria fornitissima, la ragazza al banco è preparatissima e gentilissima. Hanno anche un sacco di idee regalo fantastiche!! Eletta la mia cartoleria di fiducia, a Gallarate la migliore!",
    accent: "var(--c-green)",
  },
];
