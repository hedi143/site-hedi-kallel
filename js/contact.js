document.getElementById("contact").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const corps = `${v("msg")}\n\n${v("nom")} (${v("email")})`;
  location.href = `mailto:kallelhedihedi@gmail.com?subject=${encodeURIComponent(v("sujet"))}&body=${encodeURIComponent(corps)}`;
  document.getElementById("info").textContent = "Votre messagerie s’ouvre : cliquez sur Envoyer.";
});
