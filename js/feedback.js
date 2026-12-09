// Sends the feedback form as an email to Zango (the address is in site.js).
const form = document.querySelector('#feedback');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const subject = encodeURIComponent(`Zango feedback from ${form.sender.value}`);
  const body = encodeURIComponent(form.message.value);
  location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
});
