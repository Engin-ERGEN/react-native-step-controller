import React from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { CircleOptionsProps } from './StepHeaderItem.interface';

export type StepNavigation =
  | 'none'
  | 'previous'
  | 'visited'
  | 'completed'
  | 'any';

export interface StepperProps {
  children: React.ReactNode | React.ReactNode[];
  footer?: boolean | React.ReactNode;
  pagination?: boolean;
  containerStyle?: StyleProp<ViewStyle> | null;
  paginationContainerStyle?: StyleProp<ViewStyle> | null;
  footerContainerStyle?: StyleProp<ViewStyle> | null;

  nextButtonContainerStyle?: StyleProp<ViewStyle> | null;
  previousButtonContainerStyle?: StyleProp<ViewStyle> | null;

  nextButtonTextStyle?: StyleProp<TextStyle> | null;
  previousButtonTextStyle?: StyleProp<TextStyle> | null;

  nextButtonDisabled?: boolean;
  backButtonDisabled?: boolean;
  activeStep?: number;
  onActiveStepChange?: ((step: number) => void) | null;
  LastStepFooterComponent?: React.ComponentType | React.ReactNode | null;
  stepNavigation?: StepNavigation;
  errorColor?: string;

  dividerColor?: string;
  dividerSize?: number;
  attachedDivider?: boolean;

  circleItemStyle?: StyleProp<ViewStyle> | null;
  circleItemTextStyle?: StyleProp<TextStyle> | null;
  circleOptions?: CircleOptionsProps;

  previousButtonTitle?: string;
  nextButtonTitle?: string;

  transformActiveCircle?: boolean;
  animated?: boolean;
  completedColor?: string;
}
