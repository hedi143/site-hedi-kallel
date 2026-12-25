// Liens des réseaux sociaux
document.querySelectorAll(".social").forEach(box => {
  for (const [nom, url] of Object.entries(LIENS)) {
    const a = document.createElement("a");
    a.textContent = nom;
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else { a.title = "Lien à ajouter dans js/liens.js"; a.className = "vide"; }
    box.append(a);
  }
});
// Menu sur mobile
const bouton = document.getElementById("menu");
bouton.addEventListener("click", () => {
  const ouvert = document.body.classList.toggle("ouvert");
  bouton.setAttribute("aria-expanded", ouvert);
});
// Emplacement visible tant que la photo ou la vidéo n'est pas ajoutée
document.querySelectorAll(".photo img, .photo video").forEach(m => {
  const manque = () => {
    const d = document.createElement("div");
    d.className = "manque";
    d.textContent = "À ajouter : " + m.getAttribute("src");
    m.replaceWith(d);
  };
  m.addEventListener("error", manque);
  if (m.error || (m.complete && m.naturalWidth === 0)) manque();
});
