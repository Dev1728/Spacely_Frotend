import React, { InputHTMLAttributes } from "react";

export interface RadioOption {
  value: string;
  label: string;
}

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  options: RadioOption[];
  name: string;
  selectedValue?: string;
  onChange: (value: string) => void;
  direction?: "horizontal" | "vertical";
  className?: string;
  optionClassName?: string;
}

const Radio: React.FC<RadioProps> = ({
  options,
  name,
  selectedValue,
  onChange,
  direction = "horizontal",
  className = "",
  optionClassName = "",
  ...rest
}) => {
  return (
    <div
      className={`flex ${
        direction === "horizontal" ? "flex-row gap-3" : "flex-col gap-2"
      } ${className}`}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className={`flex items-center gap-2 cursor-pointer ${
            selectedValue === option.value
              ? "border-[#E49856] bg-[#fdf1e8]"
              : ""
          } ${optionClassName}`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={selectedValue === option.value}
            onChange={() => onChange(option.value)}
            className="text-[#E49856]"
            {...rest}
          />
          <span className="text-[#8A8A8A]">{option.label}</span>
        </label>
      ))}
    </div>
  );
};

export default Radio;
