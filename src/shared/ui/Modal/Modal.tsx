import { MouseEvent, ReactNode, useCallback, useEffect } from "react";
import cls from "./Modal.module.css";

type Props = {
  isOpen: boolean;
  header: ReactNode;
  content: ReactNode;
  button: ReactNode;
  onClose: () => void;
};

export const Modal = ({ isOpen, header, content, button, onClose }: Props) => {
  const handleOverlayClick = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleContentClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
  }, []);

  const handleCloseClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      onClose();
    },
    [onClose],
  );

  if (!isOpen) {
    return null;
  }

  return (
    <div className={cls.overlay} onClick={handleOverlayClick}>
      <button
        type="button"
        className={cls["close-wrapper"]}
        aria-label="Close modal"
        onClick={handleCloseClick}
      />
      <div
        className={cls.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Modal window"
        onClick={handleContentClick}
      >
        <div className={cls.header}>{header}</div>
        <div className={cls.body}>{content}</div>
        <div className={cls.footer}>
          <div className={cls["footer-content"]}>{button}</div>
        </div>
      </div>
    </div>
  );
};
