// Testimonios en español (texto, nombre, foto)
const testimonials = [
    {
        text: 'Es una app muy buena, la descubri por mera casualidad y me ha ayudado mucho en el proceso de aprender.',
        name: 'Manolo Sanchez',
        photo: 'https://img.freepik.com/fotos-premium/retrato-hombre-primer-plano_1048944-1834129.jpg?w=360'
    },
    {
        text: 'Gracias a esta plataforma pude ordenar mi aprendizaje y conseguir mi primer trabajo como desarrolladora.',
        name: 'Maria Posada',
        photo: 'https://mymodernmet.com/wp/wp-content/uploads/2021/01/morphy-me-celebrity-face-mashups-13.jpg'
    },
    {
        text: 'Cada proyecto me empujó a aprender cosas nuevas y mejorar mis habilidades. Muy recomendable.',
        name: 'Joaquin Jiménez',
        photo: 'https://www.boredpanda.com/blog/wp-content/uploads/2019/04/BvjlbEcl5gz-png__700.jpg'
    }
];

let idx = 0;

// elementos DOM
const pText = document.getElementById('carousel-text');
const nameEl = document.getElementById('carousel-name');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const thumbs = [
    document.getElementById('thumb-0'),
    document.getElementById('thumb-1'),
    document.getElementById('thumb-2')
];

// inicializar thumbs con fotos
testimonials.forEach((t, i) => {
    if (thumbs[i]) thumbs[i].src = t.photo;
});

// función para actualizar vista con animación
function updateCarousel(newIndex) {
    idx = (newIndex + testimonials.length) % testimonials.length;

    // animación fade
    pText.classList.add('fade');
    nameEl.classList.add('fade');
    thumbs.forEach(t => t.classList.remove('active'));

    setTimeout(() => {
        pText.textContent = testimonials[idx].text;
        nameEl.textContent = testimonials[idx].name;
        thumbs[idx].classList.add('active');
        pText.classList.remove('fade');
        nameEl.classList.remove('fade');
    }, 220);
}

// listeners
prevBtn.addEventListener('click', () => updateCarousel(idx - 1));
nextBtn.addEventListener('click', () => updateCarousel(idx + 1));

// permitir click en thumbs para seleccionar
thumbs.forEach((t, i) => {
    t.addEventListener('click', () => updateCarousel(i));
});

// set initial
updateCarousel(0);
