/* ==========================================================================
   Script de recherche, filtrage et tri des vols — Tekup Voyage (vols.html)
   Charge les données depuis data/vols.json via fetch(), lit les paramètres
   d'URL envoyés par index.html et génère les liens de réservation WhatsApp.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Numéro WhatsApp de l'agence (format international sans "+" ni espaces)
  const NUMERO_WHATSAPP = "21620000123";

  // Références aux éléments du DOM
  const filtreForm = document.getElementById("filtre-vols-form");
  const selectFrom = document.getElementById("filtre-from");
  const selectTo = document.getElementById("filtre-to");
  const inputDate = document.getElementById("filtre-date");
  const inputPassagers = document.getElementById("filtre-passagers");
  const inputPrixMax = document.getElementById("filtre-prix-max");
  const checkboxDirect = document.getElementById("filtre-direct");
  const selectTri = document.getElementById("filtre-tri");
  const btnReset = document.getElementById("btn-reset-filtres");

  const compteurVols = document.getElementById("compteur-vols");
  const tbodyVols = document.getElementById("tableau-vols-body");
  const zoneTableau = document.getElementById("zone-tableau-vols");
  const messageAucunResultat = document.getElementById("aucun-resultat");
  const zoneErreur = document.getElementById("erreur-chargement");
  const texteErreur = document.getElementById("texte-erreur");
  const btnReessayer = document.getElementById("btn-reessayer");
  const btnResetVide = document.getElementById("btn-reset-vide");

  // Liste complète des vols chargés depuis le fichier JSON
  let tousLesVols = [];

  /**
   * Pré-remplit les champs de filtre à partir des paramètres de l'URL
   * (envoyés par le formulaire GET de index.html ou les liens de destinations.html).
   */
  function preRemplirDepuisURL() {
    const params = new URLSearchParams(window.location.search);

    const paramFrom = params.get("from");
    const paramTo = params.get("to");
    const paramDate = params.get("date");
    const paramPassagers = params.get("passagers");

    if (paramFrom && valeurExisteDansSelect(selectFrom, paramFrom)) {
      selectFrom.value = paramFrom;
    }

    if (paramTo && valeurExisteDansSelect(selectTo, paramTo)) {
      selectTo.value = paramTo;
    }

    if (paramDate) {
      inputDate.value = paramDate;
    }

    if (paramPassagers) {
      const nb = parseInt(paramPassagers, 10);
      if (!Number.isNaN(nb) && nb >= 1 && nb <= 9) {
        inputPassagers.value = String(nb);
      }
    }
  }

  /**
   * Vérifie qu'une option correspondant à la valeur existe dans un <select>.
   */
  function valeurExisteDansSelect(selectElement, valeur) {
    return Array.from(selectElement.options).some((opt) => opt.value === valeur);
  }

  /**
   * Formate un montant entier en dinars tunisiens (ex : 1 490 TND).
   */
  function formaterPrix(montant) {
    return `${montant.toLocaleString("fr-FR")} TND`;
  }

  /**
   * Construit l'URL WhatsApp pré-remplie avec les détails du vol sélectionné.
   */
  function creerLienWhatsApp(vol, dateChoisie, passagers) {
    const dateTexte = dateChoisie ? dateChoisie : "Date flexible / à préciser";
    const total = vol.prix * passagers;
    const libelleEscale = vol.escale === 0 ? "Vol direct" : "1 escale";

    const message =
      `Bonjour Tekup Voyage, je souhaite réserver le vol ${vol.id} (${vol.cie}) ` +
      `de ${vol.from} vers ${vol.to}, départ à ${vol.dep} (arrivée ${vol.arr}, ${libelleEscale}). ` +
      `Date : ${dateTexte} | Passagers : ${passagers} | Tarif indicatif total : ${formaterPrix(total)}.`;

    return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Crée une cellule <td> avec un attribut data-label pour l'affichage mobile.
   */
  function creerCellule(labelMobile, classes) {
    const td = document.createElement("td");
    td.setAttribute("data-label", labelMobile);
    if (classes) {
      td.className = classes;
    }
    return td;
  }

  /**
   * Affiche la liste des vols filtrés et triés dans le tableau de style aéroport.
   */
  function afficherVols(vols) {
    tbodyVols.innerHTML = "";

    const nb = vols.length;
    compteurVols.textContent =
      nb <= 1 ? `${nb} vol affiché` : `${nb} vols affichés`;

    if (nb === 0) {
      zoneTableau.classList.add("d-none");
      messageAucunResultat.classList.remove("d-none");
      return;
    }

    messageAucunResultat.classList.add("d-none");
    zoneTableau.classList.remove("d-none");

    const passagers = Math.max(1, parseInt(inputPassagers.value, 10) || 1);
    const dateChoisie = inputDate.value;

    const fragment = document.createDocumentFragment();

    vols.forEach((vol) => {
      const tr = document.createElement("tr");

      // Colonne Vol & Compagnie
      const tdVol = creerCellule("Vol / Compagnie", "col-vol");
      const codeSpan = document.createElement("span");
      codeSpan.className = "flight-code d-block";
      codeSpan.textContent = vol.id;
      const cieSpan = document.createElement("span");
      cieSpan.className = "flight-airline";
      cieSpan.textContent = vol.cie;
      tdVol.append(codeSpan, cieSpan);

      // Colonne Trajet
      const tdTrajet = creerCellule("Trajet", "col-trajet");
      const routeSpan = document.createElement("span");
      routeSpan.className = "flight-route";
      routeSpan.textContent = `${vol.from} → ${vol.to}`;
      tdTrajet.appendChild(routeSpan);

      // Colonne Horaires (en gras, façon panneau d'aéroport)
      const tdHoraires = creerCellule("Horaires", "col-horaires");
      const heureSpan = document.createElement("span");
      heureSpan.className = "flight-time";
      heureSpan.textContent = `${vol.dep} – ${vol.arr}`;
      tdHoraires.appendChild(heureSpan);

      // Colonne Durée & Escale
      const tdDuree = creerCellule("Durée / Escale", "col-duree");
      const dureeSpan = document.createElement("span");
      dureeSpan.className = "d-block fw-semibold";
      dureeSpan.textContent = vol.duree;
      const escaleBadge = document.createElement("span");
      escaleBadge.className =
        vol.escale === 0 ? "badge-direct" : "badge-escale";
      escaleBadge.textContent = vol.escale === 0 ? "Direct" : "1 escale";
      tdDuree.append(dureeSpan, escaleBadge);

      // Colonne Prix (jaune soleil sur fond bleu nuit)
      const tdPrix = creerCellule("Tarif indicatif", "col-prix");
      const prixUnitaire = document.createElement("span");
      prixUnitaire.className = "flight-price d-block";
      prixUnitaire.textContent = formaterPrix(vol.prix);
      tdPrix.appendChild(prixUnitaire);

      if (passagers > 1) {
        const sousTotal = document.createElement("span");
        sousTotal.className = "flight-total-note";
        sousTotal.textContent = `Total ${passagers} pers. : ${formaterPrix(vol.prix * passagers)}`;
        tdPrix.appendChild(sousTotal);
      }

      // Colonne Action (bouton Réserver WhatsApp)
      const tdAction = creerCellule("Réservation", "col-action text-lg-end");
      const lienWa = document.createElement("a");
      lienWa.href = creerLienWhatsApp(vol, dateChoisie, passagers);
      lienWa.target = "_blank";
      lienWa.rel = "noopener noreferrer";
      lienWa.className = "btn btn-sm btn-reserver";
      lienWa.setAttribute(
        "aria-label",
        `Réserver le vol ${vol.id} de ${vol.from} à ${vol.to} sur WhatsApp`
      );

      const iconeWa = document.createElement("i");
      iconeWa.className = "bi bi-whatsapp me-1";
      iconeWa.setAttribute("aria-hidden", "true");
      lienWa.append(iconeWa, document.createTextNode("Réserver"));
      tdAction.appendChild(lienWa);

      tr.append(tdVol, tdTrajet, tdHoraires, tdDuree, tdPrix, tdAction);
      fragment.appendChild(tr);
    });

    tbodyVols.appendChild(fragment);
  }

  /**
   * Applique tous les filtres actifs et le critère de tri choisi.
   */
  function filtrerEtTrier() {
    if (tousLesVols.length === 0) {
      return;
    }

    const fromVal = selectFrom.value;
    const toVal = selectTo.value;
    const prixMaxVal = parseFloat(inputPrixMax.value);
    const directOnly = checkboxDirect.checked;
    const triVal = selectTri.value;

    const resultat = tousLesVols.filter((vol) => {
      if (fromVal && vol.from !== fromVal) {
        return false;
      }
      if (toVal && vol.to !== toVal) {
        return false;
      }
      if (!Number.isNaN(prixMaxVal) && prixMaxVal > 0 && vol.prix > prixMaxVal) {
        return false;
      }
      if (directOnly && vol.escale !== 0) {
        return false;
      }
      return true;
    });

    resultat.sort((a, b) => {
      if (triVal === "prix-asc") {
        return a.prix - b.prix;
      }
      if (triVal === "prix-desc") {
        return b.prix - a.prix;
      }
      if (triVal === "dep-asc") {
        return a.dep.localeCompare(b.dep);
      }
      return 0;
    });

    afficherVols(resultat);
  }

  /**
   * Réinitialise l'ensemble des filtres et réaffiche tous les vols.
   */
  function reinitialiserFiltres() {
    selectFrom.value = "";
    selectTo.value = "";
    inputDate.value = "";
    inputPassagers.value = "1";
    inputPrixMax.value = "";
    checkboxDirect.checked = false;
    selectTri.value = "prix-asc";

    // Nettoie les paramètres de la barre d'adresse sans recharger la page
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    filtrerEtTrier();
  }

  /**
   * Charge les vols depuis data/vols.json avec gestion explicite des erreurs.
   */
  async function chargerVols() {
    zoneErreur.classList.add("d-none");
    compteurVols.textContent = "Chargement des vols en cours…";

    try {
      const reponse = await fetch("data/vols.json");
      if (!reponse.ok) {
        throw new Error(`Erreur HTTP ${reponse.status} (${reponse.statusText})`);
      }

      const donnees = await reponse.json();
      if (!Array.isArray(donnees)) {
        throw new Error("Le format du fichier data/vols.json est invalide.");
      }

      tousLesVols = donnees;
      filtrerEtTrier();
    } catch (erreur) {
      zoneTableau.classList.add("d-none");
      messageAucunResultat.classList.add("d-none");
      compteurVols.textContent = "Impossible de charger les vols";
      texteErreur.textContent =
        `Le chargement des horaires depuis data/vols.json a échoué (${erreur.message}). ` +
        "Si vous avez ouvert ce fichier directement en mode local (file://), lancez le projet avec l'extension Live Server de VS Code.";
      zoneErreur.classList.remove("d-none");
    }
  }

  // Écouteurs d'événements sur les filtres
  filtreForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filtrerEtTrier();
  });

  [selectFrom, selectTo, inputDate, inputPassagers, inputPrixMax, checkboxDirect, selectTri].forEach(
    (champ) => {
      champ.addEventListener("input", filtrerEtTrier);
      champ.addEventListener("change", filtrerEtTrier);
    }
  );

  btnReset.addEventListener("click", reinitialiserFiltres);
  btnResetVide.addEventListener("click", reinitialiserFiltres);
  btnReessayer.addEventListener("click", chargerVols);

  // Initialisation au chargement de la page
  preRemplirDepuisURL();
  chargerVols();
});
