const envelope = document.getElementById("envelope");
const hint = document.getElementById("hint");

function toggleEnvelope() {
  const isOpen = envelope.classList.toggle("is-open");
  envelope.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    hint.textContent = "Desliza dentro de la carta para ver tu boleto";
  } else {
    hint.textContent = "Toca el sobre para abrirlo";
  }
}

envelope.addEventListener("click", (event) => {
  if (envelope.classList.contains("is-open") && event.target.closest(".letter-inner")) {
    return;
  }
  toggleEnvelope();
});

envelope.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleEnvelope();
  }
});
