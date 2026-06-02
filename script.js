// Message de vérification dans la console du navigateur
console.log("=========================================");
console.log("Application IISGA - Git & Netlify chargée");
console.log("Statut : Script JS fonctionnel !");
console.log("=========================================");

// Une petite interaction simple pour tester
document.addEventListener("DOMContentLoaded", () => {
    const badge = document.querySelector(".badge");
    if (badge) {
        badge.addEventListener("click", () => {
            alert("Bravo ! Le déploiement continu est opérationnel.");
        });
    }
});