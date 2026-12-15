import { createRef, type ComponentProps } from 'react';
import { Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { Stepper, StepperItem } from '../index';
import type { StepperRef } from '../interfaces/StepperRef.interface';

const renderStepper = (
  props?: Omit<ComponentProps<typeof Stepper>, 'children'> & {
    onBeforeFirst?: () => boolean | void | Promise<boolean | void>;
    onBeforeSecond?: () => boolean | void | Promise<boolean | void>;
    onBeforeThird?: () => boolean | void | Promise<boolean | void>;
  }
) => {
  const { onBeforeFirst, onBeforeSecond, onBeforeThird, ...stepperProps } =
    props ?? {};

  return render(
    <Stepper {...stepperProps}>
      <StepperItem title="First" onBeforeNext={onBeforeFirst}>
        <Text>First body</Text>
      </StepperItem>
      <StepperItem title="Second" onBeforeNext={onBeforeSecond}>
        <Text>Second body</Text>
      </StepperItem>
      <StepperItem title="Third" onBeforeNext={onBeforeThird}>
        <Text>Third body</Text>
      </StepperItem>
    </Stepper>
  );
};

const isPressableDisabled = (
  api: ReturnType<typeof renderStepper>,
  label: string
) => {
  let node = api.getByText(label).parent;
  while (node) {
    if (node.props.disabled != null) {
      return node.props.disabled === true;
    }
    node = node.parent;
  }
  return false;
};

describe('Stepper', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  it('starts on the first step and keeps circle labels 1-based', () => {
    const onActiveStepChange = jest.fn();
    const screen = renderStepper({ onActiveStepChange });

    expect(screen.getByText('First body')).toBeTruthy();
    expect(screen.queryByText('Second body')).toBeNull();
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('2')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
    expect(onActiveStepChange).toHaveBeenCalledWith(0);
    expect(isPressableDisabled(screen, 'Previous')).toBe(true);
  });

  it('moves forward and back with the footer buttons', () => {
    const onActiveStepChange = jest.fn();
    const screen = renderStepper({ onActiveStepChange });

    fireEvent.press(screen.getByText('Next'));

    expect(screen.getByText('Second body')).toBeTruthy();
    expect(screen.queryByText('First body')).toBeNull();
    expect(onActiveStepChange).toHaveBeenLastCalledWith(1);
    expect(isPressableDisabled(screen, 'Previous')).toBe(false);

    fireEvent.press(screen.getByText('Previous'));

    expect(screen.getByText('First body')).toBeTruthy();
    expect(onActiveStepChange).toHaveBeenLastCalledWith(0);
  });

  it('opens the step given by a 0-based activeStep', () => {
    const screen = renderStepper({ activeStep: 1 });

    expect(screen.getByText('Second body')).toBeTruthy();
    expect(screen.queryByText('First body')).toBeNull();
  });

  it('ignores an activeStep outside the step list', () => {
    const screen = renderStepper({ activeStep: 9 });

    expect(screen.getByText('First body')).toBeTruthy();
  });

  it('goes to a step through the ref and ignores indexes outside the list', async () => {
    const ref = createRef<StepperRef>();
    const screen = renderStepper({ ref });

    await act(async () => {
      await ref.current?.goToStep(2);
    });
    expect(screen.getByText('Third body')).toBeTruthy();

    await act(async () => {
      await ref.current?.goToStep(8);
      await ref.current?.goToStep(-1);
    });
    expect(screen.getByText('Third body')).toBeTruthy();
  });

  it('does not leave the step when Next is disabled', () => {
    const screen = renderStepper({ nextButtonDisabled: true });

    fireEvent.press(screen.getByText('Next'));

    expect(screen.getByText('First body')).toBeTruthy();
    expect(isPressableDisabled(screen, 'Next')).toBe(true);
  });

  it('hides the pagination bar when pagination is false', () => {
    const screen = renderStepper({ pagination: false });

    expect(screen.getByText('First body')).toBeTruthy();
    expect(screen.queryByText('1')).toBeNull();
    expect(screen.queryByText('2')).toBeNull();
    expect(screen.queryByText('3')).toBeNull();
  });

  it('hides the built-in footer when footer is false', () => {
    const screen = renderStepper({ footer: false });

    expect(screen.getByText('First body')).toBeTruthy();
    expect(screen.queryByText('Next')).toBeNull();
    expect(screen.queryByText('Previous')).toBeNull();
  });

  it('replaces the built-in footer with a custom node', () => {
    const screen = renderStepper({
      footer: <Text>Custom footer</Text>,
    });

    expect(screen.getByText('Custom footer')).toBeTruthy();
    expect(screen.queryByText('Next')).toBeNull();
    expect(screen.queryByText('Previous')).toBeNull();
  });

  it('renders a component in place of Next on the last step', () => {
    const screen = renderStepper({
      activeStep: 2,
      LastStepFooterComponent: () => <Text>Send</Text>,
    });

    expect(screen.getByText('Third body')).toBeTruthy();
    expect(screen.getByText('Send')).toBeTruthy();
    expect(screen.getByText('Previous')).toBeTruthy();
    expect(screen.queryByText('Next')).toBeNull();
  });

  it('renders a node in place of Next on the last step', () => {
    const screen = renderStepper({
      activeStep: 2,
      LastStepFooterComponent: <Text>Send node</Text>,
    });

    expect(screen.getByText('Send node')).toBeTruthy();
    expect(screen.queryByText('Next')).toBeNull();
  });

  it('applies titleStyle over the default title style', () => {
    const screen = render(
      <Stepper>
        <StepperItem
          title="Styled"
          titleStyle={{ color: 'purple', fontSize: 20 }}
        >
          <Text>Styled body</Text>
        </StepperItem>
      </Stepper>
    );

    expect(screen.getByText('Styled').props.style).toEqual(
      expect.arrayContaining([{ color: 'purple', fontSize: 20 }])
    );
  });

  it('stays on the step when onBeforeNext returns false', async () => {
    const onBeforeFirst = jest.fn(async () => false);
    const screen = renderStepper({ onBeforeFirst });

    await act(async () => {
      fireEvent.press(screen.getByText('Next'));
    });

    expect(onBeforeFirst).toHaveBeenCalledTimes(1);
    expect(screen.getByText('First body')).toBeTruthy();
    expect(screen.queryByText('Second body')).toBeNull();
  });

  it('moves forward when onBeforeNext resolves true', async () => {
    const onBeforeFirst = jest.fn(async () => true);
    const screen = renderStepper({ onBeforeFirst });

    await act(async () => {
      fireEvent.press(screen.getByText('Next'));
    });

    expect(screen.getByText('Second body')).toBeTruthy();
  });

  it('stays on the step when onBeforeNext throws', async () => {
    const screen = renderStepper({
      onBeforeFirst: () => {
        throw new Error('invalid');
      },
    });

    await act(async () => {
      fireEvent.press(screen.getByText('Next'));
    });

    expect(screen.getByText('First body')).toBeTruthy();
  });

  it('does not run onBeforeNext when moving backward', () => {
    const onBeforeSecond = jest.fn(() => false);
    const screen = renderStepper({ activeStep: 1, onBeforeSecond });

    fireEvent.press(screen.getByText('Previous'));

    expect(onBeforeSecond).not.toHaveBeenCalled();
    expect(screen.getByText('First body')).toBeTruthy();
  });

  it('runs only the current step guard when jumping ahead', async () => {
    const onBeforeFirst = jest.fn(() => true);
    const onBeforeSecond = jest.fn(() => false);
    const ref = createRef<StepperRef>();
    const screen = renderStepper({ ref, onBeforeFirst, onBeforeSecond });

    await act(async () => {
      await ref.current?.goToStep(2);
    });

    expect(onBeforeFirst).toHaveBeenCalledTimes(1);
    expect(onBeforeSecond).not.toHaveBeenCalled();
    expect(screen.getByText('Third body')).toBeTruthy();
  });

  it('does not open a later circle in previous mode', () => {
    const screen = renderStepper({ stepNavigation: 'previous' });

    fireEvent.press(screen.getByText('Next'));
    fireEvent.press(screen.getByText('3'));

    expect(screen.getByText('Second body')).toBeTruthy();

    fireEvent.press(screen.getByText('1'));

    expect(screen.getByText('First body')).toBeTruthy();
  });

  it('lets a visited circle be opened again after going back', () => {
    const screen = renderStepper({ stepNavigation: 'visited' });

    fireEvent.press(screen.getByText('Next'));
    fireEvent.press(screen.getByText('Previous'));
    fireEvent.press(screen.getByText('3'));

    expect(screen.getByText('First body')).toBeTruthy();

    fireEvent.press(screen.getByText('2'));

    expect(screen.getByText('Second body')).toBeTruthy();
  });

  it('opens only circles marked completed', () => {
    const screen = render(
      <Stepper stepNavigation="completed">
        <StepperItem title="First">
          <Text>First body</Text>
        </StepperItem>
        <StepperItem title="Second" completed>
          <Text>Second body</Text>
        </StepperItem>
        <StepperItem title="Third">
          <Text>Third body</Text>
        </StepperItem>
      </Stepper>
    );

    fireEvent.press(screen.getByText('3'));
    expect(screen.getByText('First body')).toBeTruthy();

    fireEvent.press(screen.getByText('✓'));
    expect(screen.getByText('Second body')).toBeTruthy();
  });

  it('keeps the number when a completed step has an error', () => {
    const screen = render(
      <Stepper>
        <StepperItem title="Done" completed error>
          <Text>Done body</Text>
        </StepperItem>
      </Stepper>
    );

    expect(screen.queryByText('✓')).toBeNull();
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('1').parent?.parent?.props.style).toEqual(
      expect.objectContaining({ backgroundColor: '#D32F2F' })
    );
  });

  it('shows the title under the circle', () => {
    const screen = render(
      <Stepper>
        <StepperItem title="Pay" titleStyle={{ color: 'navy' }}>
          <Text>Address body</Text>
        </StepperItem>
      </Stepper>
    );

    const caption = screen.getByText('Pay');
    expect(screen.getByText('Address body')).toBeTruthy();
    expect(screen.queryByText('Address')).toBeNull();
    expect(caption.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ color: 'navy' })])
    );
  });

  it('replaces the circle number with a check when the step is completed', () => {
    const screen = render(
      <Stepper>
        <StepperItem title="Done" completed>
          <Text>Done body</Text>
        </StepperItem>
      </Stepper>
    );

    expect(screen.getByText('✓')).toBeTruthy();
    expect(screen.queryByText('1')).toBeNull();
  });

  it('blocks a later circle tap when onBeforeNext returns false', async () => {
    const onBeforeFirst = jest.fn(() => false);
    const screen = renderStepper({
      stepNavigation: 'any',
      onBeforeFirst,
    });

    await act(async () => {
      fireEvent.press(screen.getByText('3'));
    });

    expect(onBeforeFirst).toHaveBeenCalledTimes(1);
    expect(screen.getByText('First body')).toBeTruthy();
  });

  it('does not call the last step guard from the last-step footer', () => {
    const onBeforeThird = jest.fn(() => false);
    const screen = renderStepper({
      activeStep: 2,
      onBeforeThird,
      LastStepFooterComponent: <Text>Send</Text>,
    });

    expect(screen.getByText('Send')).toBeTruthy();
    expect(onBeforeThird).not.toHaveBeenCalled();
  });

  it('ignores a second forward press while onBeforeNext is still running', async () => {
    let finish: (value: boolean) => void = () => {};
    const onBeforeFirst = jest.fn(
      () =>
        new Promise<boolean>((resolve) => {
          finish = resolve;
        })
    );
    const screen = renderStepper({ onBeforeFirst });

    fireEvent.press(screen.getByText('Next'));
    fireEvent.press(screen.getByText('Next'));

    expect(onBeforeFirst).toHaveBeenCalledTimes(1);

    await act(async () => {
      finish(true);
    });

    expect(screen.getByText('Second body')).toBeTruthy();
  });
});
