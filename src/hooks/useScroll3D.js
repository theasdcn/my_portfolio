import { useEffect } from 'react';

/**
 * useScroll3D
 * Unified, conflict-free animation engine for all screens:
 * 1. Smooth once-only IntersectionObserver scroll reveals (.reveal-3d, .reveal-3d-left, .reveal-3d-right, .reveal-3d-scale, .reveal-3d-card)
 *    - Marks elements `.is-visible` when entering viewport and `.reveal-done` once entrance settles so hover/tilt have zero delay.
 * 2. Smooth, clamped scroll parallax on `[data-parallax-speed]` elements.
 * 3. Refined 3D cursor tilt + specular sheen on `.tilt-card-3d` cards (fine-pointer devices only, respects prefers-reduced-motion).
 */
export function useScroll3D(depsKey = 'default') {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealSelector =
      '.reveal-3d, .reveal-3d-left, .reveal-3d-right, .reveal-3d-scale, .reveal-3d-card';
    const revealElements = Array.from(document.querySelectorAll(revealSelector));
    const timers = [];

    const markVisible = (el, immediate = false) => {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');

      if (immediate || prefersReducedMotion) {
        el.classList.add('reveal-done');
        return;
      }

      const t = window.setTimeout(() => {
        el.classList.add('reveal-done');
      }, 900);
      timers.push(t);
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => markVisible(el, true));
      return () => {
        timers.forEach((t) => window.clearTimeout(t));
      };
    }

    // ----------------------------------------------------
    // 1. Reliable Once-Only Scroll Reveal Observer
    // ----------------------------------------------------
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -36px 0px',
        threshold: 0.01
      }
    );

    const checkVisibleInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealElements.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh - 12 && rect.bottom > 0) {
          markVisible(el);
          observer.unobserve(el);
        }
      });
    };

    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh && rect.bottom > 0) {
        // Trigger on next animation frame so above-the-fold elements still enter smoothly
        requestAnimationFrame(() => markVisible(el));
      } else {
        observer.observe(el);
      }
    });

    // Safety check after hash jumps or fast scrolls
    const onScrollRevealCheck = () => {
      checkVisibleInViewport();
    };

    // ----------------------------------------------------
    // 2. Smooth Clamped Scroll Parallax
    // ----------------------------------------------------
    let ticking = false;
    const parallaxItems = Array.from(document.querySelectorAll('[data-parallax-speed]'));

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const vh = window.innerHeight;

        parallaxItems.forEach((el) => {
          const speed = parseFloat(el.getAttribute('data-parallax-speed') || '0.1');
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;

          const offsetFromCenter = rect.top + rect.height / 2 - vh / 2;
          const rawTranslateY = offsetFromCenter * speed;
          const translateY = Math.max(-42, Math.min(42, rawTranslateY));
          const rotateX = Math.max(-4, Math.min(4, offsetFromCenter * 0.01 * (speed > 0 ? 1 : -1)));

          el.style.setProperty('--parallax-y', `${translateY.toFixed(1)}px`);
          el.style.setProperty('--parallax-rot-x', `${rotateX.toFixed(2)}deg`);
        });

        document.documentElement.style.setProperty('--global-scroll-y', `${scrollY}px`);
        onScrollRevealCheck();
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ----------------------------------------------------
    // 3. Refined 3D Cursor Tilt (Fine-Pointer Desktop Only)
    // ----------------------------------------------------
    const supportsHover =
      window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const cleanups = [];
    if (supportsHover) {
      const tiltCards = document.querySelectorAll(
        '.tilt-card-3d, .project-polaroid-card, .edu-paper-card, .stat-paper-card'
      );

      tiltCards.forEach((card) => {
        let frameId = null;

        const onMouseEnter = () => {
          card.classList.add('is-tilting');
        };

        const onMouseMove = (e) => {
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;

          // Keep wide editorial cards subtle and medium cards lively
          const maxTilt = rect.width > 650 ? 2.8 : rect.width > 420 ? 4.5 : 6;
          const rotateX = ((y - centerY) / centerY) * -maxTilt;
          const rotateY = ((x - centerX) / centerX) * maxTilt;
          const px = (x / rect.width) * 100;
          const py = (y / rect.height) * 100;

          if (frameId) cancelAnimationFrame(frameId);
          frameId = requestAnimationFrame(() => {
            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
            const sheen = card.querySelector('.tilt-sheen-layer');
            if (sheen) {
              sheen.style.opacity = '1';
              sheen.style.background = `radial-gradient(circle 240px at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255, 240, 200, 0.22), transparent 65%)`;
            }
          });
        };

        const onMouseLeave = () => {
          if (frameId) cancelAnimationFrame(frameId);
          frameId = requestAnimationFrame(() => {
            card.classList.remove('is-tilting');
            card.style.transform = '';
            const sheen = card.querySelector('.tilt-sheen-layer');
            if (sheen) {
              sheen.style.opacity = '0';
            }
          });
        };

        card.addEventListener('mouseenter', onMouseEnter);
        card.addEventListener('mousemove', onMouseMove);
        card.addEventListener('mouseleave', onMouseLeave);

        cleanups.push(() => {
          card.removeEventListener('mouseenter', onMouseEnter);
          card.removeEventListener('mousemove', onMouseMove);
          card.removeEventListener('mouseleave', onMouseLeave);
          if (frameId) cancelAnimationFrame(frameId);
          card.classList.remove('is-tilting');
          card.style.transform = '';
        });
      });
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      timers.forEach((t) => window.clearTimeout(t));
      cleanups.forEach((fn) => fn());
    };
  }, [depsKey]);
}
