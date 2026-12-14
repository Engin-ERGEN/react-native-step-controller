export interface StepperRef {
  goToStep: (stepNumber: number) => Promise<void>;
}
