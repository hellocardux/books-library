/* CARDUX BOOKS / SINGLE SOURCE OF TRUTH
   Edit this file to update BOTH stage designs. No build tools required.

   To finish a book: move its object from reading[] into finished[] and add
   finished: "YYYY-MM-DD". Add rating when available. Leave started unchanged.
   Reading-day counts, rankings and all statistics are calculated automatically.
   The "year" field refers to the original work's first publication.
   An editionLabel can specify the edition actually being read.
*/
window.CARDUX_BOOKS = {
  updated: "2026-12-23",
  reading: [
    {
      id: "il-nome-della-rosa",
      title: "Il nome della rosa",
      author: "Umberto Eco",
      year: 1980,
      editionLabel: "Bompiani · edizione 2020",
      description: "Un romanzo storico e investigativo ambientato in un’abbazia medievale nel 1327, tra fede, ragione e conoscenza.",
      readingNote: "Da tempo aspettavo di leggere questo libro. È uno di quelli che, ancora prima di aprirli, senti che ti chiamano.",
      started: "2026-12-23",
      cover: { bg:"#453b31", ink:"#f4ead6", accent:"#bf9d65", motif:"seal" }
    }
  ],
  finished: [
    {
      id: "acqua-piu-profonda",
      title: "L'acqua è più profonda di come sembra da sopra",
      author: "Fedez",
      year: 2025,
      editionLabel: "Mondadori",
      description: "Il libro autobiografico in cui Fedez ripercorre la sua vita privata e pubblica.",
      started: "2026-12-19",
      finished: "2026-12-22",
      rating: 5,
      cover: { bg:"#e8e8e8", ink:"#191919", accent:"#616161", motif:"lines" }
    },
    {
      id: "lo-scrivano-bartleby",
      title: "Lo scrivano Bartleby",
      author: "Herman Melville",
      year: 1853,
      description: "Un racconto ambientato a Wall Street: un avvocato assume uno scrivano che gradualmente si sottrae alle richieste di lavoro, mettendo in discussione le convenzioni dell’ufficio.",
      started: "2026-12-18",
      finished: "2026-12-18",
      rating: 6.5,
      cover: { bg:"#39413f", ink:"#f3ead8", accent:"#b7a17c", motif:"lines" }
    },
    {
      id: "isola-dei-pirati",
      title: "L'isola dei pirati",
      author: "Michael Crichton",
      year: 2009,
      editionLabel: "Garzanti",
      description: "Un romanzo d’avventura ambientato nei Caraibi del 1665: il corsaro Charles Hunter e il suo equipaggio puntano al galeone spagnolo carico d’oro ancorato davanti all’isola di Matanceros.",
      started: "2026-12-10",
      finished: "2026-12-14",
      rating: 8.5,
      cover: { bg:"#1f2125", ink:"#e1efee", accent:"#9e1f26", motif:"seal" }
    },
    {
      id: "mala",
      title: "Mala",
      subtitle: "Roma criminale",
      author: "Francesca Fagnani",
      year: 2024,
      editionLabel: "SEM",
      description: "Un’inchiesta sulla criminalità organizzata a Roma: le bande della capitale, i traffici e l’omicidio di Fabrizio Piscitelli, detto Diabolik.",
      started: "2026-12-04",
      finished: "2026-12-08",
      rating: 8,
      cover: { bg:"#26485a", ink:"#f6efe3", accent:"#e7b634", motif:"rings" }
    },
    {
      id: "dritto-al-sodo",
      title: "Dritto al sodo",
      subtitle: "Come scegliere ciò che conta e vivere felici",
      author: "Greg McKeown",
      year: 2014,
      editionLabel: "De Agostini",
      description: "Un metodo per scegliere con disciplina le poche attività che meritano tempo ed energie, e per togliere dal calendario ciò che le distrae.",
      started: "2026-11-24",
      finished: "2026-12-01",
      rating: 8,
      cover: { bg:"#31475c", ink:"#f4efe6", accent:"#d2b48a", motif:"steps" }
    },
    {
      id: "la-mia-storia",
      title: "La mia storia",
      author: "Valentino Rossi, con Giorgio Terruzzi",
      year: 2026,
      editionLabel: "Rizzoli",
      description: "L’autobiografia di Valentino Rossi, scritta con Giorgio Terruzzi: l’infanzia, le rivalità e i titoli mondiali, e la vita di oggi tra famiglia, VR46 e le corse a quattro ruote.",
      started: "2026-11-16",
      finished: "2026-11-21",
      rating: 6,
      cover: { bg:"#24211b", ink:"#f6ebc4", accent:"#e2b424", motif:"seal" }
    }
,
    {
      id: "volere-troppo",
      title: "Volere troppo e ottenerlo",
      subtitle: "Le nuove regole della negoziazione",
      author: "Chris Voss, con Tahl Raz",
      year: 2016,
      editionLabel: "Titolo originale: Never Split the Difference",
      description: "Le tecniche di un ex negoziatore dell’FBI per affrontare trattative difficili, usando ascolto, empatia e domande mirate.",
      started: "2026-11-12",
      finished: "2026-11-14",
      rating: 6.5,
      cover: { bg:"#2f4a3f", ink:"#f3efe2", accent:"#d9a35b", motif:"lines" }
    },
    {
      id: "conversazioni-cruciali",
      title: "Conversazioni cruciali",
      subtitle: "Strumenti per dialogare meglio quando la posta in gioco è alta",
      author: "Joseph Grenny, Kerry Patterson, Ron McMillan, Al Switzler, Emily Gregory",
      year: 2002,
      editionLabel: "ROI Edizioni · edizione italiana 2024",
      started: "2026-11-07",
      cover: { bg:"#8e3c32", ink:"#fff4e6", accent:"#f3b18c", motif:"dialogue" },
      finished: "2026-11-11",
      rating: 5
    },
    {
      id: "cimitero-praga",
      title: "Il cimitero di Praga",
      author: "Umberto Eco",
      year: 2010,
      started: "2026-10-10",
      finished: "2026-10-17",
      rating: 9,
      cover: { bg:"#444b45", ink:"#f6eddb", accent:"#d4b786", motif:"seal" }
    },
    {
      id: "diversamente",
      title: "DiversaMente",
      author: "Immanuel Casto",
      year: 2025,
      started: "2026-10-18",
      finished: "2026-10-20",
      rating: 6,
      cover: { bg:"#b65b50", ink:"#fff3e8", accent:"#f2c19f", motif:"rings" }
    },
    {
      id: "sottile-arte",
      title: "La sottile arte di fare quello che cazzo ti pare",
      author: "Mark Manson",
      year: 2016,
      started: "2026-10-21",
      finished: "2026-10-24",
      rating: 6.5,
      cover: { bg:"#b89560", ink:"#262822", accent:"#efe0bb", motif:"asterisk" }
    },
    {
      id: "coraggio-provarci",
      title: "Il coraggio di provarci",
      author: "Cristina Scocchia & Francesca Gambarini",
      year: 2024,
      started: "2026-10-25",
      finished: "2026-10-25",
      rating: 6.5,
      cover: { bg:"#b3c0af", ink:"#253c35", accent:"#eaf0de", motif:"steps" }
    },
    {
      id: "effective-executive",
      title: "The Effective Executive (in inglese)",
      author: "Peter F. Drucker",
      year: 1967,
      started: "2026-10-25",
      finished: "2026-10-30",
      rating: 7.5,
      cover: { bg:"#263a4b", ink:"#f4eee0", accent:"#cead72", motif:"lines" }
    },
    {
      id: "1984",
      title: "1984",
      author: "George Orwell",
      year: 1949,
      started: "2026-10-31",
      finished: "2026-11-04",
      rating: 9,
      cover: { bg:"#c45140", ink:"#fff6e8", accent:"#492523", motif:"eye" }
    }
  ]
};
