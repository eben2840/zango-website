// The details every page shares, and the header and footer built from them.
// Change a link or the contact email here and every page follows.
const site = {
  appStore: 'https://apps.apple.com/app/zango-app/id6759971160',
  email: 'ebenmills200@gmail.com',
};

const pages = [
  ['About', 'about.html'],
  ['Drivers', 'drivers.html'],
  ['FAQs', 'faq.html'],
  ['Contact', 'contact.html'],
];

const policies = [
  ['Terms of Service', 'terms.html'],
  ['Privacy Policy', 'privacy.html'],
  ['Delivery and Refund Policy', 'refunds.html'],
];

const here = location.pathname.split('/').pop();
const link = ([label, href]) => `<a href="${href}" class="${href === here ? 'current' : ''}">${label}</a>`;
const brand = '<a class="brand" href="index.html"><img src="images/icon.png" alt="">Zango</a>';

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
      <div>${brand}<p>Food from restaurants near you, paid for by mobile money and brought to your door.</p></div>
      <div><h3>Zango</h3>${pages.map(link).join('')}</div>
      <div><h3>Policies</h3>${policies.map(link).join('')}</div>
      <div><h3>Get in touch</h3><a data-email></a><a data-app-store>Download on the App Store</a></div>
    </div>
    <p class="legal">© ${new Date().getFullYear()} Zango. All rights reserved.</p>
  </div>`;

document.querySelectorAll('[data-app-store]').forEach((a) => { a.href = site.appStore; });
document.querySelectorAll('[data-email]').forEach((a) => {
  a.href = `mailto:${site.email}`;
  a.textContent = a.textContent || site.email;
});

const nav = document.querySelector('.nav');
document.querySelector('.menu-button').addEventListener('click', () => nav.classList.toggle('open'));
