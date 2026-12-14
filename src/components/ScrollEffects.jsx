import { useEffect } from 'react';

const revealSelector = '.section-heading, .about-copy, .credential, .skills-panel, .project-card, .projects-toolbar, .contact-layout';

export default function ScrollEffects() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set();
    const seen = new WeakSet();
    const play = (element, delay = 0, distance = 14) => {
      if (preference.matches || element.contains(document.activeElement)) return;
      const animation = element.animate([
        { opacity: 0.55, translate: `0 ${distance}px` },
        { opacity: 1, translate: '0 0' },
      ], { duration: 520, delay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      animations.add(animation);
      const release = () => animations.delete(animation);
      animation.onfinish = release;
      animation.oncancel = release;
    };
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (entry.target.getBoundingClientRect().top < 90) return;
        play(entry.target, Math.min(order++ * 55, 165));
      });
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
    const observeNewContent = () => {
      document.querySelectorAll(revealSelector).forEach(element => {
        if (seen.has(element)) return;
        seen.add(element);
        observer.observe(element);
      });
    };
    observeNewContent();
    // Filtered project cards enter through the same motion system as the sections.
    const grid = document.querySelector('.projects-grid');
    const mutations = new MutationObserver(observeNewContent);
    if (grid) mutations.observe(grid, { childList: true });
    document.querySelectorAll('.hero-content > *, .hero-visual').forEach((element, index) => {
      if (element.getBoundingClientRect().top < window.innerHeight && window.scrollY < 80) {
        play(element, Math.min(index * 45, 225), 10);
      }
    });
    const cancelAnimations = () => {
      if (preference.matches) animations.forEach(animation => animation.cancel());
    };
    const onFocus = event => {
      animations.forEach(animation => {
        if (animation.effect.target.contains(event.target)) animation.cancel();
      });
    };
    preference.addEventListener('change', cancelAnimations);
    document.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      animations.forEach(animation => animation.cancel());
      preference.removeEventListener('change', cancelAnimations);
      document.removeEventListener('focusin', onFocus);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true" />;
}
