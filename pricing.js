(() => {
  const section = document.querySelector('.pricing');
  const scroller = section.closest('.workflow');
  const cards = section.querySelectorAll('.pricing-card');
  section.dataset.entering = '';
  const reveal = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    delete section.dataset.entering;
    section.dataset.visible = '';
    reveal.disconnect();
  }, {root:scroller, rootMargin:'0px 0px -64px'});
  reveal.observe(section);

  let highlight;
  new ResizeObserver(() => {
    highlight?.disconnect();
    const inset = Math.round(scroller.clientHeight * .48);
    highlight = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => target.toggleAttribute('data-current', isIntersecting));
    }, {root:scroller, rootMargin:`-${inset}px 0px`});
    cards.forEach(card => highlight.observe(card));
  }).observe(scroller);
})();
