import { classnames } from "../../../shared/libs/classnames";
import { Typography } from "../../../shared/ui/Typography/Typography";
import cls from "./Header.module.css";

type Props = {
  canGoBack: boolean;
  onBack?: () => void;
  title: string;
  backgroundColor?: "white" | "green";
  size?: "S" | "M";
  textWeight?: "medium" | "regular";
};

export const Header = ({
  canGoBack,
  onBack,
  title,
  backgroundColor = "white",
  size = "M",
  textWeight = "medium",
}: Props) => {
  return (
    <div className={classnames(cls.header, cls[`size${size}`], cls[backgroundColor])}>
      <div className={cls.top}>
        {canGoBack && onBack ? (
          <button type="button" className={cls.back} onClick={onBack} aria-label="Go back" />
        ) : (
          <span className={cls.placeholder} aria-hidden="true" />
        )}
        <div className={cls.heading}>
          <Typography variant="title" weight={textWeight} align="center">
            {title}
          </Typography>
        </div>
      </div>
    </div>
  );
};
