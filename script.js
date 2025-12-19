// Initialize Animations
AOS.init({
    duration: 1000,
    easing: 'ease-out',
    once: true
});

// Preloader Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            // Trigger image zoom effect after loader
            document.querySelector('.hero-img').style.transform = 'scale(1)';
        }, 800);
    }, 1500);
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.ultra-nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(10, 10, 10, 0.9)';
        nav.style.padding = '25px 0';
    } else {
        nav.style.background = 'transparent';
        nav.style.padding = '40px 0';
    }
});

// Parallax-ish Effect for Showcase Images
window.addEventListener('scroll', () => {
    const images = document.querySelectorAll('.img-reveal img');
    images.forEach(img => {
        const speed = 0.05;
        const rect = img.getBoundingClientRect();
        const visible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (visible) {
            img.style.transform = `scale(1.1) translateY(${(rect.top * speed)}px)`;
        }
    });
});