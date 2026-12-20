document.getElementById('year').textContent = new Date().getFullYear();

// Clicking the name makes it bounce.
const nameLink = document.getElementById('name');
nameLink.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  nameLink.classList.add('bounce');
});
nameLink.addEventListener('animationend', () => nameLink.classList.remove('bounce'));
