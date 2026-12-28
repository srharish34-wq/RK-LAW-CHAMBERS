// The gold line fills as you scroll, and each step lights up when reached
const timeline = document.querySelector('.timeline');
const line = document.querySelector('.progress');
const stepList = document.querySelectorAll('.step');
function update() {
  const mark = innerHeight * 0.6;
  const box = timeline.getBoundingClientRect();
  line.style.transform = `scaleY(${Math.min(1, Math.max(0, (mark - box.top) / box.height))})`;
  stepList.forEach(s => s.classList.toggle('on', s.getBoundingClientRect().top + 80 < mark));
}
addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();
