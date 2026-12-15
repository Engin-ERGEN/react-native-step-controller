import { StyleSheet, View } from 'react-native';
import type { StepperItemProps } from '../interfaces/StepperItem.interface';

/**
 * Stepper Item
 * @param {StepperItemProps} props
 * @returns {React.ReactNode}
 */
export default ({
  children,
  contentContainerStyle = null,
}: StepperItemProps) => {
  return (
    <View style={[stepperItemStyles.content, contentContainerStyle]}>
      {children}
    </View>
  );
};

const stepperItemStyles = StyleSheet.create({
  content: {
    marginBottom: '2%',
  },
});
