import * as AspectRatioPage from './pages/components/aspect-ratio.mdx';
import * as AvatarPage from './pages/components/avatar.mdx';
import * as BadgePage from './pages/components/badge.mdx';
import * as ButtonPage from './pages/components/button.mdx';
import * as ButtonGroupPage from './pages/components/button-group.mdx';
import * as CardPage from './pages/components/card.mdx';
import * as CheckboxPage from './pages/components/checkbox.mdx';
import * as CheckboxGroupPage from './pages/components/checkbox-group.mdx';
import * as CollapsiblePage from './pages/components/collapsible.mdx';
import * as FieldPage from './pages/components/field.mdx';
import * as FieldsetPage from './pages/components/fieldset.mdx';
import * as InputPage from './pages/components/input.mdx';
import * as InputGroupPage from './pages/components/input-group.mdx';
import * as KbdPage from './pages/components/kbd.mdx';
import * as LabelPage from './pages/components/label.mdx';
import * as MessagePage from './pages/components/message.mdx';
import * as NativeSelectPage from './pages/components/native-select.mdx';
import * as PaginationPage from './pages/components/pagination.mdx';
import * as ProgressPage from './pages/components/progress.mdx';
import * as RadioGroupPage from './pages/components/radio-group.mdx';
import * as SeparatorPage from './pages/components/separator.mdx';
import * as SkeletonPage from './pages/components/skeleton.mdx';
import * as SpinnerPage from './pages/components/spinner.mdx';
import * as SwitchPage from './pages/components/switch.mdx';
import * as TabsPage from './pages/components/tabs.mdx';
import * as TextareaPage from './pages/components/textarea.mdx';
import * as ToastPage from './pages/components/toast.mdx';
import * as ToggleButtonPage from './pages/components/toggle-button.mdx';
import * as ToggleButtonGroupPage from './pages/components/toggle-button-group.mdx';
import * as ColorsPage from './pages/foundations/colors.mdx';
import * as IconsPage from './pages/foundations/icons.mdx';
import * as RadiusPage from './pages/foundations/radius.mdx';
import * as SpacingPage from './pages/foundations/spacing.mdx';
import * as TypographyPage from './pages/foundations/typography.mdx';

export const pageGroups = ['Foundations', 'Components'] as const;

export type DocSection = { id: string; title: string; level: 2 | 3 };

function page(group: (typeof pageGroups)[number], path: string, doc: typeof import('*.mdx')) {
  return { group, path, ...doc.frontmatter, sections: doc.sections, component: doc.default };
}

export const pages = [
  page('Foundations', '/foundations/colors', ColorsPage),
  page('Foundations', '/foundations/typography', TypographyPage),
  page('Foundations', '/foundations/spacing', SpacingPage),
  page('Foundations', '/foundations/radius', RadiusPage),
  page('Foundations', '/foundations/icons', IconsPage),
  page('Components', '/components/aspect-ratio', AspectRatioPage),
  page('Components', '/components/avatar', AvatarPage),
  page('Components', '/components/badge', BadgePage),
  page('Components', '/components/button', ButtonPage),
  page('Components', '/components/button-group', ButtonGroupPage),
  page('Components', '/components/card', CardPage),
  page('Components', '/components/checkbox', CheckboxPage),
  page('Components', '/components/checkbox-group', CheckboxGroupPage),
  page('Components', '/components/collapsible', CollapsiblePage),
  page('Components', '/components/field', FieldPage),
  page('Components', '/components/fieldset', FieldsetPage),
  page('Components', '/components/input', InputPage),
  page('Components', '/components/input-group', InputGroupPage),
  page('Components', '/components/kbd', KbdPage),
  page('Components', '/components/label', LabelPage),
  page('Components', '/components/message', MessagePage),
  page('Components', '/components/native-select', NativeSelectPage),
  page('Components', '/components/pagination', PaginationPage),
  page('Components', '/components/progress', ProgressPage),
  page('Components', '/components/radio-group', RadioGroupPage),
  page('Components', '/components/separator', SeparatorPage),
  page('Components', '/components/skeleton', SkeletonPage),
  page('Components', '/components/spinner', SpinnerPage),
  page('Components', '/components/switch', SwitchPage),
  page('Components', '/components/tabs', TabsPage),
  page('Components', '/components/textarea', TextareaPage),
  page('Components', '/components/toast', ToastPage),
  page('Components', '/components/toggle-button', ToggleButtonPage),
  page('Components', '/components/toggle-button-group', ToggleButtonGroupPage),
] as const;
