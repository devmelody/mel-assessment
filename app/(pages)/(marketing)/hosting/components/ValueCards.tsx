import { formatCurrency } from "@/app/lib/helpers";
import { Star } from "lucide-react";

const maps = [
  {
    val: formatCurrency(45000),
    detail: "Avg. monthly earnings in Lagos",
  },
  {
    val: 4.8,
    detail: "Average host rating",
    icon: <Star />,
  },
  {
    val: "10K+",
    detail: "Active hosts in Nigeria",
  },
];
const ValueCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 *:bg-white gap-6">
      {maps.map(({ detail, val, icon }) => {
        return (
          <div
            key={val}
            className="flex flex-col items-center justify-center p-8 gap-2 rounded-lg"
          >
            <p className="text-primary text-4xl flex items-center">
              {val} {icon && <span>{icon}</span>}
            </p>
            <p>{detail}</p>
          </div>
        );
      })}
    </div>
  );
};

export default ValueCards;
