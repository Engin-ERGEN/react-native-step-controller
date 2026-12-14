import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { StepperItemProps } from '../interfaces/StepperItem.interface';

/**
 * Stepper Item
 * @param {StepperItemProps} props
 * @returns {React.ReactNode}
 */
export default ({
  title,
  children,
  contentContainerStyle = null,
  completed = false,
}: StepperItemProps) => {
  const { width } = useWindowDimensions();

  return (
    <>
      {title ? (
        <Text
          style={[
            stepperItemStyles.headerItemText,
            { fontSize: width * 0.08, color: completed ? 'green' : 'black' },
          ]}
        >
          {title}
        </Text>
      ) : null}
      <View style={[stepperItemStyles.content, contentContainerStyle]}>
        {children}
      </View>
    </>
  );
};

const stepperItemStyles = StyleSheet.create({
  content: {
    marginBottom: '2%',
  },
  headerItemText: {
    textAlign: 'center',
    marginTop: '2%',
    fontWeight: '500',
    marginBottom: '2%',
  },
});
