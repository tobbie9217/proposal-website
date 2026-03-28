const revealItems = document.querySelectorAll(".reveal");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const buttonStage = document.getElementById("buttonStage");
const buttonNote = document.getElementById("buttonNote");
const successMessage = document.getElementById("successMessage");
const sparkleLayer = document.getElementById("sparkleLayer");
const floatingTokens = ["\u2665", "Aisha", "\u2764", "Ziba"];

let dodgeCount = 0;
const maxDodges = 7;

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function getStageBounds() {
  const rect = buttonStage.getBoundingClientRect();
  return {
    width: rect.width,
    height: rect.height,
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function moveNoButton() {
  const { width, height } = getStageBounds();
  const buttonWidth = noButton.offsetWidth;
  const buttonHeight = noButton.offsetHeight;
  const left = Math.random() * Math.max(width - buttonWidth - 16, 24);
  const top = Math.random() * Math.max(height - buttonHeight - 16, 24);
  const nextScale = clamp(1 - dodgeCount * 0.14, 0, 1);

  noButton.style.left = `${left}px`;
  noButton.style.top = `${top}px`;
  noButton.style.right = "auto";
  noButton.style.transform = `translate(-50%, -50%) scale(${nextScale})`;

  if (dodgeCount >= maxDodges) {
    noButton.hidden = true;
  }
}

function updateHint() {
  const messages = [
    "Hint: one of these buttons is far smarter than the other.",
    "The No button has already started panicking.",
    "That button is avoiding responsibility.",
    "At this point, the page strongly recommends yes.",
    "The universe is making the choice easier for both of us.",
    "The No button is running out of confidence.",
    "And just like that, the No button gave up.",
  ];
  buttonNote.textContent = messages[Math.min(dodgeCount, messages.length - 1)];
}

function dodgeNoButton(event) {
  event.preventDefault();

  if (noButton.hidden) {
    return;
  }

  dodgeCount += 1;
  moveNoButton();
  updateHint();
}

function createLoveBurst(x, y, total = 16) {
  for (let index = 0; index < total; index += 1) {
    const token = document.createElement("span");
    token.className = "love-burst";
    token.textContent = floatingTokens[(index + dodgeCount) % floatingTokens.length];
    token.style.left = `${x + (Math.random() * 54 - 27)}px`;
    token.style.top = `${y + (Math.random() * 54 - 27)}px`;
    token.style.color = `hsl(${Math.random() * 36 + 330} 95% 68%)`;
    token.style.setProperty("--drift-x", `${Math.random() * 120 - 60}px`);
    token.style.setProperty("--drift-y", `${-110 - Math.random() * 70}px`);
    token.style.animationDelay = `${Math.random() * 0.12}s`;
    sparkleLayer.appendChild(token);
    window.setTimeout(() => token.remove(), 1800);
  }
}

function spawnFloatingLove() {
  const token = document.createElement("span");
  token.className = "floating-love";
  token.textContent = floatingTokens[Math.floor(Math.random() * floatingTokens.length)];
  token.style.left = `${Math.random() * 100}%`;
  token.style.animationDuration = `${11 + Math.random() * 8}s`;
  token.style.animationDelay = `${Math.random() * 2}s`;
  token.style.fontSize = `${1 + Math.random() * 1.1}rem`;
  token.style.opacity = `${0.18 + Math.random() * 0.24}`;
  token.style.color = `hsl(${Math.random() * 40 + 325} 95% 72%)`;
  token.style.setProperty("--float-drift", `${Math.random() * 120 - 60}px`);
  sparkleLayer.appendChild(token);
  window.setTimeout(() => token.remove(), 20000);
}

function startFloatingLove() {
  for (let index = 0; index < 12; index += 1) {
    window.setTimeout(spawnFloatingLove, index * 700);
  }

  window.setInterval(spawnFloatingLove, 1600);
}

function celebrateYes() {
  successMessage.hidden = false;
  buttonNote.textContent = "Best decision ever recorded on this page.";
  noButton.hidden = true;
  yesButton.textContent = "Forever starts here";
  yesButton.style.left = "50%";
  yesButton.style.top = "50%";
  yesButton.style.transform = "translate(-50%, -50%) scale(1.35)";
  createLoveBurst(window.innerWidth / 2, window.innerHeight / 2, 40);
  document.body.classList.add("page-exit");
  window.setTimeout(() => {
    window.location.href = "celebration.html";
  }, 1800);
}

noButton.addEventListener("mouseenter", dodgeNoButton);
noButton.addEventListener("pointerdown", dodgeNoButton);
noButton.addEventListener("touchstart", dodgeNoButton, { passive: false });
yesButton.addEventListener("click", celebrateYes);

document.addEventListener("mousemove", (event) => {
  const targetRect = noButton.getBoundingClientRect();
  const distanceX = event.clientX - (targetRect.left + targetRect.width / 2);
  const distanceY = event.clientY - (targetRect.top + targetRect.height / 2);
  const distance = Math.hypot(distanceX, distanceY);

  if (!noButton.hidden && distance < 90) {
    dodgeNoButton(event);
  }
});

document.addEventListener("click", (event) => {
  if (event.target !== yesButton) {
    createLoveBurst(event.clientX, event.clientY, 8);
  }
});

window.addEventListener("resize", () => {
  if (!noButton.hidden) {
    moveNoButton();
  }

  if (!successMessage.hidden) {
    yesButton.style.top = "50%";
    yesButton.style.left = "50%";
    yesButton.style.transform = "translate(-50%, -50%) scale(1.35)";
  }
});

moveNoButton();
startFloatingLove();
