import { ReactNode } from "react";
import { Typography } from "../../../shared/ui/Typography/Typography";
import cls from "./Field.module.css";

type Props = {
  label: string;
  required?: boolean;
  children: ReactNode;
};

export const Field = ({ label, required = false, children }: Props) => {
  return (
    <div className={cls.field}>
      <div className={cls.label}>
        <Typography variant="label">
          {label}
          {!required && (
            <Typography variant="label" color="optional">
              {" "}
              (optional)
            </Typography>
          )}
        </Typography>
      </div>
      <div className={cls.content}>{children}</div>
    </div>
  );
};
