// Gestion des corrigés masqués
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("button[data-corrige]");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-corrige");
      const corrige = document.getElementById(targetId);
      const expanded = btn.getAttribute("aria-expanded") === "true";

      corrige.style.display = expanded ? "none" : "block";
      corrige.setAttribute("aria-hidden", expanded ? "true" : "false");
      btn.setAttribute("aria-expanded", !expanded);
    });
  });
});
