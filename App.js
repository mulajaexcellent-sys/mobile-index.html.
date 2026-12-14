
const pumpStatus = document.getElementById("pumpStatus");
const statusDescription = document.getElementById("statusDescription");
const statusLight = document.getElementById("statusLight");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const commandMessage = document.getElementById("commandMessage");
const historyBox = document.getElementById("history");
const clearHistory = document.getElementById("clearHistory");

let pumpRunning = false;
let events = [];

function updateStatus() {
  if (pumpRunning) {
    pumpStatus.textContent = "En marche";
    pumpStatus.style.color = "#65e0a8";
    statusDescription.textContent = "Fonctionnement simulé";
    statusLight.style.background = "#45d995";
    commandMessage.textContent = "Pompe démarrée en mode démonstration.";
  } else {
    pumpStatus.textContent = "À l'arrêt";
    pumpStatus.style.color = "#f3a0a0";
    statusDescription.textContent = "Pompe arrêtée en simulation";
    statusLight.style.background = "#e45c65";
    commandMessage.textContent = "Pompe arrêtée en mode démonstration.";
  }
}

function addEvent(message) {
  const event = {
    message: message,
    date: new Date().toLocaleString("fr-FR")
  };

  events.unshift(event);
  events = events.slice(0, 20);

  renderHistory();
}

function renderHistory() {
  if (events.length === 0) {
    historyBox.innerHTML =
      '<p class="muted">Aucune alerte enregistrée.</p>';
    return;
  }

  historyBox.replaceChildren();

  events.forEach(event => {
    const item = document.createElement("div");
    const message = document.createElement("strong");
    const time = document.createElement("time");

    item.className = "history-item";
    message.textContent = event.message;
    time.textContent = event.date;

    item.append(message, time);
    historyBox.appendChild(item);
  });
}

startBtn.addEventListener("click", () => {
  if (pumpRunning) {
    commandMessage.textContent = "La pompe est déjà en marche.";
    return;
  }

  pumpRunning = true;
  updateStatus();
  addEvent("Démarrage simulé de la pompe.");
});

stopBtn.addEventListener("click", () => {
  if (!pumpRunning) {
    commandMessage.textContent = "La pompe est déjà à l'arrêt.";
    return;
  }

  pumpRunning = false;
  updateStatus();
  addEvent("Arrêt simulé de la pompe.");
});

clearHistory.addEventListener("click", () => {
  events = [];
  renderHistory();
  commandMessage.textContent = "Historique de démonstration effacé.";
});

updateStatus();
renderHistory();

// Installation du service worker PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => {
        console.error("Service Worker :", error);
      });
  });
}
