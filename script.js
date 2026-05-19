document.addEventListener('DOMContentLoaded', () => {
    // --- Snow Effect ---
    const canvas = document.getElementById('snow-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const snowflakes = [];
        const numFlakes = window.innerWidth < 768 ? 40 : 100;
        
        for (let i = 0; i < numFlakes; i++) {
            snowflakes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2 + 0.5,
                speed: Math.random() * 1 + 0.2,
                opacity: Math.random() * 0.4 + 0.2,
                sway: Math.random() * 3,
                swaySpeed: Math.random() * 0.02 + 0.01
            });
        }

        let angle = 0;
        
        function animateSnow() {
            ctx.clearRect(0, 0, width, height);
            angle += 0.01;
            
            snowflakes.forEach(flake => {
                ctx.beginPath();
                ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
                ctx.fill();
                
                flake.y += flake.speed;
                flake.x += Math.sin(angle * flake.swaySpeed + flake.sway) * 0.5;
                
                if (flake.y > height) {
                    flake.y = -5;
                    flake.x = Math.random() * width;
                }
            });
            requestAnimationFrame(animateSnow);
        }
        animateSnow();
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once it's visible if we only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements that need to be observed
    // We observe sections, story paragraphs, and individual timeline steps
    const elementsToObserve = document.querySelectorAll(
        '.observe-me, .story-para, .timeline-step, .char-card'
    );

    elementsToObserve.forEach(el => {
        observer.observe(el);
    });

    // Handle staggered load animation for hero section immediately
    const heroElements = document.querySelectorAll('.hero.observe-me');
    setTimeout(() => {
        heroElements.forEach(el => el.classList.add('visible'));
    }, 100);

    // Audio Controls
    const bgmAudio = document.getElementById('bgm-audio');
    const narrationAudio = document.getElementById('narration-audio');
    const bgmToggle = document.getElementById('bgm-toggle');
    const narrationToggle = document.getElementById('narration-toggle');

    if (bgmToggle && bgmAudio) {
        bgmToggle.addEventListener('click', () => {
            if (bgmAudio.paused) {
                bgmAudio.play();
                bgmToggle.classList.add('active');
                bgmToggle.querySelector('.text').textContent = 'Pause Music';
            } else {
                bgmAudio.pause();
                bgmToggle.classList.remove('active');
                bgmToggle.querySelector('.text').textContent = 'Play Music';
            }
        });
    }

    if (narrationToggle && narrationAudio) {
        narrationToggle.addEventListener('click', () => {
            if (narrationAudio.paused) {
                narrationAudio.play();
                narrationToggle.classList.add('active');
                narrationToggle.querySelector('.text').textContent = 'Pause Narration';
                narrationToggle.querySelector('.icon').textContent = '⏸';
            } else {
                narrationAudio.pause();
                narrationToggle.classList.remove('active');
                narrationToggle.querySelector('.text').textContent = 'Play Narration';
                narrationToggle.querySelector('.icon').textContent = '▶';
            }
        });
        
        // Reset narration button when audio ends
        narrationAudio.addEventListener('ended', () => {
            narrationToggle.classList.remove('active');
            narrationToggle.querySelector('.text').textContent = 'Play Narration';
            narrationToggle.querySelector('.icon').textContent = '▶';
        });
    }
});
