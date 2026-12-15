import React from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface StepperItemProps {
  title?: string;
  titleStyle?: StyleProp<TextStyle> | null;
  children: React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle> | null;
  completed?: boolean;
  error?: boolean;
  onBeforeNext?: () => boolean | void | Promise<boolean | void>;
}
