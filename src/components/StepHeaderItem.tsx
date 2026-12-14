import {
  Pressable,
  StyleSheet,
  Text,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { useEffect, useRef } from 'react';
import {
  defaultCircleOptions,
  type CircleOptionsProps,
  type ColorProps,
  type StepHeaderItemProps,
} from '../interfaces/StepHeaderItem.interface';
import style from '../utils/style';
import type { SizeOptions } from '../interfaces/SizeOptions.interface';

const mergeColor = (
  base?: ColorProps,
  override?: ColorProps
): ColorProps | undefined => {
  if (!base && !override) return undefined;
  return { ...base, ...override };
};

const mergeCircleOptions = (
  override?: CircleOptionsProps
): CircleOptionsProps => ({
  textColor: mergeColor(defaultCircleOptions.textColor, override?.textColor),
  backgroundColor: mergeColor(
    defaultCircleOptions.backgroundColor,
    override?.backgroundColor
  ),
  borderColor: mergeColor(
    defaultCircleOptions.borderColor,
    override?.borderColor
  ),
});

const StepHeaderItem = ({
  number,
  isActive = false,
  isLast = false,
  changeActiveStep = null,
  containerStyle = null,
  dividerColor = '#DBDBDB',
  dividerSize,
  attachedDivider = true,
  stepHeaderItemTextStyle = null,
  circleOptions,
  transformActiveCircle = false,
  completed = false,
  completedColor = '#05B200',
  animated = false,
}: StepHeaderItemProps) => {
  const { width } = useWindowDimensions();
  const dividerMinimumWidth = width * 0.07;
  const dividerMaximumWidth = width * 0.2;
  const resolvedDividerSize = dividerSize ?? dividerMinimumWidth;

  const borderColorValue = useRef(new Animated.Value(0)).current;
  const resolvedCircleOptions = mergeCircleOptions(circleOptions);

  const startColor = isActive
    ? resolvedCircleOptions.backgroundColor?.activeColor
    : resolvedCircleOptions.backgroundColor?.inactiveColor;

  useEffect(() => {
    if (!animated || !completed) {
      borderColorValue.setValue(0);
      return;
    }

    borderColorValue.setValue(0);
    const animation = Animated.timing(borderColorValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: false,
    });
    animation.start();

    return () => {
      animation.stop();
    };
  }, [animated, completed, borderColorValue]);

  const animatedStyle = () => {
    const backgroundColor = completed
      ? borderColorValue.interpolate({
          inputRange: [0, 1],
          outputRange: [startColor || 'gray', completedColor],
        })
      : startColor;

    return {
      borderColor: completed ? backgroundColor : dividerColor,
      backgroundColor,
    };
  };

  const headerItemSize = width * 0.095;
  const sizeOptions: SizeOptions = {
    width: headerItemSize,
    height: headerItemSize,
    borderRadius: headerItemSize / 2,
  };

  if (isActive && transformActiveCircle) {
    sizeOptions.width = width * 0.1;
    sizeOptions.height = sizeOptions.width;
    sizeOptions.borderRadius = sizeOptions.width / 2;
  }

  return (
    <>
      <Pressable
        onPress={() => {
          if (changeActiveStep) {
            changeActiveStep(number);
          }
        }}
      >
        <Animated.View
          style={[
            stepHeaderItemStyles.headerItem,
            containerStyle,
            animated
              ? animatedStyle()
              : { backgroundColor: completed ? completedColor : startColor },
            {
              opacity: completed ? 0.6 : 1,
              borderColor: isActive
                ? resolvedCircleOptions.borderColor?.activeColor
                : resolvedCircleOptions.borderColor?.inactiveColor,
              borderWidth: resolvedCircleOptions.borderColor ? 3 : 0,
              ...sizeOptions,
            },
          ]}
        >
          <Text
            style={[
              stepHeaderItemTextStyle,
              stepHeaderItemStyles.headerItemNumber,
              {
                color: isActive
                  ? resolvedCircleOptions.textColor?.activeColor
                  : resolvedCircleOptions.textColor?.inactiveColor,
                fontSize: headerItemSize * 0.45,
              },
            ]}
          >
            {number}
          </Text>
        </Animated.View>
      </Pressable>
      {!isLast ? (
        <Animated.View
          style={[
            style.divider,
            animated
              ? animatedStyle()
              : { borderColor: completed ? completedColor : dividerColor },
            {
              width: resolvedDividerSize,
              maxWidth: dividerMaximumWidth,
              marginHorizontal: attachedDivider ? 0 : '2%',
            },
          ]}
        />
      ) : null}
    </>
  );
};

const stepHeaderItemStyles = StyleSheet.create({
  headerItem: {
    justifyContent: 'center',
  },
  headerItemNumber: {
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default StepHeaderItem;
