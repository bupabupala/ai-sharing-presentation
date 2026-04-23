document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const progress = document.getElementById('progress-bar');
    const counter = document.getElementById('slide-counter');

    function updateSlide() {
        slides.forEach((s, i) => {
            s.classList.toggle('active', i === currentSlide);
        });

        if (progress) {
            if (slides.length <= 1) {
                progress.style.width = '100%';
            } else {
                progress.style.width = `${(currentSlide / (slides.length - 1)) * 100}%`;
            }
        }

        if (counter) {
            counter.textContent = `${currentSlide + 1} / ${slides.length}`;
        }
    }

    function nextSlide() {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            updateSlide();
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlide();
        }
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === ' ' || e.key === 'PageDown' || e.key === 'Enter') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
            e.preventDefault();
            prevSlide();
        }
    });

    // Click navigation
    const navLeft = document.getElementById('nav-left');
    const navRight = document.getElementById('nav-right');

    if (navLeft) navLeft.addEventListener('click', prevSlide);
    if (navRight) navRight.addEventListener('click', nextSlide);

    // Initial state setup
    updateSlide();
});
