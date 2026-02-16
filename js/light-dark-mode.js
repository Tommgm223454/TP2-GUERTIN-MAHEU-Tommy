const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement; // <html>

// 1. Vérifier le thème préféré au chargement
if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  html.classList.add('dark-mode');
} else {
  html.classList.remove('dark-mode');
}

// 2. Gérer le clic sur le bouton
themeToggle.addEventListener('click', () => {
  if (html.classList.contains('dark-mode')) {
    html.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
  } else {
    html.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  }
});
