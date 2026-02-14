// logo-reveal.js

// Function to handle logo splash animation
function logoSplashAnimation() {
    const logo = document.querySelector('.logo');
    logo.classList.add('splash');

    setTimeout(() => {
        logo.classList.remove('splash');
    }, 2000); // Duration of splash animation
}

// Function to handle page transitions
function pageTransition() {
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default link behavior
            const targetUrl = this.href;
            document.body.classList.add('fade-out');

            setTimeout(() => {
                window.location.href = targetUrl; // Redirect to the target URL
            }, 500); // Duration of fade-out transition
        });
    });
}

// Initialize animations when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    logoSplashAnimation();
    pageTransition();
});