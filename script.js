// The links in index.html open the games. This file handles the passport and the dice.
const cards = Array.from(document.querySelectorAll(".card"));
const passport = document.querySelector("#travel-log");
const stamps = passport.querySelectorAll("li");
const visits = new Set();
const intro = document.querySelector(".intro");

// Invite returning players to finish their passport.
const messages = [
  intro.textContent,
  "One stamp down, two to go! Where will you play next?",
  "Just one stamp left! Pick the game you haven’t tried yet.",
  "Passport complete! Which game deserves a rematch?"
];

function showVisits() {
  intro.textContent = messages[visits.size];
  cards.forEach((card, i) => {
    const visited = visits.has(card.dataset.game);
    stamps[i].classList.toggle("visited", visited);
    card.classList.toggle("stamped", visited);
    stamps[i].querySelector("small").textContent = visited ? "Stamp earned" : "Not earned yet";
  });
  document.querySelector("#visit-count").textContent = visits.size + "/" + cards.length;
  passport.querySelector(".passport-progress span").style.width = (visits.size / cards.length * 100) + "%";
  passport.querySelector(".passport-reward").hidden = visits.size !== cards.length;
  document.querySelector("#log-hint").textContent = visits.size === cards.length ? "You earned every stamp!" : "Play each game to earn its own stamp.";
}

function readVisits() {
  visits.clear();
  cards.forEach(card => {
    const id = card.dataset.game;
    try {
      if (localStorage.getItem("gate03-played-v2-" + id) === "yes") visits.add(id);
    } catch {
      // Some browsers block storage when opening files directly.
    }
  });
  showVisits();
}

readVisits();
window.addEventListener("pageshow", readVisits);
window.addEventListener("storage", readVisits);
document.querySelector("#passport").addEventListener("click", () => {
  readVisits();
  passport.showModal();
});
passport.querySelector(".dismiss").addEventListener("click", () => passport.close());

// Surprise me: highlight a random game for a moment, then open it.
let timer;
function notify(text) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => { toast.textContent = ""; }, 3000);
}

document.querySelector("#random").addEventListener("click", () => {
  const pick = cards[Math.floor(Math.random() * cards.length)];
  cards.forEach(card => card.classList.toggle("chosen", card === pick));
  pick.scrollIntoView({ block: "nearest" });
  notify("Now boarding: " + pick.querySelector("h2").textContent);
  setTimeout(() => { window.location.href = pick.href; }, 900);
});
