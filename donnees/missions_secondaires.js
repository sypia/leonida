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
    l.d = (l.d || '') + '\n\n**Chapter:** ' + ch[l.id] + '\n_Chapitre d\'ouverture d\'après ' + (UNE_SOURCE[l.id] || 'Bloxodes et PowerPyx') + '._';
  });

  // Shirley, voisine de Jason (Peach Palm Dr, Key Lento) : deux missions ratables, chapitre 1 uniquement
  const home = D.locations.find(l => l.id === 980003044);   // « Shirley's House » (gtadb.org)
  if (!home) return;
  const src = '_Sources : [PowerPyx](https://www.powerpyx.com/?p=374431), Bloxodes. Position : maison de Shirley (gtadb.org)._';
  D.locations.push({
    id: 960002001, c: 990002, r: home.r, x: home.x, y: home.y, chEnd: 1, t: "Get Shirley's Rum",
    d: "**Location:** Shirley's house on Peach Palm Dr, Key Lento, a few doors from Jason's.\n**Chapter:** 1\n" +
      "_Ratable : seulement au chapitre 1. Shirley interpelle Jason quand il passe devant chez elle, une fois la mission Pipework débloquée. Le rhum se récupère au comptoir de Three Sheets Liquor, au sud de la maison de Jason ; on le rapporte à Shirley._\n" + src
  });
  D.locations.push({
    id: 960002002, c: 990002, r: home.r, x: home.x + 8, y: home.y + 8, chEnd: 1, t: 'Steal the Scooter',
    d: "**Location:** Shirley's house on Peach Palm Dr, Key Lento.\n**Chapter:** 1\n" +
      "_Ratable : seulement au chapitre 1. Deuxième mission de Shirley, après Get Shirley's Rum._\n" + src
  });
  window.LIEUX_FR = Object.assign(window.LIEUX_FR || {}, {
    960002001: 'Chez Shirley, sur Peach Palm Dr à Key Lento, à quelques maisons de celle de Jason.',
    960002002: 'Chez Shirley, sur Peach Palm Dr à Key Lento.'
  });
})();
