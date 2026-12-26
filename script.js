const buttons = document.querySelectorAll('[data-lang]');
function setLanguage(language, remember = false) {
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-pt][data-en]').forEach(element => { element.textContent = element.dataset[language]; });
  document.querySelectorAll('[data-aria-pt][data-aria-en]').forEach(element => { element.setAttribute('aria-label', language === 'pt' ? element.dataset.ariaPt : element.dataset.ariaEn); });
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  document.title = language === 'pt' ? 'My App Nook — ideias ganham vida' : 'My App Nook — ideas come to life';
  if (remember) { try { localStorage.setItem('myappnook-language', language); } catch (_) { /* Language switching still works without storage. */ } }
}
buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang, true)));
document.getElementById('year').textContent = new Date().getFullYear();
let preferredLanguage;
try { preferredLanguage = localStorage.getItem('myappnook-language'); } catch (_) { /* Detect the browser language instead. */ }
if (preferredLanguage !== 'pt' && preferredLanguage !== 'en') {
  preferredLanguage = (navigator.languages && navigator.languages[0] || navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}
setLanguage(preferredLanguage);
