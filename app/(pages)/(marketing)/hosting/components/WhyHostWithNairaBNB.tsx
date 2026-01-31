import { DollarSign, Shield, Star, Users } from "lucide-react";

const value = [
  {
    title: "Earn extra income",
    details:
      "Make money from your extra space - whether it's a room, apartment, or entire home",
    icon: <DollarSign />,
  },
  {
    title: "Host protection",
    details:
      "₦100M property damage protection and ₦50M liability insurance at no cost",
    icon: <Shield />,
  },
  {
    title: "Support 24/7",
    details:
      "Get help whenever you need it with our dedicated host support team",
    icon: <Users />,
  },
  {
    title: "Trusted platform",
    details: "Join over 4 million hosts worldwide who trust Nairabnb",
    icon: <Star />,
  },
];

const WhyHostWithNairaBNB = () => {
  return (
    <div className="pt-14">
      <div className="bg-white p-6 md:p-12 rounded-2xl">
        <h2 className="text-center">Why host with Nairabnb</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 mt-8 gap-6">
          {value.map(({ details, icon, title }) => {
            return (
              <div key={title} className="flex gap-4">
                <div className="bg-primary/15 text-primary items-center justify-center shrink-0 flex size-12 rounded-lg">
                  {icon}
                </div>
                <div className="flex flex-col gap-px">
                  <p className="text-lg font-medium">{title}</p>
                  <p>{details}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhyHostWithNairaBNB;
