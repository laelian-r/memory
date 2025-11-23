// Sélection de toutes les cartes dans le DOM
const cards = document.querySelectorAll(".cards");

const body = document.querySelector("body");

// Compteur pour savoir combien de cartes le joueur a retournées dans le tour (0, 1, ou 2)
let user_return = 0;
// Compteur du nombre total de cartes retournées dans le jeu
let game_return = 0;
// Références aux deux cartes actuellement retournées
let firstCard;
let secondCard;
// Joueur (1 ou 2)
let currentPlayer = 1;
// Définition des couleurs et bordures pour chaque joueur
const playerColors = {
	color_1: "#8DD8F7",
	border_1: "#436781",
	color_2: "#5AFFAF",
	border_2: "#35CA6B",
};

// Tableau initial avec des paires de valeurs pour les cartes
let tab = [
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
];
// Tableau résultat qui contiendra les valeurs mélangées
let result = [];

// Compteur pour les paires trouvées par chaque joueur
let pairsFound = { player1: 0, player2: 0 };

// Mélange aléatoire : tant que des éléments restent dans tab, on en prend un au hasard et on le déplace dans result
while (tab.length > 0) {
	let random = Math.floor(Math.random() * tab.length);
	result.push(tab[random]);
	tab = tab.slice(0, random).concat(tab.slice(random + 1));
}

// Parcours de toutes les cartes du DOM pour initialiser leur contenu et attacher les écouteurs
for (let i = 0; i < cards.length; i++) {
	const element = cards[i];
	// Affecte le texte et un attribut data qui identifie la valeur de la carte
	element.textContent = result[i];
	element.dataset.indexNumber = result[i];
	// Position de la carte (1..n) pour l'accessibilité
	element.dataset.position = i + 1;
	// Attribut aria-label initial pour les utilisateurs malvoyants
	element.setAttribute("aria-label", `Carte ${i + 1}, face cachée`);

	// Ajoute le gestionnaire de clic pour chaque carte
	cards[i].addEventListener("click", () => {
		// Ignorer les clics sur des cartes déjà appariées
		if (element.classList.contains("matched")) return;

		// Si aucune carte n'a encore été retournée dans ce tour, traiter comme la première carte
		if (user_return === 0) {
			firstCard = element;
			// Mettre à jour aria-label : carte visible avec valeur
			firstCard.setAttribute(
				"aria-label",
				`Carte ${firstCard.dataset.position}, face visible, valeur ${firstCard.dataset.indexNumber}`
			);
			// Appliquer le style du joueur courant sur la carte retournée
			firstCard.style.backgroundColor = playerColors["color_" + currentPlayer];
			const borderColor = playerColors["border_" + currentPlayer];
			firstCard.style.borderRight = `4px solid ${borderColor}`;
			firstCard.style.borderBottom = `4px solid ${borderColor}`;
			firstCard.style.color = "black";
			// Incrémenter le compteur local pour indiquer qu'une carte est retournée
			user_return++;
		}

		// Si une carte a déjà été retournée, traiter comme la deuxième carte
		if (user_return === 1) {
			secondCard = element;
			// Si le joueur clique deux fois la même carte, on l'ignore
			if (firstCard === secondCard) {
				return;
			}
			// Mettre à jour aria-label pour la deuxième carte
			secondCard.setAttribute(
				"aria-label",
				`Carte ${secondCard.dataset.position}, face visible, valeur ${secondCard.dataset.indexNumber}`
			);
			// Appliquer le style du joueur courant sur la deuxième carte
			secondCard.style.backgroundColor = playerColors["color_" + currentPlayer];
			const borderColor2 = playerColors["border_" + currentPlayer];
			secondCard.style.borderRight = `4px solid ${borderColor2}`;
			secondCard.style.borderBottom = `4px solid ${borderColor2}`;
			secondCard.style.color = "black";
			// Incrémenter pour indiquer que deux cartes sont maintenant retournées
			user_return++;

			// Vérifier si les deux cartes ont la même valeur
			if (firstCard.dataset.indexNumber === secondCard.dataset.indexNumber) {
				// Réinitialiser le compteur local et marquer les cartes comme appariées
				user_return = 0;
				game_return += 2;
				firstCard.classList.add("matched");
				secondCard.classList.add("matched");
				// Mettre à jour aria-label pour indiquer qu'elles sont appariées
				firstCard.setAttribute(
					"aria-label",
					`Carte ${firstCard.dataset.position}, appariée, valeur ${firstCard.dataset.indexNumber}`
				);
				secondCard.setAttribute(
					"aria-label",
					`Carte ${secondCard.dataset.position}, appariée, valeur ${secondCard.dataset.indexNumber}`
				);
				// Incrémenter le compteur de paires trouvées pour le joueur courant
				pairsFound["player" + currentPlayer]++;
			} else {
				// Si elles ne correspondent pas, on les retourne et on change de joueur
				setTimeout(() => {
					user_return = 0;
					// Remettre le style par défaut (carte face cachée) pour la première carte
					firstCard.style.backgroundColor = "#FCE679";
					firstCard.style.borderRight = "";
					firstCard.style.borderBottom = "";
					firstCard.style.color = "#FCE679";
					// Remettre aria-label : face cachée
					firstCard.setAttribute(
						"aria-label",
						`Carte ${firstCard.dataset.position}, face cachée`
					);

					// Remettre le style par défaut pour la deuxième carte
					secondCard.style.backgroundColor = "#FCE679";
					secondCard.style.borderRight = "";
					secondCard.style.borderBottom = "";
					secondCard.style.color = "#FCE679";
					// Remettre aria-label : face cachée
					secondCard.setAttribute(
						"aria-label",
						`Carte ${secondCard.dataset.position}, face cachée`
					);
					// Changer le joueur courant (1 <-> 2)
					if (currentPlayer === 1) {
						currentPlayer = 2;
					} else {
						currentPlayer = 1;
					}
				}, 500);
			}
		}

		// Vérifier si toutes les cartes sont appariées
		if (game_return === cards.length) {
			// Crée le conteneur modal dynamiquement et affiche les scores
			const bg = document.createElement("div");
			bg.className = "bg";

			const modal = document.createElement("div");
			modal.className = "modal";

			modal.innerHTML = `
        <h1>Résultats</h1>
        <ul>
          <li>
            <img src="/public/assets/Players-1.png" alt="Joueur 1" />
            <h2>${pairsFound.player1}</h2>
          </li>
          <li>
            <img src="/public/assets/Players-2.png" alt="Joueur 2" />
            <h2>${pairsFound.player2}</h2>
          </li>
        </ul>
        <div class="buttons">
          <button type="button">Rejouer</button>
          <a href="/index.html" class="close">Fermer</a>
        </div>
      `;

			// Attacher le modal au DOM
			bg.appendChild(modal);
			document.body.appendChild(bg);

			// Rendre le bouton 'Fermer' fonctionnel : supprime le modal et le fond
			const closeBtn = modal.querySelector("button");
			closeBtn.addEventListener("click", () => {
				location.reload();
			});
		}
	});
}
