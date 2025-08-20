document.addEventListener('DOMContentLoaded', () => {
    const navbarToggle = document.getElementById('navbar-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (navbarToggle && mobileMenu) {
        navbarToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
    }
});
