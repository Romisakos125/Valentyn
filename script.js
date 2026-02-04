const text = [
  "Ahoj Sofinkoooo ❤️",
  "Mám na tebe jednu malou otázku, co děláš 14. února?",
  "Zrovna se nehraje hokej, tak jsem si říkal, jestli bys nechtěla být moje Valentýnka. ",
  "Tak co, budeš moje Valentýnka? "
];

let index = 0;
let charIndex = 0;
const speed = 50;
const textDiv = document.getElementById("text");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noText = document.getElementById("noText");
const videoContainer = document.getElementById("videoContainer");
const nextBtn = document.getElementById("nextBtn");

function typeText() {
  if (index < text.length) {
    if (charIndex < text[index].length) {
      textDiv.innerHTML += text[index].charAt(charIndex);
      charIndex++;
      setTimeout(typeText, speed);
    } else {
      textDiv.innerHTML += "<br><br>";
      index++;
      charIndex = 0;
      setTimeout(typeText, 500);
    }
  } else {
    yesBtn.style.display = "inline-block";
    noBtn.style.display = "inline-block";
  }
}

typeText();

// Funkce pro tlačítko ANO
yesBtn.addEventListener("click", () => {
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  textDiv.innerHTML += "<br>SIUUUUU 🐐🐐<br>";
  videoContainer.style.display = "block";
  nextBtn.style.display = "inline-block";

  // Zobrazíme video a tlačítko
  videoContainer.style.display = "block";
  nextBtn.style.display = "inline-block";
  
  // Spustíme video
  const video = document.getElementById("ronaldoVideo");
  video.play();  // toto funguje, protože uživatel klikl na ANO
});

// Funkce pro tlačítko Jdeme dál
nextBtn.addEventListener("click", () => {
  window.location.href = "plan.html"; // stránka s výběrem aktivit
});

// Funkce pro tlačítko NE
noBtn.addEventListener("mouseenter", () => {
  noText.innerText = "Na toto stejně nejde kliknout hihihi ";
});

noBtn.addEventListener("mouseleave", () => {
  noText.innerText = "";
});

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
});

