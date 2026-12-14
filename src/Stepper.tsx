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
  useState,
} from 'react';
import type { StepperProps } from './interfaces/Stepper.interface';
import type { StepperRef } from './interfaces/StepperRef.interface';
import styles from './utils/style';
import Layout from './components/Layout';
import StepHeaderItem from './components/StepHeaderItem';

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
    canClickStepNumber = false,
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
    activeStep != null && activeStep >= 1 ? activeStep : 1
  );
  const [items, setItems] = useState<React.ReactElement[]>([]);

  const goToStep = useCallback(
    (stepNumber: number) => {
      if (stepNumber < 1 || stepNumber > items.length) return;
      setStep(stepNumber);
    },
    [items.length]
  );

  useEffect(() => {
    onActiveStepChange?.(step);
  }, [step, onActiveStepChange]);

  useEffect(() => {
    if (activeStep == null || items.length === 0) return;
    if (activeStep < 1 || activeStep > items.length) return;
    setStep(activeStep);
  }, [activeStep, items.length]);

  useEffect(() => {
    setItems(
      React.Children.toArray(children).filter(
        (child): child is React.ReactElement => isValidElement(child)
      )
    );
  }, [children]);

  useImperativeHandle(ref, () => ({ goToStep }), [goToStep]);

  const numerationWidth = items.length * width * 0.15;

  return (
    <View style={[containerStyle, stepperStyles.container]}>
      <View
        style={[
          { paddingVertical: width * 0.05 },
          styles.shadow,
          paginationContainerStyle,
        ]}
      >
        {pagination ? (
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
                const completedProp = item.props.completed;
                const completed =
                  (typeof completedProp === 'boolean' && completedProp) ||
                  index + 1 < step;

                return (
                  <StepHeaderItem
                    isActive={index + 1 === step}
                    key={`STEP_HEADER_ITEM_${index}`}
                    number={index + 1}
                    isLast={index === items.length - 1}
                    changeActiveStep={canClickStepNumber ? goToStep : null}
                    containerStyle={circleItemStyle}
                    dividerColor={completed ? 'lightgreen' : dividerColor}
                    attachedDivider={attachedDivider}
                    dividerSize={dividerSize}
                    stepHeaderItemTextStyle={circleItemTextStyle}
                    circleOptions={circleOptions}
                    transformActiveCircle={transformActiveCircle}
                    completed={completed}
                    animated={animated}
                    completedColor={completedColor}
                  />
                );
              })}
            </View>
          </ScrollView>
        ) : null}
      </View>
      {items.length > 0 ? <Layout>{items[step - 1] ?? null}</Layout> : null}
      {typeof footer === 'boolean' && footer ? (
        <View
          style={[
            styles.shadow,
            {
              paddingVertical: width * 0.05,
              paddingHorizontal: width * 0.04,
            },
            step !== items.length
              ? stepperStyles.footer
              : { justifyContent: 'space-between' },
            styles.horizontalStack,
            footerContainerStyle,
          ]}
        >
          <>
            <TouchableOpacity
              style={[
                stepperStyles.button,
                previousButtonContainerStyle,
                step === 1 || backButtonDisabled
                  ? { backgroundColor: 'lightgray' }
                  : null,
              ]}
              disabled={step === 1 || backButtonDisabled}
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

            {step !== items.length ? (
              <TouchableOpacity
                style={[
                  stepperStyles.button,
                  nextButtonContainerStyle,
                  step === items.length || nextButtonDisabled
                    ? { backgroundColor: 'lightgray' }
                    : null,
                ]}
                disabled={step === items.length || nextButtonDisabled}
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
            ) : LastStepFooterComponent ? (
              <LastStepFooterComponent />
            ) : null}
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
