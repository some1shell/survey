import { Typography } from "../../../shared/ui/Typography/Typography";
import cls from "./Header.module.css";

type Props = {
  canGoBack: boolean;
  onBack: () => void;
};

export const Header = ({ canGoBack, onBack }: Props) => {
  return (
    <div className={cls.header}>
      <div className={cls.top}>
        {canGoBack ? (
          <button type="button" className={cls.back} onClick={onBack} aria-label="Go back" />
        ) : (
          <span className={cls.placeholder} aria-hidden="true" />
        )}
        <div className={cls.heading}>
          <Typography variant="title" weight="medium" align="center">
            Fill in the form
          </Typography>
        </div>
      </div>
    </div>
  );
};
