import { cn } from "@/app/lib/helpers";
import {
  Dispatch,
  SetStateAction,
  startTransition,
  ViewTransition,
} from "react";

const ProgressBar = ({
  currentStep,
  setCurrentStep,
  steps,
}: {
  setCurrentStep: Dispatch<SetStateAction<number>>;
  currentStep: number;
  steps: readonly string[];
}) => {
  return (
    <div>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}
      >
        {Array.from({ length: steps.length }, (_, idx) => {
          const isActive = idx === currentStep;
          const bar = (
            <div
              key={idx}
              onClick={() => {
                if (!isActive) {
                  startTransition(() => {
                    setCurrentStep(idx);
                  });
                }
              }}
              className={cn(
                "h-1 rounded-full",
                isActive ? "bg-primary" : "bg-placeholder cursor-pointer",
              )}
            />
          );

          if (!isActive) return bar;
          return (
            <ViewTransition key={idx} enter={"auto"}>
              {bar}
            </ViewTransition>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-2">
        <ViewTransition
          key={currentStep + "-label"}
          onUpdate={(instance) => {
            {
              instance.old.animate(
                [{ translateY: "0px" }, { translateY: "-40px" }],
                {
                  duration: 9000,
                  easing: "ease-out",
                },
              );
            }

            // Animate the new element in
            instance.new.animate(
              [{ translateY: "4px" }, { translateY: "0px" }],
              {
                duration: 9000,
                easing: "ease-out",
              },
            );
          }}
        >
          <p className="text-sm uppercase text-text-light">
            {steps[currentStep]}
          </p>
        </ViewTransition>

        <ViewTransition
          key={currentStep + "-count"}
          onUpdate={(instance) => {
            instance.new.animate(
              [
                { opacity: 0, translateX: "-40px" },
                { opacity: 1, translateY: "0px" },
              ],
              {
                duration: 300,
                easing: "ease-out",
                composite: "replace",
              },
            );
          }}
        >
          <p className="text-sm">
            <span className="text-sm">Step</span> {currentStep + 1} of{" "}
            {steps.length}
          </p>
        </ViewTransition>
      </div>
    </div>
  );
};

export default ProgressBar;
