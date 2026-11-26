// Gentle reveal-on-scroll animation
const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));

// If a photo hasn't been added yet, show a tasteful reminder instead of a broken icon.
document.querySelectorAll('.photo-frame img').forEach((img) => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const frame = img.parentElement;
    frame.classList.add('photo-placeholder');
    if (!frame.querySelector('.placeholder-note')) {
      const note = document.createElement('span');
      note.className = 'placeholder-note';
      note.textContent = 'ADD YOUR PHOTO';
      frame.appendChild(note);
    }
  });
});
