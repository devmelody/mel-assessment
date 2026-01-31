import { IBecomeHostPayload } from "@/app/types/payload";
import { Minus, Plus } from "lucide-react";
import { Dispatch, SetStateAction, useEffect } from "react";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  value: number;
  disabled?: boolean;
  min?: number;
  max?: number;
  setFormInputs: Dispatch<SetStateAction<IBecomeHostPayload>>;
}

const CounterComponent = ({
  value = 1,
  id,
  disabled,
  min = 0,
  max = 100,
  setFormInputs,
  ...props
}: Props) => {
  const updateValue = (newValue: number) => {
    setFormInputs((prev) => {
      const updated = { ...prev };
      const keys = id.split(".");
      let current: Record<string, unknown> = updated as Record<string, unknown>;

      keys.slice(0, -1).forEach((key) => {
        if (!current[key] || typeof current[key] !== "object")
          current[key] = {};
        current = current[key] as unknown as Record<string, unknown>;
      });

      current[keys[keys.length - 1]] = Math.max(min, Math.min(newValue, max));

      return updated;
    });
  };

  const handleMinus = () => updateValue(value - 1);
  const handlePlus = () => updateValue(value + 1);

  useEffect(() => {
    if (value < min) updateValue(min);
    if (value > max) updateValue(max);
  }, [value, min, max]);

  return (
    <div className="flex items-center">
      <button
        title="minus"
        className="p-2 border rounded-full disabled:opacity-20 cursor-pointer disabled:pointer-events-none"
        onClick={handleMinus}
        type="button"
        disabled={disabled || value <= min}
      >
        <Minus size={16} />
      </button>
      <input
        type="text"
        placeholder="1"
        value={value}
        className="max-w-10 text-center focus:outline-0"
        id={id}
        name={id}
        disabled={disabled}
        {...props}
      />
      <button
        title="add"
        className="p-2 border rounded-full disabled:opacity-20 cursor-pointer disabled:pointer-events-none"
        onClick={handlePlus}
        type="button"
        disabled={disabled || value >= max}
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default CounterComponent;
