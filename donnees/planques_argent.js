// Planques d'argent : butins cachés hors des braquages classiques, et estimations d'autres sources pour des lieux déjà connus.
// Chaque point est posé sur un lieu déjà connu (même bâtiment ou même objet chez Map Genie ou gtadb.org).
// Rubriques propres à la carte :
//   **Reliability:** Attested (plusieurs sources concordent) / Not attested (une seule source) / Sources disagree
//   **Location Accuracy:** Approximate (position déduite d'une description) / Assumed place (le lieu lui-même est supposé)
//   **Tips:** et **Hint:** : rangés derrière le bouton « Aide » de la fiche, fermé par défaut ; **Codes:** : Tricheur seulement
//   **Other Estimate:** montant donné par une autre source que la carte du jeu
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const VP = '_Source : [VicePulse](https://vicepulse.org/gta-6/money/hidden-cash) (guide de joueurs)_';
  const BX = '_Source : [Bloxodes](https://bloxodes.com/wiki/gta-6/robberies) (estimation de joueurs)_';
  const BOOM = '_Source : [GTA BOOM](https://www.gtaboom.com/gta-6-early-money-motel-tiger-attack-614c) (guide de joueurs)_';
  const BEE = '_Source : [Beebom](https://beebom.com/gta-6-best-money-spots/) (guide de joueurs)_';
  const OK = '**Reliability:** Attested', NO = '**Reliability:** Not attested', DIV = '**Reliability:** Sources disagree';
  const APPROX = '**Location Accuracy:** Approximate', ASSUMED = '**Location Accuracy:** Assumed place';
  const CAT = { id: 990301, group_id: 27129, title: 'Cash Stash', icon: null, color: 'e0a030', order: 301, info: null };
  D.categories.push(CAT);
  const g = D.groups.find(g => g.id === CAT.group_id);
  if (g && !g.cats.includes(CAT.id)) g.cats.push(CAT.id);
  const at = (id) => D.locations.find(l => l.id === id);
  const add = (id, anchor, t, lines, extra) => {
    const a = at(anchor); if (!a) return;
    D.locations.push(Object.assign({ id, c: CAT.id, r: a.r, t, x: a.x, y: a.y, d: lines.join('\n') }, extra || {}));
  };
  // Ajoute des lignes à la fin d'une fiche existante, avant rien d'autre (le crédit reste groupé en bas par la fiche)
  const more = (id, lines) => { const l = at(id); if (l) l.d = (l.d || '').replace(/\s+$/, '') + '\n' + lines.join('\n'); };
  // Insère une ligne juste après la rubrique « Take Value » (ou en tête s'il n'y en a pas)
  const afterTake = (id, line) => {
    const l = at(id); if (!l) return;
    const d = l.d || '';
    l.d = /\*\*Take Value:\*\*[^\n]*/.test(d) ? d.replace(/\*\*Take Value:\*\*[^\n]*/, (m) => m + '\n' + line) : line + (d ? '\n' + d : '');
  };

  // --- Planques attestées (plusieurs guides concordent) ---
  // Avant-poste de recherche sur les crabes (Pelican Valley) : même cabane que la mitraillette Crabshack V5F
  add(960001001, 1099360, 'Crab Research Outpost', [
    '**Take Value:** $11,070', OK,
    "_Environ 1 070 $ dans le coffre du bâtiment principal et un sac de 10 000 $ en billets marqués dans le hangar à bateaux, plus la mitraillette Crabshack V5F._",
    '**Codes:** mot de passe CLEAVES sur l\'ordinateur, coffre 0072, porte du hangar 0212',
    "**Tips:** Remets d'abord le courant à l'arrière du bâtiment pour allumer l'ordinateur.",
    '**Chapter:** 1',
    VP, '_Montant du sac de 10 000 $ et codes : plusieurs guides concordent (KeenGamer, OutputLag, Item Level Gaming, RaidDex)._'
  ]);
  // Entrepôt rouge d'Apollo Aggregates, à l'est de Hamlet (ours en peluche et cocaïne) : remplace le bâtiment gtadb au même endroit
  const apollo = at(980002453);
  add(960001002, 980002453, 'Apollo Aggregates Warehouse', [
    '**Take Value:** $13,000 - $20,000', OK,
    "_Entrepôt sans gardes : sacs de billets marqués, cocaïne dans les camionnettes aux ours en peluche, argent sur les corps, armes, et un coffre avec la carte Leroy Rook (environ 6 000 $)._",
    "**Tips:** Force la porte grise et prends le sac de billets sur la table au milieu. Fouille l'arrière de la camionnette aux ours, puis les bureaux. Viens avec un véhicule qui a du rangement, puis revends tout. Les billets marqués ne sont pas de l'argent utilisable tant qu'ils ne sont pas revendus. À vider avant la fin du chapitre 1.",
    '**Chapter:** 1',
    VP, "_Fourchette : selon les guides, de 13 000 à 20 000 $ une fois tout revendu (RaidDex, OutputLag, Grand Leonida, GTA BOOM, Beebom)._",
    '_Source : [GTA VI Landmarks Data](https://map.gtadb.org) (CC BY 4.0), gtadb.org et contributeurs (emplacement et photo)_'
  ], { m: apollo && apollo.m ? apollo.m : undefined });
  D.locations = D.locations.filter(l => l.id !== 980002453);
  // Bouche d'aération derrière Three Sheets Liquor (Key Lento), indiquée par le perroquet
  add(960001003, 1090282, "Three Sheets Liquor Parrot Stash", [
    '**Take Value:** $1,000 - $1,311', OK,
    "_Dans la bouche d'aération près du générateur, derrière le magasin._",
    "**Tips:** Parle plusieurs fois au perroquet de la cage pour qu'il indique la cachette. Escalade la clôture à côté du magasin pour entrer dans la cour. À prendre avant que la police vide les lieux.",
    '**Chapter:** 1', VP, BEE
  ]);
  // Maison de Jason : enveloppe sous le plancher de la chambre, quand on revient au chapitre 2
  add(960001004, 916058122, "Jason's House Floorboards", [
    '**Take Value:** $5,000', OK,
    "_Sous les lattes du plancher de la chambre, à l'étage : une enveloppe de 5 000 $ et des photos. La cachette sert aussi à mettre ton argent à l'abri._",
    "**Tips:** Reviens à la maison au chapitre 2, passe discrètement devant la police et monte par l'escalier extérieur.",
    '**Chapter:** 2', VP, '_Même montant dans deux vidéos différentes (JorRaptor et Getaway Intel)._'
  ]);

  // --- Planques non attestées (une seule source) ---
  // Pearl House Hair Salon (Port Gellhorn) : arrière-salle et petite culture d'herbe
  add(960001005, 1091299, 'Pearl House Hair Salon Back Room', [
    '**Take Value:** $1,000 - $2,600', NO,
    "_Environ 1 000 $ dans le coffre et des paquets d'herbe (le titre de la vidéo annonce 1 600 $ au total, les étapes seulement les 1 000 $ du coffre)._",
    "**Tips:** Force la porte de derrière, élimine les deux occupants, ouvre le coffre et prends les paquets d'herbe.",
    VP
  ]);
  // Conteneur du port de Millport : celui de la montre Novak Laurent (Map Genie), qui est aussi le conteneur Scoop voisin (MapMaster)
  add(960001006, 1099424, 'Millport Container Stash', [
    '**Take Value:** $10,000', NO,
    "_De l'argent et une montre (Novak Laurent Haute Grandeur) dans un conteneur fermé, en haut d'une pile, au port du nord-est de Millport. C'est un conteneur Scoop : la vidéo, Map Genie (montre) et MapMaster (conteneur Scoop) désignent le même endroit. Le montant ne vient que de la vidéo._",
    "**Tips:** Conteneur Scoop : il s'ouvre avec l'outil de découpe (Cut-Off Tool), débloqué au chapitre 3. Pour l'atteindre en haut de la pile, pose-toi dessus en hélicoptère.",
    '**Chapter:** 3',
    VP, '_Vidéo de NoChillPatel, montant non recoupé._', '_Source : MapMaster (position du conteneur Scoop, fusionné ici)_'
  ]);
  D.locations = D.locations.filter(l => l.id !== 970147240);   // le point Scoop isolé, à environ 55 m (écart de recalage)
  const watchMp = at(1099424);
  if (watchMp) watchMp.d = (watchMp.d || '') + "\n**Tips:** C'est un conteneur Scoop : il s'ouvre avec l'outil de découpe (Cut-Off Tool), débloqué au chapitre 3. Environ 10 000 $ à prendre dans le même conteneur (voir la planque du conteneur de Millport).";
  // Magazine Drive Shaft 1 : dans un conteneur jaune verrouillé, qui est le conteneur Scoop voisin (MapMaster, à environ 24 m)
  const mag = at(1091833);
  if (mag) {
    mag.d = (mag.d || '') + "\n**Tips:** C'est un conteneur Scoop : il s'ouvre avec l'outil de découpe (Cut-Off Tool), débloqué au chapitre 3.\n_Source : MapMaster (position du conteneur Scoop, fusionné ici)_";
    D.locations = D.locations.filter(l => l.id !== 970146252);
  }
  // « Billet doré » de la Sahara Arena (l'aréna de basket de Vice City)
  add(960001007, 1091643, 'Sahara Arena Golden Bill', [
    '**Take Value:** $100,000', NO, APPROX,
    "_Un billet doré de 100 000 $ sous un banc, au fond du couloir de l'étage. Montant énorme pour un objet ramassé par terre : à vérifier en jeu._",
    "**Tips:** Entre dans l'aréna, monte l'escalier et va tout au bout du couloir de l'étage.",
    VP, "_Vidéo de TulaMinsan. La vidéo parle de l'aréna de basket de Vice City : c'est la Sahara Arena, avec sa sculpture de panier au centre._"
  ]);
  // « Ticket doré » d'un terminal de Vice City : le terminal n'est pas précisé, l'aéroport est supposé
  add(960001008, 1098212, 'VCIA Golden Ticket', [
    '**Take Value:** $100,000', NO, ASSUMED,
    "_Un ticket doré de 100 000 $ par terre, dans un couloir de terminal. Montant énorme pour un objet ramassé par terre : à vérifier en jeu._",
    "**Tips:** La vidéo dit seulement « le terminal de Vice City ». Ce point est mis au terminal central de l'aéroport (VCIA), mais ce pourrait être un autre terminal, par exemple celui du port.",
    VP, '_Vidéo de dkdynamite, montant non recoupé._'
  ]);
  // Yacht abandonné à l'ouest de Mariana County : peut-être le yacht chaviré de Belpoint (montre Ark Royal chez Map Genie)
  add(960001009, 1099393, 'Abandoned Yacht Stash', [
    '**Take Value:** $5,000', NO, APPROX,
    "_Deux sacs d'argent au sol de la cabine du bas, dans un yacht abandonné au large, à l'ouest de Mariana County. Placé au yacht chaviré de Belpoint (montre Ark Royal Ashore chez Map Genie), le seul yacht connu dans ce coin, sans certitude que ce soit le même._",
    "**Tips:** Il faut un bateau. Entre dans la cabine principale par le pont, puis descends l'escalier sous le tableau.",
    VP, '_Vidéo de Creator Engine, montant non recoupé._'
  ]);

  // --- Montants pour des lieux déjà sur la carte ---
  // Coffre du bureau du Hog Stars Garage (Ambrosia)
  const hog = at(1090320);
  if (hog) hog.d = '**Take Value:** $4,688\n' + NO + '\n' + (hog.d || '') + "\n**Tips:** Le coffre est sous le frigo Sprunk Light du bureau.\n" + VP + '\n_Vidéo de Rizzy RP, montant non recoupé._';
  // Coffres de l'Industrial Weed Grow (North Mariana County) : les guides donnent des montants très différents
  const weed = at(1090304);
  if (weed) weed.d = '**Take Value:** $900 - $30,000\n' + DIV + '\n' + (weed.d || '') +
    "\n_Selon VicePulse, plusieurs coffres dans ce lieu : bureau ouest de l'étage (plus de 984 $), bureau de l'entrepôt du haut (plus de 900 $), salle de sécurité (plus de 6 000 $). Deux autres vidéos parlent d'un coffre de bureau à l'étage d'un entrepôt de North Mariana County à 20 000 $ (Nocode GTA) et 30 000 $ (FlayHQ), sans nommer le lieu : rapprochement incertain._" +
    '\n**Tips:** Élimine les deux gardes, puis monte au bureau en hauteur.\n' + VP;
  // Manatee Hotel (Kingfishers) : NiaDB n'a pas de montant ; VicePulse, GTA BOOM et Beebom concordent autour de 2 000 $
  const man = at(1091953);
  if (man) man.d = (man.d || '').replace(/(\*\*Security:\*\*[^\n]*)/, (m) => m + '\n**Take Value:** $2,000\n' + OK);
  more(1091953, [
    '**Other Estimate:** $2,800 - $6,200 (Bloxodes)',
    "_Détail selon GTA BOOM : 1 066 $ dans le coffre et de la cocaïne pour environ 800 $ chez Brian. Beebom : plus de 1 000 $ dans le coffre et environ 640 $ de cocaïne._",
    "**Tips:** Un tigre est lâché dans le motel : occupe-toi de lui avant de fouiller les chambres.",
    BOOM, BX
  ]);
  // Opérations où la carte du jeu (NiaDB) et Bloxodes donnent des montants très différents.
  // Les montants de Bloxodes comptent peut-être les objets de valeur (véhicule, montre…) : rien ne le confirme.
  const ecart = "_Écart entre NiaDB et Bloxodes : peut-être parce que l'un compte les objets de valeur (véhicule, montre, arme) et pas l'autre, sans confirmation._";
  [[1091955, '$30,100 - $42,600'], [1091982, '$12,000 - $13,000'], [1091985, '$5,500 - $6,500'], [1091987, '$5,000 - $7,000']].forEach(([id, v]) => {
    afterTake(id, DIV);
    more(id, ['**Other Estimate:** ' + v + ' (Bloxodes)', ecart, BX]);
  });
  more(1091982, ['**Hint:** le code du coffre est affiché sur la fiche du lieu, dans la carte du jeu (selon Bloxodes)', '**Codes:** coffre 9256 (selon Bloxodes)']);
  // Codes fixes de l'histoire (Beebom, repris par Roonby). Les coffres des magasins et des banques, eux, changent de code à chaque braquage.
  more(1090290, ["**Codes:** box de Brian : 7700 (selon Beebom et Roonby)"]);
  more(1090294, ["**Codes:** coffre du garage : 7777 (selon Beebom et Roonby ; signalé par des joueurs)",
    "**Tips:** Les coffres des magasins et des banques changent de code à chaque braquage : cherche un papier près du coffre ou menace un employé."]);

  // --- Nouveautés VicePulse (29 novembre) : une seule vidéo chacune, donc non attestées ---
  // Tour Badger R&D (Key Lento) : cabine téléphonique sur le balcon du haut
  add(960001010, 1091637, 'Badger R&D Tower Phone Box', [
    '**Take Value:** $175', NO,
    "_Dans la cabine téléphonique, sur le balcon tout en haut de la tour de bureaux Badger R&D._",
    VP
  ]);
  // Fête foraine de Port Gellhorn : abri des autos tamponneuses, la nuit
  add(960001011, 1091630, 'Gellhorn Fun Fair Bumper Cars', [
    '**Take Value:** $220', NO, APPROX,
    "_Dans les débris sous l'abri des autos tamponneuses, avec un cristal. Seulement la nuit, selon la vidéo._",
    VP
  ]);
  // Bijouterie Richardson (Downtown) : coffre du bureau du fond
  more(1090149, ["_Selon VicePulse : le coffre du bureau du fond contient plus de 2 100 $ et des bijoux. Son code change à chaque braquage._"]);
  more(1091987, ["_Détail selon Beebom : 1 300 $ dans la bouche d'aération (voir la planque du perroquet), 900 $ et des objets dans le coffre de l'arrière-salle, 100 $ dans la caisse._", BEE]);

  // --- Opérations de gangs : deuxième avis de Bloxodes ---
  // Même montant ou fourchettes qui se recoupent : attesté. Fourchettes sans recoupement : sources divergentes.
  // NiaDB sans montant : celui de Bloxodes devient le butin affiché, non attesté.
  const nums = (t) => [...String(t).matchAll(/\$\s?([\d,]+)/g)].map(x => parseInt(x[1].replace(/,/g, ''), 10));
  const BLOX = [
    [1091954, '$4,000 - $16,000'], [1091952, '$23,800 - $42,200'],
    [1091956, '$15,100 - $25,600', "**Tips:** S'ouvre par une mission facultative du chapitre 2. Le coffre s'ouvre avec des bombes collantes (Ammu-Nation). Quitter le complexe donne 2 étoiles de recherche."],
    [1091959, '$5,800 - $10,200'], [1091957, '$21,600 - $47,200'], [1091962, '$14,400 - $22,600'], [1091966, '$22,500 - $37,600'],
    [1091965, '$9,400 - $24,600'], [1091970, '$8,000 - $18,900'], [1091969, '$14,300 - $22,000'], [1091978, '$19,400 - $27,000'],
    [1091979, '$5,500 - $7,500'], [1091990, '$9,500 - $10,500'], [1091984, '$8,100 - $14,400'], [1091983, '$7,000 - $13,500'],
    [1091988, '$18,000 - $37,000']
  ];
  BLOX.forEach(([id, v, extra]) => {
    const l = at(id); if (!l || /\*\*Reliability:\*\*/.test(l.d || '')) return;
    const m = (l.d || '').match(/\*\*Take Value:\*\*([^\n]*)/);
    const lines = [];
    if (!m) {
      // Pas de montant chez NiaDB : celui de Bloxodes, seule source
      l.d = (l.d || '').replace(/(\*\*Security:\*\*[^\n]*)/, (s) => s + '\n**Take Value:** ' + v + '\n' + NO);
      if (!/\*\*Take Value:\*\*/.test(l.d)) l.d = '**Take Value:** ' + v + '\n' + NO + '\n' + l.d;
      lines.push("_Source du montant : Bloxodes seul, NiaDB n'en donne pas pour ce lieu._");
    } else {
      const a = nums(m[1]), b = nums(v);
      const same = m[1].trim() === v, overlap = Math.max(Math.min(...a), Math.min(...b)) <= Math.min(Math.max(...a), Math.max(...b));
      afterTake(id, same || overlap ? OK : DIV);
      if (same) lines.push('_Même montant chez Bloxodes._');
      else { lines.push('**Other Estimate:** ' + v + ' (Bloxodes)'); if (!overlap) lines.push(ecart); }
    }
    if (extra) lines.push(extra);
    lines.push(BX);
    more(id, lines);
  });

  // --- Détails de VicePulse sur des opérations déjà sur la carte (une vidéo chacun) ---
  // Placés juste après le butin et le badge, pour rester visibles en haut de la fiche
  const afterRel = (id, line) => {
    const l = at(id); if (!l) return;
    const d = l.d || '', re = /\*\*Reliability:\*\*[^\n]*|\*\*Take Value:\*\*[^\n]*/;
    l.d = re.test(d) ? d.replace(/\*\*Reliability:\*\*[^\n]*/.test(d) ? /\*\*Reliability:\*\*[^\n]*/ : /\*\*Take Value:\*\*[^\n]*/, (m) => m + '\n' + line) : line + '\n' + d;
    more(id, [VP]);
  };
  afterRel(1091955, "_Selon VicePulse, trois coffres : un coffre-classeur à ouvrir au tournevis (1 400 à 1 800 $), le bureau du bâtiment sud-ouest à l'étage (plus de 2 000 $) et l'arrière-salle, à l'explosif (3 800 $). Soit au moins 7 200 $ en tout, entre NiaDB et Bloxodes._");
  afterRel(1091961, "_Selon VicePulse : coffre du bâtiment arrière gauche, 5 000 $._");
  afterRel(1091953, "_Selon VicePulse : environ 2 000 $ au repaire secret des Kingfishers._");
  afterRel(1091962, "_Selon VicePulse : 2 000 $ de cocaïne sur les tables de l'entrepôt._");
  afterRel(1091954, "_Selon VicePulse : jusqu'à 2 000 $ par cabane._");
})();

// Sécurité des planques, seulement quand la fiche le dit (sinon inconnue : la planque reste visible quel que soit le filtre)
// None : rien à affronter, on ramasse ; Low : quelques occupants ou la police à éviter.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const SEC = {
    960001002: 'None',   // Apollo Aggregates : « entrepôt sans gardes »
    960001003: 'None',   // Three Sheets : cour derrière le magasin, clôture à escalader
    960001004: 'Low',    // Maison de Jason : passer discrètement devant la police
    960001005: 'Low',    // Pearl House : deux occupants à éliminer
    960001007: 'None',   // billet doré de la Sahara Arena, par terre
    960001008: 'None',   // ticket doré du terminal, par terre
    960001009: 'None',   // yacht abandonné : il faut seulement un bateau
    960001010: 'None',   // cabine téléphonique en haut de la tour Badger
    960001011: 'None'    // autos tamponneuses, la nuit
  };
  D.locations.forEach(l => {
    if (SEC[l.id]) l.d = (l.d || '').replace(/\s+$/, '') + '\n**Security:** ' + SEC[l.id];
  });
})();
