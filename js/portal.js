// The header and footer of every rider portal page.
// The colours, fonts and cards come from the main site's stylesheets in ../css.
const portal = {
  main: '..',
  appStore: 'https://apps.apple.com/app/zango-app/id6759971160',
  email: 'ebenmills200@gmail.com',
};

const pages = [
  ['Apply', 'apply.html'],
  ['Deliveries', 'deliveries.html'],
  ['Getting paid', 'payouts.html'],
  ['Help', 'help.html'],
];

const mainSite = [
  ['Zango for customers', `${portal.main}/index.html`],
  ['Terms of Service', `${portal.main}/terms.html`],
  ['Privacy Policy', `${portal.main}/privacy.html`],
];

const here = location.pathname.split('/').pop();
const link = ([label, href]) => `<a href="${href}" class="${href === here ? 'current' : ''}">${label}</a>`;
const brand = `<a class="brand" href="index.html"><img src="${portal.main}/images/icon.png" alt="">Zango Riders</a>`;

document.querySelector('#header').innerHTML = `
  <div class="wrap">
    ${brand}
    <button class="menu-button" type="button">Menu</button>
    <nav class="nav">${pages.map(link).join('')}</nav>
    <a class="button" data-app-store>Get the app</a>
  </div>`;

document.querySelector('#footer').innerHTML = `
  <div class="wrap">
    <div class="grid">
      <div>${brand}<p>Deliver food on foot, by bicycle or by motorbike, and get paid by mobile money.</p></div>
      <div><h3>Riders</h3>${pages.map(link).join('')}</div>
      <div><h3>Zango</h3>${mainSite.map(link).join('')}</div>
      <div><h3>Get in touch</h3><a data-email></a><a data-app-store>Download on the App Store</a></div>
    </div>
    <p class="legal">© ${new Date().getFullYear()} Zango. All rights reserved.</p>
  </div>`;

document.querySelectorAll('[data-app-store]').forEach((a) => { a.href = portal.appStore; });
document.querySelectorAll('[data-email]').forEach((a) => {
  a.href = `mailto:${portal.email}`;
  a.textContent = a.textContent || portal.email;
});

const nav = document.querySelector('.nav');
document.querySelector('.menu-button').addEventListener('click', () => nav.classList.toggle('open'));
