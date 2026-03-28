// Efeito Parallax suave: os cards se movem um pouco com o mouse
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) / 40;
    const moveY = (e.clientY - window.innerHeight / 2) / 40;

    const cards = document.querySelectorAll('.text-card');
    
    cards.forEach((card, index) => {
        // Cada card se move com uma velocidade levemente diferente para criar profundidade
        const speed = (index + 1) * 0.2;
        card.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
    });

    // O Flork se move pro lado oposto levemente
    const flork = document.querySelector('.center-content');
    flork.style.transform = `translate(${-moveX * 0.5}px, ${-moveY * 0.5}px)`;
});

console.log("Site do Flork pronto! Arrasou na escolha! 🚀");