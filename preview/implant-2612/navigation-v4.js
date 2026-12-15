const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('section-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}
menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const expanded = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(expanded));
});
navigation.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(max-width:1100px)').addEventListener('change', closeMenu);
const cases = [...document.querySelectorAll('#case .case')];
const pages = document.createElement('nav');
pages.className = 'case-pages';
pages.setAttribute('aria-label', '症例の切り替え');
function showCase(index) {
  cases.forEach((panel, position) => {
    panel.hidden = position !== index;
    pages.children[position].setAttribute('aria-current', String(position === index));
  });
}
cases.forEach((panel, index) => {
  panel.id = 'case-detail-' + (index + 1);
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = index + 1;
  button.setAttribute('aria-label', '症例' + (index + 1));
  button.setAttribute('aria-controls', panel.id);
  button.addEventListener('click', () => showCase(index));
  pages.append(button);
});
cases[0].before(pages);
showCase(0);
