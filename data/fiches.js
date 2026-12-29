// Textes des fiches. Un pays absent de cette liste affiche « Fiche à venir ».
// Champs : resume, origine (paragraphes), couleurs [{ teinte, nom, sens }], anecdote, reperes [[date, fait]].
const FICHES = {
  fr: {
    brouillon: true,
    resume: "Trois bandes verticales nées de la Révolution : le bleu et le rouge de Paris encadrent le blanc, associé à la royauté.",
    origine: [
      "En juillet 1789, les révolutionnaires parisiens portent une cocarde bleue et rouge, aux couleurs de la ville. Le blanc y est ajouté dans les jours qui suivent la prise de la Bastille, un geste souvent attribué à La Fayette.",
      "Le 15 février 1794, la Convention adopte pour la marine le pavillon à trois bandes verticales, bleu côté mât. Il s'impose ensuite comme drapeau national.",
    ],
    couleurs: [
      { teinte: "#000091", nom: "Bleu", sens: "Couleur de Paris, que la tradition relie aussi à saint Martin." },
      { teinte: "#ffffff", nom: "Blanc", sens: "Couleur associée à la monarchie, placée au centre." },
      { teinte: "#e1000f", nom: "Rouge", sens: "Couleur de Paris, que la tradition relie aussi à saint Denis." },
    ],
    reperes: [
      ["1789", "Cocarde tricolore"],
      ["1794", "Trois bandes verticales"],
      ["1815", "Retour du drapeau blanc"],
      ["1830", "Retour du tricolore"],
    ],
    anecdote: "Sur les pavillons de la marine, les bandes sont inégales (30, 33 et 37 % de la longueur) pour paraître équilibrées quand le tissu flotte au vent.",
  },
};
