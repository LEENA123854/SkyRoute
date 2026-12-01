
// =========================
// SKYROUTE ELEMENTS
// =========================

let searchBtn = document.querySelector('#Search-btn');
let searchBar = document.querySelector('.search-bar-container');

let formBtn = document.querySelector('#login-btn');
let loginform = document.querySelector('.login-form-container');
let formclose = document.querySelector('#form-close');

let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

// =========================
// CLOSE ELEMENTS ON SCROLL
// =========================

window.onscroll = () => {

    if (searchBtn && searchBar) {
        searchBtn.classList.remove('ri-close-large-line');
        searchBar.classList.remove('active');
    }

    if (menu && navbar) {
        menu.classList.remove('ri-close-large-line');
        navbar.classList.remove('active');
    }

    if (loginform) {
        loginform.classList.remove('active');
    }
};

// =========================
// MOBILE MENU
// =========================

if (menu && navbar) {
    menu.addEventListener('click', () => {
        menu.classList.toggle('ri-close-large-line');
        navbar.classList.toggle('active');
    });
}

// =========================
// SEARCH BAR
// =========================

if (searchBtn && searchBar) {
    searchBtn.addEventListener('click', () => {
        searchBtn.classList.toggle('ri-close-large-line');
        searchBar.classList.toggle('active');
    });
}

// =========================
// LOGIN FORM OPEN
// =========================

if (formBtn && loginform) {
    formBtn.addEventListener('click', () => {
        loginform.classList.add('active');
    });
}

// =========================
// LOGIN FORM CLOSE
// =========================

if (formclose && loginform) {
    formclose.addEventListener('click', () => {
        loginform.classList.remove('active');
    });
}

// =========================
// REVIEW SLIDER
// =========================

if (typeof Swiper !== 'undefined' &&
    document.querySelector('.Review-slider')) {

    var swiper = new Swiper(".Review-slider", {
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });
}
