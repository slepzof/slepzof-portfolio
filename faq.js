(() => {
  const faq = document.querySelector('.faq');
  faq.addEventListener('click', event => {
    const button = event.target.closest('.faq-question');
    if (!button) return;
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    const opening = button.getAttribute('aria-expanded') === 'false';
    button.setAttribute('aria-expanded', String(opening));
    answer.inert = !opening;
  });
})();
