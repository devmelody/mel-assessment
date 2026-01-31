import { TStepProps } from "@/app/types/hostSteps";
import CounterComponent from "./CounterComponent";
import { Dispatch, SetStateAction } from "react";
import { IBecomeHostPayload } from "@/app/types/payload";
import Label from "@/app/Components/Label";
import Button from "@/app/Components/Button";
import { ArrowRight } from "lucide-react";

const Step2 = ({
  formInputs,
  handleChange,
  setFormInputs,
  gotoNext,
}: TStepProps & {
  setFormInputs?: Dispatch<SetStateAction<IBecomeHostPayload>>;
}) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between border items-center p-4 border-border-default rounded-full">
        <Label label="Guests" required />

        <CounterComponent
          value={formInputs.propertyBasics?.guests}
          id="propertyBasics.guests"
          onChange={handleChange}
          setFormInputs={setFormInputs!}
          required
          min={1}
        />
      </div>
      <div className="flex justify-between border items-center p-4 border-border-default rounded-full">
        <Label label="Bedrooms" required />

        <CounterComponent
          value={formInputs.propertyBasics?.bedrooms}
          id="propertyBasics.bedrooms"
          onChange={handleChange}
          setFormInputs={setFormInputs!}
          required
          min={1}
        />
      </div>
      <div className="flex justify-between border items-center p-4 border-border-default rounded-full">
        <Label label="Beds" required />

        <CounterComponent
          value={formInputs.propertyBasics?.beds}
          id="propertyBasics.beds"
          onChange={handleChange}
          setFormInputs={setFormInputs!}
          required
        />
      </div>
      <div className="flex justify-between border items-center p-4 border-border-default rounded-full">
        <Label label="Bathrooms" required />

        <CounterComponent
          value={formInputs.propertyBasics?.bathrooms}
          id="propertyBasics.bathrooms"
          onChange={handleChange}
          setFormInputs={setFormInputs!}
          required
        />
      </div>
      <Button className="mt-2 gap-2" onClick={gotoNext}>
        Next <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step2;
