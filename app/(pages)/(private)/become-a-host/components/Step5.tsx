import Button from "@/app/Components/Button";
import TextInput from "@/app/Components/TextInput";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight } from "lucide-react";

const Step5 = ({ formInputs, handleChange, gotoNext }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <TextInput
        value={formInputs.propertyDescription?.title}
        id="propertyDescription.title"
        placeholder="e.g., Cozy apartment in the heart of Lagos"
        label="Title"
        onChange={handleChange}
      />
      <TextInput
        inputType="textarea"
        value={formInputs.propertyDescription?.description}
        id="propertyDescription.description"
        placeholder="Tell guests about your space, neighborhood, and what makes it unique..."
        label="Description"
        onChange={handleChange}
      />
      <Button className="mt-2 gap-2" onClick={gotoNext}>
        Next <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step5;
