const Label = ({
  label,
  required = false,
}: {
  label: string;
  required?: boolean;
}) => {
  return (
    <label htmlFor={label}>
      {label}
      {required && <span className="text-xs text-primary ml-1">*</span>}
    </label>
  );
};

export default Label;
