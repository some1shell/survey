import { Radio } from "../Radio/Radio";
import cls from "./RadioGroup.module.css";

type Props = {
  name: string;
  options: string[];
  value: string;
  required?: boolean;
  disabled?: boolean;
  isInvalid?: boolean;
  onChange: (value: string) => void;
};

export const RadioGroup = ({
  name,
  options,
  value,
  required = false,
  disabled = false,
  isInvalid = false,
  onChange,
}: Props) => {
  return (
    <div className={cls["radio-group"]}>
      {options.map((option) => {
        const isChecked = value === option;

        return (
          <Radio
            key={`${name}-${option}`}
            name={name}
            label={option}
            checked={isChecked}
            required={required}
            disabled={disabled}
            isInvalid={isInvalid}
            onChange={(checked) => {
              if (checked) {
                onChange(option);
              }
            }}
          />
        );
      })}
    </div>
  );
};
