import Button from "@/app/Components/Button";
import TextInput from "@/app/Components/TextInput";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight } from "lucide-react";

const Step6 = ({ formInputs, handleChange, gotoNext }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <TextInput
        value={formInputs.pricing?.price}
        id="pricing.price"
        label="Base price per night"
        placeholder="10000"
        onChange={handleChange}
      />
      <div className="flex flex-col md:flex-row *:flex-1 gap-6">
        <TextInput
          value={formInputs.pricing?.cleaningFee}
          id="pricing.cleaningFee"
          label="Cleaning fee (optional)"
          placeholder="0"
          onChange={handleChange}
        />
        <TextInput
          value={formInputs.pricing?.weeklyDiscount}
          id="pricing.weeklyDiscount"
          label="Weekly discount (%)"
          placeholder="0"
          onChange={handleChange}
        />
      </div>
      <Button className="mt-2 gap-2" onClick={gotoNext}>
        Next <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step6;
