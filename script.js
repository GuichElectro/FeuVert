// --- 1. On définit les questions du quiz (VERSION TEST SANS IMAGES) ---
const questions = [
    {
        // Pas de ligne "image" pour cette question
        question: "Un panneau de signalisation triangulaire avec un bord rouge annonce :",
        answers: [
            { text: "Une interdiction", correct: false },
            { text: "Un danger", correct: true },
            { text: "Une obligation", correct: false },
            { text: "Une indication", correct: false }
        ]
    },
    {
        question: "En Wallonie, quelle est la vitesse maximale autorisée en agglomération (par défaut) ?",
        answers: [
            { text: "30 km/h", correct: false },
            { text: "70 km/h", correct: false },
            { text: "50 km/h", correct: true },
            { text: "90 km/h", correct: false }
        ]
    },
    {
        question: "Un feu de signalisation orange fixe signifie :",
        answers: [
            { text: "Que l'on peut passer en accélérant", correct: false },
            { text: "Que l'on doit s'arrêter, sauf si ce n'est plus possible en toute sécurité", correct: true },
            { text: "Que le feu est en panne", correct: false },
            { text: "Que seuls les vélos peuvent passer", correct: false }
        ]
    },
    //1 : chaussée
    {
        question: "Vous vous rendez sur le parking d'un supermarché pour faire des courses. D'après le code de la route, où vous trouvez-vous ?",
        answers: [
            { text: "Sur une voie publique", correct: false },
            { text: "Sur un terrain public", correct: true },
            { text: "Sur un terrain non-public", correct: false },
            { text: "Sur une voie privée", correct: false }
        ]
    },
    {
        question: "En principe, où le Code de la route doit-il être respecté ?",
        answers: [
            { text: "Partout, sans aucune exception", correct: false },
            { text: "Uniquement sur la voie publique", correct: true },
            { text: "Sur la voie publique et les terrains publics", correct: false },
            { text: "Uniquement sur les autoroutes", correct: false }
        ]
    },
    {
        question: "Un conducteur de tram arrive à un carrefour. Qu'est-ce qu'il est TOUJOURS obligé de respecter ?",
        answers: [
            { text: "La limitation de vitesse pour les voitures", correct: false },
            { text: "La priorité de droite", correct: false },
            { text: "Les feux de circulation et les ordres d'un agent", correct: true },
            { text: "Les panneaux de stationnement", correct: false }
        ]
    },
    {
        question: "Laquelle de ces affirmations est correcte concernant la 'chaussée' ?",
        answers: [
            { text: "La chaussée inclut les trottoirs et les pistes cyclables.", correct: false },
            { text: "La chaussée est la partie de la voie publique aménagée pour la circulation des véhicules.", correct: true },
            { text: "Les piétons ne peuvent jamais marcher sur la chaussée.", correct: false },
            { text: "Une voie publique ne peut avoir qu'une seule chaussée.", correct: false }
        ]
    },
    {
        question: "Sur une route ordinaire sans indication contraire, où devez-vous principalement circuler ?",
        answers: [
            { text: "Au milieu de la chaussée pour avoir une meilleure visibilité", correct: false },
            { text: "Sur le côté gauche si personne n'arrive en face", correct: false },
            { text: "Le plus possible sur le côté droit de la chaussée", correct: true },
            { text: "La position est libre tant que vous ne dépassez pas la vitesse autorisée", correct: false }
        ]
    },
    {
        question: "Vous roulez sur une route ordinaire (hors agglomération et hors autoroute) en Région wallonne. S'il n'y a pas de panneau de vitesse, quelle est la limite maximale ?",
        answers: [
            { text: "70 km/h", correct: false },
            { text: "120 km/h", correct: false },
            { text: "50 km/h", correct: false },
            { text: "90 km/h", correct: true }
        ]
    },
    {
        question: "Quelle est la vitesse maximale autorisée sur une 'chaussée à voie centrale', que ce soit en Wallonie, en Flandre ou à Bruxelles ?",
        answers: [
            { text: "90 km/h", correct: false },
            { text: "70 km/h", correct: true },
            { text: "50 km/h", correct: false },
            { text: "Variable selon la région", correct: false }
        ]
    },
    {
        question: "Vous dépassez un cycliste sur une route située hors agglomération. Quelle distance latérale de sécurité devez-vous respecter au minimum ?",
        answers: [
            { text: "1 mètre", correct: false },
            { text: "1,5 mètre", correct: true },
            { text: "La largeur d'une portière de voiture", correct: false },
            { text: "2 mètres", correct: false }
        ]
    },
    {
        question: "Vous croisez un cavalier et son cheval commence à montrer des signes de panique à cause de votre voiture. Quel est le comportement à adopter ?",
        answers: [
            { text: "Klaxonner brièvement pour signaler votre présence", correct: false },
            { text: "Ralentir fortement mais continuer à avancer", correct: false },
            { text: "Accélérer pour vous éloigner rapidement de la zone de danger", correct: false },
            { text: "Arrêter votre véhicule et éviter les mouvements brusques", correct: true }
        ]
    },
    //2 : Bandes de circulation
    {
        question: "Sur une chaussée comportant plusieurs bandes de circulation, où devez-vous rouler en conditions normales ?",
        answers: [
            { text: "Sur la bande de gauche pour ne pas gêner", correct: false },
            { text: "Au choix, tant que la circulation est fluide", correct: false },
            { text: "Sur la bande de droite", correct: true },
            { text: "Toujours sur la bande du milieu pour plus de sécurité", correct: false }
        ]
    },
    {
        question: "Vous êtes sur le point de dépasser un véhicule lent. La ligne centrale est une ligne blanche discontinue. Que pouvez-vous faire ?",
        answers: [
            { text: "La franchir pour dépasser, si la visibilité est bonne et qu'aucun panneau ne l'interdit", correct: true },
            { text: "La franchir uniquement si le véhicule devant est à l'arrêt", correct: false },
            { text: "Ne jamais la franchir, c'est une ligne de séparation", correct: false },
            { text: "La franchir uniquement la nuit", correct: false }
        ]
    },
    {
        question: "Que vous est-il formellement interdit de faire face à une ligne blanche continue ?",
        answers: [
            { text: "Rouler à sa droite", correct: false },
            { text: "La franchir ou circuler à sa gauche", correct: true },
            { text: "La longer", correct: false },
            { text: "Ralentir", correct: false }
        ]
    },
    {
        question: "Une ligne continue est doublée par une ligne discontinue de votre côté. Quelle est la règle ?",
        answers: [
            { text: "Vous pouvez franchir les lignes pour dépasser, puis revenir sur votre bande", correct: true },
            { text: "Vous ne pouvez franchir les lignes sous aucun prétexte", correct: false },
            { text: "Seuls les véhicules prioritaires peuvent franchir ces lignes", correct: false },
            { text: "Vous pouvez rouler sur la voie de gauche sans limite de temps", correct: false }
        ]
    },
    {
        question: "Le principe de la 'tirette' est obligatoire lorsque...",
        answers: [
            { text: "...vous êtes pressé et que le trafic est dense.", correct: false },
            { text: "...la circulation est fortement ralentie à cause d'un rétrécissement.", correct: true },
            { text: "...un panneau vous y invite, mais ce n'est qu'une courtoisie.", correct: false },
            { text: "...vous arrivez sur une autoroute.", correct: false }
        ]
    },
    {
        question: "Concernant une bande de bus, quelle action est généralement INTERDITE ?",
        answers: [
            { text: "La traverser dans un carrefour", correct: false },
            { text: "L'emprunter juste avant de tourner à droite", correct: false },
            { text: "S'y arrêter pour déposer un passager", correct: true },
            { text: "La traverser pour rejoindre une place de parking", correct: false }
        ]
    },
    {
        question: "Vous approchez d'une 'zone d'évitement' (marques diagonales blanches). Qu'est-ce que la loi vous interdit ?",
        answers: [
            { text: "De la contourner par la droite", correct: false },
            { text: "De la traverser si la circulation est à l'arrêt", correct: false },
            { text: "De klaxonner à proximité", correct: false },
            { text: "D'y circuler, de s'y arrêter ou d'y stationner", correct: true }
        ]
    },
    {
        question: "Sur une zone de travaux, vous voyez des marquages blancs permanents et des marquages orange provisoires. Lesquels devez-vous suivre ?",
        answers: [
            { text: "Les marquages blancs car ils sont officiels", correct: false },
            { text: "Les marquages orange, qui ont la priorité sur les blancs", correct: true },
            { text: "Ceux qui vous arrangent le plus", correct: false },
            { text: "Aucun, la signalisation est suspendue pendant les travaux", correct: false }
        ]
    },
    // 3 : Piste cyclable
    {
        question: "Vous voyez un panneau d'obligation bleu avec le symbole d'un piéton AU-DESSUS de celui d'un vélo. Qui a l'interdiction d'emprunter cette voie ?",
        answers: [
            { text: "Les piétons", correct: false },
            { text: "Les cyclistes", correct: false },
            { text: "Les cyclomoteurs de classe A et B", correct: true },
            { text: "Uniquement les cyclomoteurs de classe B", correct: false }
        ]
    },
    {
        question: "En agglomération, qui est autorisé à circuler à vélo sur le trottoir ?",
        answers: [
            { text: "Tous les cyclistes si la piste cyclable est encombrée", correct: false },
            { text: "Personne, c'est toujours interdit", correct: false },
            { text: "Uniquement les enfants de moins de 10 ans", correct: true },
            { text: "Les enfants de moins de 12 ans", correct: false }
        ]
    },
    {
        question: "Un cycliste s'apprête à traverser sur un passage pour cyclistes. Quand a-t-il la priorité sur les voitures ?",
        answers: [
            { text: "Dès qu'il montre son intention de traverser", correct: false },
            { text: "Une fois qu'il est engagé sur le passage", correct: true },
            { text: "Jamais, il doit toujours céder le passage", correct: false },
            { text: "Seulement si un feu de signalisation le protège", correct: false }
        ]
    },
    {
        question: "À quelle distance minimale en deçà d'un passage pour cyclistes est-il interdit de s'arrêter ou de stationner ?",
        answers: [
            { text: "À moins de 10 mètres", correct: false },
            { text: "À moins de 20 mètres", correct: false },
            { text: "À moins de 5 mètres", correct: true },
            { text: "La distance n'est pas réglementée", correct: false }
        ]
    },
    {
        question: "Vous circulez sur une 'bande cyclable suggérée' (peinte en couleur, sans lignes blanches discontinues). Quelle affirmation est correcte ?",
        answers: [
            { text: "Vous ne pouvez pas y circuler avec votre voiture.", correct: false },
            { text: "Elle fait partie de la chaussée et vous pouvez y circuler, vous y arrêter et y stationner.", correct: true },
            { text: "Seuls les vélos et les voitures peuvent y circuler.", correct: false },
            { text: "C'est une piste cyclable officielle.", correct: false }
        ]
    },
    {
        question: "Une piste cyclable se termine et un cycliste s'insère sur la chaussée juste devant vous. Que devez-vous faire ?",
        answers: [
            { text: "Lui céder le passage.", correct: true },
            { text: "Maintenir votre vitesse, il doit attendre.", correct: false },
            { text: "Klaxonner pour signaler votre présence.", correct: false },
            { text: "Accélérer pour passer avant lui.", correct: false }
        ]
    },
    {
        question: "Un groupe de 25 cyclistes roule sur la chaussée alors qu'une piste cyclable est disponible à côté. Sont-ils en infraction ?",
        answers: [
            { text: "Oui, ils doivent toujours utiliser la piste cyclable.", correct: false },
            { text: "Non, un groupe de 15 à 50 participants n'est pas tenu d'emprunter la piste cyclable.", correct: true },
            { text: "Non, mais ils doivent obligatoirement rouler en file indienne.", correct: false },
            { text: "Oui, sauf s'ils sont escortés par un véhicule.", correct: false }
        ]
    },
    {
        question: "Vous entrez dans une 'Zone cyclable'. Quelle est la règle principale à respecter ?",
        answers: [
            { text: "Vitesse limitée à 50 km/h et dépassement des vélos autorisé.", correct: false },
            { text: "Vitesse limitée à 20 km/h et dépassement des vélos interdit.", correct: false },
            { text: "Vitesse limitée à 30 km/h et dépassement des vélos autorisé.", correct: false },
            { text: "Vitesse limitée à 30 km/h et dépassement des vélos interdit.", correct: true }
        ]
    },
    // 4 : L'autoroute
    {
        question: "Lequel de ces véhicules est INTERDIT de circulation sur l'autoroute ?",
        answers: [
            { text: "Une motocyclette", correct: false },
            { text: "Un véhicule agricole (tracteur)", correct: true },
            { text: "Une voiture avec une remorque", correct: false },
            { text: "Un autocar", correct: false }
        ]
    },
    {
        question: "Quelle est la vitesse MINIMALE obligatoire sur une autoroute lorsque les conditions de circulation sont normales ?",
        answers: [
            { text: "50 km/h", correct: false },
            { text: "90 km/h", correct: false },
            { text: "70 km/h", correct: true },
            { text: "Il n'y a pas de vitesse minimale.", correct: false }
        ]
    },
    {
        question: "Vous conduisez sur l'autoroute en hiver avec des pneus cloutés. Quelle est votre vitesse maximale autorisée ?",
        answers: [
            { text: "120 km/h", correct: false },
            { text: "90 km/h", correct: true },
            { text: "70 km/h", correct: false },
            { text: "60 km/h", correct: false }
        ]
    },
    {
        question: "Dans quelle unique situation pouvez-vous utiliser la bande d'arrêt d'urgence ?",
        answers: [
            { text: "Pour répondre à un appel téléphonique urgent.", correct: false },
            { text: "Pour laisser passer un véhicule plus rapide.", correct: false },
            { text: "Uniquement en cas de panne ou d'accident.", correct: true },
            { text: "Pour consulter une carte routière.", correct: false }
        ]
    },
    {
        question: "Vous tombez en panne sur la bande d'arrêt d'urgence de l'autoroute. À quelle distance minimale devez-vous placer le triangle de danger ?",
        answers: [
            { text: "À 30 mètres, comme sur une route ordinaire.", correct: false },
            { text: "À 50 mètres.", correct: false },
            { text: "À 100 mètres en amont du véhicule.", correct: true },
            { text: "Juste derrière le véhicule.", correct: false }
        ]
    },
    {
        question: "En cas de fort ralentissement sur une autoroute à trois bandes de circulation, où doit se former le couloir de secours ?",
        answers: [
            { text: "Entre la bande de droite et la bande du milieu.", correct: false },
            { text: "Entre la bande de gauche et la bande du milieu.", correct: true },
            { text: "Sur la bande d'arrêt d'urgence.", correct: false },
            { text: "Les voitures doivent se serrer au maximum sur leur bande respective.", correct: false }
        ]
    },
    {
        question: "Sur l'autoroute, un conducteur reste sur la bande du milieu alors que la bande de droite est libre. Quelle affirmation est correcte ?",
        answers: [
            { text: "C'est autorisé s'il roule à 120 km/h.", correct: false },
            { text: "Il est en infraction, tout comme celui qui le dépasserait par la droite.", correct: true },
            { text: "C'est la procédure normale pour laisser la place aux nouveaux entrants.", correct: false },
            { text: "C'est une simple incorrection, mais pas une infraction.", correct: false }
        ]
    },
    {
        question: "Un motocycliste remonte une file dans un embouteillage sur l'autoroute. Quelle est la vitesse maximale absolue qu'il peut atteindre ?",
        answers: [
            { text: "70 km/h", correct: false },
            { text: "90 km/h", correct: false },
            { text: "50 km/h", correct: true },
            { text: "Il n'y a pas de limite de vitesse spécifique.", correct: false }
        ]
    },
    {
        question: "Vous montez sur l'autoroute par la bande d'accès. Quelle est la règle de priorité ?",
        answers: [
            { text: "Vous avez la priorité sur les véhicules de la bande de droite.", correct: false },
            { text: "Le principe de la tirette s'applique avec la bande de droite.", correct: false },
            { text: "Vous devez céder le passage aux véhicules qui circulent déjà sur l'autoroute.", correct: true },
            { text: "La priorité de droite est d'application.", correct: false }
        ]
    },
    {
        question: "Vous venez de rater votre sortie sur l'autoroute. Que vous est-il formellement interdit de faire ?",
        answers: [
            { text: "Continuer jusqu'à la prochaine sortie.", correct: false },
            { text: "Faire marche arrière, même sur la bande d'arrêt d'urgence.", correct: true },
            { text: "Vous arrêter sur la bande d'arrêt d'urgence pour vous calmer.", correct: false },
            { text: "Ralentir brusquement.", correct: false }
        ]
    },
    // 5 : routes pour automobiles
    {
        question: "Quelle est la principale différence entre une 'route pour automobiles' et une 'autoroute' ?",
        answers: [
            { text: "La vitesse maximale y est toujours de 90 km/h.", correct: false },
            { text: "On peut y rencontrer des carrefours et des feux de signalisation.", correct: true },
            { text: "Les cyclomoteurs y sont autorisés.", correct: false },
            { text: "Il n'y a aucune différence.", correct: false }
        ]
    },
    {
        question: "Sur une route pour automobiles hors agglomération, quand la vitesse maximale est-elle de 120 km/h ?",
        answers: [
            { text: "Toujours, c'est la règle par défaut.", correct: false },
            { text: "Uniquement si la route a 2x2 bandes ET que les sens sont séparés par une berme centrale.", correct: true },
            { text: "Dès que les sens de circulation sont séparés par des lignes blanches.", correct: false },
            { text: "Jamais, la vitesse est limitée à 90 km/h.", correct: false }
        ]
    },
    {
        question: "En Région wallonne, quelle est la vitesse maximale sur une route pour automobiles hors agglomération si les sens de circulation sont séparés uniquement par des marques routières (lignes blanches) ?",
        answers: [
            { text: "120 km/h", correct: false },
            { text: "70 km/h", correct: false },
            { text: "90 km/h", correct: true },
            { text: "50 km/h", correct: false }
        ]
    },
    {
        question: "Quelle est la vitesse minimale imposée sur une route pour automobiles ?",
        answers: [
            { text: "70 km/h, comme sur l'autoroute.", correct: false },
            { text: "50 km/h.", correct: false },
            { text: "Il n'y a pas de vitesse minimale imposée.", correct: true },
            { text: "La moitié de la vitesse maximale autorisée.", correct: false }
        ]
    },
    {
        question: "Vous tombez en panne sur une route pour automobiles. À quelle distance minimale devez-vous placer votre triangle de danger ?",
        answers: [
            { text: "À au moins 100 mètres.", correct: false },
            { text: "À au moins 30 mètres.", correct: true },
            { text: "Juste à côté du véhicule pour être bien visible.", correct: false },
            { text: "La distance n'est pas réglementée.", correct: false }
        ]
    },
    {
        question: "Laquelle de ces manœuvres est formellement interdite sur une route pour automobiles ?",
        answers: [
            { text: "Dépasser un autre véhicule par la gauche.", correct: false },
            { text: "Faire demi-tour en utilisant un raccordement transversal.", correct: true },
            { text: "S'arrêter sur l'accotement pour une pause.", correct: false },
            { text: "Rouler à 60 km/h si le trafic est dense.", correct: false }
        ]
    },
    // 6 : lieux particuliers
    {
        question: "Quelle est la vitesse maximale autorisée par défaut dans une agglomération en Région wallonne ?",
        answers: [
            { text: "30 km/h", correct: false },
            { text: "70 km/h", correct: false },
            { text: "50 km/h", correct: true },
            { text: "90 km/h", correct: false }
        ]
    },
    {
        question: "Vous quittez une agglomération en Région wallonne. S'il n'y a pas d'autre signalisation, quelle est la nouvelle vitesse maximale autorisée ?",
        answers: [
            { text: "70 km/h", correct: false },
            { text: "120 km/h", correct: false },
            { text: "50 km/h", correct: false },
            { text: "90 km/h", correct: true }
        ]
    },
    {
        question: "Quelle est la vitesse maximale autorisée dans une 'zone résidentielle' ?",
        answers: [
            { text: "L'allure du pas", correct: false },
            { text: "30 km/h", correct: false },
            { text: "20 km/h", correct: true },
            { text: "50 km/h", correct: false }
        ]
    },
    {
        question: "Dans une 'zone résidentielle', où vous est-il permis de stationner votre véhicule ?",
        answers: [
            { text: "N'importe où, tant que cela ne gêne pas.", correct: false },
            { text: "Uniquement sur les emplacements prévus à cet effet.", correct: true },
            { text: "Uniquement du côté droit de la chaussée.", correct: false },
            { text: "Le stationnement y est totalement interdit.", correct: false }
        ]
    },
    {
        question: "Si vous êtes autorisé à circuler dans une 'rue réservée au jeu', à quelle vitesse devez-vous rouler ?",
        answers: [
            { text: "À 20 km/h", correct: false },
            { text: "À 30 km/h", correct: false },
            { text: "À l'allure du pas", correct: true },
            { text: "La vitesse n'est pas réglementée", correct: false }
        ]
    },
    {
        question: "Dans une 'zone cyclable', quelle est la règle principale concernant les voitures et les vélos ?",
        answers: [
            { text: "Les voitures ont la priorité mais doivent rouler à 30 km/h.", correct: false },
            { text: "Les voitures ne peuvent pas dépasser les cyclistes et la vitesse est limitée à 30 km/h.", correct: true },
            { text: "Les voitures peuvent dépasser les cyclistes mais doivent rester sous 50 km/h.", correct: false },
            { text: "Seuls les vélos sont autorisés dans cette zone.", correct: false }
        ]
    },
    {
        question: "Vous entrez dans une 'ZONE 30'. Jusqu'où cette limitation de vitesse est-elle valable ?",
        answers: [
            { text: "Uniquement jusqu'au prochain carrefour.", correct: false },
            { text: "Sur une distance de 150 mètres.", correct: false },
            { text: "Jusqu'au signal indiquant la fin de la zone.", correct: true },
            { text: "Uniquement pendant les heures d'école.", correct: false }
        ]
    },
    {
        question: "Vous habitez dans une rue qui devient 'rue scolaire' de 8h à 9h. Quelle affirmation est correcte ?",
        answers: [
            { text: "Vous pouvez y entrer et en sortir librement avec votre voiture.", correct: false },
            { text: "Vous pouvez quitter la rue avec votre voiture, mais pas y entrer entre 8h et 9h.", correct: true },
            { text: "Tout accès motorisé est interdit, y compris pour les résidents.", correct: false },
            { text: "Vous pouvez y circuler mais votre vitesse est limitée à 20 km/h.", correct: false }
        ]
    },
    {
        question: "Dans quel cas un conducteur de voiture est-il autorisé à traverser un 'site spécial franchissable' (SSF) ?",
        answers: [
            { text: "Pour rouler plus vite que le trafic sur la chaussée.", correct: false },
            { text: "Pour rejoindre une propriété privée située le long de ce site.", correct: true },
            { text: "Pour s'arrêter et déposer un passager.", correct: false },
            { text: "Jamais, c'est strictement interdit aux voitures.", correct: false }
        ]
    },
    // 7 : Piétons
    {
        question: "Laquelle de ces personnes est considérée comme un 'conducteur' et non comme un 'piéton' par le code de la route ?",
        answers: [
            { text: "Une personne en fauteuil roulant", correct: false },
            { text: "Une personne qui pousse une brouette", correct: false },
            { text: "Une personne qui pousse un vélo", correct: false },
            { text: "Une personne qui pousse une moto", correct: true }
        ]
    },
    {
        question: "Quand devez-vous céder le passage à un piéton à un passage pour piétons ?",
        answers: [
            { text: "Uniquement s'il est déjà engagé sur le passage", correct: false },
            { text: "S'il se trouve sur le passage OU s'il a l'intention de l'emprunter", correct: true },
            { text: "Seulement si le piéton vous fait un signe de la main", correct: false },
            { text: "Jamais, le piéton doit attendre que la voie soit libre", correct: false }
        ]
    },
    {
        question: "Une voiture devant vous ralentit à l'approche d'un passage pour piétons. Que vous est-il formellement interdit de faire ?",
        answers: [
            { text: "Ralentir également", correct: false },
            { text: "Dépasser ce véhicule", correct: true },
            { text: "Klaxonner pour avertir le conducteur de repartir", correct: false },
            { text: "Garder une bonne distance de sécurité", correct: false }
        ]
    },
    {
        question: "Quelle est la règle concernant l'arrêt et le stationnement près d'un passage pour piétons ?",
        answers: [
            { text: "Interdit à moins de 20 mètres avant et après.", correct: false },
            { text: "Interdit sur le passage et à moins de 5 mètres avant et après.", correct: false },
            { text: "Interdit sur le passage et à moins de 5 mètres avant le passage.", correct: true },
            { text: "Autorisé tant que vous ne bloquez pas complètement le passage.", correct: false }
        ]
    },
    {
        question: "Un piéton souhaite traverser la route là où il n'y a pas de passage pour piétons. Qui a la priorité ?",
        answers: [
            { text: "Le piéton, à condition d'être prudent.", correct: false },
            { text: "Le véhicule, car le piéton doit céder le passage.", correct: true },
            { text: "La priorité de droite s'applique entre le piéton et la voiture.", correct: false },
            { text: "Celui qui arrive le plus vite sur le point de croisement.", correct: false }
        ]
    },
    {
        question: "Si vous êtes autorisé à conduire dans une zone piétonne, quelle est la règle de vitesse ?",
        answers: [
            { text: "20 km/h maximum.", correct: false },
            { text: "Vous devez rouler à l'allure du pas.", correct: true },
            { text: "30 km/h maximum.", correct: false },
            { text: "La vitesse n'est pas limitée mais il faut être prudent.", correct: false }
        ]
    },
    {
        question: "Un tram s'arrête sur la chaussée pour laisser descendre des passagers et il n'y a pas de refuge. Que devez-vous faire ?",
        answers: [
            { text: "Ralentir et contourner le tram avec une grande prudence.", correct: false },
            { text: "Vous arrêter et permettre aux voyageurs de traverser la chaussée en sécurité.", correct: true },
            { text: "Klaxonner pour avertir les piétons de votre arrivée imminente.", correct: false },
            { text: "Continuer à vitesse modérée sans vous arrêter.", correct: false }
        ]
    },
    // 8 : Conducteurs de véhicules
    {
        question: "Selon le code de la route, laquelle de ces personnes est considérée comme un 'conducteur' ?",
        answers: [
            { text: "Une personne qui pousse son vélo en panne.", correct: false },
            { text: "Une personne qui pousse un caddie de supermarché.", correct: false },
            { text: "Un cavalier qui mène son cheval par la bride.", correct: true },
            { text: "Une personne en fauteuil roulant électrique allant au pas.", correct: false }
        ]
    },
    {
        question: "Vous poussez votre MOTO en panne sur le bord de la route. Quelle affirmation est correcte ?",
        answers: [
            { text: "Vous êtes considéré comme un piéton et devez monter sur le trottoir.", correct: false },
            { text: "Vous êtes considéré comme un conducteur, devez porter un casque et rester sur la chaussée.", correct: true },
            { text: "Vous n'avez pas besoin de permis de conduire car le moteur est éteint.", correct: false },
            { text: "Vous devez enlever votre casque pour mieux entendre la circulation.", correct: false }
        ]
    },
    {
        question: "Quelle est la différence entre le terme 'usager' et 'conducteur' dans le code de la route ?",
        answers: [
            { text: "Il n'y a aucune différence, les deux termes sont interchangeables.", correct: false },
            { text: "'Usager' inclut les conducteurs ET les piétons, alors que 'conducteur' n'inclut PAS les piétons.", correct: true },
            { text: "'Usager' ne concerne que les piétons et les cyclistes.", correct: false },
            { text: "'Conducteur' inclut les piétons qui poussent un véhicule, quel qu'il soit.", correct: false }
        ]
    },
    {
        question: "D'après la définition stricte du code de la route, qui est un 'usager' de la route ?",
        answers: [
            { text: "Une voiture bien garée.", correct: false },
            { text: "Un chien qui traverse la route.", correct: false },
            { text: "Une personne qui attend le bus sur le trottoir.", correct: true },
            { text: "Un vélo appuyé contre un mur.", correct: false }
        ]
    },
    // 9 : MMA et MEC
    {
        question: "Avec un permis de conduire de catégorie B, quelle est la Masse Maximale Autorisée (MMA) du véhicule que vous pouvez conduire ?",
        answers: [
            { text: "2 500 kg", correct: false },
            { text: "3 500 kg", correct: true },
            { text: "4 500 kg", correct: false },
            { text: "Il n'y a pas de limite de poids.", correct: false }
        ]
    },
    {
        question: "Quelle est la différence fondamentale entre la MMA (Masse Maximale Autorisée) et la MEC (Masse En Charge) ?",
        answers: [
            { text: "Il n'y a aucune différence.", correct: false },
            { text: "La MMA est le poids théorique maximal fixé par le constructeur, la MEC est le poids réel du véhicule à un instant T.", correct: true },
            { text: "La MMA inclut les passagers mais pas le chargement, tandis que la MEC inclut les deux.", correct: false },
            { text: "La MEC est toujours supérieure à la MMA.", correct: false }
        ]
    },
    {
        question: "Vous conduisez une voiture et voyez un panneau de limitation de vitesse à 60 km/h avec un panneau additionnel '+3.5 t', et juste en dessous, un panneau de limitation à 90 km/h. Quelle est votre vitesse maximale ?",
        answers: [
            { text: "60 km/h", correct: false },
            { text: "120 km/h", correct: false },
            { text: "90 km/h", correct: true },
            { text: "La moyenne des deux, soit 75 km/h.", correct: false }
        ]
    },
    {
        question: "Vous arrivez devant un pont avec un panneau d'interdiction rond et rouge indiquant '5,5 t'. Votre voiture a une MMA de 2000 kg et une MEC (poids actuel) de 1500 kg. Pouvez-vous passer ?",
        answers: [
            { text: "Non, ce panneau est réservé aux camions.", correct: false },
            { text: "Oui, car ce panneau se réfère à la MEC, et votre poids réel est bien inférieur à 5,5 tonnes.", correct: true },
            { text: "Non, car il faut additionner la MMA et la MEC.", correct: false },
            { text: "Oui, mais seulement si vous êtes seul dans la voiture.", correct: false }
        ]
    },
    {
        question: "Lequel de ces objets n'est PAS obligatoire à bord d'une voiture en Belgique ?",
        answers: [
            { text: "Un triangle de danger", correct: false },
            { text: "Un gilet de sécurité réfléchissant", correct: false },
            { text: "Un disque de stationnement bleu", correct: true },
            { text: "Un extincteur", correct: false }
        ]
    },
    {
        question: "Où doit être rangé le gilet de sécurité réfléchissant dans votre voiture ?",
        answers: [
            { text: "Dans le coffre, avec la roue de secours.", correct: false },
            { text: "Dans l'habitacle (ex: boîte à gants), pour pouvoir le mettre avant de sortir.", correct: true },
            { text: "N'importe où, tant qu'il est dans le véhicule.", correct: false },
            { text: "Sous le siège du passager uniquement.", correct: false }
        ]
    },
    {
        question: "Parmi les documents de bord, lequel peut être présenté sous forme de copie (ou en version numérique sur téléphone) ?",
        answers: [
            { text: "Le certificat d'immatriculation.", correct: false },
            { text: "Le certificat de conformité.", correct: false },
            { text: "Le certificat d'assurance.", correct: true },
            { text: "Le certificat de visite au contrôle technique.", correct: false }
        ]
    },
    {
        question: "Vous avez utilisé votre extincteur très brièvement pour éteindre un début d'incendie. Que devez-vous faire ?",
        answers: [
            { text: "Le secouer et le remettre à sa place.", correct: false },
            { text: "Le faire recharger dès que possible.", correct: false },
            { text: "Le remplacer car il n'est plus conforme.", correct: true },
            { text: "Vérifier la pression, s'il en reste, c'est bon.", correct: false }
        ]
    },
    // 10 : chargement de véhicules
    {
        question: "Quelle est la hauteur maximale autorisée pour un véhicule, chargement compris, avant qu'il ne soit considéré comme un 'transport exceptionnel' ?",
        answers: [
            { text: "3 mètres", correct: false },
            { text: "4 mètres", correct: true },
            { text: "2,55 mètres", correct: false },
            { text: "Il n'y a pas de limite de hauteur.", correct: false }
        ]
    },
    {
        question: "Pour une meilleure stabilité du véhicule, où est-il préférable de placer les objets les plus lourds ?",
        answers: [
            { text: "Sur le toit, dans un coffre de toit.", correct: false },
            { text: "Dans le coffre du véhicule.", correct: true },
            { text: "Sur le siège passager avant.", correct: false },
            { text: "Attachés à l'arrière, sur un porte-vélos.", correct: false }
        ]
    },
    {
        question: "Quelle est la largeur maximale autorisée pour un véhicule avec son chargement ?",
        answers: [
            { text: "2,55 mètres", correct: true },
            { text: "3 mètres", correct: false },
            { text: "2 mètres", correct: false },
            { text: "La largeur de la voiture, rétroviseurs compris.", correct: false }
        ]
    },
    {
        question: "Concernant le chargement à l'avant de votre voiture, quelle est la règle ?",
        answers: [
            { text: "Le chargement peut dépasser de 50 cm maximum.", correct: false },
            { text: "Le chargement ne peut en aucun cas dépasser l'extrémité avant du véhicule.", correct: true },
            { text: "Le chargement peut dépasser de 1 mètre maximum.", correct: false },
            { text: "Le chargement peut dépasser s'il est bien signalé.", correct: false }
        ]
    },
    {
        question: "Votre chargement dépasse de plus d'un mètre à l'arrière de votre véhicule (sans excéder 3 mètres). Qu'avez-vous l'obligation de faire ?",
        answers: [
            { text: "Rouler plus lentement.", correct: false },
            { text: "Activer vos feux de détresse.", correct: false },
            { text: "Accrocher un panneau d'avertissement carré à bandes rouges et blanches.", correct: true },
            { text: "Rien de spécial si c'est en journée.", correct: false }
        ]
    },
    {
        question: "Laquelle de ces personnes n'est PAS dispensée de porter la ceinture de sécurité ?",
        answers: [
            { text: "Un conducteur qui effectue une marche arrière.", correct: false },
            { text: "Une femme enceinte.", correct: true },
            { text: "Un chauffeur de taxi transportant un client.", correct: false },
            { text: "Un facteur qui distribue le courrier de porte en porte.", correct: false }
        ]
    },
    {
        question: "Jusqu'à quelle taille un enfant doit-il obligatoirement être transporté dans un dispositif de retenue adapté (siège auto, rehausseur) ?",
        answers: [
            { text: "Jusqu'à 1m50.", correct: false },
            { text: "Jusqu'à 1m35.", correct: true },
            { text: "Jusqu'à l'âge de 12 ans.", correct: false },
            { text: "Jusqu'à l'âge de 18 ans.", correct: false }
        ]
    },
    {
        question: "Vous souhaitez installer un siège auto pour bébé 'dos à la route' sur le siège passager avant. Que devez-vous impérativement faire ?",
        answers: [
            { text: "Reculer le siège passager au maximum.", correct: false },
            { text: "Désactiver l'airbag frontal de ce siège.", correct: true },
            { text: "Régler la ceinture de sécurité au plus haut.", correct: false },
            { text: "Rien de particulier, c'est autorisé.", correct: false }
        ]
    },
    {
        question: "Votre voiture roule au GPL. Pouvez-vous franchir un panneau interdisant l'accès aux véhicules transportant des marchandises inflammables ou explosives ?",
        answers: [
            { text: "Non, car le GPL est un gaz inflammable.", correct: false },
            { text: "Oui, car le panneau concerne le chargement transporté, et non le carburant du véhicule.", correct: true },
            { text: "Oui, mais uniquement si votre réservoir est à moins de la moitié.", correct: false },
            { text: "Non, sauf si vous avez une autorisation spéciale.", correct: false }
        ]
    },
    // 11 : Les feux d'une voiture
    {
        question: "Parmi ces feux, lesquels ne sont pas obligatoires sur une voiture et ne sont donc pas toujours présents ?",
        answers: [
            { text: "Les feux de croisement", correct: false },
            { text: "Les feux de route", correct: false },
            { text: "Les feux antibrouillard avant", correct: true },
            { text: "Les feux de position", correct: false }
        ]
    },
    {
        question: "Vous roulez en plein jour sous une forte pluie et la visibilité est inférieure à 200 mètres. Quels feux devez-vous allumer ?",
        answers: [
            { text: "Aucun, car il fait jour.", correct: false },
            { text: "Les feux de position uniquement.", correct: false },
            { text: "Les feux de croisement.", correct: true },
            { text: "Les feux de route.", correct: false }
        ]
    },
    {
        question: "Dans quelle situation vous est-il INTERDIT d'utiliser vos feux de route ?",
        answers: [
            { text: "Sur une route de campagne non éclairée et déserte.", correct: false },
            { text: "Lorsque vous suivez un autre véhicule à moins de 50 mètres.", correct: true },
            { text: "En cas de forte pluie.", correct: false },
            { text: "Pour faire un appel de phares.", correct: false }
        ]
    },
    {
        question: "Vous roulez dans un brouillard où la visibilité est de 80 mètres. Quels feux arrière devez-vous OBLIGATOIREMENT allumer ?",
        answers: [
            { text: "Les feux rouges classiques uniquement.", correct: false },
            { text: "Le(s) feu(x) antibrouillard arrière.", correct: true },
            { text: "Aucun, car ils pourraient éblouir.", correct: false },
            { text: "Les quatre feux de direction (warnings).", correct: false }
        ]
    },
    {
        question: "Dans quel cas êtes-vous obligé d'allumer vos feux de position lorsque votre véhicule est stationné la nuit sur la chaussée ?",
        answers: [
            { text: "Uniquement si la rue n'est pas éclairée.", correct: false },
            { text: "Toujours, entre la tombée et le lever du jour.", correct: true },
            { text: "Seulement hors agglomération.", correct: false },
            { text: "Jamais, ce n'est pas obligatoire.", correct: false }
        ]
    },
    {
        question: "Dans quelle situation est-il interdit d'utiliser les quatre feux indicateurs de direction (warnings) ?",
        answers: [
            { text: "Pour signaler une voiture en panne.", correct: false },
            { text: "Pour remercier un conducteur qui vous a laissé passer.", correct: true },
            { text: "Pour signaler un risque d'accident imminent (ex: un embouteillage soudain).", correct: false },
            { text: "Lorsqu'un bus scolaire embarque ou débarque des enfants.", correct: false }
        ]
    },
    {
        question: "Vous approchez d'un bus scolaire à l'arrêt dont les quatre feux clignotent. Comment devez-vous réagir ?",
        answers: [
            { text: "Continuer à vitesse normale.", correct: false },
            { text: "Klaxonner pour signaler votre présence.", correct: false },
            { text: "Réduire fortement votre vitesse et vous arrêter si nécessaire.", correct: true },
            { text: "Vous êtes obligé de vous arrêter et d'attendre que le bus reparte.", correct: false }
        ]
    },
    {
        question: "Vous êtes en voiture et circulez hors agglomération. Dans quelle situation pouvez-vous utiliser votre klaxon ?",
        answers: [
            { text: "Pour dire bonjour à un ami sur le trottoir.", correct: false },
            { text: "Pour avertir le conducteur que vous vous apprêtez à le dépasser.", correct: true },
            { text: "Pour signaler que le feu est passé au vert.", correct: false },
            { text: "Pour vous plaindre d'un conducteur lent.", correct: false }
        ]
    },
    {
        question: "La nuit, sur une route de campagne, vous voulez signaler votre présence à un autre conducteur sans l'éblouir. Comment devez-vous faire ?",
        answers: [
            { text: "En utilisant le klaxon.", correct: false },
            { text: "En allumant brièvement les feux antibrouillard.", correct: false },
            { text: "En faisant un appel de phares (usage bref et alterné des feux de route et de croisement).", correct: true },
            { text: "En allumant les quatre feux de direction.", correct: false }
        ]
    },
    // 12 : Vitesse Max
    {
        question: "Vous circulez hors agglomération sur une route à 2x2 bandes dont les sens sont séparés par une berme centrale. Quelle est la vitesse maximale autorisée ?",
        answers: [
            { text: "90 km/h", correct: false },
            { text: "120 km/h", correct: true },
            { text: "70 km/h", correct: false },
            { text: "100 km/h", correct: false }
        ]
    },
    {
        question: "En Région wallonne, vous circulez hors agglomération sur une route à 2x2 bandes séparées par un simple marquage routier. Quelle est votre vitesse maximale ?",
        answers: [
            { text: "120 km/h", correct: false },
            { text: "70 km/h", correct: false },
            { text: "90 km/h", correct: true },
            { text: "50 km/h", correct: false }
        ]
    },
    {
        question: "Quelle est la vitesse maximale autorisée dans une 'zone de rencontre' ?",
        answers: [
            { text: "L'allure du pas", correct: false },
            { text: "20 km/h", correct: true },
            { text: "30 km/h", correct: false },
            { text: "50 km/h", correct: false }
        ]
    },
    {
        question: "Si vous êtes autorisé à circuler dans une 'rue scolaire' pendant ses heures d'activité, quelle est la règle de vitesse ?",
        answers: [
            { text: "20 km/h", correct: false },
            { text: "30 km/h", correct: false },
            { text: "L'allure du pas", correct: true },
            { text: "50 km/h", correct: false }
        ]
    },
    {
        question: "Conduire beaucoup trop lentement sans raison valable est-il considéré comme une infraction ?",
        answers: [
            { text: "Non, seule la vitesse excessive est sanctionnée.", correct: false },
            { text: "Oui, c'est une infraction car cela peut gêner ou être dangereux.", correct: true },
            { text: "C'est seulement une incorrection, pas une infraction.", correct: false },
            { text: "C'est autorisé si vous restez sur la bande de droite.", correct: false }
        ]
    },
    {
        question: "Dans une agglomération où la limite est de 50 km/h, à partir de quel excès de vitesse risquez-vous un 'retrait immédiat' de votre permis ?",
        answers: [
            { text: "Un dépassement de plus de 10 km/h (rouler à plus de 60 km/h)", correct: false },
            { text: "Un dépassement de plus de 20 km/h (rouler à plus de 70 km/h)", correct: true },
            { text: "Un dépassement de plus de 30 km/h (rouler à plus de 80 km/h)", correct: false },
            { text: "Un dépassement de plus de 40 km/h (rouler à plus de 90 km/h)", correct: false }
        ]
    },
    {
        question: "Sur une autoroute limitée à 120 km/h, à partir de quel excès de vitesse risquez-vous une 'déchéance du droit de conduire' prononcée par un juge ?",
        answers: [
            { text: "Un dépassement de plus de 20 km/h (rouler à plus de 140 km/h)", correct: false },
            { text: "Un dépassement de plus de 30 km/h (rouler à plus de 150 km/h)", correct: false },
            { text: "Un dépassement de plus de 40 km/h (rouler à plus de 160 km/h)", correct: true },
            { text: "La déchéance n'est jamais prononcée pour un seul excès de vitesse.", correct: false }
        ]
    },
    {
        question: "Suite à un grand excès de vitesse, la décision d'un 'retrait immédiat' du permis de conduire est prise par...",
        answers: [
            { text: "...le policier qui constate l'infraction.", correct: false },
            { text: "...le Procureur du Roi.", correct: true },
            { text: "...le juge du tribunal de police.", correct: false },
            { text: "...le Ministre de la Mobilité.", correct: false }
        ]
    },
    // 13 : distance d'arrêt
    {
        question: "Vous roulez à 120 km/h sur une autoroute par temps sec. Selon la 'règle des deux secondes', quelle distance de sécurité devriez-vous approximativement laisser ?",
        answers: [
            { text: "30 mètres", correct: false },
            { text: "60 mètres", correct: true },
            { text: "90 mètres", correct: false },
            { text: "120 mètres", correct: false }
        ]
    },
    {
        question: "Si vous roulez à 120 km/h sur sol MOUILLÉ, la distance de sécurité recommandée passe de 2 secondes à 3 secondes. Quelle est cette distance en mètres ?",
        answers: [
            { text: "60 mètres", correct: false },
            { text: "120 mètres", correct: false },
            { text: "90 mètres", correct: true },
            { text: "75 mètres", correct: false }
        ]
    },
    {
        question: "Qu'est-ce que la 'distance de réaction' ?",
        answers: [
            { text: "La distance parcourue entre le moment où vous freinez et l'arrêt complet.", correct: false },
            { text: "La distance parcourue entre le moment où vous voyez un danger et le moment où vous commencez à freiner.", correct: true },
            { text: "La distance totale nécessaire pour s'arrêter.", correct: false },
            { text: "Le temps nécessaire pour que le cerveau réagisse.", correct: false }
        ]
    },
    {
        question: "Lequel de ces facteurs n'influence PAS directement le TEMPS de réaction (qui est d'environ 1 seconde) ?",
        answers: [
            { text: "La consommation d'alcool.", correct: false },
            { text: "La fatigue.", correct: false },
            { text: "La vitesse du véhicule.", correct: true },
            { text: "La prise de médicaments.", correct: false }
        ]
    },
    {
        question: "De quoi est composée la 'distance d'arrêt' totale ?",
        answers: [
            { text: "Uniquement de la distance de freinage.", correct: false },
            { text: "De la distance de réaction + la distance de freinage.", correct: true },
            { text: "Uniquement de la distance de réaction.", correct: false },
            { text: "De la distance de sécurité.", correct: false }
        ]
    },
    {
        question: "Quel est le principal avantage du système ABS (Anti-Blocking System) lors d'un freinage d'urgence ?",
        answers: [
            { text: "Il réduit toujours la distance de freinage, surtout sur sol mouillé.", correct: false },
            { text: "Il permet de garder le contrôle de la direction du véhicule.", correct: true },
            { text: "Il empêche les pneus de s'user.", correct: false },
            { text: "Il alerte automatiquement les secours.", correct: false }
        ]
    },
    {
        question: "Quelle est la profondeur minimale légale pour les rainures d'un pneu de voiture ?",
        answers: [
            { text: "2 mm", correct: false },
            { text: "1,6 mm", correct: true },
            { text: "3 mm", correct: false },
            { text: "Il n'y a pas de minimum légal.", correct: false }
        ]
    },
    {
        question: "Vous vous apprêtez à faire un long trajet sur autoroute avec la voiture lourdement chargée pour les vacances. Que devez-vous faire concernant la pression des pneus ?",
        answers: [
            { text: "La diminuer légèrement pour plus de confort.", correct: false },
            { text: "L'augmenter légèrement par rapport à la pression habituelle.", correct: true },
            { text: "Ne rien changer.", correct: false },
            { text: "La vérifier uniquement à la fin du trajet.", correct: false }
        ]
    },
    {
        question: "Lors d'un long trajet, quelle est la recommandation pour éviter la fatigue et maintenir de bons réflexes ?",
        answers: [
            { text: "Boire beaucoup de café et de boissons énergisantes.", correct: false },
            { text: "Faire une pause d'au moins 15 minutes toutes les deux heures environ.", correct: true },
            { text: "Rouler plus vite pour que le trajet dure moins longtemps.", correct: false },
            { text: "S'arrêter une seule fois, mais pendant une heure.", correct: false }
        ]
    },
    // 14 : Le croisement
    {
        question: "Pour croiser un autre véhicule sur une route étroite, quelle manœuvre vous est INTERDITE ?",
        answers: [
            { text: "Emprunter l'accotement de plain-pied si personne ne s'y trouve.", correct: false },
            { text: "Serrer le plus possible à droite sur votre bande de circulation.", correct: false },
            { text: "Emprunter la piste cyclable située à votre droite.", correct: true },
            { text: "Ralentir pour faciliter le passage.", correct: false }
        ]
    },
    {
        question: "Dans quel cas exceptionnel êtes-vous autorisé à croiser un tram par la gauche ?",
        answers: [
            { text: "Jamais, le croisement d'un tram se fait toujours par la droite.", correct: false },
            { text: "Si le tram roule très lentement et que vous êtes pressé.", correct: false },
            { text: "Si le passage à droite est impossible à cause d'un obstacle et que la voie est libre.", correct: true },
            { text: "Si vous comptez tourner à gauche juste après le tram.", correct: false }
        ]
    },
    {
        question: "Vous arrivez à un carrefour pour tourner à gauche, en même temps qu'un véhicule venant d'en face. Il n'y a pas de flèches au sol. Comment le croisement doit-il s'effectuer ?",
        answers: [
            { text: "Vous devez passer l'un derrière l'autre.", correct: false },
            { text: "Vous devez passer l'un devant l'autre (croisement par la droite).", correct: true },
            { text: "Le véhicule le plus lourd a la priorité.", correct: false },
            { text: "Vous devez appliquer la priorité de droite.", correct: false }
        ]
    },
    {
        question: "Vous approchez d'un passage étroit et vous voyez un panneau ROND avec une flèche rouge pointant vers vous et une flèche noire pour le sens inverse. Que devez-vous faire ?",
        answers: [
            { text: "Passer en premier, car vous avez la priorité.", correct: false },
            { text: "Céder le passage aux conducteurs venant en sens inverse.", correct: true },
            { text: "Klaxonner pour annoncer votre arrivée.", correct: false },
            { text: "Alterner le passage, le premier arrivé passe en premier.", correct: false }
        ]
    },
    {
        question: "Vous arrivez à un rétrécissement de la route sans aucune signalisation de priorité. Une voiture est mal garée de VOTRE côté, forçant le passage à un seul véhicule. Qui doit céder le passage ?",
        answers: [
            { text: "Le véhicule venant en sens inverse.", correct: false },
            { text: "Vous, car l'obstacle se trouve de votre côté.", correct: true },
            { text: "Le véhicule le plus rapide passe en premier.", correct: false },
            { text: "Le premier véhicule arrivé au rétrécissement a la priorité.", correct: false }
        ]
    },
    {
        question: "Dans une rue à sens unique, où est-il permis de stationner ?",
        answers: [
            { text: "Uniquement du côté droit de la chaussée.", correct: false },
            { text: "Du côté droit ou du côté gauche, à condition de laisser au moins 3 mètres de passage libre.", correct: true },
            { text: "Uniquement du côté gauche pour ne pas gêner.", correct: false },
            { text: "Le stationnement y est totalement interdit pour fluidifier le trafic.", correct: false }
        ]
    },
    {
        question: "Quelle est la différence entre le panneau de signalisation carré bleu avec une flèche blanche et le panneau rond bleu avec une flèche blanche ?",
        answers: [
            { text: "Il n'y a aucune différence, ils signifient la même chose.", correct: false },
            { text: "Le panneau carré indique une rue à sens unique, le panneau rond vous oblige à suivre une direction.", correct: true },
            { text: "Le panneau carré est une indication, le panneau rond est une interdiction.", correct: false },
            { text: "Le panneau carré concerne les voitures et le panneau rond les vélos.", correct: false }
        ]
    },
    // 15 : dépassement par la gauche
    {
        question: "Quelle est la différence légale entre 'dépasser' et 'contourner' un véhicule ?",
        answers: [
            { text: "Il n'y a aucune différence.", correct: false },
            { text: "On 'dépasse' un véhicule en mouvement, on 'contourne' un véhicule à l'arrêt ou stationné.", correct: true },
            { text: "Le 'dépassement' se fait par la gauche, le 'contournement' par la droite.", correct: false },
            { text: "'Dépasser' concerne les voitures, 'contourner' concerne les obstacles.", correct: false }
        ]
    },
    {
        question: "Avant de commencer un dépassement, quelle est la première chose à vérifier, avant même de regarder dans vos rétroviseurs ?",
        answers: [
            { text: "Si un véhicule derrière vous ne vous dépasse pas déjà.", correct: false },
            { text: "Si vous avez la place de vous rabattre.", correct: false },
            { text: "Si le véhicule que vous voulez dépasser roule en dessous de la vitesse maximale autorisée.", correct: true },
            { text: "Si la ligne est discontinue.", correct: false }
        ]
    },
    {
        question: "Vous dépassez un cycliste dans une agglomération. Quelle distance latérale minimale devez-vous laisser ?",
        answers: [
            { text: "1,5 mètre", correct: false },
            { text: "1 mètre", correct: true },
            { text: "La largeur d'une portière.", correct: false },
            { text: "Le code de la route ne précise pas de distance.", correct: false }
        ]
    },
    {
        question: "Dans quelle situation unique avez-vous l'obligation de dépasser un autre véhicule par la droite ?",
        answers: [
            { text: "Dans un embouteillage, si votre file roule plus vite.", correct: false },
            { text: "Si le conducteur devant vous a mis son clignotant gauche et s'est déporté pour tourner.", correct: true },
            { text: "Sur une autoroute à trois bandes, si la bande de gauche est occupée.", correct: false },
            { text: "Jamais, le dépassement par la droite est toujours interdit.", correct: false }
        ]
    },
    {
        question: "Par quel côté devez-vous, en règle générale, dépasser un tram ?",
        answers: [
            { text: "Toujours par la gauche.", correct: false },
            { text: "Par la droite.", correct: true },
            { text: "Par le côté où il y a le plus de place.", correct: false },
            { text: "Il est interdit de dépasser un tram en mouvement.", correct: false }
        ]
    },
    {
        question: "Dans un trafic dense, votre file de droite roule légèrement plus vite que la file de gauche. Est-ce considéré comme un dépassement par la droite ?",
        answers: [
            { text: "Oui, et c'est une infraction grave.", correct: false },
            { text: "Non, ce n'est pas considéré légalement comme un dépassement.", correct: true },
            { text: "Oui, mais c'est toléré.", correct: false },
            { text: "Non, mais vous devez klaxonner pour avertir.", correct: false }
        ]
    },
    {
        question: "En agglomération, sur une chaussée à sens unique avec plusieurs bandes, comment devez-vous choisir votre bande de circulation ?",
        answers: [
            { text: "Vous devez toujours rester sur la bande de droite.", correct: false },
            { text: "Vous pouvez choisir la bande qui convient le mieux à votre destination.", correct: true },
            { text: "Vous devez rester sur la bande du milieu.", correct: false },
            { text: "Vous devez rouler à gauche si vous allez plus vite que les autres.", correct: false }
        ]
    },
    {
        question: "Un motocycliste remonte les files dans un embouteillage où les voitures roulent à 20 km/h. Quelle est la vitesse maximale à laquelle le motard peut rouler ?",
        answers: [
            { text: "50 km/h", correct: false },
            { text: "40 km/h", correct: true },
            { text: "30 km/h", correct: false },
            { text: "20 km/h de plus que sa propre vitesse, donc 40 km/h.", correct: false }
        ]
    },
    // 16 : dépassement interdit
    {
        question: "Vous roulez sur une route avec une ligne blanche continue au milieu. Pouvez-vous la franchir pour tourner à gauche et entrer dans votre allée privée ?",
        answers: [
            { text: "Oui, car ce n'est pas un dépassement.", correct: false },
            { text: "Non, il est interdit de franchir une ligne continue pour quelque raison que ce soit.", correct: true },
            { text: "Oui, mais seulement si personne n'arrive en face.", correct: false },
            { text: "Oui, car c'est pour accéder à une propriété privée.", correct: false }
        ]
    },
    {
        question: "Vous approchez d'un dispositif surélevé (dos d'âne) annoncé par un panneau de danger. Quelle est la vitesse maximale à laquelle vous pouvez le franchir ?",
        answers: [
            { text: "50 km/h", correct: false },
            { text: "20 km/h", correct: false },
            { text: "30 km/h", correct: true },
            { text: "L'allure du pas", correct: false }
        ]
    },
    {
        question: "Vous voyez le panneau d'interdiction de dépasser (une voiture rouge à côté d'une voiture noire). Lequel de ces véhicules pouvez-vous encore dépasser par la gauche ?",
        answers: [
            { text: "Une autre voiture.", correct: false },
            { text: "Une camionnette.", correct: false },
            { text: "Une motocyclette.", correct: true },
            { text: "Un véhicule attelé.", correct: false }
        ]
    },
    {
        question: "À l'approche d'un passage à niveau SANS barrières ni feux clignotants, vous est-il autorisé de dépasser une voiture ?",
        answers: [
            { text: "Oui, si la visibilité est bonne et que vous êtes rapide.", correct: false },
            { text: "Non, c'est interdit.", correct: true },
            { text: "Oui, mais uniquement si vous ne dépassez pas la limite de vitesse.", correct: false },
            { text: "Oui, vous pouvez dépasser n'importe quel véhicule à moteur.", correct: false }
        ]
    },
    {
        question: "Vous approchez d'un carrefour où la priorité de droite est d'application. Lequel de ces usagers pouvez-vous y dépasser par la gauche ?",
        answers: [
            { text: "Une voiture.", correct: false },
            { text: "Une moto.", correct: false },
            { text: "Un cycliste.", correct: true },
            { text: "Personne, tout dépassement y est interdit.", correct: false }
        ]
    },
    {
        question: "Il est interdit de dépasser au sommet d'une côte sans visibilité. Quelle est l'exception à cette règle ?",
        answers: [
            { text: "Si vous klaxonnez avant de commencer le dépassement.", correct: false },
            { text: "S'il n'y a pas de ligne blanche continue au sol.", correct: false },
            { text: "S'il y a plusieurs bandes dans votre sens et que vous restez sur votre moitié de chaussée.", correct: true },
            { text: "Il n'y a absolument aucune exception.", correct: false }
        ]
    },
    {
        question: "Un bus s'arrête juste avant un passage pour piétons, masquant votre visibilité. Que devez-vous faire ?",
        answers: [
            { text: "Le dépasser très prudemment par la gauche.", correct: false },
            { text: "Vous arrêter derrière le bus et attendre qu'il reparte.", correct: true },
            { text: "Le dépasser par la droite en utilisant l'accotement.", correct: false },
            { text: "Klaxonner pour que les piétons éventuels s'écartent.", correct: false }
        ]
    },
    {
        question: "Sur une route à double sens de circulation, dans quelle situation le 'triplage' est-il autorisé ?",
        answers: [
            { text: "Jamais, c'est toujours interdit.", correct: false },
            { text: "Quand vous dépassez une voiture qui est elle-même en train de dépasser une autre voiture.", correct: false },
            { text: "Quand vous dépassez une voiture qui est elle-même en train de dépasser un cycliste.", correct: true },
            { text: "Uniquement si la route est très large.", correct: false }
        ]
    },
    // 17 : Personnes qualifiées
    {
        question: "Un agent de police lève un bras verticalement. Que signifie cette injonction ?",
        answers: [
            { text: "Accélérer pour dégager le carrefour.", correct: false },
            { text: "Tous les usagers doivent s'arrêter.", correct: true },
            { text: "Seuls les usagers venant de face doivent s'arrêter.", correct: false },
            { text: "Ralentir.", correct: false }
        ]
    },
    {
        question: "Un agent se tient au milieu d'un carrefour, le bras tendu horizontalement vers votre gauche. Vous arrivez face à son dos. Que devez-vous faire ?",
        answers: [
            { text: "Passer, car la voie est libre de votre côté.", correct: false },
            { text: "Vous arrêter.", correct: true },
            { text: "Tourner obligatoirement à droite.", correct: false },
            { text: "Klaxonner pour signaler votre présence.", correct: false }
        ]
    },
    {
        question: "Un agent de police utilise son sifflet. Que cela signifie-t-il ?",
        answers: [
            { text: "Un coup de sifflet bref signifie 'arrêtez-vous'.", correct: false },
            { text: "Le sifflet n'est pas une injonction, il sert uniquement à attirer votre attention.", correct: true },
            { text: "Un coup de sifflet long signifie 'dégagez la voie'.", correct: false },
            { text: "Cela remplace les feux de signalisation.", correct: false }
        ]
    },
    {
        question: "Une ambulance approche derrière vous avec son feu bleu clignotant MAIS sans sa sirène activée. Comment devez-vous réagir ?",
        answers: [
            { text: "Vous devez immédiatement vous ranger et vous arrêter.", correct: false },
            { text: "Vous pouvez continuer à rouler normalement, sans lui céder le passage.", correct: true },
            { text: "Vous devez accélérer pour vous éloigner.", correct: false },
            { text: "Vous devez lui céder le passage.", correct: false }
        ]
    },
    {
        question: "Dans la hiérarchie des règles de circulation, qu'est-ce qui a le plus d'autorité ?",
        answers: [
            { text: "Les panneaux de signalisation.", correct: false },
            { text: "Les injonctions d'un agent qualifié.", correct: true },
            { text: "Les feux lumineux de circulation.", correct: false },
            { text: "Les règles générales de priorité de droite.", correct: false }
        ]
    },
    {
        question: "Vous arrivez à un carrefour. Le feu est vert, mais un agent de police vous fait signe de vous arrêter. Que faites-vous ?",
        answers: [
            { text: "Vous passez, car le feu est vert et a la priorité.", correct: false },
            { text: "Vous obéissez à l'agent et vous vous arrêtez.", correct: true },
            { text: "Vous ralentissez mais vous passez quand même.", correct: false },
            { text: "Vous appliquez la priorité de droite.", correct: false }
        ]
    },
    {
        question: "Un agent de police effectue un mouvement rotatif avec son bras. Quelle injonction vous donne-t-il ?",
        answers: [
            { text: "De ralentir.", correct: false },
            { text: "D'accélérer.", correct: true },
            { text: "De faire demi-tour.", correct: false },
            { text: "De vous arrêter.", correct: false }
        ]
    },
    {
        question: "Qui, parmi ces personnes, n'est PAS un 'agent qualifié' pouvant régler la circulation et verbaliser ?",
        answers: [
            { text: "Un agent de la police fédérale.", correct: false },
            { text: "Un capitaine de route lors d'une course cycliste.", correct: true },
            { text: "Un agent de la police locale.", correct: false },
            { text: "Un pompier intervenant sur un incendie.", correct: false }
        ]
    },
    // 18 : Signaux Lumineux
    {
        question: "Vous arrivez à un carrefour et le seul feu de signalisation qui concerne votre direction est placé à votre gauche. Le feu est rouge. Que devez-vous faire ?",
        answers: [
            { text: "Vous arrêter, car le feu est rouge.", correct: false },
            { text: "Ne pas en tenir compte et respecter les autres signaux (ex: un 'cédez le passage') ou règles de priorité.", correct: true },
            { text: "Ralentir et passer avec une extrême prudence.", correct: false },
            { text: "Attendre qu'il passe au vert avant de vous engager.", correct: false }
        ]
    },
    {
        question: "Votre feu est vert, mais le carrefour devant vous est complètement bloqué par la circulation. Que faites-vous ?",
        answers: [
            { text: "Vous vous engagez lentement dans le carrefour en espérant que ça se débloque.", correct: false },
            { text: "Vous attendez avant la ligne d'arrêt que le carrefour se dégage, même si le feu est vert.", correct: true },
            { text: "Vous vous engagez car le feu vert vous donne la priorité absolue.", correct: false },
            { text: "Vous klaxonnez pour inciter les autres à avancer.", correct: false }
        ]
    },
    {
        question: "À un carrefour, le feu de circulation est vert. Juste en dessous se trouve un panneau STOP. Comment devez-vous réagir ?",
        answers: [
            { text: "Vous devez marquer l'arrêt à cause du panneau STOP, puis passer.", correct: false },
            { text: "Vous passez sans marquer l'arrêt, car le feu vert prime sur le panneau STOP.", correct: true },
            { text: "Vous devez ralentir et céder le passage par précaution.", correct: false },
            { text: "Vous attendez que le feu passe à l'orange pour vous décider.", correct: false }
        ]
    },
    {
        question: "Le feu de signalisation au centre d'un carrefour clignote en jaune-orange. Il n'y a aucun autre panneau de priorité. Comment traversez-vous ?",
        answers: [
            { text: "Vous avez la priorité sur tout le monde.", correct: false },
            { text: "Vous devez vous arrêter complètement avant de passer.", correct: false },
            { text: "Vous pouvez passer avec prudence en appliquant la règle de la priorité de droite.", correct: true },
            { text: "Vous devez attendre que le feu arrête de clignoter.", correct: false }
        ]
    },
    {
        question: "Le feu principal est rouge, mais une flèche verte additionnelle pointant vers la droite est allumée. Que pouvez-vous faire ?",
        answers: [
            { text: "Attendre que le feu principal passe au vert.", correct: false },
            { text: "Tourner à droite, mais en cédant le passage à tous les autres usagers.", correct: true },
            { text: "Tourner à droite en ayant la priorité absolue.", correct: false },
            { text: "La flèche verte annule le feu rouge, vous pouvez aller dans n'importe quelle direction.", correct: false }
        ]
    },
    {
        question: "Vous roulez sur une autoroute et le panneau lumineux au-dessus de votre bande de circulation affiche une flèche jaune-orange oblique. Que devez-vous faire ?",
        answers: [
            { text: "Continuer sur la même bande, la flèche indique une sortie prochaine.", correct: false },
            { text: "Vous arrêter immédiatement sur votre bande.", correct: false },
            { text: "Quitter cette bande de circulation dès que possible en toute sécurité.", correct: true },
            { text: "Accélérer pour passer avant que la croix rouge n'apparaisse.", correct: false }
        ]
    },
    {
        question: "À un passage à niveau, que signifie un seul feu blanc (lunaire) qui clignote ?",
        answers: [
            { text: "Un train approche, arrêtez-vous immédiatement.", correct: false },
            { text: "Vous êtes autorisé à franchir le passage à niveau.", correct: true },
            { text: "Le système est en panne, vous devez traverser avec une extrême prudence.", correct: false },
            { text: "Vous devez vous arrêter et attendre l'arrivée du train.", correct: false }
        ]
    },
    {
        question: "Si vous êtes autorisé à circuler sur un site spécial franchissable (voies de tram/bus), que signifie un feu spécial affichant une barre horizontale blanche ?",
        answers: [
            { text: "Autorisation de passer.", correct: false },
            { text: "Arrêt obligatoire (équivalent d'un feu rouge).", correct: true },
            { text: "Préparez-vous à vous arrêter (équivalent d'un feu orange).", correct: false },
            { text: "Autorisation d'aller tout droit uniquement.", correct: false }
        ]
    },
    // 19 : Les panneaux
    {
        question: "Vous circulez sur une route signalée par un panneau carré jaune/orangé (voie prioritaire). Vous est-il permis de dépasser une autre voiture dans un carrefour ?",
        answers: [
            { text: "Non, le dépassement est toujours interdit dans un carrefour.", correct: false },
            { text: "Oui, vous pouvez dépasser par la gauche si la manœuvre peut se faire en toute sécurité.", correct: true },
            { text: "Oui, mais uniquement par la droite.", correct: false },
            { text: "Non, sauf s'il s'agit d'un véhicule à deux roues.", correct: false }
        ]
    },
    {
        question: "Un panneau additionnel bleu sous un signal de priorité montre un tracé de route avec une ligne large qui tourne à gauche et une ligne fine qui va tout droit. Qu'est-ce que cela signifie ?",
        answers: [
            { text: "Que vous êtes obligé de tourner à gauche.", correct: false },
            { text: "Que la voie prioritaire continue en tournant à gauche.", correct: true },
            { text: "Que la voie de gauche est réservée aux poids lourds.", correct: false },
            { text: "Que la route est à sens unique vers la gauche.", correct: false }
        ]
    },
    {
        question: "Vous arrivez à un carrefour signalé par un triangle sur la pointe (cédez le passage). Aucun véhicule n'est visible sur la route que vous allez croiser. Devez-vous marquer l'arrêt ?",
        answers: [
            { text: "Oui, l'arrêt est toujours obligatoire.", correct: false },
            { text: "Non, si personne n'arrive, vous pouvez vous engager sans vous arrêter.", correct: true },
            { text: "Oui, mais seulement la nuit.", correct: false },
            { text: "Non, mais vous devez klaxonner avant de passer.", correct: false }
        ]
    },
    {
        question: "Quelle est la différence principale de comportement entre un signal 'cédez le passage' (triangle) et un signal 'STOP' ?",
        answers: [
            { text: "Il n'y a aucune différence, les deux obligent à céder le passage.", correct: false },
            { text: "Au signal STOP, l'arrêt est obligatoire même si la voie est libre, ce qui n'est pas le cas au 'cédez le passage'.", correct: true },
            { text: "Le STOP ne s'applique qu'aux voitures, le triangle à tous les véhicules.", correct: false },
            { text: "Au 'cédez le passage', vous devez vous arrêter 5 mètres avant la ligne.", correct: false }
        ]
    },
    {
        question: "En arrivant à un rond-point, à qui devez-vous céder le passage ?",
        answers: [
            { text: "À personne, c'est la priorité de droite qui s'applique.", correct: false },
            { text: "Aux conducteurs déjà engagés dans le rond-point venant de votre gauche.", correct: true },
            { text: "Uniquement aux véhicules qui sortent du rond-point.", correct: false },
            { text: "Aux véhicules qui arrivent sur votre droite.", correct: false }
        ]
    },
    {
        question: "Quand devez-vous OBLIGATOIREMENT utiliser votre clignotant dans un rond-point ?",
        answers: [
            { text: "En entrant dans le rond-point.", correct: false },
            { text: "En quittant le rond-point.", correct: true },
            { text: "Jamais, ce n'est pas obligatoire.", correct: false },
            { text: "En entrant ET en quittant le rond-point.", correct: false }
        ]
    },
    {
        question: "Vous quittez un rond-point et traversez une piste cyclable qui en fait le tour. Qui a la priorité ?",
        answers: [
            { text: "Vous, car vous quittez le rond-point.", correct: false },
            { text: "Le cycliste ou le piéton qui se trouve sur la piste cyclable ou le passage.", correct: true },
            { text: "Celui qui arrive le plus vite.", correct: false },
            { text: "La priorité de droite s'applique.", correct: false }
        ]
    },
    {
        question: "Vous circulez sur une place circulaire où il n'y a NI panneau de rond-point (flèches bleues), NI panneau 'cédez le passage' ou 'STOP' aux entrées. Quelle règle de priorité s'applique ?",
        answers: [
            { text: "Vous devez céder le passage à ceux qui sont déjà sur la place.", correct: false },
            { text: "La priorité de droite s'applique à chaque intersection.", correct: true },
            { text: "Les véhicules qui entrent ont la priorité.", correct: false },
            { text: "Le premier arrivé a la priorité.", correct: false }
        ]
    },
    // 20 : Priorité de droite
    {
        question: "Vous arrivez à un carrefour sans aucune signalisation. Une voiture arrive de votre droite, ralentit fortement et s'arrête presque. Que faites-vous ?",
        answers: [
            { text: "Vous passez, car en s'arrêtant, il vous cède le passage.", correct: false },
            { text: "Vous lui cédez le passage, car il conserve sa priorité même s'il ralentit ou s'arrête.", correct: true },
            { text: "Le premier arrivé au carrefour passe en premier.", correct: false },
            { text: "Vous klaxonnez pour lui signaler de passer.", correct: false }
        ]
    },
    {
        question: "Est-il permis de dépasser une autre voiture par la gauche dans un carrefour où la priorité de droite est d'application ?",
        answers: [
            { text: "Oui, si la visibilité est parfaite.", correct: false },
            { text: "Non, c'est interdit.", correct: true },
            { text: "Oui, mais uniquement si vous ne dépassez pas la limite de vitesse.", correct: false },
            { text: "Oui, sauf si un véhicule arrive de la droite.", correct: false }
        ]
    },
    {
        question: "À un carrefour sans signalisation, un tram arrive de votre gauche et une voiture de votre droite. Dans quel ordre les véhicules passent-ils ?",
        answers: [
            { text: "1. La voiture de droite, 2. Vous, 3. Le tram.", correct: false },
            { text: "1. Le tram, 2. La voiture de droite, 3. Vous.", correct: true },
            { text: "1. Vous, 2. Le tram, 3. La voiture de droite.", correct: false },
            { text: "1. Le tram, 2. Vous, 3. La voiture de droite.", correct: false }
        ]
    },
    {
        question: "Vous circulez sur une route asphaltée. Un véhicule débouche d'un chemin de terre sur votre droite. Qui a la priorité ?",
        answers: [
            { text: "Le véhicule venant du chemin de terre, car il vient de droite.", correct: false },
            { text: "Vous, car un conducteur qui quitte un chemin de terre doit céder le passage.", correct: true },
            { text: "Le premier véhicule qui s'engage dans le carrefour.", correct: false },
            { text: "Le véhicule le plus lent doit céder le passage.", correct: false }
        ]
    },
    {
        question: "Vous quittez une place de stationnement. Une voiture arrive de votre gauche. Qui doit céder le passage ?",
        answers: [
            { text: "La voiture venant de gauche, car vous êtes à sa droite.", correct: false },
            { text: "Vous, car quitter un stationnement est une manœuvre qui vous fait perdre toute priorité.", correct: true },
            { text: "Celui qui roule le moins vite a la priorité.", correct: false },
            { text: "Vous devez vous arranger par des gestes, il n'y a pas de règle fixe.", correct: false }
        ]
    },
    {
        question: "En vous engageant sur un ROND-POINT signalisé comme tel, quelle règle de priorité devez-vous appliquer ?",
        answers: [
            { text: "La priorité de droite s'applique aux véhicules venant des autres entrées.", correct: false },
            { text: "Vous devez céder le passage aux conducteurs déjà présents dans l'anneau.", correct: true },
            { text: "Vous avez la priorité sur les véhicules déjà dans l'anneau.", correct: false },
            { text: "Le premier arrivé au rond-point est le premier à passer.", correct: false }
        ]
    },
    {
        question: "Vous arrivez à un carrefour et devez traverser une piste cyclable avant d'atteindre la chaussée. Un cycliste est sur la piste et une voiture arrive de votre droite sur la chaussée. Quel est l'ordre de passage ?",
        answers: [
            { text: "D'abord vous, puis la voiture, puis le cycliste.", correct: false },
            { text: "D'abord la voiture de droite, puis vous, puis le cycliste.", correct: false },
            { text: "D'abord le cycliste, puis la voiture de droite, et enfin vous.", correct: true },
            { text: "D'abord vous, car le cycliste doit s'arrêter avant un carrefour.", correct: false }
        ]
    },
    // 21 : priorité tourner
    {
        question: "Vous souhaitez tourner à gauche dans un carrefour. Un véhicule arrive en sens inverse et continue tout droit. Qui a la priorité ?",
        answers: [
            { text: "Vous, car vous êtes déjà engagé.", correct: false },
            { text: "Le véhicule venant en sens inverse, car vous devez lui céder le passage en tournant à gauche.", correct: true },
            { text: "La priorité de droite s'applique.", correct: false },
            { text: "Le premier arrivé au carrefour a la priorité.", correct: false }
        ]
    },
    {
        question: "Vous tournez à droite dans une nouvelle rue. Un piéton a commencé à traverser cette rue. Que devez-vous faire ?",
        answers: [
            { text: "Passer avant le piéton, car vous êtes un véhicule.", correct: false },
            { text: "Céder le passage au piéton, même s'il n'y a pas de passage pour piétons.", correct: true },
            { text: "Klaxonner pour avertir le piéton de votre arrivée.", correct: false },
            { text: "Le piéton doit vous céder le passage.", correct: false }
        ]
    },
    {
        question: "Vous circulez sur une rue à sens unique et vous voulez tourner à gauche. Comment devez-vous vous positionner ?",
        answers: [
            { text: "Vous devez vous serrer le plus possible sur le bord droit de la chaussée.", correct: false },
            { text: "Vous devez vous positionner au milieu de la chaussée.", correct: false },
            { text: "Vous devez vous serrer le plus possible sur le bord gauche de la chaussée.", correct: true },
            { text: "Peu importe, tant que votre clignotant est activé.", correct: false }
        ]
    },
    {
        question: "Laquelle de ces actions est considérée comme une 'manœuvre' qui vous oblige à céder le passage à tous les autres usagers ?",
        answers: [
            { text: "Continuer tout droit dans un carrefour.", correct: false },
            { text: "Quitter une place de stationnement.", correct: true },
            { text: "S'arrêter à un feu rouge.", correct: false },
            { text: "Suivre le tracé d'une voie prioritaire qui tourne.", correct: false }
        ]
    },
    {
        question: "Vous voulez faire marche arrière. Quelle est la règle de priorité à appliquer ?",
        answers: [
            { text: "Vous avez la priorité sur les véhicules venant de derrière.", correct: false },
            { text: "Vous devez céder le passage à tous les autres usagers (conducteurs et piétons).", correct: true },
            { text: "La priorité de droite s'applique.", correct: false },
            { text: "Vous n'avez qu'à céder le passage aux piétons.", correct: false }
        ]
    },
    {
        question: "Vous êtes à un carrefour et tournez à gauche. Un cycliste traverse la rue dans laquelle vous vous engagez. Qui doit céder le passage ?",
        answers: [
            { text: "Le cycliste, car vous êtes prioritaire dans votre manœuvre.", correct: false },
            { text: "Vous, car un conducteur qui change de direction doit céder le passage aux usagers de la chaussée où il s'engage.", correct: true },
            { text: "Le premier des deux qui est engagé a la priorité.", correct: false },
            { text: "Vous devez appliquer la priorité de droite.", correct: false }
        ]
    },
    {
        question: "À un carrefour, un véhicule venant d'en face veut tourner à sa gauche, et vous voulez tourner à votre droite. Qui passe en premier ?",
        answers: [
            { text: "Le véhicule qui tourne à gauche.", correct: false },
            { text: "Vous, qui tournez à droite.", correct: true },
            { text: "La priorité de droite s'applique.", correct: false },
            { text: "Le plus engagé des deux a la priorité.", correct: false }
        ]
    },
];

// --- 2. On récupère les éléments HTML dont on a besoin ---
// Conteneurs des écrans
const startContainer = document.getElementById('start-container');
const quizContainer = document.getElementById('quiz-container');
const resultsContainer = document.getElementById('results-container');

// Éléments du quiz
const questionCounterElement = document.getElementById('question-counter'); // NOUVEAU : On récupère le compteur
const questionImageElement = document.getElementById('question-image');
const questionTextElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const scoreElement = document.getElementById('score');

// Boutons
const startButton = document.getElementById('start-btn');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn');
const backToStartButton = document.getElementById('back-to-start-btn'); // NOUVEAU : On récupère le bouton Retour

// Éléments des résultats
const finalScoreElement = document.getElementById('final-score');
const totalQuestionsElement = document.getElementById('total-questions');

let shuffledQuestions;
let currentQuestionIndex;
let score;
let numberOfQuestions; // NOUVEAU : Pour stocker le nombre de questions choisi

// --- 3. On ajoute les écouteurs d'événements ---
startButton.addEventListener('click', startQuiz);

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});
restartButton.addEventListener('click', () => {
    resultsContainer.classList.add('hide');
    startQuiz();
});

backToStartButton.addEventListener('click', backToStart); // NOUVEAU : On ajoute l'événement pour le bouton Retour

// --- 4. Fonctions du quiz ---

// NOUVEAU : La fonction pour retourner à l'accueil
function backToStart() {
    quizContainer.classList.add('hide');
    startContainer.classList.remove('hide');
}

function startQuiz() {
    startContainer.classList.add('hide');
    resultsContainer.classList.add('hide');
    quizContainer.classList.remove('hide');

    // NOUVEAU : On récupère le nombre de questions sélectionné par l'utilisateur
    const selectedOption = document.querySelector('input[name="numQuestions"]:checked');
    numberOfQuestions = parseInt(selectedOption.value);

    // MODIFIÉ : On mélange d'abord, PUIS on coupe le tableau au nombre de questions désiré
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5).slice(0, numberOfQuestions);

    currentQuestionIndex = 0;
    score = 0;
    scoreElement.innerText = score;
    nextButton.classList.add('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    const question = shuffledQuestions[currentQuestionIndex];

    // NOUVEAU : On met à jour le texte du compteur
    questionCounterElement.innerText = `Question ${currentQuestionIndex + 1} / ${numberOfQuestions}`;

    // --- MODIFICATION IMPORTANTE ICI ---
    // On vérifie si la question a une image avant de l'afficher
    if (question.image) {
        questionImageElement.src = question.image;
        questionImageElement.classList.remove('hide'); // On la montre
    } else {
        questionImageElement.classList.add('hide'); // On la cache
    }
    // --- FIN DE LA MODIFICATION ---

    questionTextElement.innerText = question.question;

    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    if (isCorrect) {
        score++;
        scoreElement.innerText = score;
    }

    Array.from(answerButtonsElement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === "true");
        button.disabled = true;
    });

    // NOUVEAU : On vérifie la longueur du tableau mélangé
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.classList.remove('hide');
    } else {
        showResults();
    }
}

function setStatusClass(element, correct) {
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function showResults() {
    quizContainer.classList.add('hide');
    resultsContainer.classList.remove('hide');
    finalScoreElement.innerText = score;
    // MODIFIÉ : On affiche le nombre total de questions qui a été choisi
    totalQuestionsElement.innerText = numberOfQuestions;
}