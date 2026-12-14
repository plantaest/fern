const slideTiming = { duration: 180, easing: 'cubic-bezier(0.2, 0.7, 0.25, 1)' };

export function createToastStackMotion(list: HTMLOListElement) {
  let preference: MediaQueryList | undefined;
  const animations = new Map<HTMLElement, Animation>();
  let before: Map<HTMLElement, { top: number; layoutTop: number }> | undefined;

  function slots() {
    return list.querySelectorAll<HTMLElement>(':scope > .fern-toast-slot');
  }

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
    delete list.dataset.sliding;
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
        Array.from(slots(), (slot) => [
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

      const offsets = new Map(
        moved.map(([slot, top]) => [slot, top - slot.getBoundingClientRect().top]),
      );

      // Appended toasts follow the last moving slot, including any unfinished slide.
      if (offsets.size && list.dataset.placement?.startsWith('bottom')) {
        let offset = 0;
        for (const slot of slots()) {
          if (previous.has(slot)) {
            offset = offsets.get(slot) ?? 0;
          } else if (offset > 0) {
            slot.dataset.stacked = '';
            offsets.set(slot, offset);
          }
        }
      }

      // Translated slots should not add a scrollbar to a stack that fits.
      if (offsets.size) {
        list.toggleAttribute('data-sliding', list.scrollHeight <= list.clientHeight);
      } else if (!animations.size) {
        delete list.dataset.sliding;
      }

      for (const [slot, offset] of offsets) {
        const animation = slot.animate(
          [{ transform: `translateY(${offset}px)` }, { transform: 'translateY(0)' }],
          slideTiming,
        );
        animations.set(slot, animation);
        animation.onfinish = () => {
          if (animations.get(slot) === animation) {
            animations.delete(slot);
            if (!animations.size) {
              delete list.dataset.sliding;
            }
          }
        };
      }
    },
    dispose() {
      preference?.removeEventListener?.('change', onPreferenceChange);
      cancelSlides();
    },
  };
}
