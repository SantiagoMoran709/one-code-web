const contactConfig = {
  whatsappNumber: '50253061697',
};

const quoteRequests = {
  general: 'una página web nueva',
  pagina: 'una página informativa',
  menu: 'un menú o catálogo digital',
  rediseno: 'un rediseño web',
};

document.querySelectorAll('[data-whatsapp]').forEach(link => {
  const request = quoteRequests[link.dataset.whatsapp];
  const message = `Hola, ONE CODE. Quisiera cotizar ${request} para mi negocio. ¿Qué información necesitan para preparar la propuesta?`;
  const url = new URL(`https://wa.me/${contactConfig.whatsappNumber}`);
  url.searchParams.set('text', message);
  link.href = url.href;
  link.hidden = false;
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById(menuToggle.getAttribute('aria-controls'));
const mobileMenu = matchMedia('(max-width: 40rem)');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.hidden = mobileMenu.matches && !open;
}

function syncNavigation() {
  const focusInNavigation = navigation.contains(document.activeElement);
  const focusOnToggle = document.activeElement === menuToggle;
  menuToggle.hidden = !mobileMenu.matches;
  setMenuOpen(false);
  if (mobileMenu.matches && focusInNavigation) menuToggle.focus();
  if (!mobileMenu.matches && focusOnToggle) navigation.querySelector('a').focus();
}

menuToggle.addEventListener('click', () => setMenuOpen(navigation.hidden));
navigation.addEventListener('click', event => {
  if (mobileMenu.matches && event.target.closest('a')) setMenuOpen(false);
});
menuToggle.closest('header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileMenu.matches && !navigation.hidden) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
mobileMenu.addEventListener('change', syncNavigation);
syncNavigation();
