// Theme handling
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('theme');
if(savedTheme === 'light'){ root.classList.add('light'); themeIcon.classList.replace('ri-moon-line','ri-sun-line'); }
themeToggle.addEventListener('click', () => {
  root.classList.toggle('light');
  const light = root.classList.contains('light');
  localStorage.setItem('theme', light ? 'light' : 'dark');
  themeIcon.classList.toggle('ri-sun-line');
  themeIcon.classList.toggle('ri-moon-line');
});

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.display = open ? 'none' : 'flex';
});

// Lightbox
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');
document.querySelectorAll('.g-item').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    lbImg.src = a.href;
    lb.style.display = 'grid';
    lb.setAttribute('aria-hidden','false');
  });
});
lbClose.addEventListener('click', () => { lb.style.display = 'none'; lb.setAttribute('aria-hidden','true'); });
lb.addEventListener('click', (e) => { if(e.target === lb) lbClose.click(); });

// AOS init
AOS.init({ duration: 700, once: true });

// Active link on scroll + smooth scroll
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');
function setActive(){
  const y = window.scrollY + 90;
  sections.forEach(sec => {
    const top = sec.offsetTop, bottom = top + sec.offsetHeight;
    if(y >= top && y < bottom){
      links.forEach(l => l.classList.remove('active'));
      const found = document.querySelector('.nav-links a[href="#'+sec.id+'"]');
      if(found) found.classList.add('active');
    }
  });
}
window.addEventListener('scroll', setActive);
document.getElementById('year').textContent = new Date().getFullYear();
