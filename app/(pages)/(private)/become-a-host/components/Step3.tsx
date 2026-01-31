import Button from "@/app/Components/Button";
import Label from "@/app/Components/Label";
import {
  propertyEssentials,
  propertySafetyFeatures,
} from "@/app/constants/hosts";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight, Shield } from "lucide-react";

const Step3 = ({ formInputs, handleChange, gotoNext }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Label label="Essentials" />
        <div className="flex gap-2 mt-4 flex-wrap">
          {propertyEssentials.map(({ icon, name }, idx) => {
            return (
              <label
                key={idx}
                className="relative rounded-lg has-checked:bg-primary/5 p-8 px-16 text-sm border has-checked:border-primary  has-[input:not(:checked)]:border-border-default cursor-pointer has-checked:text-primary shrink-0 flex flex-col items-center justify-center"
              >
                <div>{icon}</div>
                <input
                  type="checkbox"
                  name="propertyAmenities.essentials"
                  onChange={handleChange}
                  value={name}
                  checked={formInputs.propertyAmenities?.essentials?.includes(
                    name,
                  )}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <p className="text-inherit">{name}</p>
              </label>
            );
          })}
        </div>
      </div>
      <div>
        <Label label="Safety features" />
        <div className="flex gap-2 mt-4 flex-wrap">
          {propertySafetyFeatures.map((el, idx) => {
            return (
              <label
                key={idx}
                className="relative rounded-lg has-checked:bg-primary/5 p-8 px-16 text-sm border has-checked:border-primary  has-[input:not(:checked)]:border-border-default cursor-pointer has-checked:text-primary shrink-0 flex flex-col items-center justify-center"
              >
                <div>
                  <Shield />
                </div>
                <input
                  type="checkbox"
                  name="propertyAmenities.essentials"
                  onChange={handleChange}
                  value={el}
                  checked={formInputs.propertyAmenities?.essentials?.includes(
                    el,
                  )}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <p className="text-inherit">{el}</p>
              </label>
            );
          })}
        </div>
      </div>
      <Button className="mt-2 gap-2" onClick={gotoNext}>
        Next <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step3;
