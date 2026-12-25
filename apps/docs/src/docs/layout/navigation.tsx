import { useLocation } from '@solidjs/router';
import { createEffect, createSignal, For, Show } from 'solid-js';
import { type DocSection, pageGroups, pages } from '../navigation';

export function DocsNavigation(props: { currentPath?: string; onSelect?: () => void }) {
  return (
    <For each={pageGroups}>
      {(group) => (
        <div class="[&+&]:mt-8 screen-small:[&+&]:mt-5">
          <p class="text-extra-small font-semibold text-content-subtle mx-3 mb-3">{group}</p>
          <For each={pages.filter((item) => item.group === group)}>
            {(item) => (
              <a
                class="
                  block py-2 px-3 my-0.5 rounded-base
                  text-small text-content-base hover:bg-surface-interactive-subtle-hover
                  no-underline aria-[current=page]:bg-surface-progressive-subtle
                  aria-[current=page]:text-content-progressive aria-[current=page]:font-medium
                "
                href={item.path}
                aria-current={props.currentPath === item.path ? 'page' : 'false'}
                onClick={props.onSelect}
              >
                {item.title}
              </a>
            )}
          </For>
        </div>
      )}
    </For>
  );
}

export function TableOfContents(props: { sections: readonly DocSection[] }) {
  const current = useLocation();
  const [active, setActive] = createSignal('');
  let linkedId = '';
  let aside: HTMLElement | undefined;

  createEffect(
    () => [props.sections, current.hash] as const,
    ([sections, hash]) => {
      linkedId = hash.slice(1);
      setActive(linkedId);
      if (!sections.length) {
        return;
      }

      function update(event?: Event) {
        if (!aside?.clientHeight) {
          return;
        }
        const headings = document.querySelectorAll<HTMLElement>('.fern-docs-content > :is(h2, h3)');
        if (!headings.length) {
          return;
        }

        const top = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) + 1;
        const bottom =
          window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
        // Several fragment links can share the last possible scroll position.
        if (bottom) {
          const target = linkedId && document.getElementById(linkedId);
          const y = target ? target.getBoundingClientRect().top : -1;
          setActive(
            y >= top - 2 && y < window.innerHeight ? linkedId : headings[headings.length - 1].id,
          );
          return;
        }

        if (event?.type === 'scroll') {
          linkedId = '';
        }
        let id = '';
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top > top) {
            break;
          }
          id = heading.id;
        }
        setActive(id);
      }

      const frame = requestAnimationFrame(() => update());
      window.addEventListener('scroll', update);
      window.addEventListener('resize', update);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      };
    },
  );

  createEffect(active, (id) => {
    if (!aside) {
      return;
    }
    if (!id) {
      aside.scrollTop = 0;
      return;
    }
    const link = aside.querySelector<HTMLElement>('[aria-current="location"]');
    if (!link) {
      return;
    }

    // Scroll only the outline, without moving the document or keyboard focus.
    const start = link.offsetTop - link.offsetHeight;
    const end = link.offsetTop + 2 * link.offsetHeight;
    if (start < aside.scrollTop) {
      aside.scrollTop = start;
    } else if (end > aside.scrollTop + aside.clientHeight) {
      aside.scrollTop = end - aside.clientHeight;
    }
  });

  return (
    <Show when={props.sections.length}>
      <aside
        ref={(element) => {
          aside = element;
        }}
        class="
          fern-docs-sidebar sticky top-18 h-fit max-h-[calc(100dvh-4.5rem)] overflow-y-auto
          py-10 px-6 text-extra-small screen-narrow:hidden
        "
      >
        <nav aria-label="On this page">
          <p class="font-semibold mb-3">On this page</p>
          <For each={props.sections}>
            {(section) => (
              <a
                class={[
                  'block text-content-subtle no-underline hover:underline hover:text-content-progressive aria-[current=location]:text-content-progressive',
                  section.level === 2 ? 'py-1.5 font-medium' : 'ps-3 py-1',
                ]}
                href={`${current.pathname}#${section.id}`}
                onClick={(event) => {
                  // Clicking the current fragment again need not trigger navigation or scrolling.
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                    return;
                  }
                  linkedId = section.id;
                  setActive(linkedId);
                }}
                aria-current={active() === section.id ? 'location' : 'false'}
              >
                {section.title}
              </a>
            )}
          </For>
        </nav>
      </aside>
    </Show>
  );
}
