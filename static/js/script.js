// MOBILE MENU

const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}


// THEME TOGGLE

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle ? themeToggle.querySelector('i') : null;

if (themeToggle && icon) {
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light')) {
            body.classList.remove('light');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            body.classList.add('light');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });
}


// TYPING EFFECT

const typingText = document.querySelector('.typing-text');

if (typingText) {
    const words = [
        'Web Developer',
        'Frontend Developer',
        'Full Stack Developer',
        'Project Manager'
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const speed = 120;
    const pause = 1200;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex--);
        } else {
            typingText.textContent = currentWord.substring(0, charIndex++);
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, pause);
            return;
        }

        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeEffect, speed);
            return;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}
