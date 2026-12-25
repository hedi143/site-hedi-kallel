// [question, choix, index de la bonne réponse]
const QUESTIONS = [
  ["Que signifie HTML ?", ["HyperText Markup Language", "High Tech Modern Language", "Hyper Transfer Mail Link"], 0],
  ["Quelle balise contient le menu de navigation ?", ["<menu-bar>", "<nav>", "<section>"], 1],
  ["Quel attribut décrit une image ?", ["title", "src", "alt"], 2],
  ["Quelle propriété CSS change la couleur du texte ?", ["color", "text-color", "font-color"], 0],
  ["Quel sélecteur CSS cible la classe « carte » ?", ["#carte", ".carte", "carte"], 1],
  ["Que fait display: flex ?", ["Cache l’élément", "Ajoute une bordure", "Active la disposition flexible"], 2],
  ["Quel mot-clé déclare une constante en JavaScript ?", ["const", "var", "fixed"], 0],
  ["Comment sélectionner l’élément d’id « nom » ?", ["getElement('nom')", "getElementById('nom')", "selectId('nom')"], 1],
  ["Quel évènement se produit à l’envoi d’un formulaire ?", ["click", "send", "submit"], 2],
  ["Quelle balise crée un lien ?", ["<a>", "<link>", "<href>"], 0]
];
const zone = document.getElementById("questions");
const resultat = document.getElementById("resultat");
const form = document.getElementById("quiz");

QUESTIONS.forEach(([question, choix], i) => {
  const bloc = document.createElement("fieldset");
  const titre = document.createElement("legend");
  titre.textContent = `${i + 1}. ${question}`;
  bloc.append(titre);
  choix.forEach((texte, j) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "q" + i;
    radio.value = j;
    radio.required = true;
    label.append(radio, " " + texte);
    bloc.append(label);
  });
  zone.append(bloc);
});

form.addEventListener("submit", e => {
  e.preventDefault();
  let note = 0;
  const liste = document.createElement("ol");
  QUESTIONS.forEach(([question, choix, bonne], i) => {
    const juste = Number(form.elements["q" + i].value) === bonne;
    if (juste) note++;
    const li = document.createElement("li");
    li.className = juste ? "juste" : "faux";
    li.textContent = `${juste ? "Juste" : "Faux"}. ${question} Réponse : ${choix[bonne]}`;
    liste.append(li);
  });
  const titre = document.createElement("h2");
  titre.textContent = `Votre note : ${note} / ${QUESTIONS.length}`;
  resultat.replaceChildren(titre, liste);
  resultat.scrollIntoView({ behavior: "smooth" });
});
form.addEventListener("reset", () => resultat.replaceChildren());
