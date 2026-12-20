import type { Component } from 'solid-js';
import AspectRatioPage, {
  frontmatter as aspectRatioMetadata,
} from './pages/components/aspect-ratio.mdx';
import AvatarPage, { frontmatter as avatarMetadata } from './pages/components/avatar.mdx';
import BadgePage, { frontmatter as badgeMetadata } from './pages/components/badge.mdx';
import ButtonPage, { frontmatter as buttonMetadata } from './pages/components/button.mdx';
import ButtonGroupPage, {
  frontmatter as buttonGroupMetadata,
} from './pages/components/button-group.mdx';
import CardPage, { frontmatter as cardMetadata } from './pages/components/card.mdx';
import CollapsiblePage, {
  frontmatter as collapsibleMetadata,
} from './pages/components/collapsible.mdx';
import FieldPage, { frontmatter as fieldMetadata } from './pages/components/field.mdx';
import FieldsetPage, { frontmatter as fieldsetMetadata } from './pages/components/fieldset.mdx';
import InputPage, { frontmatter as inputMetadata } from './pages/components/input.mdx';
import KbdPage, { frontmatter as kbdMetadata } from './pages/components/kbd.mdx';
import LabelPage, { frontmatter as labelMetadata } from './pages/components/label.mdx';
import MessagePage, { frontmatter as messageMetadata } from './pages/components/message.mdx';
import NativeSelectPage, {
  frontmatter as nativeSelectMetadata,
} from './pages/components/native-select.mdx';
import PaginationPage, {
  frontmatter as paginationMetadata,
} from './pages/components/pagination.mdx';
import ProgressPage, { frontmatter as progressMetadata } from './pages/components/progress.mdx';
import SeparatorPage, { frontmatter as separatorMetadata } from './pages/components/separator.mdx';
import SkeletonPage, { frontmatter as skeletonMetadata } from './pages/components/skeleton.mdx';
import SpinnerPage, { frontmatter as spinnerMetadata } from './pages/components/spinner.mdx';
import TabsPage, { frontmatter as tabsMetadata } from './pages/components/tabs.mdx';
import TextareaPage, { frontmatter as textareaMetadata } from './pages/components/textarea.mdx';
import ToastPage, { frontmatter as toastMetadata } from './pages/components/toast.mdx';
import ToggleButtonPage, {
  frontmatter as toggleButtonMetadata,
} from './pages/components/toggle-button.mdx';
import ToggleButtonGroupPage, {
  frontmatter as toggleButtonGroupMetadata,
} from './pages/components/toggle-button-group.mdx';
import ColorsPage, { frontmatter as colorsMetadata } from './pages/foundations/colors.mdx';
import IconsPage, { frontmatter as iconsMetadata } from './pages/foundations/icons.mdx';
import RadiusPage, { frontmatter as radiusMetadata } from './pages/foundations/radius.mdx';
import SpacingPage, { frontmatter as spacingMetadata } from './pages/foundations/spacing.mdx';
import TypographyPage, {
  frontmatter as typographyMetadata,
} from './pages/foundations/typography.mdx';

export { slug as sectionId } from 'github-slugger';

export const pageGroups = ['Foundations', 'Components'] as const;

type DocPage = {
  path: string;
  group: (typeof pageGroups)[number];
  title: string;
  description: string;
  sections: readonly string[];
  component: Component<{ theme?: 'light' | 'dark' }>;
};

export const pages = [
  {
    path: '/foundations/colors',
    group: 'Foundations',
    title: colorsMetadata.title,
    description: colorsMetadata.description,
    sections: ['Roles', 'Interaction states', 'Usage', 'All tokens'],
    component: ColorsPage,
  },
  {
    path: '/foundations/typography',
    group: 'Foundations',
    title: typographyMetadata.title,
    description: typographyMetadata.description,
    sections: ['Font families', 'Scales', 'Text styles', 'Prose'],
    component: TypographyPage,
  },
  {
    path: '/foundations/spacing',
    group: 'Foundations',
    title: spacingMetadata.title,
    description: spacingMetadata.description,
    sections: ['Scale', 'In use'],
    component: SpacingPage,
  },
  {
    path: '/foundations/radius',
    group: 'Foundations',
    title: radiusMetadata.title,
    description: radiusMetadata.description,
    sections: ['Default', 'Pill', 'Circle', 'In use'],
    component: RadiusPage,
  },
  {
    path: '/foundations/icons',
    group: 'Foundations',
    title: iconsMetadata.title,
    description: iconsMetadata.description,
    sections: ['Gallery', 'In use'],
    component: IconsPage,
  },
  {
    path: '/components/aspect-ratio',
    group: 'Components',
    title: aspectRatioMetadata.title,
    description: aspectRatioMetadata.description,
    sections: ['Examples', 'API Reference'],
    component: AspectRatioPage,
  },
  {
    path: '/components/avatar',
    group: 'Components',
    title: avatarMetadata.title,
    description: avatarMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: AvatarPage,
  },
  {
    path: '/components/badge',
    group: 'Components',
    title: badgeMetadata.title,
    description: badgeMetadata.description,
    sections: ['Playground', 'Examples', 'API Reference', 'Accessibility'],
    component: BadgePage,
  },
  {
    path: '/components/button',
    group: 'Components',
    title: buttonMetadata.title,
    description: buttonMetadata.description,
    sections: ['Playground', 'Examples', 'API Reference', 'Accessibility'],
    component: ButtonPage,
  },
  {
    path: '/components/button-group',
    group: 'Components',
    title: buttonGroupMetadata.title,
    description: buttonGroupMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: ButtonGroupPage,
  },
  {
    path: '/components/card',
    group: 'Components',
    title: cardMetadata.title,
    description: cardMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: CardPage,
  },
  {
    path: '/components/collapsible',
    group: 'Components',
    title: collapsibleMetadata.title,
    description: collapsibleMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: CollapsiblePage,
  },
  {
    path: '/components/field',
    group: 'Components',
    title: fieldMetadata.title,
    description: fieldMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: FieldPage,
  },
  {
    path: '/components/fieldset',
    group: 'Components',
    title: fieldsetMetadata.title,
    description: fieldsetMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: FieldsetPage,
  },
  {
    path: '/components/input',
    group: 'Components',
    title: inputMetadata.title,
    description: inputMetadata.description,
    sections: ['Playground', 'Examples', 'API Reference', 'Accessibility'],
    component: InputPage,
  },
  {
    path: '/components/kbd',
    group: 'Components',
    title: kbdMetadata.title,
    description: kbdMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: KbdPage,
  },
  {
    path: '/components/label',
    group: 'Components',
    title: labelMetadata.title,
    description: labelMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: LabelPage,
  },
  {
    path: '/components/message',
    group: 'Components',
    title: messageMetadata.title,
    description: messageMetadata.description,
    sections: ['Playground', 'Examples', 'API Reference', 'Accessibility'],
    component: MessagePage,
  },
  {
    path: '/components/native-select',
    group: 'Components',
    title: nativeSelectMetadata.title,
    description: nativeSelectMetadata.description,
    sections: ['Playground', 'Examples', 'API Reference', 'Accessibility'],
    component: NativeSelectPage,
  },
  {
    path: '/components/pagination',
    group: 'Components',
    title: paginationMetadata.title,
    description: paginationMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: PaginationPage,
  },
  {
    path: '/components/progress',
    group: 'Components',
    title: progressMetadata.title,
    description: progressMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: ProgressPage,
  },
  {
    path: '/components/separator',
    group: 'Components',
    title: separatorMetadata.title,
    description: separatorMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: SeparatorPage,
  },
  {
    path: '/components/skeleton',
    group: 'Components',
    title: skeletonMetadata.title,
    description: skeletonMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: SkeletonPage,
  },
  {
    path: '/components/spinner',
    group: 'Components',
    title: spinnerMetadata.title,
    description: spinnerMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: SpinnerPage,
  },
  {
    path: '/components/tabs',
    group: 'Components',
    title: tabsMetadata.title,
    description: tabsMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: TabsPage,
  },
  {
    path: '/components/textarea',
    group: 'Components',
    title: textareaMetadata.title,
    description: textareaMetadata.description,
    sections: ['Playground', 'Examples', 'API Reference', 'Accessibility'],
    component: TextareaPage,
  },
  {
    path: '/components/toast',
    group: 'Components',
    title: toastMetadata.title,
    description: toastMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: ToastPage,
  },
  {
    path: '/components/toggle-button',
    group: 'Components',
    title: toggleButtonMetadata.title,
    description: toggleButtonMetadata.description,
    sections: ['Playground', 'Examples', 'API Reference', 'Accessibility'],
    component: ToggleButtonPage,
  },
  {
    path: '/components/toggle-button-group',
    group: 'Components',
    title: toggleButtonGroupMetadata.title,
    description: toggleButtonGroupMetadata.description,
    sections: ['Examples', 'API Reference', 'Accessibility'],
    component: ToggleButtonGroupPage,
  },
] as const satisfies readonly DocPage[];
