import { cn } from "../lib/helpers";

interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  className?: string;
  disabled?: boolean;
}
const Switch = ({
  id,
  className = "",
  disabled = false,
  ...props
}: SwitchProps) => {
  return (
    <input
      type="checkbox"
      role="switch"
      id={id}
      name={id}
      disabled={disabled}
      className={cn(
        "relative w-12 h-6 bg-surface-light rounded-full appearance-none cursor-pointer transition-colors before:content-['']  before:absolute before:w-5 before:h-5 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 before:transition-all checked:bg-primary checked:before:translate-x-6",
        className,
      )}
      {...props}
    />
  );
};

export default Switch;
