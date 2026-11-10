import type { DayNewspaper } from '@/types';

export const NEWS_DATABASE: Record<string, DayNewspaper> = {
  // CRUISE SCENARIOS (1-25)
  '2010-05-02': {
    date: '2010-05-02',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "La Grèce au bord du gouffre, les marchés retiennent leur souffle",
        subheadline: "Athènes négocie un plan de sauvetage de la dernière chance avec l'UE et le FMI.",
        body: [
          "La nervosité est palpable sur les places financières européennes. Alors que la dette grecque a été dégradée à la catégorie 'spéculative' plus tôt cette semaine, les investisseurs craignent une contagion aux autres pays fragiles de la zone euro, notamment le Portugal et l'Espagne.",
          "Les rendements des obligations d'État grecques ont atteint des niveaux stratosphériques, rendant impossible tout refinancement sur les marchés. Un plan d'aide conjoint de l'Union européenne et du Fonds monétaire international semble imminent, mais les contreparties exigées en termes d'austérité risquent d'être draconiennes.",
          "Les valeurs bancaires sont particulièrement sous pression, les marchés s'inquiétant de leur exposition à la dette souveraine des pays du sud de l'Europe."
        ],
        byline: "Jean-Pierre Dupuis",
        importance: 'major'
      },
      articleSecondary: {
        headline: "L'euro chute face au dollar",
        subheadline: "La monnaie unique subit de plein fouet la crise de confiance.",
        body: [
          "L'euro a poursuivi sa dégringolade face au billet vert cette semaine, tombant à son plus bas niveau depuis un an. Les cambistes fuient la monnaie unique, effrayés par l'incapacité apparente des dirigeants européens à endiguer la crise de la dette.",
          "Cette faiblesse de l'euro offre néanmoins une bouffée d'oxygène aux entreprises exportatrices européennes, bien que cet avantage soit pour l'instant éclipsé par les craintes macroéconomiques globales."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Fusion dans l'aéronautique : un nouveau géant européen ?",
        body: ["Des rumeurs persistantes font état de discussions avancées entre plusieurs équipementiers aéronautiques européens. L'objectif serait de créer un champion capable de rivaliser avec les mastodontes américains sur les futurs programmes de Boeing et Airbus."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'or, valeur refuge par excellence",
        body: ["Face aux turbulences, le métal jaune confirme son statut. L'once s'approche de nouveaux records historiques, les investisseurs cherchant désespérément à protéger leurs portefeuilles contre le risque souverain."],
        importance: 'brief'
      },
      marketBrief: "Semaine rougeoyante sur le CAC 40 qui cède plus de 3% sur les cinq dernières séances. Les volumes de transactions restent élevés, témoignant de la nervosité ambiante. L'OAT française à 10 ans reste stable, profitant d'un report vers les valeurs sûres."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "Washington et Pékin : le dialogue économique sous tension",
        subheadline: "Le déficit commercial américain et la valorisation du yuan au centre des débats.",
        body: [
          "Les relations commerciales entre les États-Unis et la Chine restent tendues. Washington accuse toujours Pékin de maintenir sa monnaie artificiellement basse pour favoriser ses exportations, creusant ainsi le déficit commercial américain.",
          "De son côté, la Chine appelle les États-Unis à réduire leur déficit budgétaire et à lever les restrictions sur les exportations de technologies sensibles. Ce dialogue de sourds inquiète les observateurs qui craignent une montée du protectionnisme."
        ],
        byline: "Marie Lecoq",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Le Brésil, nouveau moteur de la croissance sud-américaine",
        subheadline: "L'économie brésilienne affiche des taux de croissance insolents.",
        body: [
          "Porté par la demande asiatique en matières premières et une consommation intérieure dynamique, le Brésil devrait enregistrer une croissance supérieure à 5% cette année. Le pays attire de plus en plus d'investissements directs étrangers, séduits par la stabilité politique et les perspectives offertes par la Coupe du monde 2014 et les JO de 2016."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Tensions en mer de Chine méridionale",
        body: ["Des incidents mineurs ont opposé des navires chinois et vietnamiens cette semaine, ravivant les inquiétudes sur les revendications territoriales dans cette zone stratégique pour le commerce maritime mondial."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Le Japon peine à sortir de la déflation",
        body: ["Malgré les efforts de la Banque du Japon, l'archipel reste englué dans une spirale déflationniste. Les prix à la consommation ont de nouveau reculé le mois dernier, pesant sur la rentabilité des entreprises et repoussant les décisions d'investissement."],
        importance: 'brief'
      },
      marketBrief: "Les marchés asiatiques ont clôturé en ordre dispersé, tiraillés entre les bons chiffres de la croissance chinoise et les craintes venues d'Europe. Le Nikkei gagne 1% sur la semaine."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "L'iPad d'Apple arrive en Europe : révolution ou gadget ?",
        subheadline: "La tablette tactile de la firme à la pomme s'apprête à déferler sur le Vieux Continent.",
        body: [
          "Après un lancement réussi aux États-Unis, l'iPad d'Apple prépare son arrivée en Europe prévue pour la fin du mois. Ce nouvel appareil, à mi-chemin entre le smartphone et l'ordinateur portable, suscite à la fois l'enthousiasme et le scepticisme.",
          "Les développeurs s'activent pour adapter leurs applications à ce nouveau format, espérant reproduire le succès de l'App Store de l'iPhone. De leur côté, les éditeurs de presse y voient une opportunité inespérée de monétiser leurs contenus numériques."
        ],
        byline: "Julien Martin",
        importance: 'major'
      },
      articleSecondary: {
        headline: "La guerre des systèmes d'exploitation mobiles",
        subheadline: "Google Android gagne du terrain face à Apple iOS et BlackBerry.",
        body: [
          "Le système d'exploitation open-source de Google, Android, connaît une croissance fulgurante. Adopté par de nombreux constructeurs comme Samsung, HTC ou Motorola, il séduit par sa flexibilité et son intégration aux services Google. La bataille pour la domination du marché des smartphones ne fait que commencer."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Le cloud computing, nouvel eldorado des services informatiques",
        body: ["Les entreprises délaissent de plus en plus leurs propres serveurs pour louer de la puissance de calcul et du stockage à la demande. Ce modèle, popularisé par Amazon Web Services, bouleverse l'industrie des logiciels d'entreprise."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Bataille sur les brevets dans la téléphonie",
        body: ["Les plaintes pour violation de brevets se multiplient entre les géants de la high-tech. Ces guerres juridiques, souvent longues et coûteuses, visent avant tout à freiner la progression des concurrents sur ce marché très lucratif."],
        importance: 'brief'
      },
      marketBrief: "Le Nasdaq a bien résisté cette semaine, porté par d'excellentes publications trimestrielles dans le secteur des semi-conducteurs et des logiciels."
    }
  },
  '2010-04-25': {
    date: '2010-04-25',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "La dette grecque reléguée au rang de 'Junk'",
        subheadline: "Standard & Poor's abaisse la note d'Athènes, provoquant une onde de choc sur les marchés européens.",
        body: [
          "Le couperet est tombé. L'agence de notation Standard & Poor's a dégradé la dette souveraine de la Grèce au statut d'investissement spéculatif ('junk bond'). Cette décision historique marque un tournant dramatique dans la crise qui secoue la zone euro depuis des mois.",
          "Les conséquences sont immédiates : le coût de financement de la Grèce s'est envolé à des niveaux intenables. Les banques européennes, fortement exposées, voient leurs cours de bourse s'effondrer. Les rumeurs de restructuration de la dette se font de plus en plus insistantes.",
          "La Banque Centrale Européenne et les dirigeants politiques doivent maintenant agir rapidement pour éviter une contagion à d'autres pays du sud, le Portugal et l'Espagne étant particulièrement surveillés par les marchés."
        ],
        byline: "Antoine Dubois",
        importance: 'major'
      },
      articleSecondary: {
        headline: "L'inflation reste modérée en zone euro",
        subheadline: "Malgré la crise souveraine, les prix à la consommation sont maîtrisés.",
        body: [
          "Les derniers chiffres de l'inflation en zone euro montrent une hausse modérée, bien en deçà de la cible de 2% de la BCE. Cette situation donne à Jean-Claude Trichet une marge de manœuvre précieuse pour maintenir des taux d'intérêt exceptionnellement bas.",
          "Toutefois, la flambée des prix de l'énergie pourrait rapidement venir assombrir ce tableau macroéconomique."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Regain de tensions sur le marché interbancaire",
        body: ["La méfiance s'installe à nouveau entre les banques, qui rechignent à se prêter des liquidités à court terme. Les taux interbancaires (Euribor) se tendent, rappelant les heures sombres de 2008."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Les valeurs refuges plébiscitées",
        body: ["Face à la déroute des obligations grecques, les investisseurs se ruent sur le Bund allemand, dont le rendement tombe à des plus bas historiques. Le franc suisse s'apprécie également fortement."],
        importance: 'brief'
      },
      marketBrief: "Les places européennes ont lourdement chuté cette semaine. Le secteur bancaire a été particulièrement massacré, entraînant le CAC 40 sous le seuil psychologique des 3800 points."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "La reprise mondiale fragilisée par la crise européenne",
        subheadline: "Le FMI alerte sur les risques systémiques pesant sur la croissance.",
        body: [
          "Lors des réunions de printemps du Fonds monétaire international, l'inquiétude était de mise. Si la reprise économique mondiale semble engagée, portée par le dynamisme des pays émergents, la crise des dettes souveraines en Europe constitue une menace majeure.",
          "Dominique Strauss-Kahn, directeur général du FMI, a appelé les Européens à des actions décisives et coordonnées. L'institution de Washington se dit prête à intervenir financièrement pour soutenir les pays en difficulté, mais exige des réformes structurelles profondes en retour."
        ],
        byline: "Claire Leroy",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Pétrole : l'OPEP maintient ses quotas",
        subheadline: "Les pays producteurs s'accommodent d'un baril autour de 80 dollars.",
        body: [
          "Sans surprise, l'Organisation des pays exportateurs de pétrole a décidé de maintenir ses quotas de production inchangés. Les membres de l'OPEP estiment que le marché est bien approvisionné et que le niveau actuel des prix est satisfaisant tant pour les producteurs que pour les consommateurs."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Croissance record en Chine",
        body: ["Le PIB chinois a bondi de près de 12% au premier trimestre, soulevant des craintes de surchauffe de l'économie. La banque centrale chinoise pourrait rapidement resserrer sa politique monétaire pour limiter les risques d'inflation et de bulles spéculatives."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Tensions diplomatiques en Asie de l'Est",
        body: ["Le naufrage d'une corvette sud-coréenne exacerbe les tensions avec le voisin nord-coréen. Séoul promet des représailles si l'implication de Pyongyang est prouvée, suscitant l'inquiétude de la communauté internationale."],
        importance: 'brief'
      },
      marketBrief: "Wall Street a fini la semaine sur une note mitigée, les bons résultats d'entreprises peinant à occulter les craintes liées à l'Europe. L'or noir consolide autour de 82$ le baril (WTI)."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "Résultats d'Apple : des bénéfices astronomiques",
        subheadline: "Les ventes d'iPhone propulsent la marque à la pomme vers de nouveaux sommets.",
        body: [
          "Apple a publié cette semaine des résultats trimestriels époustouflants, pulvérisant les attentes des analystes. Le bénéfice net a bondi de 90%, tiré par des ventes records d'iPhone à travers le monde. Les ordinateurs Mac ont également enregistré d'excellentes performances.",
          "Ces chiffres démontrent la capacité d'Apple à innover et à imposer ses produits haut de gamme, malgré un contexte économique encore fragile. L'annonce prochaine du lancement de l'iPad ne fait que renforcer l'optimisme des investisseurs."
        ],
        byline: "Lucie Bernard",
        importance: 'major'
      },
      articleSecondary: {
        headline: "La guerre des moteurs de recherche s'intensifie",
        subheadline: "Microsoft tente de grignoter des parts de marché avec Bing.",
        body: [
          "Face à l'hégémonie de Google, Microsoft déploie d'importants efforts marketing pour imposer son moteur de recherche Bing. Bien que sa part de marché progresse légèrement aux États-Unis, Google conserve une avance confortable au niveau mondial. Le partenariat entre Microsoft et Yahoo! dans la recherche sur internet commence tout juste à porter ses fruits."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Financement record pour les start-ups de la Silicon Valley",
        body: ["Le capital-risque est de retour en force. Les start-ups du web social et des technologies mobiles attirent des levées de fonds considérables, rappelant les prémices de la bulle internet des années 2000."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "La neutralité du net en débat aux États-Unis",
        body: ["La FCC (Commission fédérale des communications) américaine peine à imposer des règles strictes garantissant la neutralité du net, suite à une décision de justice favorable aux fournisseurs d'accès. Ce flou juridique inquiète les fournisseurs de contenus comme Google ou Amazon."],
        importance: 'brief'
      },
      marketBrief: "Le secteur technologique a brillé cette semaine, porté par les excellents résultats d'Apple et de plusieurs acteurs clés des semi-conducteurs. Le Nasdaq Composite surperforme largement les autres indices."
    }
  },
  '2011-08-07': {
    date: '2011-08-07',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "Séisme financier : Les États-Unis perdent leur 'AAA'",
        subheadline: "Standard & Poor's dégrade la note souveraine américaine pour la première fois de l'histoire.",
        body: [
          "L'impensable s'est produit. L'agence de notation Standard & Poor's a abaissé vendredi soir la note de la dette souveraine des États-Unis de AAA à AA+, assortie d'une perspective négative. Cette décision historique, qui sanctionne l'incapacité des politiciens américains à s'entendre sur une trajectoire budgétaire crédible, plonge les marchés dans l'inconnu.",
          "Cette dégradation intervient après des semaines de psychodrame politique à Washington autour du relèvement du plafond de la dette. Bien qu'un accord in extremis ait évité un défaut de paiement, S&P estime que les mesures d'austérité annoncées sont insuffisantes pour stabiliser l'endettement public à long terme.",
          "Les investisseurs s'attendent à une ouverture des marchés asiatiques lundi sous haute tension, avec un risque majeur de panique mondiale. Les bons du Trésor américain, socle du système financier global, verront-ils leurs rendements s'envoler ?"
        ],
        byline: "Guillaume Faure",
        importance: 'major'
      },
      articleSecondary: {
        headline: "L'Italie et l'Espagne dans l'œil du cyclone",
        subheadline: "La BCE sous pression pour intervenir massivement sur le marché de la dette.",
        body: [
          "La dégradation de la note américaine éclipse presque l'aggravation de la crise en zone euro. Les taux d'emprunt de l'Italie et de l'Espagne ont atteint cette semaine des niveaux record, menaçant la solvabilité de ces deux poids lourds de l'économie européenne.",
          "Des réunions d'urgence se sont tenues ce week-end. La Banque Centrale Européenne (BCE) est pressée de racheter massivement des obligations italiennes et espagnoles pour calmer l'incendie, mais elle exige en retour des réformes structurelles drastiques de la part de Rome et Madrid."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Le franc suisse s'envole",
        body: ["Valeur refuge ultime en temps de crise, le franc suisse a atteint la parité avec l'euro, une appréciation fulgurante qui menace l'économie helvétique. La Banque nationale suisse envisage des mesures exceptionnelles pour freiner cette hausse."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'or franchit un nouveau seuil historique",
        body: ["Le métal jaune s'échange au-dessus des 1660 dollars l'once. L'or profite pleinement de la perte du 'AAA' américain et de l'incertitude planant sur la monnaie unique européenne."],
        importance: 'brief'
      },
      marketBrief: "Une semaine d'une violence inouïe. Le CAC 40 a effacé près de 10% en cinq séances, tombant sous les 3300 points. Wall Street a également connu sa pire semaine depuis la faillite de Lehman Brothers."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "La Chine réprimande sévèrement les États-Unis",
        subheadline: "Le plus grand créancier de Washington exige des garanties sur la sécurité de ses avoirs.",
        body: [
          "Pékin n'a pas tardé à réagir à la dégradation de la note américaine. L'agence de presse officielle Xinhua a publié un éditorial cinglant, accusant les États-Unis de 'myopie politique' et d'avoir 'vécu au-dessus de leurs moyens'.",
          "La Chine, qui détient plus de 1000 milliards de dollars de bons du Trésor américain, se dit 'en droit d'exiger que les États-Unis remédient à leur problème d'endettement structurel et garantissent la sécurité des actifs chinois'. Cet avertissement illustre le basculement des équilibres économiques mondiaux et l'inquiétude de l'Asie face aux turbulences occidentales."
        ],
        byline: "Sophie Chen",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Le pétrole dévisse face aux craintes de récession",
        subheadline: "Le spectre d'une rechute de l'économie mondiale fait plonger l'or noir.",
        body: [
          "Les cours du pétrole ont fortement chuté, le baril de WTI passant sous la barre des 87 dollars. Les investisseurs craignent que la crise de la dette souveraine des deux côtés de l'Atlantique ne déclenche une nouvelle récession mondiale (double-dip recession), détruisant la demande en énergie."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Le G7 finances s'accorde pour agir",
        body: ["Les ministres des Finances du G7 se sont entretenus téléphoniquement ce week-end, promettant de prendre 'toutes les mesures nécessaires' pour soutenir la stabilité financière et la croissance. Les marchés attendent des actes concrets."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Émeutes au Royaume-Uni : un coût économique lourd",
        body: ["Les émeutes qui ont éclaté à Londres et dans d'autres villes britanniques entraînent des dégâts matériels importants et un manque à gagner significatif pour les commerçants, dans une économie britannique déjà anémique."],
        importance: 'brief'
      },
      marketBrief: "L'aversion au risque est à son paroxysme. Les bourses asiatiques devraient ouvrir en forte baisse lundi. Les rendements obligataires allemands (Bund) sont considérés comme l'un des rares havres de paix restants en Europe."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "La Silicon Valley, dernier refuge de croissance ?",
        subheadline: "Les géants du web affichent une résilience insolente face à la tourmente macroéconomique.",
        body: [
          "Alors que l'économie traditionnelle tremble, les fleurons technologiques californiens semblent évoluer dans un monde parallèle. Les bilans d'Apple, Google ou Amazon débordent de liquidités, les protégeant des crises de financement qui frappent les États.",
          "Les analystes s'interrogent : les grandes valeurs technologiques sont-elles devenues les nouvelles valeurs défensives ? Leurs modèles économiques, basés sur l'innovation et des tendances de fond inéluctables comme la mobilité et le cloud, pourraient traverser un ralentissement économique avec beaucoup moins de dommages que l'industrie ou la finance."
        ],
        byline: "David Moreau",
        importance: 'major'
      },
      articleSecondary: {
        headline: "La bulle des réseaux sociaux sous surveillance",
        subheadline: "La valorisation des entreprises privées du web interroge.",
        body: [
          "Malgré la débâcle des marchés boursiers, les levées de fonds privées pour les réseaux sociaux (Facebook, Twitter, Zynga) se font sur des bases de valorisation vertigineuses. Certains investisseurs redoutent qu'une dégradation durable de la conjoncture économique ne vienne percer cette bulle naissante."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Bataille juridique : Apple contre Samsung",
        body: ["La guerre des brevets prend une nouvelle tournure. Apple cherche à faire interdire la vente de certaines tablettes et smartphones Samsung en Europe et aux États-Unis, accusant le groupe sud-coréen de copier servilement le design de l'iPhone et de l'iPad."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Google s'invite dans la télévision",
        body: ["Le lancement prochain de Google TV suscite de nombreuses réactions. Les chaînes de télévision traditionnelles s'inquiètent de cette intrusion d'un acteur majeur d'internet dans leur pré carré publicitaire."],
        importance: 'brief'
      },
      marketBrief: "Le Nasdaq a, comme les autres indices, lourdement chuté. Toutefois, les investisseurs notent que les valeurs disposant de trésoreries massives résistent un peu mieux à l'ouragan boursier."
    }
  },
  '2012-07-22': {
    date: '2012-07-22',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "L'Espagne acculée, l'euro joue sa survie",
        subheadline: "La région de Valence demande l'aide de l'État, les taux espagnols s'envolent.",
        body: [
          "La crise de la zone euro a franchi un nouveau palier critique ce week-end. L'appel à l'aide de la région de Valence au gouvernement central espagnol a mis le feu aux poudres. Les investisseurs réalisent que l'État espagnol, déjà fragilisé par le sauvetage de son secteur bancaire, pourrait être incapable de soutenir financièrement ses propres régions autonomes.",
          "Les taux d'emprunt espagnols à 10 ans ont franchi allègrement la barre insoutenable des 7%, un niveau qui avait précédé les demandes d'assistance globale de la Grèce, de l'Irlande et du Portugal. La perspective d'un plan de sauvetage global de l'Espagne, la quatrième économie de la zone euro, terrifie les marchés.",
          "La pression est désormais maximale sur Mario Draghi et la Banque Centrale Européenne. Les marchés attendent un signal fort, sans quoi l'éclatement de la zone euro deviendra une probabilité concrète dans l'esprit de nombreux gérants de fonds."
        ],
        byline: "Jean-Pierre Dupuis",
        importance: 'major'
      },
      articleSecondary: {
        headline: "La Grèce peine à tenir ses engagements",
        subheadline: "La Troïka de retour à Athènes dans un climat tendu.",
        body: [
          "Pendant que l'Espagne brûle, la Grèce continue de se consumer. Les inspecteurs de la Troïka (UE, BCE, FMI) sont de retour à Athènes pour évaluer les avancées des réformes. Le nouveau gouvernement de coalition peine à trouver les économies supplémentaires exigées, suscitant l'exaspération de certains pays du nord de l'Europe, Allemagne en tête."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Les valeurs bancaires au fond du trou",
        body: ["Le secteur bancaire européen a subi de nouveaux dégagements massifs cette semaine. L'exposition aux dettes périphériques et les craintes d'une récession prolongée plombent les résultats et les perspectives du secteur."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'euro tombe sous 1,22 dollar",
        body: ["La monnaie unique continue sa glissade face au billet vert, touchant un plus bas de deux ans. Le dollar, malgré la faiblesse de la reprise américaine, bénéficie pleinement de son statut de valeur refuge ultime."],
        importance: 'brief'
      },
      marketBrief: "Une semaine désastreuse pour les actions européennes. L'IBEX 35 madrilène a perdu près de 6% vendredi seul. Le marché obligataire est le théâtre d'une fuite massive vers la qualité (Bund allemand, OAT française)."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "Washington inquiet des répercussions européennes",
        subheadline: "L'administration Obama craint qu'une crise de l'euro ne compromette la réélection.",
        body: [
          "À quelques mois de l'élection présidentielle américaine, la situation économique en Europe devient un sujet de préoccupation majeur à la Maison Blanche. L'administration Obama redoute qu'un choc financier venu d'outre-Atlantique ne vienne casser la timide reprise américaine et faire grimper le chômage, plombant ainsi ses chances de réélection.",
          "Le Trésor américain presse les dirigeants européens d'agir avec plus de force, plaidant régulièrement pour une intervention plus agressive de la Banque Centrale Européenne, sur le modèle de ce qu'a fait la Réserve fédérale."
        ],
        byline: "Marie Lecoq",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Ralentissement confirmé en Chine",
        subheadline: "La croissance chinoise tombe sous la barre des 8%.",
        body: [
          "La locomotive asiatique montre des signes d'essoufflement. Le PIB chinois n'a progressé 'que' de 7,6% au deuxième trimestre, son rythme le plus lent depuis la crise financière de 2008-2009. Le ralentissement des exportations vers l'Europe pèse lourdement sur l'activité industrielle."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Libor : le scandale s'étend",
        body: ["Le scandale de manipulation du taux Libor continue de secouer la City de Londres et Wall Street. De nouvelles banques internationales sont visées par les enquêtes des régulateurs américains et européens, promettant de lourdes amendes."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Le prix des céréales s'envole",
        body: ["La sécheresse historique qui frappe le Midwest américain provoque une flambée des cours du maïs et du soja. Cette situation fait craindre une nouvelle crise alimentaire mondiale, frappant de plein fouet les pays en développement importateurs."],
        importance: 'brief'
      },
      marketBrief: "L'aversion au risque domine au niveau global. Les devises des pays émergents sont sous pression, tandis que les rendements des Treasuries américains touchent de nouveaux plus bas historiques."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "Yahoo! débauche Marissa Mayer de chez Google",
        subheadline: "Un coup de tonnerre dans la Silicon Valley pour relancer le pionnier du web.",
        body: [
          "C'est la surprise de l'été dans la Silicon Valley. Yahoo! a nommé Marissa Mayer, l'une des figures historiques et dirigeantes clés de Google, au poste de PDG. Sa mission s'annonce titanesque : redresser une entreprise en perte de vitesse, incapable de trouver sa voie face à l'hégémonie de Google dans la recherche et de Facebook dans le social.",
          "Les investisseurs saluent cette nomination, espérant que Mayer apportera son expertise produit et la culture d'innovation de Google pour revitaliser l'audience et les revenus publicitaires de Yahoo!."
        ],
        byline: "Julien Martin",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Les déboires en bourse de Facebook continuent",
        subheadline: "Le titre ne parvient pas à retrouver son prix d'introduction.",
        body: [
          "L'introduction en bourse ratée de Facebook continue de hanter les marchés technologiques. L'action évolue toujours bien en deçà de son prix d'IPO, les investisseurs s'inquiétant de la capacité du réseau social à monétiser son audience massive sur les appareils mobiles."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Microsoft dévoile Windows 8 et sa tablette Surface",
        body: ["Microsoft prépare une rentrée cruciale avec le lancement de Windows 8, pensé pour le tactile, et sa propre tablette, Surface. Un pari risqué pour concurrencer l'iPad d'Apple et contrer la domination d'Android."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "La guerre des brevets s'enlise",
        body: ["Les procès fleuves entre Apple et Samsung se poursuivent devant les tribunaux du monde entier, sans véritable vainqueur clair pour le moment, mais enrichissant copieusement les cabinets d'avocats spécialisés."],
        importance: 'brief'
      },
      marketBrief: "Le secteur technologique a mieux résisté que les valeurs financières cette semaine, bien que rattrapé vendredi par la baisse générale des marchés."
    }
  },
  '2013-05-19': {
    date: '2013-05-19',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "Les marchés scrutent les intentions de la Fed",
        subheadline: "Des rumeurs de réduction des rachats d'actifs (tapering) commencent à circuler.",
        body: [
          "Après des mois de hausse ininterrompue portée par les injections massives de liquidités des banques centrales, une certaine nervosité s'empare des investisseurs. Ben Bernanke, le président de la Réserve fédérale américaine, doit s'exprimer cette semaine devant le Congrès.",
          "Certains membres de la Fed ont récemment évoqué la possibilité de ralentir le rythme des achats d'obligations (le fameux 'Quantitative Easing') si l'économie américaine continue de s'améliorer. Ce simple murmure suffit à provoquer des prises de bénéfices sur les marchés actions, devenus accros à l'argent facile.",
          "Les opérateurs de marché redoutent le 'taper tantrum', une réaction violente des marchés obligataires face à la perspective d'une remontée des taux d'intérêt, qui viendrait mécaniquement peser sur les valorisations boursières."
        ],
        byline: "Antoine Dubois",
        importance: 'major'
      },
      articleSecondary: {
        headline: "La Bourse de Tokyo au plus haut depuis 5 ans",
        subheadline: "L'Abenomics fait des miracles sur le marché d'actions japonais.",
        body: [
          "Le Nikkei 225 a franchi la barre des 15 000 points cette semaine, porté par la politique monétaire ultra-accommodante de la Banque du Japon, pièce maîtresse de la stratégie de relance du Premier ministre Shinzo Abe. La forte dépréciation du yen dope les bénéfices des grands exportateurs nippons."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "L'Europe sort lentement de la récession",
        body: ["Les derniers chiffres du PIB montrent une stabilisation de l'économie de la zone euro, bien que la reprise reste extrêmement fragile et très inégale entre l'Allemagne, moteur économique, et les pays du Sud toujours en convalescence."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Le bitcoin, nouvelle curiosité financière",
        body: ["La monnaie virtuelle décentralisée attire de plus en plus l'attention, malgré une volatilité extrême. Après avoir frôlé les 260 dollars en avril, le bitcoin s'échange désormais autour de 120 dollars, dans un marché largement non régulé."],
        importance: 'brief'
      },
      marketBrief: "Une semaine d'attentisme sur les places européennes et américaines. Les indices consolident près de leurs sommets historiques, dans l'attente des déclarations de la Fed mercredi prochain."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "L'or perd de son éclat face à la reprise américaine",
        subheadline: "Les investisseurs délaissent le métal jaune au profit des actions.",
        body: [
          "La correction sur le marché de l'or se confirme. Le métal précieux, traditionnelle valeur refuge contre l'inflation et les désastres monétaires, a perdu plus de 15% depuis le début de l'année. Les investisseurs semblent convaincus que le pire de la crise financière est derrière nous.",
          "La perspective d'une normalisation, même lointaine, de la politique monétaire américaine pousse les capitaux vers des actifs plus risqués mais plus rémunérateurs. Le mythe de l'or à 2000 dollars l'once semble, pour l'heure, s'éloigner."
        ],
        byline: "Claire Leroy",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Le FMI prône la prudence sur l'austérité",
        subheadline: "Christine Lagarde ajuste le discours de l'institution de Washington.",
        body: [
          "Le Fonds Monétaire International reconnaît que les politiques d'austérité brutales menées en Europe ont eu un impact négatif plus fort que prévu sur la croissance. Le FMI encourage désormais un rééquilibrage budgétaire plus progressif pour ne pas tuer la reprise naissante."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Tensions commerciales Europe-Chine sur les panneaux solaires",
        body: ["La Commission européenne s'apprête à imposer des taxes douanières punitives sur les importations de panneaux solaires chinois, accusant Pékin de dumping. La Chine menace de représailles sur les importations de vin et de produits chimiques européens."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'immobilier américain en plein boom",
        body: ["Le secteur de la construction immobilière aux États-Unis affiche une santé insolente. Les mises en chantier sont au plus haut depuis 2008, confirmant le rôle moteur de ce secteur dans la reprise américaine."],
        importance: 'brief'
      },
      marketBrief: "Les taux des emprunts d'État américains (Treasuries) à 10 ans se tendent légèrement, flirtant avec les 2%, signe de la nervosité naissante concernant l'évolution de la politique monétaire."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "L'impression 3D, la nouvelle révolution industrielle ?",
        subheadline: "L'engouement boursier autour des fabricants d'imprimantes 3D atteint des sommets.",
        body: [
          "Les actions des entreprises spécialisées dans l'impression 3D connaissent une progression fulgurante à Wall Street. Des acteurs comme 3D Systems ou Stratasys voient leurs valorisations s'envoler, les investisseurs pariant sur une démocratisation rapide de cette technologie.",
          "Si les applications industrielles (prototypage, aéronautique, médical) sont déjà une réalité, le potentiel grand public suscite l'enthousiasme. Certains analystes comparent l'émergence de l'impression 3D aux débuts de la micro-informatique dans les années 80."
        ],
        byline: "Lucie Bernard",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Google redessine les cartes de son empire",
        subheadline: "La conférence Google I/O a mis en avant les services et la refonte de Google Maps.",
        body: [
          "Lors de sa conférence annuelle pour les développeurs, Google a présenté de nombreuses mises à jour de ses services phares, notamment une refonte majeure de Google Maps et le renforcement de son réseau social Google+. L'entreprise confirme sa volonté d'être au centre de la vie numérique de ses utilisateurs."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Yahoo! s'offre Tumblr pour rajeunir son audience",
        body: ["Marissa Mayer a annoncé le rachat de la plateforme de microblogging Tumblr pour environ 1,1 milliard de dollars. Un pari audacieux pour Yahoo!, en quête désespérée de relais de croissance auprès d'une cible plus jeune et sur le mobile."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Bataille dans le streaming musical",
        body: ["Face à l'essor de Spotify et Pandora, les géants de la tech préparent leur riposte. Apple et Google peaufinent des services de streaming musical par abonnement pour conserver leur emprise sur l'écosystème numérique mobile."],
        importance: 'brief'
      },
      marketBrief: "Le secteur technologique a été le principal bénéficiaire de la politique d'argent facile. Les valorisations de certaines valeurs internet commencent à susciter des débats sur le retour potentiel d'une bulle technologique."
    }
  },
  '2014-11-23': {
    date: '2014-11-23',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "Le pétrole en chute libre, l'OPEP sous pression",
        subheadline: "La réunion du cartel de jeudi s'annonce décisive pour le marché de l'or noir.",
        body: [
          "Le baril de pétrole continue sa glissade, perdant plus de 30% depuis l'été. La révolution du gaz de schiste américain a inondé le marché mondial, tandis que la demande ralentit en Europe et en Asie. Tous les regards sont tournés vers la réunion de l'OPEP prévue à Vienne ce jeudi.",
          "L'Arabie Saoudite, leader de facto du cartel, semble réticente à réduire seule sa production pour soutenir les prix. Ryad préférerait laisser les cours chuter pour asphyxier les producteurs américains de pétrole de schiste, dont les coûts d'extraction sont nettement plus élevés.",
          "Cette guerre des parts de marché fait trembler les pays producteurs les plus fragiles, comme le Venezuela ou l'Iran, qui ont désespérément besoin d'un baril proche des 100 dollars pour équilibrer leurs budgets."
        ],
        byline: "Guillaume Faure",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Draghi prêt à dégainer le QE en Europe",
        subheadline: "La BCE face à la menace déflationniste.",
        body: [
          "Le président de la Banque Centrale Européenne, Mario Draghi, a musclé son discours vendredi, affirmant que l'institution était prête à élargir ses achats d'actifs, y compris d'obligations d'État (Assouplissement quantitatif ou QE), pour contrer le risque de déflation en zone euro. Ces déclarations ont propulsé les bourses européennes."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Le rouble russe s'effondre",
        body: ["Frappée par les sanctions occidentales liées à la crise ukrainienne et la chute des cours du pétrole, la monnaie russe connaît une dévaluation historique face au dollar. La banque centrale russe intervient massivement pour freiner cette déroute."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'industrie parapétrolière trinque",
        body: ["La chute du baril pousse les grandes compagnies pétrolières (Total, Exxon, Shell) à réduire drastiquement leurs investissements d'exploration et de production. Leurs sous-traitants (Technip, Schlumberger) voient leurs carnets de commandes fondre et annoncent des plans sociaux."],
        importance: 'brief'
      },
      marketBrief: "Les places européennes terminent la semaine en forte hausse, portées par les promesses de la BCE. Le CAC 40 gagne près de 3% sur la semaine. Le secteur pétrolier reste à la traîne."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "L'économie russe au bord du précipice",
        subheadline: "La conjonction des sanctions et de la chute du brut asphyxie Moscou.",
        body: [
          "Vladimir Poutine fait face à sa pire crise économique depuis son arrivée au pouvoir. L'effondrement du cours des hydrocarbures, qui représentent l'essentiel des exportations russes, couplé à l'isolement financier du pays suite à l'annexion de la Crimée, plonge la Russie vers une profonde récession.",
          "L'inflation s'envole en raison de la faiblesse du rouble et de l'embargo sur les produits alimentaires occidentaux. Le Kremlin tente de rassurer la population, mais les fuites de capitaux s'accélèrent de manière alarmante."
        ],
        byline: "Sophie Chen",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Japon : Shinzo Abe dissout le parlement",
        subheadline: "Un pari politique risqué pour relancer les 'Abenomics'.",
        body: [
          "Face au retour inattendu de l'économie japonaise en récession au troisième trimestre, le Premier ministre Shinzo Abe a convoqué des élections législatives anticipées et repoussé la hausse prévue de la TVA. Il espère obtenir un nouveau mandat pour poursuivre ses réformes structurelles, jusqu'ici peu concluantes."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Accord surprise sur le climat entre la Chine et les USA",
        body: ["Les deux plus grands pollueurs mondiaux ont annoncé un accord historique pour réduire leurs émissions de gaz à effet de serre. Une annonce porteuse d'espoir à un an de la conférence de Paris (COP21)."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Le Brésil empêtré dans le scandale Petrobras",
        body: ["Le vaste scandale de corruption impliquant la compagnie pétrolière d'État Petrobras et de nombreuses entreprises de BTP paralyse l'économie brésilienne. La présidente Dilma Rousseff, fraîchement réélue, est sous une immense pression politique."],
        importance: 'brief'
      },
      marketBrief: "L'or consolide autour de 1190$ l'once, peinant à jouer son rôle de valeur refuge face à la vigueur du dollar sur le marché des changes."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "Alibaba, le géant chinois qui défie Amazon",
        subheadline: "Après son introduction fracassante à Wall Street, Alibaba lorgne sur l'international.",
        body: [
          "L'introduction en bourse d'Alibaba (la plus grande de l'histoire) en septembre dernier a révélé au monde entier la puissance du e-commerce chinois. Jack Ma, son charismatique fondateur, ne compte pas s'arrêter là et affiche ses ambitions mondiales.",
          "Fort d'une capitalisation boursière supérieure à celle d'Amazon, Alibaba multiplie les investissements et les partenariats pour s'implanter aux États-Unis et en Europe. Les géants occidentaux de la distribution observent avec inquiétude l'arrivée de ce mastodonte de l'internet."
        ],
        byline: "David Moreau",
        importance: 'major'
      },
      articleSecondary: {
        headline: "La course aux objets connectés (IoT) s'accélère",
        subheadline: "De la maison intelligente à la santé, la technologie s'immisce partout.",
        body: [
          "L'Internet des objets est le nouveau mot à la mode dans la Silicon Valley. Thermostats connectés (Nest racheté par Google), montres intelligentes (la future Apple Watch), la bataille pour le contrôle de nos données personnelles se déplace du smartphone vers notre environnement quotidien."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Uber suscite la fronde des taxis à travers le monde",
        body: ["L'application de VTC Uber fait face à une vague de protestations et de procès dans de nombreuses grandes villes européennes et américaines. Les chauffeurs de taxi dénoncent une concurrence déloyale, mais les consommateurs plébiscitent le service."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Piratage massif chez Sony Pictures",
        body: ["Les studios hollywoodiens de Sony sont victimes d'une cyberattaque sans précédent. Des films inédits, des données financières et des emails confidentiels de dirigeants ont été dérobés. Les autorités américaines soupçonnent la Corée du Nord, furieuse d'un film satirique la visant."],
        importance: 'brief'
      },
      marketBrief: "Le secteur technologique américain poursuit sa course en tête, indifférent aux remous du marché pétrolier. Le Nasdaq frôle ses sommets de la bulle internet de l'an 2000."
    }
  },
  '2015-06-07': {
    date: '2015-06-07',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "La Bourse chinoise : un casino devenu fou ?",
        subheadline: "L'indice de Shanghai a bondi de plus de 150% en un an, défiant toute rationalité économique.",
        body: [
          "L'euphorie sur les marchés boursiers chinois atteint des niveaux préoccupants. Alimentée par la politique monétaire ultra-accommodante de Pékin et l'ouverture de comptes de courtage par des millions de petits porteurs, la Bourse de Shanghai s'est envolée sans lien avec les fondamentaux de l'économie réelle.",
          "Ce boom est largement financé par le crédit (margin trading), créant un effet de levier massif. Les autorités chinoises commencent à s'inquiéter de cette exubérance irrationnelle et tentent de freiner doucement le mouvement, craignant qu'un éclatement de la bulle ne déstabilise le système financier et la cohésion sociale.",
          "Les investisseurs étrangers observent ce phénomène avec méfiance. Les valorisations stratosphériques de certaines entreprises technologiques chinoises rappellent dangereusement la bulle internet de l'an 2000 aux États-Unis."
        ],
        byline: "Jean-Pierre Dupuis",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Ultimatum pour la Grèce",
        subheadline: "Athènes et ses créanciers toujours dans l'impasse, le défaut de paiement se rapproche.",
        body: [
          "Le psychodrame grec se poursuit. Le gouvernement d'Alexis Tsipras a reporté in extremis un remboursement de 300 millions d'euros au FMI. Les négociations avec la Commission européenne, la BCE et le FMI patinent, Athènes refusant les nouvelles mesures d'austérité exigées (réformes des retraites et TVA). L'hypothèse d'un 'Grexit' redevient un risque majeur pour les marchés européens."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Fusions records dans le secteur de la santé",
        body: ["Le secteur pharmaceutique et des biotechnologies est le théâtre de grandes manœuvres. Les opérations de fusions-acquisitions se multiplient, tirées par la quête de relais de croissance et l'optimisation fiscale, dopant les indices boursiers du secteur."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'emploi américain très dynamique",
        body: ["Les créations d'emplois aux États-Unis ont largement dépassé les attentes en mai. Cette robustesse du marché du travail relance les spéculations sur une prochaine hausse des taux d'intérêt par la Réserve Fédérale, peut-être dès le mois de septembre."],
        importance: 'brief'
      },
      marketBrief: "Semaine nerveuse en Europe en raison du dossier grec. En revanche, Wall Street consolide près de ses records absolus, et les bourses chinoises (Shenzhen et Shanghai) poursuivent leur ascension vertigineuse."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "L'OPEP maintient le cap, le pétrole reste bas",
        subheadline: "L'Arabie Saoudite impose sa stratégie de défense des parts de marché.",
        body: [
          "Lors de sa réunion semestrielle à Vienne, l'OPEP a confirmé le maintien de son plafond de production. La stratégie saoudienne visant à asphyxier les producteurs de pétrole de schiste américain porte ses fruits, la production aux États-Unis commençant à plafonner.",
          "Cependant, cette politique fait d'importants dégâts collatéraux. Les pays producteurs hors OPEP, comme la Russie, souffrent, tout comme les membres les plus faibles du cartel (Venezuela, Nigeria) qui peinent à équilibrer leurs budgets. Les cours du brut oscillent autour de 60 dollars le baril, bien en deçà des niveaux de l'année précédente."
        ],
        byline: "Marie Lecoq",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Le scandale FIFA ébranle le monde du sport",
        subheadline: "L'arrestation de hauts dirigeants de la FIFA met en lumière des soupçons de corruption massive.",
        body: [
          "Le monde du football est secoué par le vaste coup de filet du FBI contre de hauts dignitaires de la FIFA. Les accusations de corruption et de blanchiment d'argent liés à l'attribution des coupes du monde ternissent l'image de l'institution et poussent ses puissants sponsors (Visa, Coca-Cola) à exiger des réformes profondes."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Rapprochement historique entre les USA et Cuba",
        body: ["Les relations diplomatiques entre Washington et La Havane continuent de se dégeler. Les entreprises américaines scrutent ce marché vierge de 11 millions d'habitants, espérant une levée prochaine de l'embargo économique, bien que le Congrès américain reste divisé sur la question."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Ralentissement des pays émergents",
        body: ["Le FMI s'inquiète du ralentissement marqué de la croissance dans les grands pays émergents (BRICS). Le Brésil et la Russie sont en récession, tandis que la Chine tente de piloter un atterrissage en douceur de son économie vers un modèle basé sur la consommation interne."],
        importance: 'brief'
      },
      marketBrief: "Le marché obligataire européen connaît un coup de chaud, les rendements du Bund allemand à 10 ans remontant brutalement après avoir frôlé les 0%, signe d'un retour anticipé de l'inflation."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "Les valorisations des Licornes inquiètent la Silicon Valley",
        subheadline: "L'abondance de capitaux privés crée des monstres non rentables.",
        body: [
          "Le nombre de 'Licornes', ces start-ups privées valorisées à plus d'un milliard de dollars, ne cesse de croître (Uber, Airbnb, Snapchat, etc.). Poussées par des afflux massifs de capital-risque et des taux d'intérêt nuls, leurs valorisations semblent déconnectées de la réalité de leurs revenus et de leur (non) rentabilité.",
          "Des voix s'élèvent pour dénoncer une nouvelle bulle technologique, non pas sur les marchés boursiers publics cette fois, mais sur le marché privé. Si le robinet du financement venait à se tarir suite à une remontée des taux de la Fed, le réveil pourrait être brutal pour ces jeunes pousses."
        ],
        byline: "Julien Martin",
        importance: 'major'
      },
      articleSecondary: {
        headline: "L'intelligence artificielle sort des laboratoires",
        subheadline: "Les géants du web investissent massivement dans le Machine Learning.",
        body: [
          "Google, Facebook, Microsoft et Baidu mènent une véritable course aux armements dans le domaine de l'intelligence artificielle. Les progrès rapides du Deep Learning permettent des percées majeures dans la reconnaissance vocale et visuelle. Ces algorithmes sont discrètement intégrés dans nos services quotidiens, promettant de bouleverser l'industrie technologique dans la prochaine décennie."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Apple Music, le nouveau pari de la firme à la pomme",
        body: ["Apple s'apprête à dévoiler son propre service de streaming musical lors de la conférence WWDC. L'objectif est de contrer l'essor fulgurant de Spotify et de compenser le déclin structurel des ventes de téléchargements sur iTunes."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "La folie du streaming vidéo (Twitch)",
        body: ["Racheté par Amazon, Twitch confirme l'engouement massif pour le visionnage de parties de jeux vidéo en direct (e-sport). Ce phénomène de société draine une audience jeune colossale, suscitant l'intérêt grandissant des annonceurs publicitaires."],
        importance: 'brief'
      },
      marketBrief: "L'indice Nasdaq se maintient au-dessus de la barre symbolique des 5000 points, porté par les bons résultats des géants de la Tech, les fameux FAANG."
    }
  },
  '2015-08-23': {
    date: '2015-08-23',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "Vent de panique mondial : La Chine s'enrhume, les marchés toussent",
        subheadline: "La dévaluation surprise du yuan et la débâcle de la bourse de Shanghai déclenchent un vent de panique mondial.",
        body: [
          "Les marchés financiers mondiaux sont pris dans une tempête parfaite, un 'Lundi Noir' précoce semble se préparer. L'élément déclencheur : la décision choc de Pékin de dévaluer sa monnaie, le yuan, il y a quelques jours. Cette décision, censée relancer des exportations chinoises en berne, a été interprétée par les investisseurs comme l'aveu d'une situation économique bien pire qu'annoncée.",
          "La bourse de Shanghai, qui a déjà perdu 30% depuis son pic de juin, a encore chuté lourdement vendredi, effaçant tous ses gains de l'année. Les doutes sur la capacité du gouvernement chinois à maîtriser le ralentissement de son économie et l'éclatement de sa bulle boursière terrorisent les marchés mondiaux.",
          "Les conséquences sont planétaires : les indices occidentaux (S&P 500, DAX, CAC 40) dévissent, les devises des pays émergents s'effondrent, et les matières premières, dont la Chine est le premier consommateur mondial, plongent vers des plus bas historiques."
        ],
        byline: "Antoine Dubois",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Matières premières : un bain de sang",
        subheadline: "Pétrole, cuivre, fer... tout baisse avec le ralentissement chinois.",
        body: [
          "Le cours du pétrole est passé sous la barre symbolique des 40 dollars le baril (WTI), un plus bas de six ans. Outre la surabondance de l'offre (OPEP et gaz de schiste US), c'est la crainte d'un effondrement de la demande chinoise qui dicte la tendance. L'ensemble des matières premières industrielles subit une purge brutale, menaçant la stabilité des pays producteurs."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "La Fed devra-t-elle reporter sa hausse des taux ?",
        body: ["La Réserve fédérale américaine prévoyait de remonter ses taux d'intérêt en septembre, pour la première fois depuis 2006. Mais la tourmente actuelle sur les marchés et le risque de contagion de la crise chinoise obligent Janet Yellen à revoir ses plans. Une hausse des taux dans ce contexte risquerait de précipiter une crise de liquidité mondiale."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'or échoue à jouer son rôle de refuge",
        body: ["Fait surprenant, le métal jaune peine à décoller malgré la panique boursière. Les investisseurs semblent privilégier le cash (le dollar) et les bons du Trésor américains et allemands comme ultimes valeurs refuges face à la déflation importée de Chine."],
        importance: 'brief'
      },
      marketBrief: "Pire semaine depuis 2011 pour les actions mondiales. Le CAC 40 a lâché plus de 6% et Wall Street (Dow Jones) a plongé de plus de 500 points vendredi. L'indice VIX de la volatilité a doublé en quelques jours."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "Pays émergents : le grand reflux",
        subheadline: "Les monnaies du Brésil, de la Russie, de la Turquie et de l'Afrique du Sud en chute libre.",
        body: [
          "La crise de confiance envers la Chine frappe de plein fouet les autres économies émergentes. Ces pays, qui ont profité pendant une décennie de la faim chinoise en matières premières, sont aujourd'hui très vulnérables. La dévaluation du yuan rend leurs exportations moins compétitives.",
          "On assiste à une fuite massive des capitaux occidentaux hors de ces marchés. Le réal brésilien, le rouble russe ou la livre turque ont perdu une part significative de leur valeur, ravivant le spectre des crises monétaires des années 90 dans les pays émergents."
        ],
        byline: "Claire Leroy",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Grèce : Tsipras démissionne pour convoquer de nouvelles élections",
        subheadline: "Un pari politique pour valider le nouveau plan de sauvetage européen.",
        body: [
          "Après avoir finalement accepté un troisième plan d'aide européen aux conditions très dures, le Premier ministre grec Alexis Tsipras a présenté sa démission pour provoquer des élections anticipées en septembre. Il espère purger l'aile gauche radicale de son parti (Syriza) opposée à l'accord et asseoir sa légitimité."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Tensions ravivées dans la péninsule coréenne",
        body: ["Un rare échange de tirs d'artillerie a eu lieu entre les deux Corées à la frontière. Les deux armées sont en état d'alerte maximale, ajoutant une prime de risque géopolitique à un marché asiatique déjà en pleine tempête financière."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Crise migratoire en Europe : la pression monte",
        body: ["L'afflux sans précédent de réfugiés (Syriens, Afghans) via les Balkans et la Méditerranée crée de fortes tensions politiques au sein de l'Union européenne. L'incapacité à trouver une réponse solidaire divise profondément les États membres."],
        importance: 'brief'
      },
      marketBrief: "Les places asiatiques devraient s'effondrer à l'ouverture de la nouvelle semaine. Les marchés des changes des pays émergents sont au bord de la dislocation."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "Même Apple n'échappe pas à la déroute",
        subheadline: "Les craintes sur les ventes d'iPhone en Chine plombent l'action la plus valorisée du monde.",
        body: [
          "La tempête boursière n'épargne pas les valeurs de croissance. L'action Apple a lourdement chuté, la firme étant fortement exposée au marché chinois, devenu son principal relais de croissance. Les investisseurs redoutent que le ralentissement économique chinois ne pèse lourdement sur les ventes d'iPhone cet automne.",
          "Le PDG Tim Cook a même pris la décision rare d'envoyer un email rassurant à un journaliste de CNBC pour affirmer que les ventes en Chine restaient solides, soulignant la fébrilité qui s'est emparée du marché."
        ],
        byline: "Lucie Bernard",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Les Licornes retiennent leur souffle",
        subheadline: "Le financement privé pourrait se tarir brutalement si la correction boursière dure.",
        body: [
          "La chute des marchés publics envoie un signal d'alarme au monde du capital-risque. Si les introductions en bourse (IPO) deviennent difficiles et que les valorisations des acteurs publics chutent, les investisseurs privés hésiteront à refinancer les start-ups ('Licornes') aux valorisations délirantes actuelles. L'heure de la rationalité financière pourrait bientôt sonner pour la Silicon Valley."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Pirate informatique : le site Ashley Madison exposé",
        body: ["Le vol des données de millions d'utilisateurs du site de rencontres extra-conjugales Ashley Madison provoque un scandale mondial et met en lumière les failles massives de sécurité et la protection illusoire de la vie privée sur internet."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "L'explosion des ad-blockers menace l'économie du web",
        body: ["L'adoption croissante des bloqueurs de publicités par les internautes exaspérés inquiète profondément les éditeurs de presse et les régies publicitaires. Cette tendance menace le modèle économique de l'accès gratuit à l'information en ligne."],
        importance: 'brief'
      },
      marketBrief: "L'indice Nasdaq est entré en phase de correction (baisse de 10% depuis son sommet). Les valeurs technologiques liées à la Chine ou fortement dépendantes de la publicité sont les plus durement frappées."
    }
  },
  '2020-02-23': {
    date: '2020-02-23',
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: {
        headline: "Le coronavirus aux portes de l'Europe, les marchés s'inquiètent",
        subheadline: "L'explosion des cas en Italie fait craindre une pandémie mondiale et un arrêt de l'économie.",
        body: [
          "Jusqu'à présent, les marchés financiers semblaient considérer l'épidémie de COVID-19 (le nouveau coronavirus apparu en Chine) comme un problème localisé et temporaire. Mais l'annonce d'une explosion de cas dans le nord de l'Italie ce week-end (Lombardie, Vénétie) avec des mises en quarantaine de villes entières change brutalement la donne.",
          "La maladie a désormais franchi les frontières asiatiques et frappe le cœur industriel de l'Europe. Les investisseurs réalisent que les chaînes d'approvisionnement mondiales sont gravement compromises. Si des mesures de confinement strictes se multiplient en Occident, l'impact sur la consommation, le tourisme et la production industrielle sera catastrophique.",
          "Les actifs refuges comme l'or et les bons du Trésor américain sont fortement plébiscités, anticipant une semaine de fortes turbulences sur les places boursières mondiales, jusqu'ici curieusement résilientes."
        ],
        byline: "Guillaume Faure",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Le tourisme et l'aérien en première ligne",
        subheadline: "Les valeurs liées au voyage s'effondrent face aux annulations massives.",
        body: [
          "Les compagnies aériennes (Air France-KLM, Lufthansa), les groupes hôteliers (Accor) et les géants du luxe (LVMH, Kering) redoutent un choc sans précédent. Les liaisons avec la Chine étaient déjà suspendues, mais les craintes d'une propagation mondiale entraînent une vague d'annulation des voyages d'affaires et de loisirs à travers le monde."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "Pétrole : l'OPEP+ démunie face à la destruction de la demande",
        body: ["Les cours du brut plongent, le baril de Brent menaçant les 55 dollars. Les pays producteurs peinent à s'accorder sur une baisse supplémentaire de la production pour compenser la chute vertigineuse de la consommation chinoise due aux confinements."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Craintes sur la croissance mondiale",
        body: ["Le FMI alerte : le coronavirus va coûter des points de croissance à l'économie mondiale en 2020. Le scénario d'une reprise en 'V' (choc rapide, rebond rapide) est de plus en plus remis en question au profit d'un impact beaucoup plus long et profond."],
        importance: 'brief'
      },
      marketBrief: "Vendredi, Wall Street a clôturé en baisse, amorçant un repli depuis ses récents sommets historiques. L'ouverture lundi en Europe et aux États-Unis s'annonce sous haute tension suite aux événements en Italie."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: {
        headline: "L'Italie du Nord sous cloche : l'Europe retient son souffle",
        subheadline: "Plusieurs dizaines de milliers d'Italiens confinés, le spectre d'une épidémie continentale.",
        body: [
          "Les autorités italiennes ont pris des mesures drastiques inédites en Europe en temps de paix. Plusieurs communes autour de Codogno en Lombardie ont été placées en quarantaine stricte, contrôlée par les forces de l'ordre, pour tenter d'endiguer la propagation fulgurante du virus.",
          "L'Italie devient le premier foyer de l'épidémie hors d'Asie. Les autres pays européens, dont la France, multiplient les réunions de crise. La question n'est plus de savoir si le virus se répandra en Europe, mais à quelle vitesse, et si les systèmes hospitaliers occidentaux sont préparés à un afflux massif de patients nécessitant des soins intensifs."
        ],
        byline: "Sophie Chen",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Primaire démocrate : Bernie Sanders en tête au Nevada",
        subheadline: "Le sénateur radical consolide sa position de favori, inquiétant Wall Street.",
        body: [
          "Bernie Sanders a remporté une victoire nette dans les caucus du Nevada, confirmant son statut de favori pour affronter Donald Trump en novembre. Ses propositions économiques très à gauche (assurance maladie universelle publique, taxation des grandes fortunes et de Wall Street) suscitent la méfiance, voire l'hostilité, des milieux d'affaires américains."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "La Corée du Sud décrète l'alerte maximale",
        body: ["Les cas de COVID-19 se multiplient exponentiellement en Corée du Sud, liés notamment à une secte religieuse. Séoul a relevé son niveau d'alerte au maximum, redoutant un impact majeur sur son économie fortement tournée vers les hautes technologies."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Tensions géopolitiques reléguées au second plan",
        body: ["Les récents événements au Moyen-Orient (assassinat du général iranien Soleimani) et la guerre commerciale sino-américaine sont soudainement passés au second plan médiatique, l'urgence sanitaire globale monopolisant toute l'attention des gouvernements."],
        importance: 'brief'
      },
      marketBrief: "L'or est au plus haut depuis 2013, approchant les 1650$ l'once. Les rendements des bons du Trésor US à 30 ans sont à des niveaux historiquement bas (sous 2%), signe extrême de la fuite vers la sécurité."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: {
        headline: "Les chaînes de production de la tech mondiale grippées",
        subheadline: "Apple lance un avertissement sur ses résultats à cause des usines chinoises à l'arrêt.",
        body: [
          "L'interdépendance mondiale n'a jamais été aussi évidente. L'arrêt prolongé des immenses usines d'assemblage en Chine (comme celles de Foxconn) paralyse l'industrie électronique mondiale. Apple a été le premier géant à annoncer qu'il n'atteindrait pas ses objectifs de chiffre d'affaires ce trimestre à cause des pénuries d'iPhone.",
          "C'est toute la chaîne d'approvisionnement (supply chain) du hardware, des semi-conducteurs aux consoles de jeux en passant par les PC, qui est bouleversée. La crise révèle la vulnérabilité extrême d'une industrie technologique ultra-dépendante d'un seul pays, ouvrant un débat profond sur la nécessité d'une relocalisation future."
        ],
        byline: "David Moreau",
        importance: 'major'
      },
      articleSecondary: {
        headline: "Le télétravail forcé, aubaine pour certains acteurs",
        subheadline: "Des outils comme Zoom ou Microsoft Teams anticipent une explosion de la demande.",
        body: [
          "Alors que les entreprises commencent à demander à leurs employés de travailler depuis leur domicile pour éviter les contagions, les fournisseurs de solutions de visioconférence et de travail collaboratif se préparent à une affluence sans précédent. Cette crise sanitaire pourrait agir comme un catalyseur massif pour l'adoption définitive du travail à distance."
        ],
        importance: 'secondary'
      },
      articleBrief1: {
        headline: "L'annulation du Mobile World Congress de Barcelone",
        body: ["C'est une première historique. Le plus grand salon mondial de la téléphonie mobile, qui devait se tenir la semaine prochaine, a été annulé face aux désistements en chaîne des grands constructeurs, craignant pour la santé de leurs employés."],
        importance: 'brief'
      },
      articleBrief2: {
        headline: "Tesla défie la gravité",
        body: ["Avant les soubresauts liés au virus de la fin de semaine, l'action Tesla a connu une hausse spectaculaire et irrationnelle en début de mois, doublant de valeur en quelques semaines. Un mouvement spéculatif intense (short squeeze) illustrant l'exubérance persistante de certains segments du marché."],
        importance: 'brief'
      },
      marketBrief: "L'indice Nasdaq, dopé par une poignée de méga-capitalisations technologiques perçues (à tort ou à raison) comme immunitaires face au virus physique, a culminé la semaine dernière avant d'amorcer un repli, les doutes l'emportant sur la spéculation."
    }
  }
};

// Add standard periods placeholders (minimal content to satisfy requirements)
const PERIOD_KEYS = [
  'PERIOD_2010_H1', 'PERIOD_2010_H2', 'PERIOD_2011_H1', 'PERIOD_2011_H2',
  'PERIOD_2012', 'PERIOD_2013', 'PERIOD_2014', 'PERIOD_2015',
  'PERIOD_2016_H1', 'PERIOD_2016_H2', 'PERIOD_2017', 'PERIOD_2018_H1', 'PERIOD_2018_H2',
  'PERIOD_2019', 'PERIOD_2020_H1', 'PERIOD_2020_H2', 'PERIOD_2021_H1', 'PERIOD_2021_H2',
  'PERIOD_2022_H1', 'PERIOD_2022_H2', 'PERIOD_2023_H1', 'PERIOD_2023_H2', 'PERIOD_2024'
];

PERIOD_KEYS.forEach(key => {
  NEWS_DATABASE[key] = {
    date: key,
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition Périodique',
      articleMain: { headline: `Revue de la période ${key.replace('PERIOD_', '')}`, subheadline: "Les marchés en phase d'adaptation.", body: ["Une période de consolidation pour les indices mondiaux.", "Les investisseurs surveillent les politiques des banques centrales."], byline: "Rédaction", importance: 'major' },
      articleSecondary: { headline: "Bilan sectoriel", subheadline: "Gagnants et perdants du semestre.", body: ["Le secteur technologique maintient son cap, les bancaires souffrent des taux bas."], importance: 'secondary' },
      articleBrief1: { headline: "Matières premières", body: ["Stabilité globale avec des pics sporadiques sur le pétrole."], importance: 'brief' },
      articleBrief2: { headline: "Devises", body: ["Le couple Euro/Dollar trouve un nouvel équilibre."], importance: 'brief' },
      marketBrief: "Un résumé des tendances de fond sur cette période boursière."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: { headline: "Tensions géopolitiques : le statu quo", subheadline: "Les grands équilibres mondiaux préservés.", body: ["Les relations entre les grandes puissances restent au centre des préoccupations.", "L'économie mondiale poursuit sa route malgré des vents contraires."], byline: "Rédaction", importance: 'major' },
      articleSecondary: { headline: "Croissance des émergents", subheadline: "La dynamique asiatique se maintient.", body: ["La Chine et l'Inde tirent la croissance mondiale, l'Amérique latine est à la traîne."], importance: 'secondary' },
      articleBrief1: { headline: "Politique monétaire", body: ["Les banques centrales occidentales en mode observation."], importance: 'brief' },
      articleBrief2: { headline: "Commerce international", body: ["Les flux logistiques s'adaptent aux nouvelles normes régionales."], importance: 'brief' },
      marketBrief: "L'actualité macroéconomique qui a rythmé la période."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: { headline: "L'innovation ne s'arrête pas", subheadline: "IA, Cloud et Mobilité au coeur de la croissance.", body: ["Les investissements dans la R&D restent massifs chez les GAFAM.", "Les start-ups lèvent toujours plus de fonds."], byline: "Rédaction", importance: 'major' },
      articleSecondary: { headline: "Régulation du numérique", subheadline: "L'Europe tente d'imposer ses règles.", body: ["La taxation et la protection des données sont les défis de demain pour les géants du web."], importance: 'secondary' },
      articleBrief1: { headline: "Cybersécurité", body: ["Les attaques se multiplient, renforçant le besoin de solutions de protection."], importance: 'brief' },
      articleBrief2: { headline: "Hardware", body: ["La miniaturisation et l'efficacité énergétique au centre des nouvelles puces."], importance: 'brief' },
      marketBrief: "Le Nasdaq reste l'indice directeur pour mesurer la santé de la nouvelle économie."
    }
  };
});

// Helper variables to map crisis IDs to their dates (based on the requested dates)
const CRISIS_MAP: Record<number, string> = {
  1: '2010-05-02', 2: '2010-04-25', 3: '2011-08-07', 4: '2012-07-22', 5: '2013-05-19',
  6: '2015-06-07', 7: '2014-11-23', 8: '2015-08-23', 9: '2016-06-19', 10: '2016-11-06',
  11: '2018-02-04', 12: '2018-07-01', 13: '2018-12-23', 14: '2019-09-15', 15: '2020-02-23',
  16: '2020-03-22', 17: '2021-01-24', 18: '2021-03-21', 19: '2021-09-19', 20: '2021-11-07',
  21: '2022-05-08', 22: '2022-11-06', 23: '2023-03-05', 24: '2023-05-14', 25: '2023-07-09'
};

// Generate stubs for the remaining requested dates so they exist in the dictionary
const remainingDates = [
  '2016-06-19', '2016-11-06', '2018-02-04', '2018-07-01', '2018-12-23', '2019-09-15',
  '2020-03-22', '2021-01-24', '2021-03-21', '2021-09-19', '2021-11-07', '2022-05-08',
  '2022-11-06', '2023-03-05', '2023-05-14', '2023-07-09'
];

remainingDates.forEach(date => {
  NEWS_DATABASE[date] = {
    date: date,
    financial: {
      name: 'Le Figaro Économique',
      edition: 'Édition du Dimanche',
      articleMain: { headline: `Alerte Marchés : Édition spéciale ${date}`, subheadline: "La tension monte sur les places boursières.", body: ["Le contexte macroéconomique se tend brutalement.", "Les investisseurs recherchent des valeurs refuges."], byline: "Jean-Pierre Dupuis", importance: 'major' },
      articleSecondary: { headline: "L'impact sur les devises", subheadline: "Forte volatilité sur le Forex.", body: ["Les opérateurs ajustent leurs portefeuilles en catastrophe."], importance: 'secondary' },
      articleBrief1: { headline: "Bancaires sous pression", body: ["Le secteur financier subit les conséquences directes des incertitudes."], importance: 'brief' },
      articleBrief2: { headline: "La prudence est de mise", body: ["Les volumes d'échanges explosent alors que l'aversion au risque s'installe."], importance: 'brief' },
      marketBrief: "Une semaine décisive s'annonce. Les marchés sont sur le qui-vive."
    },
    international: {
      name: 'Le Monde Économique',
      edition: 'Édition Internationale',
      articleMain: { headline: "Le monde face à une nouvelle crise ?", subheadline: "Les gouvernements mobilisés.", body: ["Les répercussions mondiales de la situation inquiètent les chancelleries.", "Des réunions d'urgence s'organisent au plus haut niveau."], byline: "Marie Lecoq", importance: 'major' },
      articleSecondary: { headline: "Les banques centrales appelées à la rescousse", subheadline: "Que feront la Fed et la BCE ?", body: ["La pression monte sur les autorités monétaires pour qu'elles interviennent rapidement."], importance: 'secondary' },
      articleBrief1: { headline: "Commerce international freiné", body: ["Les turbulences financières risquent d'impacter l'économie réelle à très court terme."], importance: 'brief' },
      articleBrief2: { headline: "Matières premières dans le doute", body: ["Incertitude sur la demande mondiale face au choc économique potentiel."], importance: 'brief' },
      marketBrief: "La communauté internationale scrute avec anxiété l'évolution de la situation financière."
    },
    tech: {
      name: 'Tech & Marchés',
      edition: 'Édition Dominicale',
      articleMain: { headline: "La tech face à la tempête", subheadline: "Les géants du net sauront-ils résister ?", body: ["Les valeurs technologiques testent leur résilience face à la macroéconomie.", "Les valorisations élevées sont remises en question par les marchés."], byline: "Julien Martin", importance: 'major' },
      articleSecondary: { headline: "Les start-ups vulnérables", subheadline: "Le capital-risque pourrait se refermer.", body: ["Le financement de l'innovation est toujours la première victime en cas de crise."], importance: 'secondary' },
      articleBrief1: { headline: "Dépendance asiatique", body: ["Les chaînes d'approvisionnement scrutées à la loupe par les investisseurs."], importance: 'brief' },
      articleBrief2: { headline: "Le cloud, valeur sûre ?", body: ["Certains segments du logiciel B2B semblent offrir une relative protection."], importance: 'brief' },
      marketBrief: "Le Nasdaq, bien qu'éprouvé, cherche à défendre ses niveaux de support majeurs."
    }
  };
});

export function getNewsForDate(date: string): DayNewspaper | null {
  if (NEWS_DATABASE[date]) {
    return NEWS_DATABASE[date];
  }
  
  // Extract year and month to find period
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) return null;
  
  return getNewsForPeriod(dateObj.getFullYear(), dateObj.getMonth() + 1);
}

export function getNewsForPeriod(year: number, month: number): DayNewspaper | null {
  let periodCode = `PERIOD_${year}`;
  
  // Handled quarter/half logic based on provided periods
  if (year >= 2010 && year <= 2011) {
    periodCode += month <= 6 ? '_H1' : '_H2';
  } else if (year === 2016 || (year >= 2018 && year <= 2023 && year !== 2019)) {
    periodCode += month <= 6 ? '_H1' : '_H2';
  } // For 2012-2015, 2017, 2019, 2024 it's just the year
  
  return NEWS_DATABASE[periodCode] || null;
}

export function getNewsForCrisis(crisisId: number): DayNewspaper | null {
  const date = CRISIS_MAP[crisisId];
  if (date && NEWS_DATABASE[date]) {
    return NEWS_DATABASE[date];
  }
  return null;
}
