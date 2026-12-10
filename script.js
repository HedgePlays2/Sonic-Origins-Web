// Game links are kept directly on the Play buttons in index.html.
// Open each game in a new tab so its own controls and fullscreen mode work normally.
document.querySelectorAll(".play").forEach(link => {
  link.addEventListener("click", () => {
    link.setAttribute("aria-label", "Launching " + link.closest(".game").querySelector("h2").textContent);
  });
});