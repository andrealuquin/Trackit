(() => {
  console.log("timer.js loaded");

  const minutesStr = localStorage.getItem("journeyMinutes");
  const fishChoice = localStorage.getItem("selectedFish");

  console.log("journeyMinutes =", minutesStr);
  console.log("selectedFish =", fishChoice);

  if (!minutesStr) {
    window.location.href = "/";
    return;
  }

  const minutesNum = Number(minutesStr);

  if (!Number.isFinite(minutesNum) || minutesNum <= 0) {
    window.location.href = "/";
    return;
  }

  const totalSecondsInitial = Math.floor(minutesNum * 60);
  let remainingSeconds = totalSecondsInitial;
  let intervalId = null;
  let running = false;
  let instructionTimeoutId = null;

  // Elements
  const timerDisplay = document.getElementById("timerDisplay");
  const timerFish = document.getElementById("timerFish");
  const resetBtn = document.getElementById("resetBtn");
  const timerStatus = document.getElementById("timerStatus");
  const lampInstructions = document.getElementById("lampInstructions");
  const lampToggle = document.getElementById("lampToggle");
  const mainFrame = document.querySelector(".main-frame");

  console.log({
    timerDisplay,
    timerFish,
    resetBtn,
    timerStatus,
    lampInstructions,
    lampToggle,
    mainFrame
  });

  function formatTime(seconds) {
    const safeSeconds = Math.max(0, seconds);
    const mm = String(Math.floor(safeSeconds / 60)).padStart(2, "0");
    const ss = String(safeSeconds % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function applyLampVisual() {
    if (!mainFrame) return;

    // Reverse the visual meaning
    if (running) 
    {
      // timer running = darker environment (focus mode)
      mainFrame.classList.add("lamp-off");
    } 
    else {
      // paused = brighter environment
      mainFrame.classList.remove("lamp-off");
    }
  }

  function applyFishColor() {
    if (!fishChoice || !timerFish) return;

    timerFish.classList.remove("fish-blue", "fish-green", "fish-pink");

    if (fishChoice === "blue") {
      timerFish.classList.add("fish-blue");
    } else if (fishChoice === "green") {
      timerFish.classList.add("fish-green");
    } else if (fishChoice === "pink") {
      timerFish.classList.add("fish-pink");
    }
  }

  function showInstruction(message) {
    if (!lampInstructions) return;

    lampInstructions.innerHTML = message;
    lampInstructions.classList.remove("hidden");

    if (instructionTimeoutId) {
      clearTimeout(instructionTimeoutId);
    }

    instructionTimeoutId = setTimeout(() => {
      lampInstructions.classList.add("hidden");
    }, 4000);
  }

  function startTimer() {
    console.log("startTimer called");

    if (running || remainingSeconds <= 0) return;

    running = true;

    if (timerStatus) {
      timerStatus.textContent = "Start";
    }

    if (timerFish) {
      timerFish.classList.add("swim");
    }

    applyLampVisual();
    showInstruction("Lamp on. Timer started.");

    intervalId = setInterval(() => {
      remainingSeconds -= 1;

      if (timerDisplay) {
        timerDisplay.textContent = formatTime(remainingSeconds);
      }

      if (remainingSeconds <= 0) {
        finishTimer();
      }
    }, 1000);
  }

  function pauseTimer() {
    console.log("pauseTimer called");

    if (!running) return;

    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    running = false;

    if (timerFish) {
      timerFish.classList.remove("swim");
    }

    if (timerStatus) {
      timerStatus.textContent = "Paused";
    }

    applyLampVisual();
    showInstruction("Lamp off. Timer paused.");
  }

  function finishTimer() {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    running = false;
    remainingSeconds = 0;

    if (timerDisplay) {
      timerDisplay.textContent = "00:00";
    }

    if (timerFish) {
      timerFish.classList.remove("swim");
    }

    if (timerStatus) {
      timerStatus.textContent = "Done!";
    }

    applyLampVisual();
    showInstruction("Timer finished.");
  }

  function resetTimer() {
    console.log("resetTimer called");

    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    running = false;
    remainingSeconds = totalSecondsInitial;

    if (timerDisplay) {
      timerDisplay.textContent = formatTime(remainingSeconds);
    }

    if (timerFish) {
      timerFish.classList.remove("swim");
    }

    if (timerStatus) {
      timerStatus.textContent = "";
    }

    applyLampVisual();
    showInstruction("Timer reset.");
  }

  // Left side of switch (circle) = start
  // Right side of switch (dash) = pause
  function handleLampToggle(event) {
    console.log("lamp clicked");

    if (!lampToggle) return;

    const rect = lampToggle.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickedLeftHalf = clickX < rect.width / 2;

    if (clickedLeftHalf) {
      startTimer();
    } else {
      pauseTimer();
    }
  }

  // init
  if (timerDisplay) {
    timerDisplay.textContent = formatTime(remainingSeconds);
  }

  applyFishColor();
  applyLampVisual();
  showInstruction("Click o to turn on the lamp and start the timer. <br>Click the - to turn off the lamp and pause the timer.")
  // events
  if (lampToggle) {
    lampToggle.addEventListener("click", handleLampToggle);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetTimer);
  }

  window.addEventListener("beforeunload", () => {
    if (intervalId) clearInterval(intervalId);
  });
})();