import { IBecomeHostPayload } from "@/app/types/payload";
import Step0 from "./Step0";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import Step5 from "./Step5";
import Step6 from "./Step6";
import Step7 from "./Step7";
import Step8 from "./Step8";
import Step9 from "./Step9";
import { Dispatch, SetStateAction } from "react";

const renderForm = (
  step: number,
  formInputs: IBecomeHostPayload,
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void,
  gotoNext?: () => void,
  setFormInputs?: Dispatch<SetStateAction<IBecomeHostPayload>>,
) => {
  const commonProps = { formInputs, handleChange, gotoNext };
  switch (step) {
    case 1:
      return <Step1 {...commonProps} />;
    case 2:
      return <Step2 {...commonProps} setFormInputs={setFormInputs} />;
    case 3:
      return <Step3 {...commonProps} />;
    case 4:
      return <Step4 {...commonProps} setFormInputs={setFormInputs!} />;
    case 5:
      return <Step5 {...commonProps} />;
    case 6:
      return <Step6 {...commonProps} />;
    case 7:
      return <Step7 {...commonProps} />;
    case 8:
      return <Step8 {...commonProps} />;
    case 9:
      return <Step9 {...commonProps} />;

    default:
      return <Step0 {...commonProps} />;
  }
};

const StepsDetail = ({
  currentStep,
  formInputs,
  handleChange,
  setCurrentStep,
  formRef,
  setFormInputs,
}: {
  currentStep: number;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;
  formInputs: IBecomeHostPayload;
  setCurrentStep: Dispatch<SetStateAction<number>>;
  formRef?: React.RefObject<HTMLFormElement>;
  setFormInputs: Dispatch<SetStateAction<IBecomeHostPayload>>;
}) => {
  const handleGotoNextClick = () => {
    if (formRef?.current) {
      const form = formRef.current;
      if (form.reportValidity()) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  return (
    <div className="mt-6">
      {renderForm(
        currentStep,
        formInputs,
        handleChange,
        // eslint-disable-next-line react-hooks/refs
        handleGotoNextClick,
        setFormInputs,
      )}
    </div>
  );
};

export default StepsDetail;
