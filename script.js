
// ======================================
// DARK AND LIGHT THEME
// ======================================

const root = document.documentElement;
const theme = document.querySelector('#theme');

function readTheme() {
    try {
        return localStorage.getItem('portfolio-theme');
    } catch {
        return null;
    }
}

function setTheme(value) {
    root.dataset.theme = value;

    theme.textContent = value === 'dark' ? '☀' : '☾';

    theme.setAttribute(
        'aria-label',
        value === 'dark'
            ? 'Switch to light mode'
            : 'Switch to dark mode'
    );
}

setTheme(readTheme() === 'light' ? 'light' : 'dark');

theme.addEventListener('click', () => {

    const next = root.dataset.theme === 'dark'
        ? 'light'
        : 'dark';

    setTheme(next);

    try {
        localStorage.setItem('portfolio-theme', next);
    } catch {}

});


// ======================================
// RESPONSIVE MOBILE NAVIGATION
// ======================================

const menu = document.querySelector('#menu');
const links = document.querySelector('#nav-links');

function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {

    const open = links.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));

});

links.addEventListener('click', closeMenu);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
});


// ======================================
// PRINT RESUME AND BIO-DATA
// ======================================

document.querySelectorAll('.print-btn').forEach(button => {
    button.addEventListener('click', () => window.print());
});


// ======================================
// PROFILE IMAGE
// ======================================

document.querySelectorAll('[data-profile]').forEach(container => {

    const image = new Image();

    image.alt = 'Hemanth V Nyamagouda';

    image.onload = () => {
        container.replaceChildren(image);
    };

    image.src = 'images/profile.jpg';

});


// ======================================
// ANIMATED PROFESSIONAL ROLES
// ======================================

const role = document.querySelector('#role');

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (role && !reducedMotion) {

    const roles = [
        'CSE Student',
        'Web Development Learner',
        'Aspiring Software Developer'
    ];

    let i = 0;

    setInterval(() => {

        i = (i + 1) % roles.length;

        if (window.jQuery) {

            $(role).stop(true, true).fadeOut(200, function () {
                $(this).text(roles[i]).fadeIn(300);
            });

        } else {
            role.textContent = roles[i];
        }

    }, 2800);

}


// ======================================
// AUTOMATIC COPYRIGHT YEAR
// ======================================

document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
});


// ======================================
// JQUERY ANIMATIONS AND INTERACTIVITY
// ======================================

if (window.jQuery) {

    $(document).ready(function () {

        // Page heading and card animations

        if (!reducedMotion) {

            $(".page-head").hide().fadeIn(700);

            $(".card").each(function (index) {
                $(this)
                    .hide()
                    .delay(Math.min(index * 120, 600))
                    .fadeIn(600);
            });

        }

        // Smooth back-to-top scrolling

        $('a[href="#top"]').on("click", function (event) {

            event.preventDefault();

            $("html, body").animate(
                { scrollTop: 0 },
                reducedMotion ? 0 : 600
            );

        });

        // Project image hover effect

        if (!reducedMotion) {

            $(".featured-image, .project-image").hover(

                function () {
                    $(this).stop(true).animate({
                        opacity: 0.85
                    }, 200);
                },

                function () {
                    $(this).stop(true).animate({
                        opacity: 1
                    }, 200);
                }

            );

        }

    });

}
