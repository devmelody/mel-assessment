import { cn } from "@/app/lib/helpers";
import { JSX } from "react";

const MetricsSecton = ({
  data,
}: {
  data: (
    | {
        label: string;
        icon: JSX.Element;
        data: string;
        metric: string;
      }
    | {
        label: string;
        icon: JSX.Element;
        data: number;
        metric?: undefined;
      }
    | {
        label: string;
        icon: JSX.Element;
        data: number;
        metric: string;
      }
  )[];
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 *:bg-white">
      {data.map(({ data, icon, label, metric }, idx) => {
        return (
          <div
            key={idx}
            className="rounded-lg p-6 flex flex-col gap-2 relative"
          >
            <div className="absolute right-6 top-6">{icon}</div>
            <p className="text-text-light text-sm">{label}</p>
            <p className="text-2xl font-medium">
              {data}
              {metric && (
                <span
                  className={cn(
                    "font-normal text-sm ml-2",
                    metric.includes("+") ? "text-success" : "text-danger",
                  )}
                >
                  {metric}
                </span>
              )}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default MetricsSecton;
