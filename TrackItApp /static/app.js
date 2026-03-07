 (() => {
  // Lamp + Bubbles are displayed with the elements below
  const lampToggle = document.getElementById("lampToggle");
  const mainFrame = document.querySelector(".main-frame");
  const bubbles = document.getElementById("bubbles");

  const isTimerPage = document.getElementById("timerDisplay") !== null;

  // Light switch logic (only for non-timer pages)
  if (lampToggle && mainFrame && !isTimerPage) {
    lampToggle.addEventListener("click", () => {
      mainFrame.classList.toggle("lamp-off");
    });
  }

  // create and animate bubbles
  function spawnBubble() {
    if (!bubbles) return;

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    const size = 8 + Math.random() * 18;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;

    const x = Math.random() * 100;
    bubble.style.left = `${x}%`;

    const duration = 3 + Math.random() * 4;
    bubble.style.animationDuration = `${duration}s`;

    bubbles.appendChild(bubble);
    setTimeout(() => bubble.remove(), duration * 1000);
  }

  if (bubbles) {
    setInterval(spawnBubble, 450);
  }

  // *** index page *** enter Time
  const timeForm = document.getElementById("timeForm");
  const minutesInput = document.getElementById("minutesInput");
  const timeError = document.getElementById("timeError");

  if (timeForm && minutesInput && timeError) {
    timeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      timeError.textContent = "";

      const mins = Number(minutesInput.value);

      if (!Number.isFinite(mins) || mins < 1) {
        timeError.textContent = "Enter at least 1 minute.";
        return;
      }

      if (mins > 600) {
        timeError.textContent = "Keep it under 600 minutes for now.";
        return;
      }

      localStorage.setItem("journeyMinutes", String(mins));
      window.location.href = "/choose-fish";
    });
  }
})();