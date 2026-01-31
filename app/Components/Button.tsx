import { cva, VariantProps } from "class-variance-authority";
import { FC, HTMLAttributes } from "react";
import { cn } from "../lib/helpers";

interface IButtonProps
  extends HTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
  children: React.ReactNode;
  isSubmit?: boolean;
  disabled?: boolean;
  className?: string;
  form?: string;
}

const button = cva(
  "rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out bg-clip-padding active:scale-95",
  {
    variants: {
      variant: {
        ghost:
          "bg-white border border-border-default shadow-sm hover:shadow-md",
        primary: "bg-primary hover:bg-primary/80 text-white",
        outline: "",
      },
      disabled: {
        true: "bg-placeholder/30 text-text-light pointer-events-none",
      },
      size: {
        sm: "py-2 text-sm px-4",
        md: "py-3 px-6 text-sm",
        lg: "",
      },
      isFullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

const Button: FC<IButtonProps> = ({
  children,
  variant,
  size,
  isFullWidth,
  isSubmit = false,
  disabled = false,
  className,
  form,
  ...props
}) => {
  return (
    <button
      className={cn(
        button({ variant, disabled, size, isFullWidth }),
        className,
      )}
      type={isSubmit ? "submit" : "button"}
      disabled={disabled}
      {...(form ? { form } : {})}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
