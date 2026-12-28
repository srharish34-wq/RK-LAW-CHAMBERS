
const $ = selector => document.querySelector(selector);

// Mobile navigation
const menu = $('#menu');
const nav = $('#nav');

menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu after clicking a link
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

// Header shadow on scroll
window.addEventListener('scroll', () => {
  $('header').classList.toggle('scrolled', window.scrollY > 20);
});

// Scroll reveal animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Current year
$('#year').textContent = new Date().getFullYear();

// Contact form
const contactForm = $('#contactForm');

contactForm.addEventListener('submit', event => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);

  const name = formData.get('Name');
  const email = formData.get('Email');
  const phone = formData.get('Phone');
  const nature = formData.get('Nature');
  const message = formData.get('Message');

  const subject = 'Website Enquiry - RK Legal Chambers';

  const body = `
New Website Enquiry

Full Name: ${name}
Email Address: ${email}
Contact Number: ${phone}
Nature of Enquiry: ${nature}

Message:
${message}
  `;

  const mailto =
    `mailto:info@rklegalchambers.in` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  $('#formStatus').textContent =
    'Opening your email application...';

  window.location.href = mailto;
});
