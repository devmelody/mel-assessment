interface TextInputProps extends React.InputHTMLAttributes<
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
> {
  label: string;
  id: string;
  inputType?: "textbox" | "textarea";
  placeholder: string;
  graySurface?: boolean;
  className?: string;
  disabled?: boolean;
  containerClass?: string;
  required?: boolean;
  icon?: React.ReactElement;
  options?: {
    hasElement?: boolean;
    element?: React.ReactElement;
    elementFunction?: () => void;
  };
}

const TextInput = ({
  label,
  placeholder,
  inputType = "textbox",
  id,
  icon,
  className = "",
  disabled = false,
  required = false,
  containerClass = "",
  graySurface = false,
  options = {
    hasElement: false,
  },
  ...props
}: TextInputProps) => {
  return (
    <div className={`flex flex-col gap-2 ${containerClass}`}>
      <label htmlFor={label}>
        {label}
        {required && <span className="text-xs text-primary ml-1">*</span>}
      </label>
      {inputType === "textbox" ? (
        <div className={` ${options.hasElement || icon ? "relative" : ""} `}>
          {icon ? (
            <div
              className={`flex items-center px-4 py-3 rounded-full  w-full gap-2 focus-within:outline focus-within:outline-primary/90 
            } ${graySurface ? "bg-surface-light gray-surface-autofill" : "border border-border-text"} ${disabled ? "opacity-40 bg-gray-200" : ""}  ${className}`}
            >
              <div className="flex items-center gap-1 text-text-light">
                {icon} <span className="text-[0.54rem] ml-2">|</span>{" "}
              </div>
              <input
                id={id}
                name={id}
                disabled={disabled}
                placeholder={placeholder}
                required={required}
                className={`w-full focus:outline-0 peer`}
                {...props}
              />
            </div>
          ) : (
            <input
              id={id}
              name={id}
              placeholder={placeholder}
              disabled={disabled}
              required={required}
              className={`px-4 py-3 rounded-full disabled:opacity-40 disabled:bg-gray-200 w-full 
            } ${graySurface ? "bg-surface-light gray-surface-autofill" : "border border-border-text"} ${className}`}
              {...props}
            />
          )}

          {options.hasElement && (
            <div
              className={`absolute top-1/2 -translate-y-1/2 right-4 ${
                options.elementFunction ? "cursor-pointer" : "cursor-default"
              }`}
              onClick={() => {
                options.elementFunction?.();
              }}
            >
              {options.element}
            </div>
          )}
        </div>
      ) : (
        <textarea
          id={id}
          name={id}
          disabled={disabled}
          placeholder={placeholder}
          required={required}
          className={`px-4 py-3 border border-border-text rounded-lg disabled:opacity-40 disabled:bg-gray-200 ${className}`}
          {...props}
        />
      )}
    </div>
  );
};

export default TextInput;
