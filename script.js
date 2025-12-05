const x_btn = document.getElementById('Menu_btn');
const mob_navbar_conatiner = document.getElementById('mob_nav_bar');

let status = false;

x_btn.addEventListener('click', () => {
    if (!status) {
        status = true;
        x_btn.innerHTML = `<i class="fa-regular fa-circle-xmark"></i>`;
        mob_navbar_conatiner.style.display = 'block';
        // Force reflow for smooth animation
        setTimeout(() => {
            mob_navbar_conatiner.style.transform = 'translateX(0)';
            mob_navbar_conatiner.style.opacity = '1';
        }, 10);
    } else {
        status = false;
        mob_navbar_conatiner.style.transform = 'translateX(-100%)';
        mob_navbar_conatiner.style.opacity = '0';
        x_btn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
        // Wait for animation to finish before hiding
        setTimeout(() => {
            mob_navbar_conatiner.style.display = 'none';
        }, 300);
    }
});
// Mobile menu toggle functionality
document.addEventListener('click', function(e) {
    if (e.target.closest('.mobile_menu_toggle')) {
        const toggle = e.target.closest('.mobile_menu_toggle');
        const submenu = toggle.nextElementSibling;
        
        // Toggle active class
        toggle.classList.toggle('active');
        submenu.classList.toggle('active');
    }
});