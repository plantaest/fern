import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [solid({ solid: { hydratable: process.env.VITEST === 'true' } })],
  build: {
    emptyOutDir: false,
    lib: {
      entry: {
        index: 'src/build.ts',
        'aspect-ratio': 'src/components/aspect-ratio/aspect-ratio.tsx',
        avatar: 'src/components/avatar/avatar.tsx',
        badge: 'src/components/badge/badge.tsx',
        button: 'src/components/button/button.tsx',
        'button-group': 'src/components/button-group/button-group.tsx',
        card: 'src/components/card/card.tsx',
        checkbox: 'src/components/checkbox/checkbox.tsx',
        'checkbox-group': 'src/components/checkbox-group/checkbox-group.tsx',
        collapsible: 'src/components/collapsible/collapsible.tsx',
        field: 'src/components/field/field.tsx',
        fieldset: 'src/components/fieldset/fieldset.tsx',
        icon: 'src/components/icon/icon.tsx',
        input: 'src/components/input/input.tsx',
        'input-group': 'src/components/input-group/input-group.tsx',
        kbd: 'src/components/kbd/kbd.tsx',
        label: 'src/components/label/label.tsx',
        message: 'src/components/message/message.tsx',
        'native-select': 'src/components/native-select/native-select.tsx',
        pagination: 'src/components/pagination/pagination.tsx',
        progress: 'src/components/progress/progress.tsx',
        'radio-group': 'src/components/radio-group/radio-group.tsx',
        separator: 'src/components/separator/separator.tsx',
        skeleton: 'src/components/skeleton/skeleton.tsx',
        spinner: 'src/components/spinner/spinner.tsx',
        switch: 'src/components/switch/switch.tsx',
        tabs: 'src/components/tabs/tabs.tsx',
        textarea: 'src/components/textarea/textarea.tsx',
        toast: 'src/components/toast/toast.tsx',
        'toggle-button': 'src/components/toggle-button/toggle-button.tsx',
        'toggle-button-group': 'src/components/toggle-button-group/toggle-button-group.tsx',
      },
      formats: ['es'],
      fileName: (_format, name) => `${name}.js`,
      cssFileName: 'styles',
    },
    rolldownOptions: {
      external: (id) =>
        [
          'solid-js',
          '@solidjs/web',
          '@kobalte/core',
          '@wikimedia/codex-icons',
          'class-variance-authority',
        ].some((name) => id === name || id.startsWith(`${name}/`)),
    },
  },
  test: { environment: 'jsdom', include: ['src/**/*.test.tsx'] },
});
