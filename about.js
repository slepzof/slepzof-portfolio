(() => {
  const about = document.querySelector('.about');
  const facts = about.querySelector('.about-facts');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  about.querySelector('.about-more').addEventListener('click', event => {
    event.preventDefault();
    facts.focus({preventScroll:true});
    facts.scrollIntoView({block:'start', behavior:reduced.matches ? 'instant' : 'smooth'});
  });

  about.dataset.entering = '';
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    delete about.dataset.entering;
    about.dataset.visible = '';
    observer.disconnect();
  }, {root:about.closest('.workflow'), rootMargin:'0px 0px -64px', threshold:0});
  observer.observe(about);
})();
