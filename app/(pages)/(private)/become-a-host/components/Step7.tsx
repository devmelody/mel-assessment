import Button from "@/app/Components/Button";
import TextInput from "@/app/Components/TextInput";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight } from "lucide-react";

const Step7 = ({ formInputs, handleChange, gotoNext }: TStepProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row *:flex-1 gap-6">
        <TextInput
          value={formInputs.propertyAvailability?.minimumStay}
          id="propertyAvailability.minimumStay"
          label="Minimum stay (nights)"
          placeholder="1"
          onChange={handleChange}
        />
        <TextInput
          value={formInputs.propertyAvailability?.maximumStay}
          id="propertyAvailability.maximumStay"
          label="Maximum stay (nights)"
          placeholder="365"
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col md:flex-row *:flex-1 gap-6">
        <TextInput
          value={formInputs.propertyAvailability?.checkInTime}
          id="propertyAvailability.checkInTime"
          type="date"
          label="Check-in time"
          placeholder="1"
          onChange={handleChange}
        />
        <TextInput
          value={formInputs.propertyAvailability?.checkOutTime}
          id="propertyAvailability.checkOutTime"
          label="Check-out time"
          type="date"
          placeholder="365"
          onChange={handleChange}
        />
      </div>
      <TextInput
        value={formInputs.propertyAvailability?.advanceNotice}
        id="propertyAvailability.advanceNotice"
        label="Advance notice (days)"
        placeholder="3"
        onChange={handleChange}
      />
      <TextInput
        value={formInputs.propertyAvailability?.prepTimeBtwBookings}
        id="propertyAvailability.prepTimeBtwBookings"
        label="Preparation time between bookings (days)"
        placeholder="3"
        onChange={handleChange}
      />
      <Button className="mt-2 gap-2" onClick={gotoNext}>
        Next <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default Step7;
