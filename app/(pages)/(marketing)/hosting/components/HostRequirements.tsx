import { CheckCircle } from "lucide-react";

const requirements = [
  "Valid government-issued ID",
  "Proof of property ownership or landlord consent",
  "High-quality photos of your space",
  "Detailed property description and amenities list",
  "Availability calendar",
  "Bank account for payouts",
];
const HostRequirements = () => {
  return (
    <div className="pb-14">
      <h2 className="text-center">Host requirements</h2>
      <div className="mt-8 bg-white rounded-2xl p-6 md:p-8 flex flex-col gap-3">
        {requirements.map((el, idx) => {
          return (
            <p key={idx} className="flex items-center gap-2">
              <span className="text-success">
                <CheckCircle />
              </span>
              {el}
            </p>
          );
        })}
      </div>
    </div>
  );
};

export default HostRequirements;
