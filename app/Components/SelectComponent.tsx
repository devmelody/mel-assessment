interface InputComponentProps extends React.InputHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  placeholder: string;
  className?: string;
  containerClass?: string;
  graySurface?: boolean;
  items: string[];
  icon?: React.ReactElement;
  disabled?: boolean;
}

const SelectComponent = ({
  label,
  placeholder,
  id,
  className = "",
  required = false,
  containerClass = "",
  graySurface = false,
  disabled = false,
  items,
  icon,
  ...props
}: InputComponentProps) => {
  return (
    <div className={`flex flex-col gap-2 ${containerClass}`}>
      <label htmlFor={label}>
        {label}
        {required && <span className="text-xs text-primary ml-1">*</span>}
      </label>
      {icon ? (
        <div
          className={`flex items-center px-4 py-3 rounded-full  w-full gap-2 focus-within:outline focus-within:outline-primary/90 
            } ${graySurface ? "bg-surface-light gray-surface-autofill" : "border border-border-text"} ${disabled ? "opacity-40 bg-gray-200" : ""}  ${className}`}
        >
          <div className="flex items-center gap-1 text-text-light">
            {icon} <span className="text-[0.54rem] ml-2">|</span>{" "}
          </div>
          <select
            name={id}
            id={id}
            disabled={disabled}
            required={required}
            className={`w-full focus:outline-0 peer  ${className}`}
            {...props}
          >
            <option value="" disabled>
              --{placeholder}--
            </option>
            {items.length > 0 &&
              items.map((el, key) => {
                return (
                  <option value={el} key={key}>
                    {el}
                  </option>
                );
              })}
          </select>
        </div>
      ) : (
        <select
          name={id}
          id={id}
          required={required}
          disabled={disabled}
          className={`px-4 py-3 rounded-full disabled:opacity-40 disabled:bg-gray-200 w-full 
            } ${graySurface ? "bg-surface-light gray-surface-autofill" : "border border-border-text"} ${className}`}
          {...props}
        >
          <option value="" disabled>
            --{placeholder}--
          </option>
          {items.length > 0 &&
            items.map((el, key) => {
              return (
                <option value={el} key={key}>
                  {el}
                </option>
              );
            })}
        </select>
      )}
    </div>
  );
};

export default SelectComponent;
