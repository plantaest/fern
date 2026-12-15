import LabelBasicDemo from './label-demos/basic';
import basicSource from './label-demos/basic.tsx?raw';
import LabelDisabledDemo from './label-demos/disabled';
import disabledSource from './label-demos/disabled.tsx?raw';
import LabelRequiredAndOptionalDemo from './label-demos/required-and-optional';
import requiredAndOptionalSource from './label-demos/required-and-optional.tsx?raw';
import LabelVisuallyHiddenDemo from './label-demos/visually-hidden';
import visuallyHiddenSource from './label-demos/visually-hidden.tsx?raw';
import LabelWithAnIconDemo from './label-demos/with-an-icon';
import withAnIconSource from './label-demos/with-an-icon.tsx?raw';
import LabelWrappingAControlDemo from './label-demos/wrapping-a-control';
import wrappingAControlSource from './label-demos/wrapping-a-control.tsx?raw';

export const labelBasicExample = {
  component: LabelBasicDemo,
  source: basicSource,
};

export const labelRequiredAndOptionalExample = {
  component: LabelRequiredAndOptionalDemo,
  source: requiredAndOptionalSource,
};

export const labelWrappingAControlExample = {
  component: LabelWrappingAControlDemo,
  source: wrappingAControlSource,
};

export const labelWithAnIconExample = {
  component: LabelWithAnIconDemo,
  source: withAnIconSource,
};

export const labelDisabledExample = {
  component: LabelDisabledDemo,
  source: disabledSource,
};

export const labelVisuallyHiddenExample = {
  component: LabelVisuallyHiddenDemo,
  source: visuallyHiddenSource,
};
