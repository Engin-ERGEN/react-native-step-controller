import {
  Pressable,
  StyleSheet,
  Text,
  View,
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
  error = false,
  errorColor = '#D32F2F',
  faded = false,
  pressable = false,
  title,
  titleStyle = null,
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

  const showCheck = completed && !error;
  const reachedColor = error ? errorColor : completedColor;

  useEffect(() => {
    if (!animated || !showCheck) {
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
  }, [animated, showCheck, borderColorValue]);

  const animatedStyle = () => {
    const backgroundColor = showCheck
      ? borderColorValue.interpolate({
          inputRange: [0, 1],
          outputRange: [startColor || 'gray', completedColor],
        })
      : startColor;

    return {
      borderColor: showCheck ? backgroundColor : dividerColor,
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

  const circleBackground = error
    ? errorColor
    : showCheck
      ? completedColor
      : startColor;
  const markerColor =
    showCheck || error
      ? 'white'
      : isActive
        ? resolvedCircleOptions.textColor?.activeColor
        : resolvedCircleOptions.textColor?.inactiveColor;

  return (
    <>
      <View style={stepHeaderItemStyles.column}>
        <Pressable
          disabled={!pressable}
          onPress={() => {
            if (!pressable || !changeActiveStep) return;
            changeActiveStep(number);
          }}
        >
          <Animated.View
            style={[
              stepHeaderItemStyles.headerItem,
              containerStyle,
              animated && showCheck
                ? animatedStyle()
                : { backgroundColor: circleBackground },
              {
                opacity: faded ? 0.45 : 1,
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
                  color: markerColor,
                  fontSize: headerItemSize * 0.45,
                },
              ]}
            >
              {showCheck ? '✓' : number}
            </Text>
          </Animated.View>
        </Pressable>
        {title ? (
          <Text
            numberOfLines={2}
            style={[
              stepHeaderItemStyles.label,
              { width: headerItemSize * 2.4 },
              titleStyle,
            ]}
          >
            {title}
          </Text>
        ) : null}
      </View>
      {!isLast ? (
        <View
          style={[stepHeaderItemStyles.dividerSlot, { height: headerItemSize }]}
        >
          <Animated.View
            style={[
              style.divider,
              animated && showCheck
                ? animatedStyle()
                : {
                    borderColor: showCheck ? reachedColor : dividerColor,
                  },
              {
                width: resolvedDividerSize,
                maxWidth: dividerMaximumWidth,
                marginHorizontal: attachedDivider ? 0 : '2%',
              },
            ]}
          />
        </View>
      ) : null}
    </>
  );
};

const stepHeaderItemStyles = StyleSheet.create({
  column: {
    alignItems: 'center',
  },
  headerItem: {
    justifyContent: 'center',
  },
  headerItemNumber: {
    textAlign: 'center',
    fontWeight: '500',
  },
  label: {
    textAlign: 'center',
    marginTop: 4,
  },
  dividerSlot: {
    justifyContent: 'center',
  },
});

export default StepHeaderItem;
