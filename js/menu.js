document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navbarMenu.classList.toggle('active');
        });
    }

    if (navbarMenu) {
        const navLinks = navbarMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navbarMenu.classList.remove('active');
            });
        });
    }

    document.addEventListener('click', function(event) {
        const navbar = document.querySelector('.navbar');

        if (navbar && !navbar.contains(event.target)) {
            if (menuToggle) {
                menuToggle.classList.remove('active');
            }
            if (navbarMenu) {
                navbarMenu.classList.remove('active');
            }
        }
    });
});
