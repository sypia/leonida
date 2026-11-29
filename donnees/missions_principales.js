// Missions principales : résumé en français sans spoiler (ce qu'on te demande, pas ce qui se passe) et personnage jouable.
// Résumés réécrits d'après les textes de la carte Dexerto, en retirant ce qui dévoile la suite.
// Personnage : GTA Scoop, Enter Leonida et Promptowy (chapitres 1 et 2), novembre 2026. Quand ils divergent
// (Coming Home, Buck Me, Down to Earth, Recalibration : Jason ; Breakfast Run : les deux), on suit deux sources sur trois.
// Pool Day : aucune source, pas de personnage. Durées : pas de source fiable mission par mission, donc rien.
(function () {
  const D = window.MG_DATA;
  if (!D) return;
  const J = 'Jason uniquement', L = 'Lucia uniquement', JL = 'Jason et Lucia';
  const M = {
    'Island Dreams (Work for Kenton)': [J, "Kenton, le chasseur de trésors rencontré chez Brian, a du travail à proposer. Passe chez lui, à Key Lento."],
    'Pipework': [J, "Jason passe chez Mandy, une locataire de Brian, pour récupérer le loyer."],
    'Unwanted Attention': [J, "Jason part à Hamlet récupérer un paiement dû à Brian."],
    'Just a Scratch': [J, "Jason amène son Ganado chez Joey, au Coastal Auto Care, pour des réparations."],
    'Gear Up': [J, "Jason passe à l'Ammu-Nation du coin pour acheter une arme d'épaule."],
    'Hey Arnold!': [J, "Arnold, l'intermédiaire de Brian, ne donne plus de nouvelles. Jason et Cal partent à sa recherche."],
    'Feng Shui': [J, "Cal veut passer du temps avec toi : il t'attend chez toi."],
    'Coming Home': [J, "Lucia sort de la prison de Hamlet : va la chercher."],
    'Buck Me': [J, "Lucia a besoin d'un compte en banque : rejoins-la à la Fleeca toute proche."],
    'Clean Up After Donnie': [J, "Un colis de Donnie émet un signal près d'un coin de pêche, à Hamlet : va le récupérer."],
    'Down to Earth': [J, "Brian te donne rendez-vous à la marina."],
    'Clear Skies': [J, "Brian a un boulot pour toi et Donnie : rendez-vous à Southwind."],
    'Day Release': [JL, "Kat et Mattia invitent Jason et Lucia : rendez-vous au Rusty Anchor."],
    'Swamped': [J, "Brian veut te voir à la marina."],
    'Recalibration': [J, "Cal a besoin de ses amis : va le soutenir."],
    'Tourist Trap': [JL, "Mattia propose un boulot qui pourrait mener à mieux payé. Rejoins Lucia."],
    'Home Sweet Home': [L, "Lucia récupère quelques affaires chez Jason."],
    'Don Gone': [J, "Brian envoie Jason vider la caravane de Donnie, à Key Lento."],
    "What's in the Bag?": [L, "Au Starlet Motel, à Port Gellhorn : regarde ce que contient le sac."],
    'Ambulance Chaser': [L, "Lucia doit se débarrasser d'une ambulance avant que la police ne la trouve."],
    'Overnight Charges': [L, "Lucia passe voir Linda à la réception du motel, pour ce qu'ils doivent pour la chambre."],
    'Just Moved In': [L, "Lucia fait des courses à l'Alpha, en face du Starlet Motel."],
    "Girls' Trip": [L, "Lucia cherche des antidouleurs pour Jason, dans le motel."],
    'Moses': [L, "Lucia amène une voiture à Moses, un mécanicien de Port Gellhorn qui peut lui trouver un véhicule."],
    'New Look': [L, "Lucia se fait coiffer au Pearl House Hair Salon."],
    'How Do I Look?': [L, "Lucia s'achète de nouveaux vêtements (le moins cher : Bargain World)."],
    'Behind on Payments': [L, "Lucia règle à Linda ce qu'ils doivent pour la chambre."],
    'Slam Dunk': [L, "Lucia retrouve Dunk à sa caravane pour trouver des antidouleurs plus forts."],
    'Breakfast Run': [JL, "Jason et Lucia passent à l'action, en commençant par un restaurant de gaufres."],
    'Coffee Break': [JL, "Autour d'un café, dans la cuisine du motel, Jason et Lucia préparent la suite."],
    'Afternoon Delight': [JL, "Avec l'aide de Vicki, un coup dans le club de strip-tease de son patron."],
    'Checking Out': [JL, "Jason et Lucia quittent le Starlet Motel pour de bon, direction Vice City."],
    'Welcome to Vice City': [JL, "Arrivée à Vice City : rendez-vous avec Dre'Quan, un vieil ami de Jason, au Jack of Hearts."],
    "Dealer's Choice": [J, "Dre'Quan a un boulot pour Jason et Lucia. Ça commence dans son studio, au Jack of Hearts."],
    'Dubious Provenance': [JL, "Un boulot qui mène Jason et Lucia chez un antiquaire de Capri."],
    'Caught Slipping': [JL, "Ça se passe à l'appartement de Bayside."],
    'Ride or Die': [J, "Dre'Quan retrouve Jason devant le Jack of Hearts, avec un plan."],
    'Company Property': [JL, "Brian donne rendez-vous à Jason au Skeeter's, à Hamlet, pour une livraison d'armes."],
    'Bricked Up': [JL, "Boobie envoie Jason et Lucia récupérer des briques de cocaïne."],
    'Ocean Beach': [JL, "Jason et Lucia quittent l'appartement de Bayside et s'installent au Y Hotel."],
    'Pool Day': [null, "Une journée au bord de la piscine du Y Hotel."],
    'Company Cars': [JL, "Santino, le concierge du Y Hotel, emmène Jason et Lucia chercher de nouvelles voitures."]
  };
  const SRC = '_Sources : résumé d\'après la carte Dexerto ; personnage d\'après GTA Scoop, Enter Leonida et Promptowy._';
  D.locations.forEach(l => {
    if (l.c !== 990001 || !M[l.t]) return;
    const [who, txt] = M[l.t];
    const lines = (l.d || '').split('\n');
    const keep = [];
    let ch = '';
    lines.forEach(s => {
      const m = s.match(/^Chapter (\d) main mission\./);
      if (m) { ch = m[1]; return; }   // ancienne phrase Dexerto : on ne garde que le chapitre
      if (/^\*\*|^\[|^_/.test(s.trim()) || !s.trim()) keep.push(s);   // champs, lien vers le guide, sources
      // le reste (texte libre de Dexerto, parfois révélateur) est remplacé par le résumé
    });
    l.d = '**Summary:** ' + txt + (who ? '\n**Playable:** ' + who : '') + (ch ? '\n**Chapter:** ' + ch : '') + '\n' + keep.join('\n').trim() + '\n' + SRC;
  });
})();
