import Button from "@/app/Components/Button";
import Label from "@/app/Components/Label";
import Switch from "@/app/Components/Switch";
import TextInput from "@/app/Components/TextInput";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight } from "lucide-react";

const Step8 = ({ formInputs, handleChange, gotoNext }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between border items-center p-4 border-border-default rounded-full">
        <Label label="Smoking allowed" required />

        <Switch
          value={"hi"}
          id="propertyBasics.guests"
          onChange={handleChange}
        />
      </div>
      <div className="flex justify-between border items-center p-4 border-border-default rounded-full">
        <Label label="Pets allowed" required />

        <Switch
          value={"hi"}
          id="propertyBasics.guests"
          onChange={handleChange}
        />
      </div>
      <div className="flex justify-between border items-center p-4 border-border-default rounded-full">
        <Label label="Events/parties allowed" required />

        <Switch
          value={"hi"}
          id="propertyBasics.guests"
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col md:flex-row *:flex-1 gap-6">
        <TextInput
          value={formInputs.houseRules?.quietHoursStart}
          id="houseRules.quietHoursStart"
          type="date"
          label="Quiet hours start"
          placeholder="1"
          onChange={handleChange}
        />
        <TextInput
          value={formInputs.houseRules?.quietHoursEnd}
          id="houseRules.quietHoursEnd"
          label="Quiet hours end"
          type="date"
          placeholder="365"
          onChange={handleChange}
        />
      </div>
      <TextInput
        inputType="textarea"
        value={formInputs.houseRules?.additionalRules}
        id="houseRules.additionalRules"
        placeholder="e.g., No shoes in the house, Keep noise down after 10 PM..."
        label="Additional rules (optional)"
        onChange={handleChange}
      />
      <Button className="mt-2 gap-2" onClick={gotoNext}>
        Next <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step8;
