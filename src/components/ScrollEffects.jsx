import { useEffect } from 'react';

export default function ScrollEffects() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        // Content stays visible until entry, so links, find-in-page, and focus work normally.
        if (preference.matches || entry.target.getBoundingClientRect().top < 100) return;
        const animation = entry.target.animate([
          { opacity: 0.25, transform: 'translateY(22px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });
    document.querySelectorAll('.section-heading, .about-copy, .credential, .skills-panel, .projects-toolbar, .contact-layout').forEach(element => observer.observe(element));
    const cancelAnimations = () => {
      if (preference.matches) animations.forEach(animation => animation.cancel());
    };
    preference.addEventListener('change', cancelAnimations);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      preference.removeEventListener('change', cancelAnimations);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true" />;
}
