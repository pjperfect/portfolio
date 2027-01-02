import { useEffect } from 'react';

export function useSectionReveals(profileId: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const active = new Map<Element, Animation>();
    const targets = document.querySelectorAll(
      '#freelance > div > :first-child, #freelance [data-reveal], ' +
      '#creative-work > div > :first-child, #creative-work [data-reveal], ' +
      '#projects > div > :first-child, #projects [data-reveal], ' +
      '#experience > div > :first-child, #experience [data-reveal], ' +
      '#contact > div > :first-child, #contact [data-reveal], #contact form'
    );

    const cancel = (element: Element) => {
      active.get(element)?.cancel();
      active.delete(element);
    };

    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        const node = entry.target;
        cancel(node);
        if (!entry.isIntersecting || node.matches(':focus-within')) continue;
        const animation = node.animate(
          reduced.matches
            ? [{ opacity: 0.25 }, { opacity: 1 }]
            : [
                { opacity: 0, transform: 'translateY(16px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
          {
            duration: reduced.matches ? 260 : 540,
            delay: reduced.matches ? 0 : Math.min(order++, 3) * 90,
            easing: 'ease-out',
            fill: 'backwards',
          }
        );
        active.set(node, animation);
        animation.onfinish = () => {
          if (active.get(node) === animation) active.delete(node);
        };
      }
    }, { rootMargin: '0px 0px -48px 0px' });

    const stop = () => {
      active.forEach((animation) => animation.cancel());
      active.clear();
    };
    targets.forEach((node) => observer.observe(node));
    // Category filters replace gallery buttons without changing the route.
    const gallery = document.querySelector('#creative-work [data-gallery]');
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        record.removedNodes.forEach((node) => {
          if (node instanceof Element) {
            observer.unobserve(node);
            cancel(node);
          }
        });
        record.addedNodes.forEach((node) => {
          if (node instanceof Element && node.hasAttribute('data-reveal')) {
            observer.observe(node);
          }
        });
      }
    });
    if (gallery) changes.observe(gallery, { childList: true });
    reduced.addEventListener('change', stop);
    return () => {
      changes.disconnect();
      observer.disconnect();
      reduced.removeEventListener('change', stop);
      stop();
    };
  }, [profileId]);
}
