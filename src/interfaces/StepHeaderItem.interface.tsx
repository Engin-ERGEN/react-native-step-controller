import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface ColorProps {
  activeColor?: string;
  inactiveColor?: string;
}
export interface CircleOptionsProps {
  textColor?: ColorProps;
  backgroundColor?: ColorProps;
  borderColor?: ColorProps;
}

export const defaultCircleOptions: CircleOptionsProps = {
  backgroundColor: {
    activeColor: '#42B9FF',
    inactiveColor: 'gray',
  },
  textColor: {
    activeColor: 'white',
    inactiveColor: 'lightgray',
  },
};

export interface StepHeaderItemProps {
  number: number;
  isActive?: boolean;
  isLast?: boolean;
  changeActiveStep?: ((step: number) => void) | null;
  containerStyle?: StyleProp<ViewStyle> | null;
  stepHeaderItemTextStyle?: StyleProp<TextStyle> | null;
  dividerColor?: string;
  dividerSize?: number;
  attachedDivider?: boolean;
  circleOptions?: CircleOptionsProps;
  transformActiveCircle?: boolean;
  completed?: boolean;
  completedColor?: string;
  error?: boolean;
  errorColor?: string;
  faded?: boolean;
  pressable?: boolean;
  title?: string;
  titleStyle?: StyleProp<TextStyle> | null;
  animated?: boolean;
}
