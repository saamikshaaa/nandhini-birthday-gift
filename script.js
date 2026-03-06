// Start Tour: Music at 1:41 (101s) + Scroll
function enterMuseum() {
    const audio = document.getElementById('bdaySong');
    
    // Set start time to 1 minute 41 seconds
    audio.currentTime = 101; 
    audio.play().catch(e => console.log("Audio play error:", e));

    // Smooth scroll down
    window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
    });
}

// Fade-in Exhibits on Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.lyric-row').forEach(row => {
        observer.observe(row);
    });
});

// Modal Logic for Dynamic Content
const imageModal = document.getElementById('imageModal');
if (imageModal) {
    imageModal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const modalImg = document.getElementById('modalImg');
        const modalNote = document.getElementById('curatorNote');
        
        modalImg.src = button.getAttribute('data-img');
        modalNote.textContent = button.getAttribute('data-note');
    });
}