import { IBecomeHostPayload } from "./payload";

export type TStepProps = {
  formInputs: IBecomeHostPayload;
  handleChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >;
  gotoNext?: () => void;
};
