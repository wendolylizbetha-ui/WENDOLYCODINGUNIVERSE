// Efecto de partículas en la sección de inicio
const introSection = document.getElementById('intro-section');
const createParticle = () => {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.width = `${Math.random() * 3 + 1}px`;
    particle.style.height = particle.style.width;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${Math.random() * 5 + 3}s`;
    particle.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 80%)`;
    introSection.appendChild(particle);
};
setInterval(createParticle, 200);

// Galería de estrellas con Canvas
const galaxyCanvas = document.getElementById('galaxy-canvas');
const ctx = galaxyCanvas.getContext('2d');
let stars = [];

// Redimensionar el canvas
const resizeCanvas = () => {
    galaxyCanvas.width = galaxyCanvas.parentElement.offsetWidth;
    galaxyCanvas.height = 400;
};
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Clase para crear una estrella o planeta
class Star {
    constructor(x, y, radius, color, velocity) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.velocity = velocity;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.closePath();
    }
    update() {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        if (this.x - this.radius > galaxyCanvas.width || this.x + this.radius < 0 || this.y - this.radius > galaxyCanvas.height || this.y + this.radius < 0) {
            this.x = Math.random() < 0.5 ? 0 - this.radius : galaxyCanvas.width + this.radius;
            this.y = Math.random() * galaxyCanvas.height;
        }
        this.draw();
    }
}

// Función para animar el canvas
const animateGalaxy = () => {
    requestAnimationFrame(animateGalaxy);
    ctx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
    stars.forEach(star => star.update());
};

// Generar estrellas al hacer clic
galaxyCanvas.addEventListener('click', (event) => {
    const x = event.offsetX;
    const y = event.offsetY;
    const radius = Math.random() * 3 + 1;
    const color = `hsl(${Math.random() * 360}, 70%, 80%)`;
    const velocity = { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2 };
    stars.push(new Star(x, y, radius, color, velocity));
});

// Inicializar la galaxia con algunas estrellas
for (let i = 0; i < 50; i++) {
    const x = Math.random() * galaxyCanvas.width;
    const y = Math.random() * galaxyCanvas.height;
    const radius = Math.random() * 1.5 + 0.5;
    const color = 'rgba(255, 255, 255, 0.8)';
    const velocity = { x: 0, y: 0 };
    stars.push(new Star(x, y, radius, color, velocity));
}

animateGalaxy();

// (Aquí se puede agregar la lógica de los quizzes y otros juegos)
// Por ejemplo, para el quiz de HTML, podrías tener un array de preguntas y respuestas.
const htmlQuizQuestions = [
    {
        question: "La etiqueta para un párrafo es:",
        options: ["&lt;p&gt;", "&lt;h1&gt;", "&lt;a&gt;"],
        answer: "&lt;p&gt;"
    },
    // Añade más preguntas aquí...
];

const cssQuizQuestions = [
    {
        question: "La propiedad para cambiar el color del texto es:",
        options: ["background-color", "color", "font-family"],
        answer: "color"
    },
    // Añade más preguntas aquí...
];

// Función para generar un quiz, se puede llamar en el HTML
const generateQuiz = (containerId, questions) => {
    const container = document.getElementById(containerId);
    // ... Lógica para generar las preguntas y opciones dinámicamente ...
};