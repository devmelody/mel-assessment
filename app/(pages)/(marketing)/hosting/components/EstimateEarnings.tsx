"use client";
import TextInput from "@/app/Components/TextInput";
import { formatCurrency } from "@/app/lib/helpers";
import { TrendingUp } from "lucide-react";
import { useState } from "react";

const EstimateEarnings = () => {
  const [estimate, setEstimate] = useState<{
    price: number | null;
    numOfNights: number;
  }>({
    price: null,
    numOfNights: 1,
  });

  const fillPercentage = ((estimate.numOfNights - 1) / (30 - 1)) * 100;

  return (
    <div className="py-14 ">
      <h2 className="text-center">Estimate your earnings</h2>
      <div className="p-6 md:p-8 bg-white flex flex-col md:flex-row mt-8 *:flex-1 gap-4 md:gap-8 rounded-2xl">
        <div className="flex flex-col gap-3">
          <TextInput
            id="price"
            label="Estimated Price"
            placeholder={"Enter estimated property price"}
            value={estimate.price ?? ""}
            onChange={(e) => {
              const { value } = e.currentTarget;

              if (value === "") {
                setEstimate({ ...estimate, price: null });
                return;
              }

              const digitsOnly = value.replace(/\D/g, "");
              setEstimate({ ...estimate, price: Number(digitsOnly) });
            }}
          />
          <p className="mt-2">Nights per month: {estimate.numOfNights}</p>
          <input
            title="Num of Nights"
            type="range"
            name="numOfNights"
            min="1"
            max="30"
            step="1"
            disabled={!estimate.price || estimate.price <= 0}
            style={{
              background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${fillPercentage}%, var(--color-placeholder) ${fillPercentage}%, var(--color-placeholder) 100%)`,
            }}
            onChange={(e) => {
              setEstimate({
                ...estimate,
                numOfNights: Number(e.currentTarget.value),
              });
            }}
            list="tickmarks"
            className=" w-full accent-primary h-2  appearance-none rounded-full"
            value={estimate.numOfNights}
          />
          <datalist id="tickmarks">
            <option value="1" label="1 Night"></option>
            <option value="30" label="30 Nights"></option>
          </datalist>
          <div className="flex justify-between mt-1 text-sm text-text-light">
            <span>1 Night</span>
            <span>30 Nights</span>
          </div>
        </div>
        <div className="bg-surface-light p-4 md:p-6 rounded-xl">
          <p className="flex items-center gap-2 text-xl mb-2 text-text">
            <span className="text-primary">
              <TrendingUp size={20} />
            </span>
            Estimated Earning
          </p>

          <div className="*:py-3 *:border-b *:last:border-b-0 *:border-b-border-text">
            <p className="flex items-center justify-between">
              <span>
                {`${formatCurrency(estimate.price ?? 0)} X ${estimate.numOfNights} Night${estimate.numOfNights > 1 ? "s" : ""}`}
              </span>
              <span>
                {formatCurrency((estimate.price ?? 0) * estimate.numOfNights)}
              </span>
            </p>
            <p className="flex items-center justify-between">
              <span>Nairabnb service fee (3%)</span>
              <span>
                -{" "}
                {formatCurrency(
                  (estimate.price ?? 0) * estimate.numOfNights * 0.03,
                )}
              </span>
            </p>
            <p className="flex items-center justify-between">
              <span>Net monthly income</span>
              <span className="text-primary text-xl font-medium">
                {formatCurrency(
                  (estimate.price ?? 0) * estimate.numOfNights -
                    (estimate.price ?? 0) * estimate.numOfNights * 0.03,
                )}
              </span>
            </p>
          </div>
          <div className="text-sm bg-surface-success  p-4 rounded-lg">
            <p className="max-w-80 text-success">
              💡 Tip: Hosts who respond quickly and maintain high ratings
              typically earn 20-30% more!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EstimateEarnings;
