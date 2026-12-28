// Filter articles by category
const buttons = document.querySelectorAll('.filters button');
buttons.forEach(btn => btn.onclick = () => {
  const cat = btn.textContent;
  buttons.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('.post').forEach(p => {
    p.hidden = cat !== 'All' && p.dataset.cat !== cat;
    p.classList.add('show');
  });
});
