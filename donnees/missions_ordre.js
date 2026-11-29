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
