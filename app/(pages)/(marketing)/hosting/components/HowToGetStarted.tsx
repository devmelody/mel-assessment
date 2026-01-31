import { Calendar, Camera, DollarSign, Home } from "lucide-react";

const steps = [
  {
    icon: <Home size={20} />,
    title: "Share your space",
    details:
      "Tell us about your place - how many rooms, location, and amenities",
  },
  {
    icon: <Camera size={20} />,
    title: "Add Photos",
    details: "Upload high-quality photos to showcase your property",
  },
  {
    icon: <DollarSign size={20} />,
    title: "Set your price",
    details: "We'll help you price competitively based on your location",
  },
  {
    icon: <Calendar size={20} />,
    title: "Manage bookings",
    details: "Control your calendar and communicate with guests",
  },
];

const HowToGetStarted = () => {
  return (
    <div className="py-14">
      <h2 className="text-center">How to get started</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 *:bg-white gap-6">
        {steps.map(({ details, icon, title }, idx) => {
          const step = `Step ${idx + 1}`;
          return (
            <div key={idx} className="flex flex-col p-6 gap-3  rounded-xl">
              <div className="bg-primary/10 p-2 text-primary flex items-center justify-center rounded-full">
                {icon}
              </div>
              <p className="text-primary text-xl">{step}</p>
              <p className="font-medium text-lg">{title}</p>
              <p>{details}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HowToGetStarted;
