import Button from "@/app/Components/Button";
import SelectComponent from "@/app/Components/SelectComponent";
import TextInput from "@/app/Components/TextInput";
import { nigeriaStates } from "@/app/lib/NigerianStates";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight } from "lucide-react";

const Step1 = ({ formInputs, handleChange, gotoNext }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <TextInput
        label="Street address"
        value={formInputs.address?.streetAddress}
        id="address.streetAddress"
        onChange={handleChange}
        required
        placeholder="e.g., 123 Victoria Island Road"
      />
      <div className="flex flex-col md:flex-row *:flex-1 gap-6">
        <SelectComponent
          items={nigeriaStates.map((el) => el.state)}
          id="address.state"
          value={formInputs.address?.state}
          label="State"
          required
          onChange={handleChange}
          placeholder="select state"
        />
        <SelectComponent
          items={
            nigeriaStates.find(
              ({ state }) => state === formInputs.address?.state,
            )?.lgas ?? []
          }
          id="address.city"
          value={formInputs.address?.city}
          label="City"
          required
          disabled={!formInputs.address?.state}
          placeholder="select city"
          onChange={handleChange}
        />
      </div>
      <TextInput
        label="Neighborhood (optional)"
        value={formInputs.address?.neighborhood}
        id="address.neighborhood"
        onChange={handleChange}
        placeholder="e.g., Lekki Phase 1"
      />
      <TextInput
        inputType="textarea"
        label="Directions for guests (optional)"
        value={formInputs.address?.direction}
        id="address.direction"
        onChange={handleChange}
        placeholder="Help guests find your place easily..."
      />
      <Button className="mt-2 gap-2" onClick={gotoNext}>
        Next <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step1;
