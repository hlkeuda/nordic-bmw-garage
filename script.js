const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
const joinForm = document.querySelector('.join-form');
const formMessage = document.querySelector('.form-message');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mainNav.classList.toggle('is-open', !isOpen);
});

document.querySelectorAll('#main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('is-open');
  });
});

joinForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = new FormData(joinForm).get('email');
  const messages = [
    'Tervetuloa mukaan! 🐴',
    'Hienoa, että liityit joukkoon! 🐎',
    'Satuloi itsesi valmiiksi – olet mukana! ✨',
  ];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  formMessage.textContent = `Kiitos, ${email}! ${randomMessage}`;
  joinForm.reset();
});



