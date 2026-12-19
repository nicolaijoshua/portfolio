(() => {
  const { layout } = document.documentElement.dataset;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Keep the address shareable after using the in-page introduction.
  const profile = document.getElementById('profile');
  const introLink = document.querySelector('.intro a[href="#profile"]');
  if (profile && introLink) {
    introLink.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      profile.focus({ preventScroll: true });
      profile.scrollIntoView({ block: 'start' });
    });
  }

  const demo = document.querySelector('video');
  if (demo) {
    demo.autoplay = !reduced.matches;
    reduced.addEventListener('change', () => {
      if (reduced.matches) {
        demo.autoplay = false;
        demo.pause();
      }
    });
  }

  if (!('IntersectionObserver' in window)) return;
  const nav = document.querySelector('.site-nav');
  if (nav?.offsetHeight) {
    new IntersectionObserver(([entry]) => {
      nav.classList.toggle('condensed', entry.boundingClientRect.bottom <= nav.offsetHeight);
    }, { rootMargin: '-' + nav.offsetHeight + 'px 0px 0px 0px' }).observe(document.querySelector('h1'));
  }

  if (!['a11', 'a12'].includes(layout) || reduced.matches) return;
  const restored = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const fresh = !location.hash && !restored && scrollY === 0;
  if (fresh) {
    // Animate the opening in reading order. Keep the navigation immediately available.
    const opening = document.querySelectorAll('header :is(h1, p, a, .portrait, img, video)');
    opening.forEach((element, index) => {
      element.style.setProperty('--delay', index * 55 + 'ms');
      element.classList.add('enter');
    });
  }

  // Never hide offscreen content. Only animate a block on its first approach.
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      reveal.unobserve(element);
      if (element.matches(':focus-within, :target') || entry.boundingClientRect.top < 64) continue;
      element.classList.add('enter');
    }
  }, { rootMargin: '0px 0px 24px' });

  function watchSections() {
    const sections = document.querySelectorAll(
      '#profile > p, #profile dl, #work h2, #work article, .resume section, #about, ' +
      '.facts, .summary > section, main > section:not([id]), .research-bars, .journey, .closing, footer > div'
    );
    for (const section of sections) {
      if (!fresh && section.getBoundingClientRect().top < innerHeight) continue;
      reveal.observe(section);
    }
  }
  if (fresh) watchSections();
  else window.addEventListener('pageshow', () => requestAnimationFrame(watchSections), { once: true });

  reduced.addEventListener('change', () => {
    reveal.disconnect();
    document.querySelectorAll('.enter').forEach(element => element.classList.remove('enter'));
  }, { once: true });
})();
