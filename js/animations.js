/* Scroll motion. Everything is visible without this file; it only adds movement.
   Skipped entirely for reduced motion; parallax and smooth scroll are desktop only. */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Image masks open upward as they arrive
    gsap.utils.toArray('[data-reveal-img], .why-img, .entry-img').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      gsap.fromTo(el, { clipPath: 'inset(18% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power3.out', clearProps: 'clipPath',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    // Headlines rise line by line, then the split is removed so text reflows normally
    if (window.SplitType) {
      document.fonts.ready.then(() => {
        gsap.utils.toArray('[data-split]').forEach(el => {
          if (el.getBoundingClientRect().top < window.innerHeight * .9) return;
          const split = new SplitType(el, { types: 'lines' });
          gsap.from(split.lines, { opacity: 0, y: 34, duration: .9, stagger: .09, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onComplete: () => split.revert() });
        });
      });
    }
  });

  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1001px) and (pointer: fine)', () => {
    gsap.utils.toArray('[data-parallax]').forEach(el => {
      const img = el.querySelector('img');
      gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none',
        scrollTrigger: { trigger: el.closest('section, figure'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4;
    if (!window.Lenis || lowPower) return;
    const lenis = new Lenis({ lerp: .11, anchors: true });
    window.dsLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.dsLenis = null; };
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
