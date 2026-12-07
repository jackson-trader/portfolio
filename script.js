const root = document.documentElement;

// ===== Light / dark toggle =====
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.classList.add("theme-fade");
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  setTimeout(() => root.classList.remove("theme-fade"), 550);
});

// Follow the client's device theme for the webpage
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (err) {}
  if (!saved) root.setAttribute("data-theme", e.matches ? "dark" : "light");
});

// ===== Hero name: split into letters that fade in one after another =====
const nameEl = document.getElementById("heroName");
const fullName = nameEl.textContent.trim();
nameEl.setAttribute("aria-label", fullName);
nameEl.textContent = "";

let i = 0;
fullName.split(" ").forEach((word, w) => {
  if (w > 0) nameEl.appendChild(document.createTextNode(" "));
  const wordSpan = document.createElement("span");
  wordSpan.style.whiteSpace = "nowrap";
  wordSpan.setAttribute("aria-hidden", "true");
  for (const ch of word) {
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = ch;
    letter.style.animationDelay = (0.45 + i * 0.04) + "s";
    wordSpan.appendChild(letter);
    i++;
  }
  nameEl.appendChild(wordSpan);
});

// ===== Back-to-top button =====
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > window.innerHeight * 0.6);
}, { passive: true });
