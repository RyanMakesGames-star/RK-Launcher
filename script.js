const tiles = [
  document.getElementById("game1"),
  document.getElementById("game2")
];

let selected = 0;

function updateSelection() {
  tiles.forEach((t, i) => {
    t.classList.toggle("selected", i === selected);
  });
}

function openGame(i) {
  if (i === 0) {
    window.location.href = "https://ryanmakesgames-star.github.io/flappy-game/";
  }
  if (i === 1) {
    window.location.href = "https://ryanmakesgames-star.github.io/Car-Game/";
  }
}

// Mouse
tiles.forEach((tile, i) => {
  tile.onclick = () => openGame(i);
});

// Keyboard
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") {
    selected = Math.min(selected + 1, tiles.length - 1);
    updateSelection();
  }
  if (e.key === "ArrowLeft") {
    selected = Math.max(selected - 1, 0);
    updateSelection();
  }
  if (e.key === "Enter") {
    openGame(selected);
  }
});

// Xbox Controller
setInterval(() => {
  const gp = navigator.getGamepads()[0];
  if (!gp) return;

  if (gp.axes[0] > 0.5) {
    selected = Math.min(selected + 1, tiles.length - 1);
    updateSelection();
  }

  if (gp.axes[0] < -0.5) {
    selected = Math.max(selected - 1, 0);
    updateSelection();
  }

  if (gp.buttons[0].pressed) {
    openGame(selected);
  }
}, 200);
