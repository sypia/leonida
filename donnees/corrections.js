// Compléments aux fiches Map Genie encore incomplètes (« ?? »), d'après d'autres sources.
// Chaque correction ne remplace qu'un champ resté inconnu, et la fiche le signale.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const FIX = {
    // Granforma Zorrusso (véhicule Randy, Hathaway Apartments) : fiche du modèle sur GTABase
    1091163: {
      fields: { 'Access': 'Key Cloner', 'Tracker': 'None', 'Sell Value': '$23,375', 'Cost to Register': '$87,400',
        'Type': 'Super', 'Seats': '2', 'Storage': '2', 'Specialist': 'Luxury' },
      note: "_Accès, traceur, valeur de revente, immatriculation, type, places, rangement et spécialiste complétés d'après la fiche du modèle sur GTABase (Map Genie ne les donne pas encore)._"
    }
  };
  D.locations.forEach(l => {
    const fx = FIX[l.id];
    if (!fx || !l.d) return;
    let d = l.d;
    Object.entries(fx.fields).forEach(([k, v]) => {
      d = d.replace(new RegExp('(\\*\\*' + k + ':\\*\\*\\s*)\\$?\\?\\?'), (m, a) => a + v);
    });
    l.d = d + '\n\n' + fx.note;
  });
})();

// Grotti Guépard 1010 (Cheetah 1010) : récompense du défi des 5 Fresques 1010 (rubrique 29144).
// Sources : Sportskeeda et IGN (défi lancé par une publication Snapmatic au chapitre 3, garage Southside Storage
// à côté de Slator Towing Inc, code 1010), gta6.house (ratable : avant le chapitre 4). Affiché seulement au chapitre 3 (choix de Séb).
// Position : garage « Southside Storage » de Map Genie (1096679). Performances : modèle de base sur NiaDB.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const SRC = '_Sources : [Sportskeeda](https://www.sportskeeda.com/esports/all-1010-murals-gta-6-locations), IGN, ' +
    '[gta6.house](https://gta6.house/guides/gta-6-secret-supercar-giveaway-1010-grotti-cheetah), [GTABase](https://www.gtabase.com/fr/gta-6/vehicules/1010-guepard)._';
  const RATABLE = "_Ratable : seulement au chapitre 3. La publication Snapmatic disparaît ensuite (vers 59 % de l'histoire ; avant le chapitre 4 selon gta6.house)._";
  D.locations.forEach(l => {
    if (l.c !== 29144 || !l.d) return;
    l.chFrom = 3; l.chEnd = 3;   // défi visible seulement au chapitre 3
    l.d += '\n\n**Reward:** Grotti Guépard 1010, une fois les 5 fresques photographiées\n' +
      "_Le défi se lance en ouvrant la publication « New 1010 X Grotti Collab » sur Snapmatic, au chapitre 3._\n" + RATABLE + '\n' + SRC;
  });
  const g = D.locations.find(l => l.id === 1096679);   // Southside Storage
  if (!g) return;
  D.locations.push({
    id: 960010101, c: 29095, r: g.r, x: g.x + 8, y: g.y + 8, chFrom: 3, chEnd: 3, t: 'Grotti Guépard 1010',
    d: "**Location:** Southside Storage, the keypad garage next to Slator Towing Inc in Salton (not shown on the game map at first).\n" +
      "_Récompense des 5 Fresques 1010 : un indice arrive une fois la dernière photographiée. Le garage devient aussi à toi._\n" + RATABLE + '\n' +
      '**Chapter:** 3\n\n**Type:** Super\n**Era:** 1995\n**Seats:** 2\n**Storage:** 2\n\n**Codes:** clavier du garage : 1010\n' + SRC
  });
  window.LIEUX_FR = Object.assign(window.LIEUX_FR || {}, {
    960010101: "Southside Storage, le garage à clavier à côté de Slator Towing Inc, à Salton (absent de la carte du jeu au départ)."
  });
  // Performances du '95 Grotti Cheetah de base (NiaDB) : la version 1010 peut différer
  window.PERF_VEHICULES = Object.assign(window.PERF_VEHICULES || {}, { 960010101: ["'95 Grotti Cheetah", 1, 633, 350, 6.6, 5.9, 6.5, 4.4, 3.0] });
})();
