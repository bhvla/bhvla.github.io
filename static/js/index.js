// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
    const scrollButton = document.querySelector('.scroll-to-top');
    if (!scrollButton) return;
    if (window.pageYOffset > 300) {
        scrollButton.classList.add('visible');
    } else {
        scrollButton.classList.remove('visible');
    }
});

// Autoplay/pause experiment videos when they enter/leave viewport
function setupExperimentVideoAutoplay() {
    const videos = document.querySelectorAll('.video-card video');
    if (videos.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    }, {
        threshold: 0.35
    });

    videos.forEach(video => observer.observe(video));
}

document.addEventListener('DOMContentLoaded', function() {
    setupExperimentVideoAutoplay();
});
