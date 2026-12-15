# react-native-step-controller

A simple and customizable stepper component for React Native applications.

![Preview](https://raw.githubusercontent.com/Engin-ERGEN/react-native-step-controller/main/example/assets/react-native-step-controller.gif)

## Installation

You can install `react-native-step-controller` using npm or yarn:

```sh
npm install react-native-step-controller
```

or

```sh
yarn add react-native-step-controller
```

## Requirements

| Package | Minimum version |
| ------- | --------------- |
| React | 16.8.0 |
| React Native | 0.63.0 |

## Usage

Import the `Stepper` and `StepperItem` components into your project:

```tsx
import { Stepper, StepperItem } from 'react-native-step-controller';
import { Text } from 'react-native';

export default function App() {
  return (
    <Stepper>
      <StepperItem title="First Step">
        <Text>This is the first step.</Text>
      </StepperItem>
      <StepperItem title="Second Step">
        <Text>This is the second step.</Text>
      </StepperItem>
      <StepperItem title="Third Step">
        <Text>This is the third step.</Text>
      </StepperItem>
    </Stepper>
  );
}
```

## Step index

`activeStep`, `onActiveStepChange`, and `goToStep` are 0-based. The first step is `0`. Circle labels still show 1, 2, 3. This changed from the 1-based indexes used in 1.1.0.

## Stepper Props

| Prop                           | Type                                 | Description                                                                                                                      | Optional |
| ------------------------------ | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `children`                     | `React.ReactNode, React.ReactNode[]` | StepperItem as an array or a single component.                                                                                   | No       |
| `footer`                       | `boolean, React.ReactNode`           | Built-in buttons, a hidden footer, or a full custom footer. See [Footer](#footer).                                              | Yes      |
| `activeStep`                   | `number`                             | Index of the current step, starting from 0.                                                                                     | Yes      |
| `pagination`                   | `boolean`                            | Visibility of top pagination.                                                                                                    | Yes      |
| `containerStyle`               | `any`                                | Style of main container of Stepper.                                                                                              | Yes      |
| `paginationContainerStyle`     | `any`                                | Style of pagination header container of Stepper.                                                                                 | Yes      |
| `footerContainerStyle`         | `any`                                | Style of footer container of Stepper.                                                                                            | Yes      |
| `nextButtonContainerStyle`     | `any`                                | Next button's container style.                                                                                                   | Yes      |
| `previousButtonContainerStyle` | `any`                                | Previous button's container style.                                                                                               | Yes      |
| `nextButtonTextStyle`          | `any`                                | Next button's text style.                                                                                                        | Yes      |
| `circleOptions`                | `CircleColorProps`                   | The circle options for styling.                                                                                                  | Yes      |
| `circleItemStyle`              | `any`                                | Style of circle step item header. The style of each circle's container.                                                          | Yes      |
| `circleItemTextStyle`          | `any`                                | Style of circle step item text. The style of each circle's text.                                                                 | Yes      |
| `previousButtonTextStyle`      | `any`                                | Previous button's text style.                                                                                                    | Yes      |
| `nextButtonDisabled`           | `boolean`                            | Disable the next button.                                                                                                         | Yes      |
| `backButtonDisabled`           | `boolean`                            | Disable the previous button.                                                                                                     | Yes      |
| `onActiveStepChange`           | `Function`                           | This function will trigger on active step changed.                                                                               | Yes      |
| `LastStepFooterComponent`      | `React.ComponentType, React.ReactNode` | Replaces the Next button on the last step. Previous stays. Pass a component or a node.                                        | Yes      |
| `stepNavigation`               | `none, previous, visited, completed, any` | Which circles can be opened. `none` is the default. `previous` is earlier steps, `visited` is the furthest step reached, `completed` is steps marked completed, `any` is every circle. | Yes      |
| `showStepLabel`                | `boolean`                            | Shows `label`, or `title` when `label` is omitted, under each circle. Default is `false`.                                        | Yes      |
| `stepLabelStyle`               | `StyleProp<TextStyle>`               | Style of the label under each circle.                                                                                            | Yes      |
| `errorColor`                   | `string`                             | Circle color for a step with `error`. Default is `#D32F2F`.                                                                      | Yes      |
| `previousButtonTitle`          | `string`                             | Previous button's title.                                                                                                         | Yes      |
| `nextButtonTitle`              | `string`                             | Next button's title.                                                                                                             | Yes      |
| `dividerColor`                 | `string`                             | Divider color of circles.                                                                                                        | Yes      |
| `dividerSize`                  | `number`                             | Size of divider.                                                                                                                 | Yes      |
| `attachedDivider`              | `boolean`                            | Determines whether the Divider is attached or not.                                                                               | Yes      |
| `transformActiveCircle`        | `boolean`                            | Transforms the active circle.                                                                                                    | Yes      |
| `animated`                     | `boolean`                            | Completed step's circle will be animated color.                                                                                  | Yes      |
| `completedColor`               | `string`                             | Completed color of circles.                                                                                                      | Yes      |

## Footer

- `footer={true}` (default): Previous and Next buttons.
- `footer={false}`: no footer bar. Change steps with `activeStep` or `ref.goToStep`.
- `footer={<View>...</View>}`: the node replaces the whole footer. Built-in buttons are not rendered.
- On the last step, with the built-in footer, Next is removed and `LastStepFooterComponent` is rendered in its place. Previous stays.

```tsx
<Stepper
  LastStepFooterComponent={() => (
    <Button title="Submit" onPress={submit} />
  )}
>
  {/* steps */}
</Stepper>
```

A node works the same way: `LastStepFooterComponent={<Button title="Submit" onPress={submit} />}`.

### CircleColorProps

| Prop              | Type         | Description                                     | Optional |
| ----------------- | ------------ | ----------------------------------------------- | -------- |
| `textColor`       | `ColorProps` | You can change your circle's text style.        | Yes      |
| `backgroundColor` | `ColorProps` | Background color of active or inactive circles. | Yes      |
| `borderColor`     | `ColorProps` | Border color of active or inactive circles.     | Yes      |

### ColorProps

| Prop            | Type     | Description  | Optional |
| --------------- | -------- | ------------ | -------- |
| `activeColor`   | `string` | Active Color | Yes      |
| `inactiveColor` | `string` | Active Color | Yes      |

## Stepper Item Props

| Prop                    | Type                                                     | Description                                                                                                      | Optional |
| ----------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------- |
| `children`              | `React.ReactNode`                                        | Component that will be inside the StepperItem.                                                                  | No       |
| `title`                 | `string`                                                 | Title shown in the step body. Used under the circle when `label` is omitted.                                   | Yes      |
| `label`                 | `string`                                                 | Short caption under the circle when `showStepLabel` is set.                                                    | Yes      |
| `titleStyle`            | `StyleProp<TextStyle>`                                   | Style of the step title. Overrides the default title style.                                                     | Yes      |
| `contentContainerStyle` | `any`                                                    | Container style of the stepper item.                                                                            | Yes      |
| `completed`             | `boolean`                                                | Marks the step completed. The circle turns green and shows a check.                                            | Yes      |
| `error`                 | `boolean`                                                | Marks the step invalid. The circle turns red and keeps its number, even when `completed` is set.               | Yes      |
| `onBeforeNext`          | `() => boolean \| void \| Promise<boolean \| void>`      | Runs before leaving this step forward. Return `false` to stay. Skipped when moving backward, and not used by the last step's submit button. | Yes      |

## Ref Usage

If you assign a `ref` to the `Stepper` component, you can access the following methods:

| Method       | Parameters             | Description                 |
| ------------ | ---------------------- | --------------------------- |
| `goToStep()` | (stepNumber: `number`) | Goes to a step by its 0-based index. Returns a promise. Moving forward runs the current step's `onBeforeNext`. |

### Example Usage with Ref

```tsx
import React, { useRef } from 'react';
import { View, Button } from 'react-native';
import { Stepper, StepperItem } from 'react-native-step-controller';

export default function App() {
  const stepperRef = useRef(null);

  return (
    <View>
      <Stepper ref={stepperRef}>
        <StepperItem title="First Step">
          <Text>This is the first step.</Text>
        </StepperItem>
        <StepperItem title="Second Step">
          <Text>This is the second step.</Text>
        </StepperItem>
        <StepperItem title="Third Step">
          <Text>This is the third step.</Text>
        </StepperItem>
      </Stepper>
      <Button
        title="Go To First Step"
        onPress={() => stepperRef.current?.goToStep(0)}
      />
    </View>
  );
}
```

## Customization

You can customize the styles of the stepper using the styling props:

```tsx
<Stepper
  previousButtonTitle="Example Previous"
  nextButtonTitle="Example Next"
  containerStyle={{ backgroundColor: 'red' }}
  previousButtonContainerStyle={{ backgroundColor: '#3a498d' }}
  paginationContainerStyle={{
    backgroundColor: '#3a498d',
    elevation: 2,
  }}
  circleItemTextStyle={{ color: 'white', fontSize: 30 }}
>
  <StepperItem title="First Step">
    <Text>This is the first step.</Text>
  </StepperItem>
  <StepperItem title="Second Step">
    <Text>This is the second step.</Text>
  </StepperItem>
  <StepperItem title="Third Step">
    <Text>This is the third step.</Text>
  </StepperItem>
</Stepper>
```

## License

This project is licensed under the MIT License.
