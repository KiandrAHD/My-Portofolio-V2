/* Bahasa dan Tema */
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Tema
function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
        document.body.style.backgroundColor = 'var(--bg)';
        themeToggle.textContent = '☀️';
    } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        document.body.style.backgroundColor = 'var(--bg)';
        themeToggle.textContent = '🌑';
    }
    localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    const newTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(newTheme);
});

// Bahasa:
const translations = {
    id: {
        'brand': 'Kiandra',
        'nav.home': 'Home', 'nav.about': 'About', 'nav.projects': 'Projects', 'nav.skills': 'Skills', 'nav.contact': 'Contact',
        'home.greeting': 'Hai semuanya ini saya', 'home.name': 'Kiandra', 'home.school': 'Seorang pelajar SMK Telkom Purwokerto', 'home.desc': 'Saya adalah pelajar yang ingin menjadi seorang Full Stack Developer',
        'about.title': 'About', 'about.intro': 'Nama saya adalah <strong>Kiandra Gagah Satria Utama</strong> dari sekolah <strong>SMK Telkom Purwokerto</strong> (Sekolah saya saat ini).', 'about.major': 'Saya dari jurusan <strong>Rekayasa Perangkat Lunak (RPL)</strong> dan bercita-cita menjadi Full Stack Developer.', 'about.tech': 'Bahasa pemrograman yang saya gunakan: <span class="font-medium">HTML, CSS, dan JavaScript</span>.',
        'projects.title': 'Projects', 'proj.details': 'Lihat Detail', 'proj.visit': 'Kunjungi Github', 'proj.website': 'Kunjungi Website',
        'skills.title': 'Skills', 'contact.title': 'Contact'
    }, 
    en: {
        'brand': 'Kiandra',
        'nav.home': 'Home', 'nav.about': 'About', 'nav.projects': 'Projects', 'nav.skills': 'Skills', 'nav.contact': 'Contact',
        'home.greeting': 'Hello everyone, this is', 'home.name': 'Kiandra', 'home.school': 'A student at SMK Telkom Purwokerto', 'home.desc': 'I am a student who wants to become a Full Stack Developer',
        'about.title': 'About', 'about.intro': 'My name is <strong>Kiandra Gagah Satria Utama</strong> from <strong>SMK Telkom Purwokerto</strong> (My current school).', 'about.major': 'I study <strong>Rekayasa Perangkat Lunak (RPL)</strong> and aspire to be a Full Stack Developer.', 'about.tech': 'Programming languages I use: <span class="font-medium">HTML, CSS, and JavaScript</span>.',
        'projects.title': 'Projects', 'proj.details': 'View Details', 'proj.visit': 'Visit Github', 'proj.website': 'Visit Website',
        'skills.title': 'Skills', 'contact.title': 'Contact'
    }
};

function applyLanguage(lang) {
    const nodes = document.querySelectorAll('[data-i18n-key]');
    nodes.forEach(n => {
        const key = n.getAttribute('data-i18n-key');
        if (translations[lang] && translations[lang][key]) {
            n.innerHTML = translations[lang][key];
        }
    });
    langToggle.textContent = lang === 'id' ? 'ID' : 'EN';
    localStorage.setItem('lang', lang);
}
const savedLang = localStorage.getItem('lang') || 'id';
applyLanguage(savedLang);
langToggle.addEventListener('click', () => {
    const newLang = localStorage.getItem('lang') === 'id' ? 'en' : 'id';
    applyLanguage(newLang);
});

// Mobile menu
menuBtn.addEventListener('click', () => { mobileMenu.classList.toggle('hidden'); });

// Simple carousel functionality
document.querySelectorAll('.carousel').forEach(carousel => {
    const slides = Array.from(carousel.querySelectorAll('.proj-img'));
    let idx = 0;
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');

    function show(i) {
        slides.forEach((s, k) => { s.classList.toggle('hidden', k !== i); });
    }
    show(0);
    prevBtn?.addEventListener('click', () => { idx = (idx - 1 + slides.length) % slides.length; show(idx); });
    nextBtn?.addEventListener('click', () => { idx = (idx + 1) % slides.length; show(idx); });
});

// Contact form (fake submit)
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    // For now we just show a success message (no backend)
    formMsg.textContent = 'Terima kasih! Pesan Anda telah dikirim (simulasi).';
    contactForm.reset();
});

// Scroll animations using IntersectionObserver
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up, .pop').forEach(el => observer.observe(el));

// small: set nav background on scroll
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav.classList.add('shadow-md'); else nav.classList.remove('shadow-md');
});

// keyboard accessibility for carousel (left/right)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        // find focused carousel (or first)
        const c = document.querySelector('.carousel');
        if (!c) return;
        const next = e.key === 'ArrowRight';
        const btn = next ? c.querySelector('.next') : c.querySelector('.prev');
        btn?.click();
    }
});

// initial simple fade-in for body
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.transition = 'opacity 400ms ease';
    document.body.style.opacity = 1;
});