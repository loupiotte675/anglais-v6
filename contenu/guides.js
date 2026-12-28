// Chargé au démarrage : les 4 guides, les voix des figurants, les défis de la semaine.
// Le contenu des leçons, lui, se charge ville par ville (VILLES[].fichiers dans villes.js).

window.GUIDES = {
  emilie: {
    nom: "Émilie", role: "barista au Café des Roses", roles: "barista et serveuse à Rosebury ; à la banque et à la poste à Maplewood ; au standard à Harbourton ; au cinéma et à la rédaction du journal à Brightwell ; au Comedy Club et au bar à Studio City",
    avatar: { peau: "#f6d2b3", cheveux: "#e9b64d", haut: "#ff7a59", coiffure: "chignon", boucles: true, col: true },
    couleur: "#ff7a59", voix: { lang: "en-GB", pitch: 1.15 },
    bonjour: ["Hi! I'm Émilie.", "Bienvenue au café ! Ici, on apprend à dire bonjour et à commander comme un vrai Londonien."],
    bravo: ["Lovely!", "Brilliant!", "Yes! Well done!", "Perfect!"],
    oups: ["Almost!", "Not quite…", "Nice try!"],
  },
  manon: { // identifiant interne gardé (progression et voix) : à l'écran, c'est Kristen
    nom: "Kristen", role: "agente à la gare de Kings Road", roles: "à la gare et à l'hôtel à Rosebury ; ta voisine et ta médecin à Maplewood ; à la location de voitures à Harbourton ; recruteuse à Brightwell ; à la radio à Studio City",
    avatar: { peau: "#efc3a0", cheveux: "#4a2c20", haut: "#2d7fd1", coiffure: "long", col: true },
    couleur: "#2d9cdb", voix: { lang: "en-GB", pitch: 0.95 },
    bonjour: ["Good morning! I'm Kristen.", "À la gare, on apprend les nombres, l'heure et comment acheter un billet sans stresser."],
    bravo: ["Excellent!", "Spot on!", "Great job!", "Exactly!"],
    oups: ["Close!", "Not this time.", "Let's check that."],
  },
  meghane: { // identifiant interne gardé : à l'écran, c'est Bell
    nom: "Bell", role: "vendeuse à la boutique Colours", roles: "à la boutique et au supermarché à Rosebury ; hôtesse de l'air à Maplewood ; au bureau, en vacances et aux infos à Harbourton ; sur le canapé des séries à Brightwell ; dans la rue de l'argot à Studio City",
    avatar: { peau: "#f7d6ba", cheveux: "#f0c766", haut: "#9b51e0", coiffure: "boucles", lunettes: "#ffb02e" },
    couleur: "#9b51e0", voix: { lang: "en-US", pitch: 1.1 },
    bonjour: ["Hey there! I'm Bell.", "Dans ma boutique, on parle couleurs, prix et tailles. Tu vas voir, c'est plus facile qu'un essayage !"],
    bravo: ["Amazing!", "You got it!", "Super!", "Nailed it!"],
    oups: ["Oops!", "Hmm, not quite.", "Almost there!"],
  },
  kira: {
    nom: "Kira", role: "ta coach, elle connaît toute la ville", roles: "ta coach partout, et à la salle de sport à Maplewood ; à l'atelier de dépannage à Harbourton ; au café-débat et au labo à Brightwell ; guide du tour des accents à Studio City",
    avatar: { peau: "#e6b18a", cheveux: "#33211c", haut: "#1fa37e", coiffure: "queue" },
    couleur: "#1fa37e", voix: { lang: "en-GB", pitch: 1.0 },
    bonjour: ["Hello again!", "Je t'accompagne partout : révisions, défis de la semaine et jours de flemme."],
    bravo: ["Fantastic!", "Great!", "Well done!", "Keep going!"],
    oups: ["No worries.", "That's how we learn.", "Try again!"],
  },
};

// Les figurants des dialogues : un prénom, une voix, un avatar dessiné (accents variés).
window.VOIX = {
  tom: { nom: "Tom", avatar: { peau: "#f6d2b3", cheveux: "#4a2c20", haut: "#4fb3ff", coiffure: "court" }, voix: { lang: "en-GB", pitch: 0.8 } },
  lucy: { nom: "Lucy", avatar: { peau: "#f6d2b3", cheveux: "#4a2c20", haut: "#4fb3ff", coiffure: "long", boucles: true }, voix: { lang: "en-GB", pitch: 1.2 } },
  sam: { nom: "Sam", avatar: { peau: "#f3c9a5", cheveux: "#c9702f", haut: "#f2a93b", coiffure: "meche", barbe: true }, voix: { lang: "en-US", pitch: 0.9 } },
  jack: { nom: "Jack", avatar: { peau: "#f3c9a5", cheveux: "#2f221f", haut: "#e2557a", coiffure: "frise" }, voix: { lang: "en-AU", pitch: 0.85 } },
  priya: { nom: "Priya", avatar: { peau: "#c08457", cheveux: "#2a1a18", haut: "#5b6ee1", coiffure: "chignon", boucles: true }, voix: { lang: "en-GB", pitch: 1.05 } },
  ben: { nom: "Ben", avatar: { peau: "#efc3a0", cheveux: "#c99a3f", haut: "#1fa37e", coiffure: "court" }, voix: { lang: "en-US", pitch: 0.75 } },
  // Maplewood (A2)
  liam: { nom: "Liam", avatar: { peau: "#e6b18a", cheveux: "#7a4326", haut: "#5b6ee1", coiffure: "meche" }, voix: { lang: "en-IE", pitch: 0.9 } },
  zoe: { nom: "Zoe", avatar: { peau: "#f6d2b3", cheveux: "#c9702f", haut: "#f2a93b", coiffure: "carre" }, voix: { lang: "en-AU", pitch: 1.2 } },
  mark: { nom: "Mark", avatar: { peau: "#efc3a0", cheveux: "#4a2c20", haut: "#c77dff", coiffure: "court", barbe: true }, voix: { lang: "en-GB", pitch: 0.7 } },
  ruby: { nom: "Ruby", avatar: { peau: "#f3c9a5", cheveux: "#2f221f", haut: "#e2557a", coiffure: "queue" }, voix: { lang: "en-US", pitch: 1.2 } },
  // Gens de passage, croisés une seule fois.
  hill: { nom: "Mr Hill", avatar: { peau: "#f3c9a5", cheveux: "#c9c9d1", haut: "#ff8a3d", coiffure: "meche" }, voix: { lang: "en-GB", pitch: 0.6 } },
  pharmacien: { nom: "Pharmacist", avatar: { peau: "#f6d2b3", cheveux: "#2f221f", haut: "#4fb3ff", coiffure: "frise", lunettes: "#3b3560" }, voix: { lang: "en-GB", pitch: 0.85 } },
  comptoir: { nom: "Check-in", avatar: { peau: "#9a6240", cheveux: "#2f221f", haut: "#f2a93b", coiffure: "court" }, voix: { lang: "en-GB", pitch: 0.75 } },
  agent: { nom: "Officer", avatar: { peau: "#f3c9a5", cheveux: "#7a4326", haut: "#e2557a", coiffure: "meche", barbe: true }, voix: { lang: "en-US", pitch: 0.95 } },
  bagages: { nom: "Airport desk", avatar: { peau: "#f3c9a5", cheveux: "#c9702f", haut: "#e2557a", coiffure: "carre" }, voix: { lang: "en-AU", pitch: 1.05 } },
  // Le roman et la série : celui qui raconte, l'écran vert, la voix qui annonce les lieux.
  theo: { nom: "Theo", avatar: { peau: "#c98a62", cheveux: "#4a2c20", haut: "#1fa37e", coiffure: "court" }, voix: { lang: "en-GB", pitch: 0.9 } },
  ecran: { nom: "Écran", voix: { lang: "en-US", pitch: 0.6 } },
  narrateur: { nom: "Narrateur", voix: { lang: "en-GB", pitch: 0.65 } },
  dani: { nom: "Dani", avatar: { peau: "#7a4c30", cheveux: "#1f1614", haut: "#1fa37e", coiffure: "chignon", boucles: true }, voix: { lang: "en-GB", pitch: 1.12 } },
  frank: { nom: "Frank", avatar: { peau: "#efc3a0", cheveux: "#9a9aa6", haut: "#5b6ee1", coiffure: "meche" }, voix: { lang: "en-GB", pitch: 0.58 } },
  sol: { nom: "Sol", avatar: { peau: "#e6b18a", cheveux: "#2f221f", haut: "#c77dff", coiffure: "frise" }, voix: { lang: "en-US", pitch: 0.88 } },
  grace: { nom: "Grace", avatar: { peau: "#e6b18a", cheveux: "#7a4326", haut: "#5b6ee1", coiffure: "boucles" }, voix: { lang: "en-AU", pitch: 1.0 } },
  caller: { nom: "The caller", voix: { lang: "en-IE", pitch: 0.68 } },
  hale: { nom: "Inspector Hale", avatar: { peau: "#efc3a0", cheveux: "#4a2c20", haut: "#c77dff", coiffure: "long", lunettes: "#3b3560" }, voix: { lang: "en-GB", pitch: 0.9 } },
  vane: { nom: "Councillor Vane", avatar: { peau: "#efc3a0", cheveux: "#a9a9b4", haut: "#ff8a3d", coiffure: "court", barbe: true }, voix: { lang: "en-GB", pitch: 0.76 } },
  pike: { nom: "Mrs Pike", avatar: { peau: "#f6d2b3", cheveux: "#cfcfd8", haut: "#ff8a3d", coiffure: "carre", lunettes: "#3b3560", boucles: true }, voix: { lang: "en-GB", pitch: 1.25 } },
  maggie: { nom: "Maggie", avatar: { peau: "#f6d2b3", cheveux: "#2f221f", haut: "#4fb3ff", coiffure: "queue" }, voix: { lang: "en-IE", pitch: 1.12 } },
  jamie: { nom: "Jamie", avatar: { peau: "#f6d2b3", cheveux: "#c9702f", haut: "#1fa37e", coiffure: "meche" }, voix: { lang: "en-GB", pitch: 1.6 } },
  appel: { nom: "Someone on the phone", voix: { lang: "en-GB", pitch: 0.95 } },
  // Harbourton (B1) et la suite
  owen: { nom: "Owen", avatar: { peau: "#f6d2b3", cheveux: "#7a4326", haut: "#4fb3ff", coiffure: "meche" }, voix: { lang: "en-GB", pitch: 0.72 } },
  leo: { nom: "Leo", avatar: { peau: "#9a6240", cheveux: "#4a2c20", haut: "#f2a93b", coiffure: "court" }, voix: { lang: "en-US", pitch: 0.95 } },
  walter: { nom: "Walter", avatar: { peau: "#f3c9a5", cheveux: "#d6d6dc", haut: "#e2557a", coiffure: "chauve", lunettes: "#3b3560" }, voix: { lang: "en-GB", pitch: 0.62 } },
  nadia: { nom: "Nadia", avatar: { peau: "#c98a62", cheveux: "#3b2030", haut: "#f2a93b", coiffure: "chignon" }, voix: { lang: "en-GB", pitch: 1.12 } },
  callum: { nom: "Callum", avatar: { peau: "#c98a62", cheveux: "#2f221f", haut: "#1fa37e", coiffure: "frise", barbe: true }, voix: { lang: "en-IE", pitch: 0.78 } },
  hannah: { nom: "Hannah", avatar: { peau: "#f3c9a5", cheveux: "#7a4326", haut: "#e2557a", coiffure: "boucles", boucles: true }, voix: { lang: "en-US", pitch: 1.15 } },
  marcus: { nom: "Marcus", avatar: { peau: "#7a4c30", cheveux: "#1f1614", haut: "#5b6ee1", coiffure: "chauve" }, voix: { lang: "en-US", pitch: 0.7 } },
  iris: { nom: "Iris", avatar: { peau: "#c98a62", cheveux: "#4a2c20", haut: "#1fa37e", coiffure: "long", lunettes: "#3b3560" }, voix: { lang: "en-AU", pitch: 1.05 } },
  repondeur: { nom: "Voicemail", voix: { lang: "en-GB", pitch: 0.9 } },
  tourisme: { nom: "Tourist office", avatar: { peau: "#e6b18a", cheveux: "#c9702f", haut: "#5b6ee1", coiffure: "carre" }, voix: { lang: "en-IE", pitch: 1.0 } },
  // Studio City (C1) : le tour du monde des accents
  nate: { nom: "Nate", avatar: { peau: "#e6b18a", cheveux: "#7a4326", haut: "#c77dff", coiffure: "meche" }, voix: { lang: "en-AU", pitch: 0.75 } },
  dex: { nom: "Dex", avatar: { peau: "#efc3a0", cheveux: "#4a2c20", haut: "#ff8a3d", coiffure: "court" }, voix: { lang: "en-US", pitch: 0.82 } },
  hank: { nom: "Hank", avatar: { peau: "#f6d2b3", cheveux: "#c9702f", haut: "#4fb3ff", coiffure: "meche", barbe: true }, voix: { lang: "en-US", pitch: 0.66 } },
  bella: { nom: "Chloe", avatar: { peau: "#e6b18a", cheveux: "#2f221f", haut: "#c77dff", coiffure: "queue", boucles: true }, voix: { lang: "en-US", pitch: 1.18 } },
  hamish: { nom: "Hamish", avatar: { peau: "#f3c9a5", cheveux: "#b5622b", haut: "#f2a93b", coiffure: "frise" }, voix: { lang: "en-GB", pitch: 0.66 } },
  fiona: { nom: "Fiona", avatar: { peau: "#efc3a0", cheveux: "#e3b04b", haut: "#ff8a3d", coiffure: "chignon" }, voix: { lang: "en-GB", pitch: 1.08 } },
  sinead: { nom: "Sinéad", avatar: { peau: "#f6d2b3", cheveux: "#7a4326", haut: "#4fb3ff", coiffure: "boucles" }, voix: { lang: "en-IE", pitch: 1.12 } },
  dev: { nom: "Dev", avatar: { peau: "#b97a4e", cheveux: "#2a1a18", haut: "#e2557a", coiffure: "court" }, voix: { lang: "en-IN", pitch: 0.85 } },
  anjali: { nom: "Anjali", avatar: { peau: "#b97a4e", cheveux: "#2a1a18", haut: "#c77dff", coiffure: "boucles" }, voix: { lang: "en-IN", pitch: 1.1 } },
  tunde: { nom: "Tunde", avatar: { peau: "#6b4228", cheveux: "#1f1614", haut: "#1fa37e", coiffure: "frise" }, voix: { lang: "en-NG", pitch: 0.8 } },
  sheila: { nom: "Sheila", avatar: { peau: "#efc3a0", cheveux: "#c99a3f", haut: "#f2a93b", coiffure: "long", boucles: true }, voix: { lang: "en-AU", pitch: 1.15 } },
};

window.DEFIS = [
  { id: "ecoute", titre: "Oreilles d'or", texte: "Écoute 25 phrases en anglais", cible: 25, stat: "ecoutes" },
  { id: "cartes", titre: "Mémoire d'éléphant", texte: "Révise 40 cartes", cible: 40, stat: "cartes" },
  { id: "jours", titre: "Petit à petit", texte: "Pratique 4 jours cette semaine", cible: 4, stat: "jours" },
  { id: "ecrit", titre: "Plume anglaise", texte: "Écris 20 bonnes réponses au clavier", cible: 20, stat: "ecrits" },
  { id: "lecons", titre: "Explorateur", texte: "Termine 3 leçons ou missions", cible: 3, stat: "lecons" },
];
