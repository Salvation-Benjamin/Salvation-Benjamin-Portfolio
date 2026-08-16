// ========== HAMBURGER MENU TOGGLE ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Toggle hamburger icon animation or state if needed
        const icon = hamburger.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        }
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            }
        });
    });
}

const portfolioDropdown = document.querySelector('.dropdown');
const portfolioMenu = document.querySelector('.dropdown-menu');

if (portfolioDropdown && portfolioMenu) {
    const showPortfolioMenu = () => {
        portfolioDropdown.classList.add('active');
    };

    const hidePortfolioMenu = () => {
        const mouseIsInsideDropdown = portfolioDropdown.matches(':hover') || portfolioMenu.matches(':hover');
        const focusIsInsideDropdown = portfolioDropdown.contains(document.activeElement);

        if (!mouseIsInsideDropdown && !focusIsInsideDropdown) {
            portfolioDropdown.classList.remove('active');
        }
    };

    portfolioDropdown.addEventListener('mouseenter', showPortfolioMenu);
    portfolioDropdown.addEventListener('mouseleave', hidePortfolioMenu);
    portfolioMenu.addEventListener('mouseenter', showPortfolioMenu);
    portfolioMenu.addEventListener('mouseleave', hidePortfolioMenu);
    portfolioDropdown.addEventListener('focusin', showPortfolioMenu);
    portfolioDropdown.addEventListener('focusout', (event) => {
        if (!portfolioDropdown.contains(event.relatedTarget)) {
            hidePortfolioMenu();
        }
    });
}

// ========== INTRO ENTRANCE REVEAL ==========
const revealItems = document.querySelectorAll('.reveal');

if (revealItems.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px'
    });

    revealItems.forEach((item) => revealObserver.observe(item));
}

// ========== PREMIUM TYPEWRITER EFFECT ==========
const nameWords = ["Salvation Benjamin.", "a Full-Stack Developer.", "a Web App Developer."];
const nameText = document.getElementById("typing-name");
let nameWordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;
let erasingDelay = 50;
let newWordDelay = 2000;

function type() {
    if (!nameText) return;
    const currentWord = nameWords[nameWordIndex];
    
    if (isDeleting) {
        nameText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = erasingDelay;
    } else {
        nameText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typingDelay = newWordDelay;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        nameWordIndex = (nameWordIndex + 1) % nameWords.length;
        typingDelay = 500;
    }

    setTimeout(type, typingDelay);
}

// ========== SMOOTH TEXT ROTATOR ==========
const changingWords = ["Modern", "Scalable", "Reliable", "Performant"];
const changingTextSpan = document.getElementById("changing-text");
let changingWordIndex = 0;

function rotateChangingText() {
    if (!changingTextSpan) return;
    
    changingTextSpan.classList.add("fade-out");
    
    setTimeout(() => {
        changingWordIndex = (changingWordIndex + 1) % changingWords.length;
        changingTextSpan.textContent = changingWords[changingWordIndex];
        
        changingTextSpan.classList.remove("fade-out");
        changingTextSpan.classList.add("fade-in");
        
        setTimeout(() => {
            changingTextSpan.classList.remove("fade-in");
        }, 500);
    }, 500);
}

// ========== NAVBAR SCROLL TRANSITION ==========
const navbar = document.querySelector('.navbar');

function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
}

// ========== INITIALIZE ALL ==========
document.addEventListener("DOMContentLoaded", () => {
    // Start Typewriter
    if (nameText) {
        // Add typing-cursor indicator next to nameText if not present in HTML
        if (!document.querySelector('.typing-cursor')) {
            const cursor = document.createElement('span');
            cursor.className = 'typing-cursor';
            cursor.textContent = '|';
            nameText.parentNode.insertBefore(cursor, nameText.nextSibling);
        }
        setTimeout(type, 1000);
    }
    
    // Start Rotating Adjectives
    if (changingTextSpan) {
        setInterval(rotateChangingText, 3500);
    }
    
    // Initialize Scroll navbar
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case page starts scrolled
});