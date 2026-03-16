import { ChangeEvent, useCallback, useId, useState } from "react";
import cls from "./Select.module.css";
import { classnames } from "../../libs/classnames";

type Props = {
  options: string[];
  name: string;
  required?: boolean;
  placeholder: string;
  defaultValue: string;
  isInvalid?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
};

export const Select = ({
  options,
  name,
  required,
  defaultValue,
  isInvalid,
  placeholder,
  disabled,
  onChange,
}: Props) => {
  const selectId = useId();
  const [selectedValue, setSelectedValue] = useState(defaultValue || "");
  const [wasInvalid, setWasInvalid] = useState(false);
  const invalidState = typeof isInvalid === "boolean" ? isInvalid : wasInvalid;
  const showInvalid = Boolean(required && selectedValue === "" && invalidState);

  const wrapperClasses = classnames(cls.wrapper);
  const selectClasses = classnames(
    cls.select,
    selectedValue === "" ? cls.placeholder : "",
    showInvalid ? cls.invalid : "",
  );
  const optionClasses = classnames(cls.option);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value;
      setSelectedValue(value);
      if (e.target.validity.valid) {
        setWasInvalid(false);
      }
      onChange(value);
    },
    [onChange],
  );

  const handleInvalid = useCallback(() => {
    setWasInvalid(true);
  }, []);

  return (
    <div className={wrapperClasses}>
      <select
        id={selectId}
        name={name}
        required={required}
        onChange={handleChange}
        value={selectedValue}
        className={selectClasses}
        onInvalid={handleInvalid}
        disabled={disabled}
      >
        <option value="" key="placeholder" disabled className={optionClasses}>
          {placeholder}
        </option>
        {options.map((option) => {
          return (
            <option key={option} value={option} className={optionClasses}>
              {option}
            </option>
          );
        })}
      </select>
    </div>
  );
};
