import { Icon } from '@taxonlabs/fern/icon';
import { cdxIconLightbulb, cdxIconMenu, cdxIconMoon } from '@wikimedia/codex-icons';
import { For } from 'solid-js';
import type { Theme } from '../theme';

export function Header(props: {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  rtl: boolean;
  onToggleDirection: () => void;
  onOpenNavigation: () => void;
}) {
  return (
    <header
      class="
        sticky top-0 z-10 h-18 flex items-center @container
        justify-between px-8 border-b border-line-subtle bg-surface-base
        screen-small:h-16 screen-small:px-5
      "
    >
      <a
        class="
          text-lg leading-md font-semibold text-content-base no-underline
        "
        href="/foundations/colors"
        dir="ltr"
      >
        Fern{' '}
        <span
          class="
            ps-3 ms-3 border-s border-line-subtle text-small font-normal
            text-content-subtle screen-small:hidden
          "
        >
          Docs
        </span>
      </a>
      <div class="flex items-center gap-3 no-script:hidden">
        <fieldset
          class="
            flex gap-0.5 m-0 p-0 border-0 min-w-0
            rounded-base
          "
          aria-label="Theme"
        >
          <For each={['light', 'dark'] as const}>
            {(value) => (
              <button
                class="
                  flex items-center justify-center gap-1.5 border-0
                  rounded-base py-1.5 px-2.5 text-content-subtle bg-transparent
                  text-small font-medium
                  aria-pressed:text-content-base aria-pressed:bg-surface-neutral
                  hover:text-content-base screen-small:px-2
                "
                type="button"
                aria-label={value === 'light' ? 'Light' : 'Dark'}
                aria-pressed={props.theme === value ? 'true' : 'false'}
                onClick={() => props.onThemeChange(value)}
              >
                <Icon icon={value === 'light' ? cdxIconLightbulb : cdxIconMoon} class="size-4" />
                <span class="@max-[20rem]:hidden">{value === 'light' ? 'Light' : 'Dark'}</span>
              </button>
            )}
          </For>
        </fieldset>
        <button
          class="
            h-8 @max-[20rem]:h-7 shrink-0 px-2 rounded-base border border-line-subtle
            text-extra-small font-medium text-content-subtle bg-transparent
            hover:text-content-base hover:bg-surface-interactive-subtle-hover
            aria-pressed:text-content-base aria-pressed:bg-surface-neutral
          "
          type="button"
          aria-label="RTL layout"
          aria-pressed={props.rtl ? 'true' : 'false'}
          onClick={props.onToggleDirection}
        >
          RTL
        </button>
        <button
          class="
            hidden size-9 items-center justify-center
            border border-line-subtle rounded-base bg-surface-base text-content-base
            screen-small:inline-flex
          "
          type="button"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-controls="mobile-navigation"
          onClick={(event) => {
            event.currentTarget.focus();
            props.onOpenNavigation();
          }}
        >
          <Icon icon={cdxIconMenu} />
        </button>
      </div>
    </header>
  );
}
