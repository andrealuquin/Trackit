const minutes = localStorage.getItem("journeyMinutes");

if (!minutes) {
  window.location.href = "/";
}

const fishButtons = document.querySelectorAll(".fish-card");

fishButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFish = button.dataset.fish;

    if (!selectedFish) return;

    localStorage.setItem("selectedFish", selectedFish);
    window.location.href = "/timer";
  });
});