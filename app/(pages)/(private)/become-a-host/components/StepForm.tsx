"use client";

import Container from "@/app/Components/Container";
import { RefObject, useRef, useState } from "react";
import ProgressBar from "./ProgressBar";
import { hostFormSteps, hostFormStepsTitle } from "@/app/constants/hosts";
import BackButton from "@/app/Components/BackButton";
import StepsDetail from "./StepsDetail";
import useForm from "@/app/hooks/useForm";
import { mockPayload } from "@/app/lib/mockPayload";
import { IBecomeHostPayload } from "@/app/types/payload";

const StepForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const { handleSubmit, formInputs, handleChange, setFormInputs } = useForm<
    IBecomeHostPayload,
    unknown
  >({} as IBecomeHostPayload, mockPayload);

  const { title, Description } = hostFormStepsTitle[currentStep];

  return (
    <div>
      <Container>
        <BackButton
          className="mb-6"
          clickHandler={
            currentStep > 0 ? () => setCurrentStep(currentStep - 1) : undefined
          }
        />
        <ProgressBar
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          steps={hostFormSteps}
        />
        <form
          className="mt-14 bg-white p-6 rounded-lg"
          onSubmit={handleSubmit}
          ref={formRef}
        >
          <h3>{title}</h3>
          <p className="text-sm">{Description}</p>
          <StepsDetail
            currentStep={currentStep}
            handleChange={handleChange}
            formInputs={formInputs}
            setCurrentStep={setCurrentStep}
            formRef={formRef as RefObject<HTMLFormElement>}
            setFormInputs={setFormInputs}
          />
        </form>
      </Container>
    </div>
  );
};

export default StepForm;
