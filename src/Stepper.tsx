import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import React, {
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import type {
  StepNavigation,
  StepperProps,
} from './interfaces/Stepper.interface';
import type { StepperItemProps } from './interfaces/StepperItem.interface';
import type { StepperRef } from './interfaces/StepperRef.interface';
import styles from './utils/style';
import Layout from './components/Layout';
import StepHeaderItem from './components/StepHeaderItem';

const renderLastStepFooter = (
  value: React.ComponentType | React.ReactNode | null | undefined
): React.ReactNode => {
  if (value == null || typeof value === 'boolean') return null;
  if (
    isValidElement(value) ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    Array.isArray(value)
  ) {
    return value;
  }
  if (typeof value === 'function' || typeof value === 'object') {
    const Comp = value as React.ComponentType;
    return <Comp />;
  }
  return null;
};

const Stepper = (
  {
    children,
    footer = true,
    pagination = true,
    containerStyle = null,
    nextButtonDisabled = false,
    backButtonDisabled = false,
    activeStep,
    onActiveStepChange = null,
    LastStepFooterComponent = null,
    stepNavigation,
    errorColor,
    paginationContainerStyle = null,
    footerContainerStyle = null,
    circleItemStyle = null,
    circleItemTextStyle = null,

    nextButtonContainerStyle = null,
    previousButtonContainerStyle = null,

    nextButtonTextStyle = null,
    previousButtonTextStyle = null,

    nextButtonTitle = 'Next',
    previousButtonTitle = 'Previous',
    dividerColor = '#BABABA',
    dividerSize,
    attachedDivider,

    circleOptions,
    transformActiveCircle = false,
    animated = false,
    completedColor,
  }: StepperProps,
  ref: React.ForwardedRef<StepperRef>
) => {
  const { width } = useWindowDimensions();
  const [step, setStep] = useState(() =>
    activeStep != null && activeStep >= 0 ? activeStep : 0
  );
  const [maxReached, setMaxReached] = useState(step);
  const [items, setItems] = useState<React.ReactElement<StepperItemProps>[]>(
    []
  );
  const stepRef = useRef(step);
  const navigatingRef = useRef(false);
  stepRef.current = step;

  const goToStep = useCallback(
    async (stepNumber: number) => {
      if (navigatingRef.current) return;
      if (items.length === 0) return;
      if (stepNumber < 0 || stepNumber >= items.length) return;

      const current = stepRef.current;
      if (stepNumber === current) return;

      navigatingRef.current = true;
      try {
        if (stepNumber > current) {
          const guard = items[current]?.props?.onBeforeNext;
          if (typeof guard === 'function') {
            try {
              const result = await guard();
              if (result === false) return;
            } catch {
              return;
            }
          }
        }

        if (stepRef.current !== current) return;
        stepRef.current = stepNumber;
        setStep(stepNumber);
      } finally {
        navigatingRef.current = false;
      }
    },
    [items]
  );

  useEffect(() => {
    onActiveStepChange?.(step);
  }, [step, onActiveStepChange]);

  useEffect(() => {
    setMaxReached((current) => Math.max(current, step));
  }, [step]);

  useEffect(() => {
    if (items.length === 0) return;

    const activeStepIsValid =
      activeStep != null && activeStep >= 0 && activeStep < items.length;

    if (!activeStepIsValid) {
      setStep((current) =>
        current >= 0 && current < items.length ? current : 0
      );
      return;
    }

    setStep(activeStep);
  }, [activeStep, items.length]);

  useEffect(() => {
    setItems(
      React.Children.toArray(children).filter(
        (child): child is React.ReactElement<StepperItemProps> =>
          isValidElement(child)
      )
    );
  }, [children]);

  useImperativeHandle(ref, () => ({ goToStep }), [goToStep]);

  const numerationWidth = items.length * width * 0.15;

  const isLastStep = items.length > 0 && step === items.length - 1;
  const navigationMode: StepNavigation = stepNavigation ?? 'none';
  const furthest = Math.max(maxReached, step);

  const canNavigateTo = (index: number) => {
    if (navigationMode === 'any') return true;
    if (navigationMode === 'previous') return index < step;
    if (navigationMode === 'visited') return index <= furthest;
    if (navigationMode === 'completed') {
      return items[index]?.props.completed === true;
    }
    return false;
  };

  return (
    <View style={[containerStyle, stepperStyles.container]}>
      {pagination ? (
        <View
          style={[
            { paddingVertical: width * 0.05 },
            styles.shadow,
            paginationContainerStyle,
          ]}
        >
          <ScrollView
            horizontal
            contentContainerStyle={[
              numerationWidth < width
                ? {
                    justifyContent: 'center',
                    flex: 1,
                  }
                : null,
            ]}
            showsHorizontalScrollIndicator={false}
          >
            <View style={[styles.horizontalStack, stepperStyles.header]}>
              {items.map((item, index) => {
                const completed = item.props.completed === true;
                const error = item.props.error === true;
                const title = item.props.title;

                return (
                  <StepHeaderItem
                    isActive={index === step}
                    key={`STEP_HEADER_ITEM_${index}`}
                    number={index + 1}
                    isLast={index === items.length - 1}
                    changeActiveStep={(displayNumber: number) => {
                      goToStep(displayNumber - 1);
                    }}
                    pressable={canNavigateTo(index)}
                    containerStyle={circleItemStyle}
                    dividerColor={dividerColor}
                    attachedDivider={attachedDivider}
                    dividerSize={dividerSize}
                    stepHeaderItemTextStyle={circleItemTextStyle}
                    circleOptions={circleOptions}
                    transformActiveCircle={transformActiveCircle}
                    completed={completed}
                    error={error}
                    errorColor={errorColor}
                    faded={index > furthest && !completed && !error}
                    title={title}
                    titleStyle={item.props.titleStyle}
                    animated={animated}
                    completedColor={completedColor}
                  />
                );
              })}
            </View>
          </ScrollView>
        </View>
      ) : null}
      {items.length > 0 ? <Layout>{items[step] ?? null}</Layout> : null}
      {typeof footer === 'boolean' && footer ? (
        <View
          style={[
            styles.shadow,
            {
              paddingVertical: width * 0.05,
              paddingHorizontal: width * 0.04,
            },
            isLastStep
              ? { justifyContent: 'space-between' }
              : stepperStyles.footer,
            styles.horizontalStack,
            footerContainerStyle,
          ]}
        >
          <>
            <TouchableOpacity
              style={[
                stepperStyles.button,
                previousButtonContainerStyle,
                step === 0 || backButtonDisabled
                  ? { backgroundColor: 'lightgray' }
                  : null,
              ]}
              disabled={step === 0 || backButtonDisabled}
              onPress={() => goToStep(step - 1)}
            >
              <Text
                style={[
                  stepperStyles.buttonTitle,
                  { fontSize: width * 0.04 },
                  previousButtonTextStyle,
                ]}
              >
                {previousButtonTitle}
              </Text>
            </TouchableOpacity>

            {isLastStep ? (
              renderLastStepFooter(LastStepFooterComponent)
            ) : (
              <TouchableOpacity
                style={[
                  stepperStyles.button,
                  nextButtonContainerStyle,
                  nextButtonDisabled ? { backgroundColor: 'lightgray' } : null,
                ]}
                disabled={nextButtonDisabled}
                onPress={() => goToStep(step + 1)}
              >
                <Text
                  style={[
                    stepperStyles.buttonTitle,
                    { fontSize: width * 0.04 },
                    nextButtonTextStyle,
                  ]}
                >
                  {nextButtonTitle}
                </Text>
              </TouchableOpacity>
            )}
          </>
        </View>
      ) : footer ? (
        footer
      ) : null}
    </View>
  );
};

const stepperStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  footer: {
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: 'orange',
    justifyContent: 'center',
    padding: '2%',
    borderRadius: 10,
  },
  buttonTitle: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default forwardRef<StepperRef, StepperProps>(Stepper);
