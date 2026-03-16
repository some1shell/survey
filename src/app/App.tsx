import { useState } from "react";
import { FormModal } from "../form/ui/FormModal/FormModal";
import { Button } from "../shared/ui/Button/Button";
import { Typography } from "../shared/ui/Typography/Typography";
import cls from "./App.module.css";

export function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className={cls.content}>
      <Button title="Open" onClick={() => setOpen(true)} name='open' />
      <Typography>Take the survey</Typography>

      {open && (
        <FormModal
          onClose={() => setOpen(false)}
          isOpen={open}
        />
      )}
    </div>
  );
}
