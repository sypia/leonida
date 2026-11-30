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
    id: 960010101, c: 29095, r: g.r, x: g.x + 8, y: g.y + 8, chFrom: 3, chEnd: 3, t: 'Grotti Cheetah 1010',
    d: "**Location:** Southside Storage, the keypad garage next to Slator Towing Inc in Salton (not shown on the game map at first).\n" +
      "_Récompense des 5 Fresques 1010 : un indice arrive une fois la dernière photographiée. Le garage devient aussi à toi._\n" + RATABLE + '\n' +
      '**Chapter:** 3\n\n**Type:** Super\n**Era:** 1995\n**Seats:** 2\n**Storage:** 2\n\n**Hint:** le code du clavier a un rapport avec le nom de l\'artiste (selon IGN)\n**Codes:** clavier du garage : 1010\n' + SRC
  });
  window.LIEUX_FR = Object.assign(window.LIEUX_FR || {}, {
    960010101: "Southside Storage, le garage à clavier à côté de Slator Towing Inc, à Salton (absent de la carte du jeu au départ)."
  });
  // Performances du '95 Grotti Cheetah de base (NiaDB) : la version 1010 peut différer
  window.PERF_VEHICULES = Object.assign(window.PERF_VEHICULES || {}, { 960010101: ["'95 Grotti Cheetah", 1, 633, 350, 6.6, 5.9, 6.5, 4.4, 3.0] });
})();

// Pfister Growler rose de Vanessa : récompense de l'énigme de l'ordinateur de Vanessa (appartement de Boobie, planque du chapitre 3).
// Sources : GTA Boom (garage à côté d'Auntie's Place, code 92665, prix relevés en jeu), Vice (Del Rio Boulevard Garage, sud de La Perle),
// Beebom (mot de passe Muffins, Queen, 15), Metaforge (perdu en quittant l'appartement, 1re mission du chapitre 4), Yahoo (objets à inspecter).
// Position : « Del Rio Boulevard Garage » de Map Genie (1096677). Performances : Pfister Growler de base sur NiaDB.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const SRC = '_Sources : [GTA Boom](https://www.gtaboom.com/gta-6-vanessas-garage-and-pink-growler-7339), ' +
    '[Vice](https://www.vice.com/en/article/gta-6-pink-porsche-location-garage-code/), [Beebom](https://beebom.com/gta-6-chapter-3-missables-items/), ' +
    '[Metaforge](https://metaforge.app/gta-6/gta-6-chapter-3-missables-point-of-no-return)._';
  const HINT = "**Hint:** l'ordinateur de Vanessa, dans la chambre de l'appartement de Boobie. Pour le mot de passe, inspecte le roman dans la salle de bain, le bloc-notes près du lit et le cadre avec le collier de son chien près de la porte. Le code du garage est ensuite dans ses messages WhatUp.";
  const g = D.locations.find(l => l.id === 1096677);   // Del Rio Boulevard Garage
  if (g) {
    D.locations.push({
      id: 960010102, c: 29095, r: g.r, x: g.x + 8, y: g.y + 8, chFrom: 3, chEnd: 3, t: "Vanessa's Pfister Growler",
      d: "**Location:** Del Rio Boulevard Garage, next to Auntie's Place in southern La Perle.\n" +
        "_Récompense de l'énigme de l'ordinateur de Vanessa, l'ancienne locataire de l'appartement de Boobie (planque du chapitre 3). Le garage devient aussi à toi._\n" +
        "_Ratable : seulement au chapitre 3. L'accès se perd en quittant l'appartement de Boobie, à la première mission du chapitre 4._\n" +
        '**Sell Value:** $20,600\n**Cost to Register:** $29,450\n**Chapter:** 3\n\n' + HINT + '\n' +
        "**Codes:** ordinateur : Muffins, Queen, 15 ; garage : 92665\n" + SRC
    });
    window.LIEUX_FR = Object.assign(window.LIEUX_FR || {}, {
      960010102: "Del Rio Boulevard Garage, à côté d'Auntie's Place, dans le sud de La Perle."
    });
    window.PERF_VEHICULES = Object.assign(window.PERF_VEHICULES || {}, { 960010102: ['Pfister Growler', 1, 635, 279, 5.5, 6.3, 6.8, 3.9, 3.0] });
  }
  // Planque du chapitre 3 : l'ordinateur de Vanessa
  const bay = D.locations.find(l => l.t === 'Bayside Apartments 201');
  if (bay) bay.d = (bay.d || '') + '\n' + HINT + ' Il mène à sa Pfister Growler rose.\n**Codes:** ordinateur : Muffins, Queen, 15 ; garage : 92665\n' + SRC;
})();

// Les secrets de Mandy (Key Lento) : indices d'une théorie de joueurs, jamais confirmée par Rockstar.
// Sources : games.gg (doigt dans l'évier pendant Pipework, sang sur le lave-linge, tombe possible dans le jardin),
// Beat Cop (théorie non confirmée, indices signalés par des joueurs), FandomWire (mission Pipework, chapitre 1).
// Easter egg (Tricheur) ; en Chasseur, la fiche de la maison de Mandy (gtadb.org) donne seulement un indice.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const home = D.locations.find(l => l.id === 980001018);   // « Mandy's House » (gtadb.org)
  if (!home) return;
  const SRC = '_Sources : [games.gg](https://games.gg/grand-theft-auto-vi/guides/who-is-mandy-in-gta-6/), [Beat Cop](https://beatcopgame.com/?p=75920), ' +
    '[FandomWire](https://fandomwire.com/gta-6-hidden-detail-why-you-shouldnt-trust-mandy/)._';
  D.locations.push({
    id: 960010103, c: 990003, r: home.r, x: home.x + 8, y: home.y + 8, t: "Mandy's Secrets",
    d: "**Location:** Mandy's house, Peach Palm Dr, Key Lento.\n" +
      "_Pendant la mission Pipework (chapitre 1), Jason retire de l'évier de Mandy un objet qui ressemble à un doigt humain, et elle le reprend aussitôt. " +
      "Autour de la maison, des joueurs signalent du sang sur le lave-linge et le sèche-linge, et ce qui ressemble à une tombe peu profonde dans le jardin._\n" +
      "_Théorie de joueurs : Rockstar n'a jamais confirmé que Mandy est une tueuse en série, et rien ne confirme qu'il y a un corps._\n" + SRC
  });
  window.LIEUX_FR = Object.assign(window.LIEUX_FR || {}, { 960010103: 'Maison de Mandy, Peach Palm Dr, Key Lento.' });
  home.d = (home.d || '') + '\n**Hint:** jette un œil au jardin et à la buanderie.';
})();

// Deux easter eggs ajoutés sur la carte Dexerto (relevé du 30 novembre 2026), positions converties avec le calage habituel.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const SRC = '_Source : carte Dexerto_';
  D.locations.push(
    { id: 960010104, c: 990003, r: 5648, x: 31336.1, y: 33108.3, t: 'Driscoll Tower',
      d: "**Tips:** Gratte-ciel du centre-ville, sur le même pâté de maisons que l'agence Fleeca. On entre par la porte sud, puis ascenseur et escaliers jusqu'à l'héliport : un parachute et une carte à collectionner t'y attendent.\n" +
        '[Guide Dexerto (en anglais)](https://www.dexerto.com/wikis/gta-6/easter-eggs/driscoll-tower/)\n' + SRC,
      m: ['https://media.dexerto.fr/media/driscoll-tower-gta-7.jpg'] },
    { id: 960010105, c: 990003, r: 5641, x: 32366.8, y: 28689.7, t: 'Robot Doll Easter egg',
      d: "_Dans un entrepôt de Vice City, d'après la photo de Dexerto. Dexerto ne donne pas d'autre détail._\n" + SRC,
      m: ['https://media.dexerto.fr/media/GTA%206%20robot%20doll%20warehouse%20Easter%20egg.jpg'] }
  );
})();
