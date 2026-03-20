// Toggle active class for property options
document.querySelectorAll('option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.option-btn.active').classList.remove('active');
        btn.classList.add('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Mobile menu toggle (would need additional HTML/CSS)
const mobileMenuToggle = document.createElement('div');
mobileMenuToggle.className = 'mobile-menu-toggle';
mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
document.body.appendChild(mobileMenuToggle);