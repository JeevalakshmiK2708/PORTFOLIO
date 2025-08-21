// Typed.js Effect
if (document.querySelector('.typed-text-output')) {
  var typed_strings = document.querySelector('.typed-text').textContent;
  new Typed('.typed-text-output', {
    strings: typed_strings.split(', '),
    typeSpeed: 100,
    backSpeed: 50,
    loop: true
  });
}

// Back to top button
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
