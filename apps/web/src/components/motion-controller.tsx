'use client';
import { useEffect } from 'react';

export function MotionController() {
  useEffect(() => {
    const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.reveal = 'shown';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) element.dataset.reveal = 'waiting';
      observer.observe(element);
    });
    const menu = document.querySelector<HTMLDetailsElement>('header details');
    const pointer = (event: PointerEvent) => {
      document.documentElement.dataset.input = 'pointer';
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };
    const keyboard = (event: KeyboardEvent) => {
      document.documentElement.dataset.input = 'keyboard';
      if (event.key === 'Escape' && menu?.open) {
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    };
    const focus = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement) {
        const target = event.target.closest<HTMLElement>('[data-reveal]');
        if (target) target.dataset.reveal = 'shown';
      }
    };
    document.addEventListener('pointerdown', pointer);
    document.addEventListener('keydown', keyboard);
    document.addEventListener('focusin', focus);
    return () => {
      observer.disconnect();
      document.removeEventListener('pointerdown', pointer);
      document.removeEventListener('keydown', keyboard);
      document.removeEventListener('focusin', focus);
    };
  }, []);
  return null;
}
