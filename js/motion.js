// Home page motion: sections fade in as they scroll into view, and the strip of
// words is doubled so it loops without a gap. The styles are in css/base.css.
document.documentElement.classList.add('motion');

const seen = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
    entry.target.classList.add('in');
    seen.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => seen.observe(element));

const track = document.querySelector('.track');
track.innerHTML += track.innerHTML;
