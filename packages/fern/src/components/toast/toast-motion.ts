const slideTiming = { duration: 180, easing: 'cubic-bezier(0.2, 0.7, 0.25, 1)' };

export function createToastStackMotion(list: HTMLOListElement) {
  let preference: MediaQueryList | undefined;
  const animations = new Map<HTMLElement, Animation>();
  let before: Map<HTMLElement, { top: number; layoutTop: number }> | undefined;

  function layoutOrigin() {
    return list.getBoundingClientRect().top - list.scrollTop;
  }

  function shouldAnimate() {
    return preference?.matches && !list.ownerDocument.hidden && typeof list.animate === 'function';
  }

  function cancelSlides() {
    before = undefined;
    for (const animation of animations.values()) {
      animation.cancel();
    }
    animations.clear();
  }

  function onPreferenceChange() {
    if (!shouldAnimate()) {
      cancelSlides();
    }
  }

  return {
    capture() {
      if (!preference) {
        preference = list.ownerDocument.defaultView?.matchMedia?.(
          '(prefers-reduced-motion: no-preference)',
        );
        preference?.addEventListener?.('change', onPreferenceChange);
      }
      if (before || !shouldAnimate()) {
        return;
      }

      const origin = layoutOrigin();
      before = new Map(
        Array.from(list.querySelectorAll<HTMLElement>(':scope > .fern-toast-slot'), (slot) => [
          slot,
          { top: slot.getBoundingClientRect().top, layoutTop: origin + slot.offsetTop },
        ]),
      );
    },
    play() {
      const previous = before;
      before = undefined;
      if (!previous || !shouldAnimate()) {
        return;
      }

      const origin = layoutOrigin();
      const moved: [HTMLElement, number][] = [];
      for (const [slot, position] of previous) {
        if (slot.parentElement !== list) {
          animations.get(slot)?.cancel();
          animations.delete(slot);
        } else if (Math.abs(position.layoutTop - (origin + slot.offsetTop)) > 0.5) {
          // The first measurement includes any slide that was still in progress.
          animations.get(slot)?.cancel();
          moved.push([slot, position.top]);
        }
      }

      const offsets = moved.map(([slot, top]) => top - slot.getBoundingClientRect().top);
      moved.forEach(([slot], index) => {
        const animation = slot.animate(
          [{ transform: `translateY(${offsets[index]}px)` }, { transform: 'translateY(0)' }],
          slideTiming,
        );
        animations.set(slot, animation);
        animation.onfinish = () => {
          if (animations.get(slot) === animation) {
            animations.delete(slot);
          }
        };
      });
    },
    dispose() {
      preference?.removeEventListener?.('change', onPreferenceChange);
      cancelSlides();
    },
  };
}
