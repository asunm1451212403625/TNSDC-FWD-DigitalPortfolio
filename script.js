// Toggle navbar on small screens

const menuToggle = document.getElementById('menu-toggle');

const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {

  navLinks.classList.toggle('active');

});

// Contact form submission (for demonstration purposes only)

const form = document.getElementById('contact-form');

const formStatus = document.getElementById('form-status');

form.addEventListener('submit', function (e) {

  e.preventDefault();

  formStatus.textContent = "Thanks for your message!";

  form.reset();

});