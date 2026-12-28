// Mission tabs
const tabs = document.querySelectorAll('.tabs button');
const panel = document.querySelector('#panel');
tabs.forEach(tab => tab.onclick = () => {
  tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
  panel.textContent = tab.dataset.text;
  panel.classList.remove('fade');
  void panel.offsetWidth; // restart the animation
  panel.classList.add('fade');
});

// If a JPG is missing, show the matching illustration instead
document.querySelectorAll('main img').forEach(img => {
  const fallback = () => { img.onerror = null; img.src = img.getAttribute('src').replace('.jpg', '.svg'); };
  img.onerror = fallback;
  if (img.complete && !img.naturalWidth) fallback();
});
