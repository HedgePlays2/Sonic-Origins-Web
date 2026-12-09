(() => {
  "use strict";
  const games = {
    sonic1: { name: "Sonic 1 Forever", url: "https://s1f.t4ctica1yt.workers.dev/", note: "Sonic 1 Forever will open in a new tab." },
    sonic2: { name: "Sonic 2 Absolute", url: "https://s2a.t4ctica1yt.workers.dev/", note: "Sonic 2 Absolute will open in a new tab." },
    soniccd: { name: "Sonic CD", url: "https://hedgeplays2.github.io/Sonic-CD-Web/", note: "Sonic CD will open in a new tab." },
    sonic3: { name: "Sonic 3 A.I.R.", url: "https://projects.sappharad.com/s3air_ios/20260328_beta/sonic3air_web.html", note: "Sonic 3 A.I.R. will open in a new tab.", footnote: "Reminder: you must provide your own original Sonic 3 & Knuckles ROM. The launcher does not provide game data." }
  };

  const launchDialog = document.getElementById("launch-dialog");
  const launchTitle = document.getElementById("launch-title");
  const launchNote = document.getElementById("launch-note");
  const launchFootnote = document.getElementById("launch-footnote");
  const launchConfirm = document.getElementById("launch-confirm");
  const settingsDialog = document.getElementById("settings-dialog");
  let selectedGame = null;

  function showLaunch(id) {
    const game = games[id];
    if (!game) return;
    selectedGame = game;
    launchTitle.textContent = game.name;
    launchNote.textContent = game.note;
    launchFootnote.textContent = game.footnote || "If the new tab does not open, allow pop-ups for this site.";
    launchConfirm.href = game.url;
    launchDialog.showModal();
  }

  document.querySelectorAll("[data-launch]").forEach(button => {
    button.addEventListener("click", () => showLaunch(button.dataset.launch));
  });
  document.getElementById("launch-close").addEventListener("click", () => launchDialog.close());
  document.getElementById("launch-cancel").addEventListener("click", () => launchDialog.close());
  launchConfirm.addEventListener("click", () => {
    if (selectedGame) launchConfirm.href = selectedGame.url;
    launchDialog.close();
  });

  document.getElementById("settings-open").addEventListener("click", () => settingsDialog.showModal());
  document.getElementById("settings-close").addEventListener("click", () => settingsDialog.close());
  document.getElementById("settings-done").addEventListener("click", () => settingsDialog.close());

  const reduceMotion = document.getElementById("reduce-motion");
  const compactCards = document.getElementById("compact-cards");
  try {
    reduceMotion.checked = localStorage.getItem("sow-reduce-motion") === "true";
    compactCards.checked = localStorage.getItem("sow-compact-cards") === "true";
  } catch (_) {}
  function applySettings() {
    document.body.classList.toggle("reduce-motion", reduceMotion.checked);
    document.body.classList.toggle("compact", compactCards.checked);
    try {
      localStorage.setItem("sow-reduce-motion", String(reduceMotion.checked));
      localStorage.setItem("sow-compact-cards", String(compactCards.checked));
    } catch (_) {}
  }
  reduceMotion.addEventListener("change", applySettings);
  compactCards.addEventListener("change", applySettings);
  applySettings();

  const search = document.getElementById("game-search");
  const cards = [...document.querySelectorAll(".game-card")];
  const noResults = document.getElementById("no-results");
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const match = (card.dataset.search + " " + card.textContent).toLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    noResults.hidden = visible !== 0;
  });

  [launchDialog, settingsDialog].forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  });
})();