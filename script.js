const buttons = document.querySelectorAll('[data-lang]');
function setLanguage(language) {
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-pt][data-en]').forEach(element => { element.textContent = element.dataset[language]; });
  document.querySelectorAll('[data-aria-pt][data-aria-en]').forEach(element => { element.setAttribute('aria-label', language === 'pt' ? element.dataset.ariaPt : element.dataset.ariaEn); });
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  document.title = language === 'pt' ? 'My App Nook — ideias ganham vida' : 'My App Nook — ideas come to life';
  try { localStorage.setItem('myappnook-language', language); } catch (_) { /* Language switching still works without storage. */ }
}
buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
document.getElementById('year').textContent = new Date().getFullYear();
try { if (localStorage.getItem('myappnook-language') === 'en') setLanguage('en'); } catch (_) { /* Use the default language. */ }
