import Button from "@/app/Components/Button";
import Label from "@/app/Components/Label";
import Switch from "@/app/Components/Switch";
import { cancellationPolicy } from "@/app/constants/hosts";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight, Zap } from "lucide-react";

const Step9 = ({ formInputs, handleChange }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between border items-start p-4 border-border-default rounded-lg">
        <div className="flex items-start text-primary gap-2">
          <Zap size={20} className="mt-1" />
          <div className="flex flex-col max-w-145">
            <p className="text-text">Enable Instant Book</p>
            <p className="text-sm">
              Guests can book instantly without waiting for your approval.
              You&apos;ll get more bookings with this option.
            </p>
          </div>
        </div>

        <Switch
          value={"hi"}
          id="propertyBasics.guests"
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-3">
        <Label label="Guest Requirement" />
        <div className="flex flex-col gap-4">
          <div className="flex justify-between border items-center p-4 border-border-default rounded-lg">
            <div className="flex flex-col max-w-145">
              <p className="text-text">Government ID verified</p>
              <p className="text-sm">
                Guests must verify their ID before booking
              </p>
            </div>

            <Switch
              value={"hi"}
              id="propertyBasics.guests"
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-between border items-center p-4 border-border-default rounded-lg">
            <div className="flex flex-col max-w-145">
              <p className="text-text">Positive reviews only</p>
              <p className="text-sm">
                Only allow guests with positive reviews from other hosts
              </p>
            </div>

            <Switch
              value={"hi"}
              id="propertyBasics.guests"
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
      <div>
        <Label label="Cancellation policy" required />
        <div className="flex flex-col gap-3 mt-3">
          {cancellationPolicy.map(({ description, name }, idx) => {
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

                <div className="flex flex-col">
                  <p className="text-text font-medium"> {name}</p>
                  <span className="text-text-light text-sm -mt-1">
                    {description}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </div>
      <Button className="mt-2 gap-2" isSubmit>
        Publish Listing <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step9;
