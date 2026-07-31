// ---------------------------------------
// Récupération des éléments
// ---------------------------------------
const enveloppeContainer = document.getElementById('enveloppeContainer');
const enveloppe = document.getElementById('enveloppe');
const lettreContainer = document.getElementById('lettreContainer');
const finalContainer = document.getElementById('finalContainer');
const btnOui = document.getElementById('btnOui');
const btnNon = document.getElementById('btnNon');

// ---------------------------------------
// ETAPE 1 -> 2 : Ouverture de l'enveloppe
// ---------------------------------------
enveloppe.addEventListener('click', () => {
  enveloppe.classList.add('ouverte');

  // Petit délai pour laisser voir le rabat s'ouvrir avant le swipe
  setTimeout(() => {
    enveloppeContainer.classList.add('swipe-out');
    lettreContainer.classList.add('swipe-in');
  }, 550);
});

// ---------------------------------------
// Bouton "Non" : il rétrécit à chaque clic
// ---------------------------------------
let tailleNon = 1;

btnNon.addEventListener('click', () => {
  tailleNon -= 0.15;

  // On ne descend pas en dessous d'une taille minuscule
  if (tailleNon < 0.15) tailleNon = 0.15;

  btnNon.style.transform = `scale(${tailleNon})`;

  // Petit message qui change pour être taquin (facultatif)
  const messages = ["Non", "Sûre ?", "Vraiment ?", "Hmm...", "Réfléchis bien...", "Allez...", "😢"];
  const index = Math.min(Math.floor((1 - tailleNon) * 6), messages.length - 1);
  btnNon.textContent = messages[index];
});

// ---------------------------------------
// Bouton "Oui" : swipe vers le message final + confettis
// ---------------------------------------
btnOui.addEventListener('click', () => {
  lettreContainer.classList.add('swipe-out');
  lettreContainer.classList.remove('swipe-in');

  setTimeout(() => {
    finalContainer.classList.add('swipe-in');
    lancerConfettis();
  }, 500);
});

// ---------------------------------------
// Animation de confettis en pur JS (canvas)
// ---------------------------------------
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

function redimensionnerCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', redimensionnerCanvas);
redimensionnerCanvas();

const couleursConfettis = ['#c81e1e', '#e63946', '#f5ecd7', '#ffffff', '#a51616'];

class Confetti {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -20 - Math.random() * canvas.height * 0.5;
    this.taille = Math.random() * 8 + 4;
    this.couleur = couleursConfettis[Math.floor(Math.random() * couleursConfettis.length)];
    this.vitesseY = Math.random() * 3 + 2;
    this.vitesseX = Math.random() * 2 - 1;
    this.rotation = Math.random() * 360;
    this.vitesseRotation = Math.random() * 10 - 5;
  }

  update() {
    this.y += this.vitesseY;
    this.x += this.vitesseX;
    this.rotation += this.vitesseRotation;
  }

  dessiner() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.couleur;
    ctx.fillRect(-this.taille / 2, -this.taille / 2, this.taille, this.taille * 0.6);
    ctx.restore();
  }
}

let particules = [];
let animationEnCours = false;

function lancerConfettis() {
  // On crée un bon paquet de confettis
  for (let i = 0; i < 220; i++) {
    particules.push(new Confetti());
  }

  if (!animationEnCours) {
    animationEnCours = true;
    animerConfettis();
  }

  // On arrête de générer de nouvelles particules après un moment,
  // mais l'animation continue de rafraîchir tant qu'il y en a à l'écran
  setTimeout(() => {
    for (let i = 0; i < 120; i++) {
      particules.push(new Confetti());
    }
  }, 700);
}

function animerConfettis() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particules.forEach((p) => {
    p.update();
    p.dessiner();
  });

  // On retire les confettis sortis de l'écran
  particules = particules.filter((p) => p.y < canvas.height + 50);

  if (particules.length > 0) {
    requestAnimationFrame(animerConfettis);
  } else {
    animationEnCours = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}