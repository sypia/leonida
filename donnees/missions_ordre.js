// Missions principales : liste complète (91) dans l'ordre de l'histoire, chapitre et personnage.
// Ordre et nombre par chapitre : GTA Scoop (numérotation 1 à 91), qui concorde avec Red Bull (22, 11, 26, 25 et 7 missions).
// Personnage : GTA Scoop, Enter Leonida et Promptowy ; affiché seulement quand ils concordent (deux sur trois au moins).
// Les missions déjà placées par Dexerto reçoivent leur numéro ; les autres restent sans position (« Position inconnue »),
// listées dans la sous-liste « Missions principales ». Top Billing : placée au Jack of Hearts (Promptowy et Dork concordent).
// Noms français : non repris, les sources ne concordent pas (Red Bull « Plomberie », GTABase « Tuyauterie »…).
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const J = 'Jason uniquement', L = 'Lucia uniquement', JL = 'Jason et Lucia', _ = null;
  const LIST = [
    [1, 1, 'Prologue', L], [2, 1, 'Gone Fishing', J], [3, 1, 'Gear Up'], [4, 1, 'Just a Scratch'], [5, 1, 'Lab Fees', J],
    [6, 1, 'Unwanted Attention'], [7, 1, 'Pipework'], [8, 1, 'Hey Arnold!'], [9, 1, 'Island Dreams (Work for Kenton)'], [10, 1, 'Feng Shui'],
    [11, 1, 'Coming Home'], [12, 1, 'Buck Me'], [13, 1, 'Clean Up After Donnie'], [14, 1, 'Down to Earth'], [15, 1, 'Clear Skies'],
    [16, 1, 'Day Release'], [17, 1, 'Swamped'], [18, 1, 'Don Gone'], [19, 1, 'Recalibration'], [20, 1, 'Tourist Trap'],
    [21, 1, 'Home Sweet Home'], [22, 1, 'Discharge Time', JL],
    [23, 2, "What's in the Bag?"], [24, 2, 'Ambulance Chaser'], [24.5, 2, 'Overnight Charges'], [25, 2, 'Just Moved In'], [26, 2, "Girls' Trip"],
    [27, 2, 'Moses'], [27.3, 2, 'New Look'], [27.6, 2, 'How Do I Look?'], [28, 2, 'Daily Driver', L], [28.5, 2, 'Behind on Payments'],
    [29, 2, 'Slam Dunk'], [30, 2, 'Breakfast Run'], [31, 2, 'Coffee Break'], [32, 2, 'Afternoon Delight'], [33, 2, 'Checking Out'],
    [34, 3, 'Welcome to Vice City'], [35, 3, "Dealer's Choice"], [36, 3, 'Meet the Heders', JL], [37, 3, 'Dubious Provenance'],
    [38, 3, 'Mami Knows Best', L], [39, 3, 'South Leonida Real Estate', L], [40, 3, 'Tyrone', J], [41, 3, 'Here, Kitty Kitty', J],
    [42, 3, 'Car Service', L], [43, 3, 'Top Billing', JL], [44, 3, 'Boobie Time', J], [45, 3, 'First Impressions', JL],
    [46, 3, 'Caught Slipping'], [47, 3, 'Crosstown Traffic', _], [48, 3, 'Credit Check', JL], [49, 3, "Clonin' Keys, Makin' G's", _],
    [50, 3, 'Sinfrontera National Bank', JL], [51, 3, 'Security Expert', JL], [52, 3, 'Ride or Die'], [53, 3, 'Company Property'],
    [54, 3, 'The Missing Link', L], [55, 3, 'Safe Word', JL], [56, 3, 'Cooties', L], [57, 3, 'Bricked Up'], [58, 3, 'Hidden Charges', JL],
    [59, 3, 'The Cartel Heist', JL],
    [60, 4, 'Ocean Beach'], [61, 4, 'Another Life', L], [61.5, 4, 'Pool Day'], [62, 4, 'Company Cars'], [63, 4, 'Lawyer Up', JL],
    [64, 4, 'Party Hard', JL], [65, 4, 'Heavy Lifting', JL], [66, 4, 'Photo/Shoot', JL], [67, 4, 'Making Gainz', L], [68, 4, 'Watch It', J],
    [69, 4, 'Cash Injections', L], [70, 4, 'Amateur Hour', L], [71, 4, 'Dirty Work', JL], [72, 4, 'Too Much Baggage', J],
    [73, 4, 'Adventures in Babysitting', J], [74, 4, 'Fresh Evidence', J], [75, 4, 'Power Play', _], [76, 4, "Child's Play", JL],
    [77, 4, 'Headliners', _], [78, 4, 'Close Surveillance', J], [79, 4, 'Delivery Method', J], [80, 4, 'Team Building', L],
    [81, 4, 'Fully Catered', JL], [82, 4, 'VCIA Takedown', JL], [83, 4, 'Sunset', JL], [84, 4, 'Starting From Zero', _],
    [85, 5, 'Bird in the Hand', JL], [86, 5, 'Taking Liberties', _], [87, 5, 'VC Baby', _], [88, 5, 'Doggie Bag', _],
    [89, 5, 'Operation Savage Glory', _], [90, 5, 'Protective Custody', JL], [91, 5, 'The End of the Road', _]
  ];
  // Noms français officiels : Red Bull et Dexerto.fr (mêmes noms ; Playnews confirme « Permission de sortie », « Bourbier »).
  // Petites variantes entre les deux (« Juste une égratignure », « Service de voiture », « Y a quoi dans le sac ? ») : version Dexerto.fr.
  const FR = ['Prologue', 'Partie de pêche', 'Aux armes', 'Juste une égratignure', 'Frais de labo', 'Attention indésirable', 'Plomberie', 'Hé, Arnold !',
    'Island Dreams', 'Feng Shui', 'Enfin libre', 'Buckme', 'Nettoyer après Donnie', 'Terre à terre', 'Ciel dégagé', 'Permission de sortie', 'Bourbier',
    'Bye Bye Don', 'Recalibrage', 'Piège à touristes', 'Home Sweet Home', "Sortie d'hôpital",
    'Y a quoi dans le sac ?', 'Traque ambulance', 'Nouvelle adresse', 'Virées entre filles', 'Moses', 'Véhicule quotidien', 'Et moi Dunk !',
    'Course matinale', 'Pause café', 'Délits et délices', 'Heurts de départ',
    'Bienvenue à Vice City', 'Came de choix', 'Rencontre avec les Heder', 'Origine douteuse', 'Mami a toujours raison', 'Urgence immobilière', 'Tyrone',
    'Litière cachotière', 'Service de voiture', 'En vedette', 'Boobie Time', 'Premières impressions', 'La main dans le sac', 'Crosstown Traffic',
    'Enquête de solvabilité', 'Voler la Zorrusso pour Randy', 'Sinfrontera National Bank', 'Experte en sécurité', 'Conduire ou mourir',
    'En bonne compagnie', 'Le chaînon manquant', 'Un plan bien monté', 'Cooties', 'Une banlieue came', 'Explosifs cachés', 'Le coup du cartel',
    'Ocean Beach', 'Une autre vie', 'Voitures de fonction', 'Avocat', 'Fête de cristal', 'Poids lourd', 'Shooting photo', 'Prise de masse',
    'Montre en main', 'Afflux de liquidités', "Amat'heure", 'Sale boulot', 'Bagage encombrant', 'Babysitting nocturne', 'Nouvelles pièces à conviction',
    'Mise à sac musclée', "Jeu d'enfant", "Têtes d'affiche", 'Surveillance rapprochée', 'Méthode de livraison', 'Une équipe en béton',
    'Restauration complète', 'Trafic aérien', 'La dernière chevauchée', 'Repartir de zéro',
    'Vol de coucou', 'En quête de liberté', 'VC Baby', 'Flair marin', 'Opération Savage Glory', 'Garde préventive', 'La fin du chemin'];
  const NOMS_FR = window.MISSIONS_FR = window.MISSIONS_FR || {};
  LIST.filter(x => Number.isInteger(x[0])).forEach((x, i) => { NOMS_FR[x[2]] = FR[i]; });
  // Départs placés d'après les guides (deux sources d'accord, ou objectif en jeu qui nomme le lieu), sur un lieu déjà présent
  const at = (re) => D.locations.find(l => l.c !== 990001 && l.c !== 990002 && re.test(l.t));
  const PLACE = {
    'Prologue': [at(/^Main Prison Building$/), 'Hamlet Correctional (prison de Hamlet)', 'Promptowy et Dork'],
    'Gone Fishing': [at(/^Sunrise RV Park$/), 'Marais de Pelican Valley, Sunrise RV Park', 'Promptowy, Dork et GTA Vice Guides'],
    'Discharge Time': [at(/^Vice City Hospital$/), 'Vice City Hospital, Rockridge', 'Promptowy, Dork et GTA Vice Guides'],
    'Daily Driver': [at(/^Traders Union$/), "Port Gellhorn, autour de l'ancien Traders Union", 'Promptowy et Dork']
  };
  window.MISSIONS_PLACEES = PLACE;
  const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const placed = {};
  D.locations.forEach(l => { if (l.c === 990001) placed[norm(l.t)] = l; });
  const SRC = "_Sources : ordre et chapitre d'après GTA Scoop et Red Bull ; personnage d'après GTA Scoop, Enter Leonida et Promptowy._";
  const unplaced = [];
  // Top Billing : départ au Jack of Hearts, d'après deux guides
  const jack = D.locations.find(l => l.c !== 990001 && /^jack of hearts$/i.test(l.t));   // gtadb.org, fusionné avec Map Genie
  LIST.forEach(([num, ch, t, who]) => {
    const l = placed[norm(t)];
    const order = Number.isInteger(num) ? '**Story Order:** ' + num + ' / 91\n' : '';
    if (l) { l.num = num; if (order) l.d = /\*\*Chapter:\*\*[^\n]*/.test(l.d || '') ? l.d.replace(/(\*\*Chapter:\*\*[^\n]*)/, '$1\n' + order.trim()) : order + (l.d || ''); return; }
    const d = '**Summary:** Position inconnue : aucune source fiable ne place encore son départ.\n' + (who ? '**Playable:** ' + who + '\n' : '') + '**Chapter:** ' + ch + '\n' + order + SRC;
    const pl = PLACE[t];
    if (pl && pl[0]) {
      D.locations.push({ id: 960200000 + Math.round(num * 10), c: 990001, r: pl[0].r, x: pl[0].x + 8, y: pl[0].y + 8, num, t,
        d: '**Location:** ' + pl[1] + '\n**Location Accuracy:** Approximate\n' + (who ? '**Playable:** ' + who + '\n' : '') + '**Chapter:** ' + ch + '\n' + order +
          '_Source : départ d\'après ' + pl[2] + '._\n' + SRC });
      return;
    }
    if (t === 'Top Billing' && jack) {
      D.locations.push({ id: 960200043, c: 990001, r: jack.r, x: jack.x + 8, y: jack.y + 8, num, t,
        d: '**Location:** Jack of Hearts, Crosstown (backstage)\n**Location Accuracy:** Approximate\n' + (who ? '**Playable:** ' + who + '\n' : '') + '**Chapter:** ' + ch + '\n' + order +
          "_Source : départ au Jack of Hearts d'après Promptowy et Dork._\n" + SRC });
      return;
    }
    unplaced.push({ id: 960200000 + Math.round(num * 10), c: 990001, num, ch, t, who, d });
  });
  window.MISSIONS_SANS_POS = unplaced;
})();

// Missions secondaires (Strangers & Freaks) : liste complète, dans l'ordre de PowerPyx (par chapitre puis par personnage).
// Chapitre d'ouverture, personnage imposé et missions ratables d'après PowerPyx. « Tous » : disponible à n'importe quel chapitre.
// Celles déjà placées (Dexerto, Shirley) reçoivent leur rang ; les autres sont « Position inconnue ».
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const J = 'Jason uniquement', L = 'Lucia uniquement';
  // [chapitre (0 = n'importe lequel), donneur, titre, personnage, chapitre de fin si ratable]
  const LIST = [
    [1, 'Shirley', "Get Shirley's Rum"], [1, 'Shirley', 'Steal the Scooter'],
    [1, 'Kenton', 'Search the Dive Sites'], [1, 'Kenton', 'Check in with Kenton'], [3, 'Kenton', 'Maritime Dispute'],
    [1, 'Cal', 'Catch a Bigger Fish'],
    [1, 'Kirk', 'Search for the Skunk Ape'], [1, 'Kirk', 'Search for Tree Effigies'], [1, 'Kirk', 'Help Kirk find Mr. Mangrove'],
    [2, 'Kyle', 'Check Out McKittrick Farm'], [2, 'Kyle', 'Collect Chemicals for Kyle'], [2, 'Kyle', 'Buddy?'],
    [2, 'Alvan', "Gellhorn's Missing Tourists"], [2, 'Alvan', 'Missing Person'],
    [2, 'Moses', 'Steal Vehicles for Moses'], [2, 'Moses', "Collect Moses' Gift"],
    [2, 'Bret Vogel', 'Veteran Hunted', J], [2, 'Bret Vogel', "Bret's Target Decks"],
    [2, 'Billy', 'Thrillbillies'], [2, 'Billy', 'Twist Wrist, Smash, Grab'], [2, 'Billy', 'Mall Rats'], [2, 'Billy', 'The Impaler'], [2, 'Billy', 'Hometown Heroes'],
    [3, 'Yago', 'Join a Street Race'], [3, 'Yago', 'Bumper to Bumper', J], [3, 'Yago', 'Race Against Yago', null, 3], [3, 'Yago', 'Brother to Brother', J],
    [3, 'Andy', 'Climbing the Cellerichain', L], [3, 'Andy', 'Pay the Cellerica Fee', L], [3, 'Andy', 'Peach!', L], [3, 'Andy', 'Read the Label', L], [3, 'Andy', 'Puff Puff Pass', L],
    [3, 'Yasmani', "Yasmani's Jewelry Jobs"], [3, 'Yasmani', "Yasmani's ATM Jobs"], [3, 'Yasmani', "Yasmani's Payday Loan Jobs"], [3, 'Yasmani', 'Steal the Gold Blammer'],
    [3, 'Yasmani', "Yasmani's Bank Jobs"], [4, 'Yasmani', "That's Where the Money Is…"], [3, 'Yasmani', 'Tail the Security Van'],
    [3, 'Randy', "Randy's Wish List"], [3, 'Randy', 'Dale Mamba'], [3, 'Randy', 'Mansion Thrax'], [3, 'Randy', 'Delivery Day'], [3, 'Randy', 'Collect the Tempesta'],
    [3, 'Tyrone', 'Take Out Kitty Litter'], [3, 'Tyrone', 'Spin On This'],
    [3, 'Dunk', "Dunk's Robbery Tips"],
    [3, 'Papa Audacity', 'The Unknown Stuntman'], [3, 'Papa Audacity', 'Trial by Tire'], [3, 'Papa Audacity', 'Quit Your Job, Sell Your House'],
    [3, 'Papa Audacity', 'AudaCity Stunts'], [3, 'Papa Audacity', 'Catching a Whale'], [3, 'Papa Audacity', 'The Audacity'],
    [4, 'Eddie Acosta', "Attend Eddie Acosta's Party"],
    [4, 'Pilot Pete', 'The Last Mile: Passing the Torch', J], [4, 'Pilot Pete', 'The Last Mile: Backseat Pilot', J],
    [4, 'Pilot Pete', "Pete's Deliveries: Southpoint Airfield", J], [4, 'Pilot Pete', "Pete's Deliveries: Avery Allen & Co.", J], [4, 'Pilot Pete', 'Deliver Packages', J],
    [4, 'Shayna', 'This is a Free Call From…', L, 4],
    [0, 'Dr. Merle', 'The Final Flush'], [0, 'Freddie', "Retest Freddie's Defenses"],
    [0, 'Dodos Rising', 'Bring Out the Chimp'], [0, 'Dodos Rising', 'Sisters of the Sea'], [0, 'Dodos Rising', 'Twin Flames'], [0, 'Dodos Rising', 'Dodo Rise'],
    [0, 'Scarlet', 'Scarlet Sun']
  ];
  // Chapitre : « That's Where the Money Is… » au chapitre 4 (GTABase et la liste des missions facultatives de PowerPyx).
  // Kyle et Billy : ouvertes dès le chapitre 2 (Bloxodes, PowerPyx), mais le message qui les lance arrive souvent au chapitre 3.
  const NOTE_CH = {
    'Buddy?': " (le message de Kyle peut n'arriver qu'au chapitre 3, d'après GTABase et theclick.gg)",
    'Mall Rats': " (Billy ne la propose souvent qu'au chapitre 3, d'après GTABase, oghub et theclick.gg)",
    'The Impaler': " (souvent seulement au chapitre 3, après « Les glandeurs » (Mall Rats))",
    'Hometown Heroes': " (souvent seulement au chapitre 3, après « Les glandeurs » (Mall Rats))"
  };
  // Noms de la version française, d'après gameta.gg (ses titres de missions principales sont les noms officiels).
  // Les autres gardent leur nom anglais tant qu'on n'a pas trouvé leur nom français officiel.
  Object.assign(window.MISSIONS_FR = window.MISSIONS_FR || {}, {
    'Search for the Skunk Ape': 'Bases de la singerie-qui-pue', 'Maritime Dispute': 'Conflits maritimes',
    'Buddy?': 'Mon pote ?', 'Veteran Hunted': 'Label vétéran',
    'Thrillbillies': 'Thrillbilly', 'Twist Wrist, Smash, Grab': 'Self-défense', 'Mall Rats': 'Les glandeurs',
    'The Impaler': "L'Impaler", 'Hometown Heroes': 'Héros locaux',
    'Bumper to Bumper': 'Cul à cul', 'Brother to Brother': 'De frère à frère',
    'Climbing the Cellerichain': 'Gravir la Cellerichaîne', 'Peach!': 'PÊCHE !', 'Read the Label': "Lire l'étiquette", 'Puff Puff Pass': 'Fais tourner',
    'Mansion Thrax': 'Thrax de la villa', 'Dale Mamba': 'Allez la Mamba !',
    'AudaCity Stunts': 'Cascades AudaCity', 'Catching a Whale': 'Chasse à la baleine', 'The Audacity': 'Quelle AudaCity !',
    'The Last Mile: Backseat Pilot': 'Le dernier kilomètre : pilote de rechange', 'Sisters of the Sea': 'Sœurs de la mer',
    'New Look': 'Nouveau style', 'Behind on Payments': 'Retard de paiement'   // missions principales hors numérotation
  });
  const norm = (t) => String(t || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const mine = D.locations.filter(l => l.c === 990002);
  const SRC = "_Source : liste, chapitre, personnage et missions ratables d'après PowerPyx._";
  const out = window.MISSIONS_SANS_POS || [];
  const at = (re) => D.locations.find(l => l.c !== 990001 && l.c !== 990002 && re.test(l.t));
  const PLACE = {
    'Thrillbillies': [at(/^Thrillbilly Mud Club Bar$/), 'Thrillbilly Mud Club', "objectif en jeu « Check Out the Mud Club » (PowerPyx), Dork et GTA Vice Guides"],
    'Maritime Dispute': [at(/^Kenton$/), 'Chez Kenton, Key Lento', "objectif en jeu « Stop by Kenton's Shop » (PowerPyx)"],
    'The Final Flush': [at(/^Frank's Waffles$/), "Frank's Waffles, Tequesta", "objectif en jeu « Meet at Frank's Waffles » (PowerPyx)"]
  };
  LIST.forEach(([ch, giver, t, who, chEnd], i) => {
    const seq = i + 1, n = norm(t);
    const placed = mine.filter(l => norm(l.t) === n || norm(l.t).includes(n));   // ex. « Lost Vista (Dunk's Robbery Tips) »
    if (placed.length) {
      placed.forEach(l => { l.seq = seq; l.giver = giver; if (NOTE_CH[t]) l.d = (l.d || '').replace(/(\*\*Chapter:\*\* \d)/, '$1' + NOTE_CH[t]); });
      return;
    }
    const pl = PLACE[t];
    const info = (who ? '**Playable:** ' + who + '\n' : '') + (ch ? '**Chapter:** ' + ch + (NOTE_CH[t] || '') + '\n' : '') + (chEnd ? '**Missable:** seulement au chapitre ' + chEnd + '\n' : '');
    if (pl && pl[0]) {
      D.locations.push({ id: 960300000 + seq, c: 990002, r: pl[0].r, x: pl[0].x + 8, y: pl[0].y + 8, seq, giver, t, chEnd: chEnd || undefined,
        d: '**Location:** ' + pl[1] + '\n**Location Accuracy:** Approximate\n' + info + (ch ? '' : '') + '_Source : départ d\'après ' + pl[2] + '._\n' + SRC });
      return;
    }
    const d = '**Summary:** Position inconnue : aucune source fiable ne place encore son départ.\n' + info + SRC;
    out.push({ id: 960300000 + seq, c: 990002, seq, ch, chEnd: chEnd || 0, giver, t, who: who || null, d });
  });
  window.MISSIONS_SANS_POS = out;
})();
