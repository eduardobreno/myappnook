const languageTabs = Array.from(document.querySelectorAll('.policy nav a'));
const panels = languageTabs.map(tab => document.getElementById(tab.hash.slice(1)));
const tablist = document.querySelector('.policy nav');
const heading = document.querySelector('.policy h1');
const description = document.querySelector('meta[name="description"]');
tablist.setAttribute('role', 'tablist');
languageTabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[index].id);
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
});
function selectTab(index, focus = false) {
  languageTabs.forEach((tab, i) => {
    const selected = i === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[i].hidden = !selected;
  });
  document.documentElement.lang = panels[index].lang;
  const isEnglish = panels[index].lang === 'en';
  heading.textContent = isEnglish ? 'Privacy' : 'Privacidade';
  document.title = isEnglish ? 'TapRoute — Privacy | My App Nook' : 'TapRoute — Privacidade | My App Nook';
  description.content = isEnglish ? 'TapRoute privacy policy.' : 'Política de privacidade do TapRoute.';
  if (focus) languageTabs[index].focus();
}
function browserTab() {
  const language = (navigator.languages?.[0] || navigator.language || 'pt-BR').toLowerCase();
  if (language === 'pt-pt' || language.startsWith('pt-pt-')) return 1;
  return language === 'pt' || language.startsWith('pt-') ? 0 : 2;
}
function selectFromLocation() {
  const index = languageTabs.findIndex(tab => tab.hash.toLowerCase() === location.hash.toLowerCase());
  selectTab(index < 0 ? browserTab() : index);
}
languageTabs.forEach((tab, index) => {
  tab.addEventListener('click', event => {
    event.preventDefault();
    if (location.hash !== tab.hash) history.replaceState(null, '', tab.hash);
    selectTab(index);
  });
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % languageTabs.length;
    else if (event.key === 'ArrowLeft') next = (index + languageTabs.length - 1) % languageTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = languageTabs.length - 1;
    else return;
    event.preventDefault();
    history.replaceState(null, '', languageTabs[next].hash);
    selectTab(next, true);
  });
});
window.addEventListener('hashchange', selectFromLocation);
selectFromLocation();
