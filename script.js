const $ = s => document.querySelector(s);
const box = $('#enquiry');

// Enquiry panel
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => box.showModal());
$('.close').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };

// Opens the visitor's email app with the enquiry filled in
$('#form').onsubmit = e => {
  e.preventDefault();
  const body = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`).join('\n');
  location.href = `mailto:info@rklegalchambers.in?subject=Website enquiry&body=${encodeURIComponent(body)}`;
};

// Mobile menu
$('#menu').onclick = e => e.target.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));

// Header shadow
addEventListener('scroll', () => $('header').classList.toggle('scrolled', scrollY > 20));

// Scroll animations
const io = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('show'); io.unobserve(x.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

$('#year').textContent = new Date().getFullYear();
