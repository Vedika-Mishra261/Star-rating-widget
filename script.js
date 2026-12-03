const stars = document.querySelectorAll(".star");
const starsContainer = document.getElementById("stars");
const ratingValue = document.getElementById("rating-value");
const ratingMessage = document.getElementById("rating-message");
const resetButton = document.getElementById("reset-button");

const ratingMessages = {
  1: "Poor — thanks for letting us know.",
  2: "Fair — we appreciate your feedback.",
  3: "Good — thanks for your support!",
  4: "Great — we're glad you liked it!",
  5: "Excellent — that's the highest rating!"
};

let selectedRating = 0;
let hoverRating = 0;

function updateStars(ratingToShow) {
  stars.forEach((star) => {
    const value = Number(star.dataset.value);

    // The visual highlight follows either the hover or the saved rating.
    star.classList.toggle("active", value <= ratingToShow);

    // Only the saved rating is marked as pressed for screen readers.
    star.setAttribute("aria-pressed", String(value === selectedRating));
  });
}

function updateRatingText() {
  if (selectedRating === 0) {
    ratingValue.textContent = "No rating selected yet";
    ratingMessage.textContent = "Choose a star to get started.";
    return;
  }

  ratingValue.textContent = `${selectedRating} out of 5 stars`;
  ratingMessage.textContent = ratingMessages[selectedRating];
}

function playClickAnimation(star) {
  star.classList.remove("pop");

  // Force the browser to restart the animation on repeated clicks.
  void star.offsetWidth;

  star.classList.add("pop");
  star.addEventListener("animationend", () => star.classList.remove("pop"), { once: true });
}

stars.forEach((star) => {
  star.addEventListener("click", () => {
    selectedRating = Number(star.dataset.value);
    hoverRating = 0;
    updateStars(selectedRating);
    updateRatingText();
    playClickAnimation(star);
  });
});

starsContainer.addEventListener("mouseover", (event) => {
  const star = event.target.closest(".star");

  if (!star) return;

  hoverRating = Number(star.dataset.value);
  updateStars(hoverRating);
});

starsContainer.addEventListener("mouseleave", () => {
  hoverRating = 0;
  updateStars(selectedRating);
});

resetButton.addEventListener("click", () => {
  selectedRating = 0;
  hoverRating = 0;
  updateStars(0);
  updateRatingText();
});
