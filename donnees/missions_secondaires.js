// Missions secondaires (Strangers & Freaks) : chapitre d'ouverture, d'après deux guides
// (Bloxodes, « All 39 Strangers and Freaks Missions », et PowerPyx, « All Strangers & Freaks Side Missions », novembre 2026).
// Sauf mention « ratable », elles restent disponibles jusqu'à la fin du jeu (PowerPyx) : on les cache seulement avant leur chapitre.
// Ajout des deux missions de Shirley (chapitre 1 seulement), absentes de la carte Dexerto.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const CH = {
    1: [987915618, 964479567, 929036255],                                   // Kirk
    2: [957846553, 930947917, 912488315,                                    // Kyle
        930098151, 968861986, 983424867, 903841675, 978623841],             // Bret, Moses, Billy
    3: [953653361, 929122238, 976365241,                                    // Yago
        978087842, 923795853, 965406628, 974561529,                         // Andy
        961895370, 988997433, 917651677],                                   // Tyrone, Dunk
    4: [945589860, 955104159, 959400466, 957851194, 906811115]              // Pilot Pete
  };
  const UNE_SOURCE = { 983424867: 'PowerPyx' };   // Collect Moses' Gift : absent de la liste Bloxodes
  const ch = {};
  Object.keys(CH).forEach(k => CH[k].forEach(id => { ch[id] = +k; }));
  D.locations.forEach(l => {
    if (!ch[l.id]) return;
    l.d = (l.d || '') + '\n\n**Chapter:** ' + ch[l.id] + '\n_Source : chapitre d\'ouverture d\'après ' + (UNE_SOURCE[l.id] || 'Bloxodes et PowerPyx') + '._';
  });

  // Shirley, voisine de Jason (Peach Palm Dr, Key Lento) : deux missions ratables, chapitre 1 uniquement
  const home = D.locations.find(l => l.id === 980003044);   // « Shirley's House » (gtadb.org)
  if (!home) return;
  const src = '_Sources : [PowerPyx](https://www.powerpyx.com/?p=374431), Bloxodes. Position : maison de Shirley (gtadb.org)._';
  D.locations.push({
    id: 960002001, c: 990002, r: home.r, x: home.x, y: home.y, chEnd: 1, t: "Get Shirley's Rum",
    d: "**Location:** Shirley's house on Peach Palm Dr, Key Lento, a few doors from Jason's.\n**Chapter:** 1\n" +
      "**Missable:** seulement au chapitre 1\n_Shirley interpelle Jason quand il passe devant chez elle, une fois la mission Pipework débloquée. Le rhum se récupère au comptoir de Three Sheets Liquor, au sud de la maison de Jason ; on le rapporte à Shirley._\n" + src
  });
  D.locations.push({
    id: 960002002, c: 990002, r: home.r, x: home.x + 8, y: home.y + 8, chEnd: 1, t: 'Steal the Scooter',
    d: "**Location:** Shirley's house on Peach Palm Dr, Key Lento.\n**Chapter:** 1\n" +
      "**Missable:** seulement au chapitre 1\n_Deuxième mission de Shirley, après Get Shirley's Rum._\n" + src
  });
  window.LIEUX_FR = Object.assign(window.LIEUX_FR || {}, {
    960002001: 'Chez Shirley, sur Peach Palm Dr à Key Lento, à quelques maisons de celle de Jason.',
    960002002: 'Chez Shirley, sur Peach Palm Dr à Key Lento.'
  });
})();

// Résumé en français sans spoiler et personnage, comme pour les missions principales.
// Résumés réécrits d'après les textes de la carte Dexerto (et PowerPyx pour « de nuit seulement »).
// Personnage : seulement quand une source dit que la mission est réservée à l'un des deux (Dexerto, PowerPyx).
// Pour les autres, aucune source ne le précise : rien n'est affiché.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const J = 'Jason uniquement', L = 'Lucia uniquement';
  const M = {
    987915618: [null, "Kirk cherche le Skunk Ape, le cousin du Bigfoot qui vivrait dans les Grassrivers. De nuit seulement."],
    964479567: [null, "Kirk te lance à la recherche d'effigies cachées dans les arbres."],
    929036255: [null, "Kirk part à la recherche de Mr. Mangrove : rejoins-le près de Cottonmouth Lake. De nuit seulement."],
    957846553: [null, "Petite annonce : la ferme McKittrick cherche un pilote. Demande Kyle."],
    930947917: [null, "Kyle a besoin de produits chimiques pour ses cultures : va à l'entrepôt qu'il t'a indiqué."],
    930098151: [J, "Bret Vogel, un vieil ami de Jason, veut un coup de main pour son affaire de chasse, près du mont Kalaga."],
    968861986: [null, "Moses cherche des voitures. La première, une Karin Futo, est dans un box des docks de Draper Island."],
    983424867: [null, "Pour te remercier des voitures, Moses a une récompense pour toi à son garage."],
    953653361: [null, "Gagne de l'argent en courant avec les Hit 'n' Run NC, à Salton."],
    929122238: [J, "Yago, un pilote de rue, veut que tu le formes. Passe à son restaurant de Little Cuba."],
    912488315: [null, "Kyle a envoyé un message étrange : retourne voir à sa ferme."],
    976365241: [J, "Yago a rendez-vous avec un dealer du coin et veut que tu l'accompagnes. Il t'attend au restaurant."],
    903841675: [null, "Billy veut une voiture de police, une Impaler, à déposer dans le tunnel au nord du Mud Club."],
    978623841: [null, "Rendez-vous avec l'équipe au Mud Club, pour le dernier boulot de Billy."],
    978087842: [L, "Passe voir Andy dans sa nouvelle maison."],
    923795853: [L, "Retrouve Andy sur le campus."],
    965406628: [L, "Cecilia, la cheffe de Cellerica, veut récupérer une camionnette volée et la faire déposer à leur entrepôt."],
    974561529: [L, "Cecilia, la cheffe de Cellerica, a un problème à régler : rejoins-la à l'entrepôt de Paper Boys."],
    961895370: [null, "Trouve et détruis le labo de Kitty Litter, dans le sud de Balsero."],
    988997433: [null, "Un tuyau de Dunk : du crystal chez un dealer connu du parc de caravanes."],
    917651677: [null, "Un tuyau de Dunk : une réserve de pilules cachée quelque part dans le parc de caravanes de Lost Vista."],
    945589860: [J, "Va chercher l'avion de Pilot Pete au Sundown Private Airfield et fais ses livraisons à sa place."],
    955104159: [J, "Récupère l'avion et livre les colis en moins de deux heures de jeu."],
    959400466: [J, "Pilot Pete a des livraisons à faire : passe chez lui, dans les Grassrivers."],
    957851194: [J, "Un avion de Pilot Pete t'attend dans un hangar du nord de Kelly County : va faire ses livraisons."],
    906811115: [J, "Va au Sundown Airfield faire des livraisons pour Pilot Pete."],
    903897054: [null, "Freddie veut que tu testes ses défenses : force deux fois l'entrée de son domaine."],
    960002001: [null, "Shirley, la voisine de Jason, veut que tu lui rapportes du rhum."],
    960002002: [null, "Deuxième service pour Shirley : voler un scooter."]
  };
  const SRC = '_Sources : résumé d\'après la carte Dexerto ; personnage d\'après Dexerto et PowerPyx._';
  D.locations.forEach(l => {
    if (l.c !== 990002 || !M[l.id]) return;
    const [who, txt] = M[l.id];
    const keep = (l.d || '').split('\n').filter(s => !s.trim() || /^\*\*|^\[|^_/.test(s.trim()));   // champs, lien vers le guide, notes et sources
    l.d = '**Summary:** ' + txt + (who ? '\n**Playable:** ' + who : '') + '\n' + keep.join('\n').trim() + (l.id >= 960002001 && l.id <= 960002002 ? '' : '\n' + SRC);   // Shirley : déjà sourcé (PowerPyx)
  });
})();
