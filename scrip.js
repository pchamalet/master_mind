/*
developpement jeux mastermind
*/
// besoin pour tout le jeux tableaux valeur reference
const COULEURS_VALIDES = ["R", "J", "V", "B", "O", "M"];

// fonction
//===============fonction CouleurPions =====================
//===     donne donne la couleur du pions              =====
function CouleurPions(valeurPion) {
  // vérification de sécurité
  if (valeurPion < 1 || valeurPion > COULEURS_VALIDES.length) {
    return "Inconnu";
  }
  return COULEURS_VALIDES[valeurPion - 1];
}
// console.log( CouleurPions(1) ); // verif bon fonctionnement

//===============fonction trameAtrouver =====================
//===     donne les couleurs et leur ordre de rangement =====

function trameAtrouver() {
  const resultat = [];

  // boucle pour mettre les 4 pions de couleur

  for (let i = 1; i < 5; i++) {
    let variable = Math.floor(Math.random() * 6) + 1; // +1 car randomme commence à 0
    // console.log(variable);
    resultat.push(CouleurPions(variable));
  }
  return resultat;
}

// console.log(trameAtrouver()); // verif bon fonctionnement

//===============fonction saisiProposition =====================
//===   recupere la proposition du joueur                  =====
function saisiProposition() {
  let proposition = []; // tableau vide au depart
  let saisi = prompt(
    "Entrez 4 couleurs Rouge, Jaune, Vert, Bleu, Orange, Marron  :(ex: R, J, V, B) :",
  ).toUpperCase(); // On met en majuscule pour éviter les erreurs

  // transformation de la chaine de caratere pour le mettre dans le tableau

  for (let i = 0; i < saisi.length; i++) {
    // On vérifie si la lettre tapée fait partie de nos couleurs valides
    if (COULEURS_VALIDES.includes(saisi[i])) {
      proposition.push(saisi[i]);
    }
  }

  // verif que 4 proposition sont faite ave les bonnes couleurs
  if (proposition.length !== 4) {
    console.log(
      "Erreur : vous n'avez pas donné 4 couleurs valides. Recommencez.",
    );
    return false; // pour relancer la demande
  }
  return proposition; // On retourne le tableau final
}

//===============fonction ControlProposition =====================
//=== donne l info sur le nombre de pion                      ====
//==      bien placé & bonne couleur = ok                     ====
//== et   mal placé & bonne couleur = P                       ====
//==      pas la couleur = X                                  ====

function ControlProposition(trameatrouver, proposition) {
  const Infochoix = []; // donne l information sur le resultat
  const EmplacementOk = [];

  // recherche si bonne couleur && bien placé

  let resultOk = 0; // mettre le nombre de bonne couleur et bien placé
  let resultP = 0; // mettre le nombre de mal placé

  // On crée des copies pour pouvoir "marquer" les pions utilisés sans modifier l'original
  // let solutionCheck = [... trameatrouver];
  // let propCheck = [... proposition];
  let solutionCheck = trameatrouver;
  let propCheck = proposition;

  let utiliseDansSolution = [false, false, false, false];
  let utiliseDansProp = [false, false, false, false];

  // 1ère passe : On cherche les "BIEN PLACÉS" (Ok)
  for (let i = 0; i < 4; i++) {
    if (propCheck[i] === solutionCheck[i]) {
      resultOk++;
      utiliseDansSolution[i] = true;
      utiliseDansProp[i] = true;
    }
  }

  // 2ème passe : On cherche les "MAL PLACÉS" (P) parmi ce qui reste
  for (let i = 0; i < 4; i++) {
    if (utiliseDansProp[i]) continue; // Déjà compté en "Ok"

    for (let j = 0; j < 4; j++) {
      if (!utiliseDansSolution[j] && propCheck[i] === solutionCheck[j]) {
        resultP++;
        utiliseDansSolution[j] = true; // On marque ce pion de la solution comme "utilisé"
        break; // On arrête de chercher pour ce pion de la proposition
      }
    }
  }

  // Construction du tableau de retour (ex: ["Ok", "P", "X", "X"])
  const infoChoix = [];
  for (let i = 0; i < resultOk; i++) infoChoix.push("Ok");
  for (let i = 0; i < resultP; i++) infoChoix.push("P");
  while (infoChoix.length < 4) infoChoix.push("X");

  // 2. On détermine si c'est gagné (booléen)
  const victoire = resultOk === 4;

  // 3. On retourne un OBJET contenant toutes les infos
  return {
    indices: infoChoix, // Le tableau ["Ok", "Ok", "X", "X"]
    score: resultOk, // Le nombre 2
    gagne: victoire, // true ou false
  };
}

function creeTableau(
  cotegauche,
  texteamettre,
  positiontext,
  cotedroit,
  longeurchaine,
) {
  // cotegauche, cotedroit definit le caratere ou les carateres de debut et fin de coté du tableau  ex:
  //  Coins : ┌ ┐ └ ┘
  //  Lignes : ─ │ *
  //  Intersections : ├ ┤ ┬ ┴ ┼
  //  texteamettre soit un seul caratere est rempli la ligne avec soit le text sur la ligne
  //  positiontext Centre:"C"  AGauche : "G" aDroite:"D"
  //  longeurchaine la longeur total du tableau
  let cGl = cotegauche.length;
  let cDl = cotedroit.length;
  let Textl = texteamettre.length;
  let Ll = longeurchaine;
  let val = cGl + cDl + Textl;

  // 1. verification si la somme des texts est inferieur à la longeur du tableau
  if (cGl + cDl + Textl > Ll) {
    Ll = cGl + cDl + Textl + 2; // on augmente la longeur du tableau mettre message en fin
  }

  // 1. verification si texeamettre un seul caratere alors remplir la ligne avec
  if (Textl === 1) {
    ligne = cotegauche + texteamettre.repeat(Ll - cGl - cDl) + cotedroit;
  } else {
    // 2. calculer la position du text si vide on met au milieu
    if (positiontext === "G") {
      ligne =
        cotegauche +
        texteamettre +
        " ".repeat(Ll - cGl - cDl - Textl) +
        cotedroit;
    } else if (positiontext === "D") {
      ligne =
        cotegauche +
        " ".repeat(Ll - cGl - cDl - Textl) +
        texteamettre +
        cotedroit;
    } else {
      let espav = Math.floor((Ll - cGl - cDl - Textl) / 2);
      let espap = Ll - cGl - cDl - Textl - espav;
      // console.log ( "espace av :"+espav + "espace ap :"+espap );
      ligne =
        cotegauche +
        " ".repeat(espav) +
        texteamettre +
        " ".repeat(espap) +
        cotedroit;
    }
  }

  if (ligne.length !== longeurchaine) {
    ligne = ligne + "  largeur tableau augmente a : " + ligne.length;
  }
  console.log(ligne);
}


//================ function bilant de partie ==================/

function bilanPartieJouer(tableaudesparties) {
  if (tableaudesparties.length === 0) return  console.log("Aucune partie jouée.");

  // --- 1. INITIALISATION (Avant la boucle) ---
  let nbParties = tableaudesparties.length;
  let min = 11; 
  let max = 0;
  let gagne = 0; 
  let perdu = 0;
  let sommeEssais = 0;

  // --- 2. LA BOUCLE DE CALCUL ---
  for (let i = 0; i < nbParties; i++) {
    let partie = tableaudesparties[i];
    let val = partie.nbessais; 

    // Record Max / Min
    if (val > max) max = val;
    if (val < min) min = val;

    // Compteur Gagne / Perdu
    if (partie.trouve) {
      gagne++;
    } else {
      perdu++;
    }

    // Accumulation pour la moyenne
    sommeEssais += val;
  }

  // --- 3. CALCULS FINAUX (Après la boucle) ---
  let moyenneEssais = (sommeEssais / nbParties).toFixed(1); // .toFixed(1) pour 1 chiffre après la virgule
  let tauxVictoire = ((gagne / nbParties) * 100).toFixed(0);

  // --- 4. AFFICHAGE (Utilisation de ta fonction creeTableau) ---
  console.clear();
  creeTableau("╔", "═", "C", "╗", 40);
  creeTableau("║", "BILAN DES STATISTIQUES", "C", "║", 40);
  creeTableau("╠", "═", "C", "╣", 40);
  creeTableau("║ ", `Parties jouées : ${nbParties}`, "G", "║", 40);
  creeTableau("║ ", `Victoires : ${gagne} (${tauxVictoire}%)`, "G", "║", 40);
  creeTableau("║ ", `Défaites  : ${perdu}`, "G", "║", 40);
  creeTableau("║ ", `Record (Min) : ${min} coups`, "G", "║", 40);
  creeTableau("║ ", `Moyenne : ${moyenneEssais} coups/partie`, "G", "║", 40);
  creeTableau("╚", "═", "C", "╝", 40);
}


//=============fonction affichage du resultat==========
// boucle tant que le resultat pas trouver ou max 10 tantative
// garde les essais au fur et a mesure

function afficheResultat(tramexx) {
  // entete

  let NombrePartie = 1; // info sur le nombre de partie
  let FinNouvellePartie = false; // boolean indique si l on veut faire une nouvelle partie
  let suiviNombrePartie = []; // init tableau suivinombre de partie

  while (FinNouvellePartie === false) {
    // --- RESET POUR CHAQUE NOUVELLE PARTIE ---
    let FinPartie = false; // boolean indique si trouvé ou si plus de 10 tantative
    let NombreEssais = 1; // info sur le nombre d'essai de 10 tantative
    let suiviResultatPartie = []; // historique de la partie(le tableau d'objets)

    while (FinPartie === false) {
      let essai = saisiProposition(); // saisi de la proposition
      let resultat = ControlProposition(tramexx, essai); // on recupere les infos

      // 1. on sauvegarde l'essais dans l objet SuivitResultatPartie on trouve numeroEssai , proposition, infochoix, trouve]
      // --- SAUVEGARDE DE L'ESSAI ---
      // On crée l'objet et on l'ajoute au tableau avec .push()
      let resumeEssai = {
        numeroEssai: NombreEssais,
        proposition: essai,
        infoChoix: resultat.indices,
        trouve: resultat.gagne,
      };

      suiviResultatPartie.push(resumeEssai);
      //2.  --- AFFICHAGE DE L'HISTORIQUE COMPLET ---
      console.clear(); // Efface la console pour un affichage propre
      for (let i = 1; i < 10; i++) {
        console.log(`ligne ${i} `);
      }
      let LargeurTableau = 60;

      creeTableau("┌", "-", "C", "┐", LargeurTableau);
      creeTableau("│ ", "Jeux mastermind", "C", " │", LargeurTableau);
      creeTableau("├ ", "-", "C", "┤", LargeurTableau);
      creeTableau(
        "│ ",
        "essais N° " + NombreEssais + " /10 ",
        "C",
        " │",
        LargeurTableau,
      );

      // 3. On boucle sur notre tableau de sauvegarde pour tout réafficher
      suiviResultatPartie.forEach((tour) => {

        nbt = tour.numeroEssai < 10 ?  " "+ tour.numeroEssai : tour.numeroEssai ; // pour toujpurs avoir 2 carateres
        vChoix= tour.proposition.length !== 4 ?  ".,.,.,." : tour.proposition ; // pour toujpurs avoir 4 carateres
        let ligne =
          "Essai n°" +
          nbt +
          " | " +
          "Choix: " +
          vChoix  +
          " | " +
          "Indices: " +
          tour.infoChoix;

        creeTableau("│   ", ligne, "G", " │", LargeurTableau);
      });

      // 4. Vérification de victoire
      if (resultat.gagne === true) {
        creeTableau("┌", "-", "C", "┐", LargeurTableau);
        creeTableau(
          "│ ",
          "BRAVO ! Vous avez trouvé : " + tramexx.join(" "),
          "C",
          " │",
          LargeurTableau,
        );
        creeTableau("└", "-", "C", "┘", LargeurTableau);
        FinPartie = true; // On arrête la boucle
      } else {
        // 5. Gestion de la défaite (après 10 essais)
        if (NombreEssais >= 10) {
          creeTableau("┌", "-", "C", "┐", LargeurTableau);
          creeTableau(
            "│ ",
            "PERDU... La solution était : " + tramexx.join(" "),
            "C",
            " │",
            LargeurTableau,
          );
          creeTableau("└", "-", "C", "┘", LargeurTableau);
          FinPartie = true; // On arrête la boucle
        } else {
          creeTableau("│ ", "x  x  x  x  (Caché) ", "C", " │", LargeurTableau);
          creeTableau("└", "-", "C", "┘", LargeurTableau);
          NombreEssais++; // On passe à l'essai suivant
        }
      }
    }
    //console.log("sortie de la boucle partie demande si nouvelle partie");
    let dernierEssai = suiviResultatPartie[suiviResultatPartie.length - 1];
    let resumePartie = {
      numeropartie: NombrePartie,
      nbessais: dernierEssai.numeroEssai,
      trouve: dernierEssai.trouve,
    };

    suiviNombrePartie.push(resumePartie);
    let reponseSaisi = prompt("Voulez-vous rejouer ? (O/N) :");
    let reponse = reponseSaisi ? reponseSaisi.toUpperCase() : "N"; // Sécurité si prompt annulé
    if (reponse === "N" || reponse === "NON") {
      FinNouvellePartie = true;

      bilanPartieJouer(suiviNombrePartie);

    /*  creeTableau("┌", "-", "C", "┐", LargeurTableau);
      creeTableau(
        "│ ",
        "Merci d'avoir joué ! Voici votre bilan :",
        suiviNombrePartie,
        "C",
        " │",
        LargeurTableau,
      );
      creeTableau("└", "-", "C", "┘", LargeurTableau);

      //console.log("Merci d'avoir joué ! Voici votre bilan :", suiviNombrePartie);

      */
    } else {
      NombrePartie++;
      tramexx = trameAtrouver(); // nouvelle trame
// console.log("La solution cachée est :", tramexx); pour le debug 

    }
  }
}



// initialisation du jeux

// --- Lancement du jeu ---
const solution = trameAtrouver();


// 10 lignes pour voir sous la boite du promt
for (let i = 1; i < 10; i++) {
  console.log(`ligne ${i} `);
}

// console.log("La solution cachée est :", solution); pour le debug

afficheResultat(solution);
