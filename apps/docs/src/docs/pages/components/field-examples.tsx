import FieldBasicDemo from './field-demos/basic';
import basicSource from './field-demos/basic.tsx?raw';
import FieldCharacterCounterDemo from './field-demos/character-counter';
import characterCounterSource from './field-demos/character-counter.tsx?raw';
import FieldDescriptionsDemo from './field-demos/descriptions';
import descriptionsSource from './field-demos/descriptions.tsx?raw';
import FieldDisabledDemo from './field-demos/disabled';
import disabledSource from './field-demos/disabled.tsx?raw';
import FieldOrientationDemo from './field-demos/orientation';
import orientationSource from './field-demos/orientation.tsx?raw';
import FieldRequiredAndOptionalDemo from './field-demos/required-and-optional';
import requiredAndOptionalSource from './field-demos/required-and-optional.tsx?raw';
import FieldResponsiveDemo from './field-demos/responsive';
import responsiveSource from './field-demos/responsive.tsx?raw';
import FieldStatusesDemo from './field-demos/statuses';
import statusesSource from './field-demos/statuses.tsx?raw';
import FieldValidationDemo from './field-demos/validation';
import validationSource from './field-demos/validation.tsx?raw';

export const fieldBasicExample = {
  component: FieldBasicDemo,
  source: basicSource,
};

export const fieldRequiredAndOptionalExample = {
  component: FieldRequiredAndOptionalDemo,
  source: requiredAndOptionalSource,
};

export const fieldDescriptionsExample = {
  component: FieldDescriptionsDemo,
  source: descriptionsSource,
};

export const fieldValidationExample = {
  component: FieldValidationDemo,
  source: validationSource,
};

export const fieldStatusesExample = {
  component: FieldStatusesDemo,
  source: statusesSource,
};

export const fieldDisabledExample = {
  component: FieldDisabledDemo,
  source: disabledSource,
};

export const fieldOrientationExample = {
  component: FieldOrientationDemo,
  source: orientationSource,
};

export const fieldResponsiveExample = {
  component: FieldResponsiveDemo,
  source: responsiveSource,
};

export const fieldCharacterCounterExample = {
  component: FieldCharacterCounterDemo,
  source: characterCounterSource,
};
