(() => {
  const footer = document.querySelector('.site-footer');
  const groups = [...footer.querySelectorAll('details')];
  const wide = matchMedia('(min-width: 861px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function setGroups() {
    groups.forEach(group => {
      group.open = wide.matches;
      const summary = group.querySelector('summary');
      if (wide.matches) summary.tabIndex = -1;
      else summary.removeAttribute('tabindex');
    });
  }
  setGroups();
  wide.addEventListener('change', setGroups);

  function goTo(id) {
    switch (id) {
      case 'footer-home':
      case 'footer-skills':
        workProcess.restore({open:false, position:0});
        skillsDeck.restore({open:id === 'footer-skills', position:0});
        if (id === 'footer-home') restoreHero(0);
        break;
      case 'footer-workflow':
        workProcess.restore({open:true, position:0});
        break;
      case 'footer-industries':
      case 'footer-experience': {
        const target = document.getElementById(id);
        workProcess.restore({
          open:true, position:7, industriesReached:true, scrollTop:target.offsetTop,
          experience:{open:id === 'footer-experience', scrollLeft:0},
        });
        break;
      }
      default:
        document.getElementById(id).scrollIntoView({
          block:'start', behavior:reduced.matches ? 'instant' : 'smooth',
        });
    }
  }

  footer.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const id = link.hash.slice(1);
    if (!document.getElementById(id)) return;
    event.preventDefault();
    goTo(id);
    if (event.detail === 0) {
      const target = document.getElementById(id);
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll:true});
    }
  });
})();
