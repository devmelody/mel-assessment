import Button from "@/app/Components/Button";
import Label from "@/app/Components/Label";
import { propertyCategory, propertyTypes } from "@/app/constants/hosts";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight } from "lucide-react";

const Step0 = ({ formInputs, handleChange, gotoNext }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Label label="Property type" required />
        <div className="flex flex-col gap-3 mt-3">
          {propertyTypes.map(({ description, icon: Icon, name }, idx) => {
            return (
              <label
                key={idx}
                className="flex rounded-lg has-checked:bg-primary/5 border items-center gap-3 cursor-pointer relative p-4 has-[input:not(:checked)]:border-border-default has-checked:border-primary"
              >
                <input
                  type="radio"
                  name="propertyInfo.propertyType"
                  value={name}
                  required
                  onChange={handleChange}
                  checked={formInputs.propertyInfo?.propertyType === name}
                  className="cursor-pointer absolute opacity-0 inset-0"
                />

                {Icon}
                <div className="flex flex-col">
                  <p className="text-text font-medium"> {name}</p>
                  <span className="text-text-light -mt-1">{description}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>
      <div>
        <Label label="Property category" required />
        <div className="flex gap-2 mt-4 flex-wrap">
          {propertyCategory.map((el, idx) => {
            return (
              <label
                key={idx}
                className="relative rounded-lg has-checked:bg-primary/5 p-1 px-8 text-sm border has-checked:border-primary  has-[input:not(:checked)]:border-border-default cursor-pointer has-checked:text-primary shrink-0"
              >
                <input
                  type="checkbox"
                  name="propertyInfo.propertyCategory"
                  onChange={handleChange}
                  value={el}
                  checked={formInputs.propertyInfo?.propertyCategory?.includes(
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

export default Step0;
