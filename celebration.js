const heartRain = document.getElementById("heartRain");

function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "sky-heart";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.opacity = `${0.18 + Math.random() * 0.48}`;
  heart.style.setProperty("--drift-x", `${Math.random() * 160 - 80}px`);
  heart.style.setProperty("--scale", `${0.8 + Math.random() * 1.15}`);
  heart.style.animationDuration = `${8 + Math.random() * 6}s`;
  heart.style.animationDelay = `${Math.random() * 0.4}s`;
  heartRain.appendChild(heart);

  window.setTimeout(() => heart.remove(), 15000);
}

for (let index = 0; index < 18; index += 1) {
  window.setTimeout(spawnHeart, index * 280);
}

window.setInterval(spawnHeart, 420);
