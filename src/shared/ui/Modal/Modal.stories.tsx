import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Modal } from "./Modal";
import { Button } from "../Button/Button";
import { Typography } from "../Typography/Typography";

const meta: Meta<typeof Modal> = {
  title: "Shared/Modal",
  component: Modal,
  args: {},
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Playground: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "24px" }}>
        <Button name="open-modal" title="Open modal" onClick={() => setIsOpen(true)} />
        <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    );
  },
  args: {
    header: (
      <div
        style={{
          padding: "24px 32px 20px",
          borderBottom: "1px solid var(--color-grey-300)",
          textAlign: "center",
        }}
      >
        <Typography variant="title">Modal title</Typography>
      </div>
    ),
    content: (
      <Typography variant="body">
        This is modal content. You can pass any React nodes as modal content.
      </Typography>
    ),
    button: <Button name="modal-action" title="Continue" onClick={() => undefined} />,
  },
};

export const Success: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "24px" }}>
        <Button
          name="open-success-modal"
          title="Open success modal"
          onClick={() => setIsOpen(true)}
        />
        <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    );
  },
  args: {
    header: (
      <div style={{ padding: "10px 32px", backgroundColor: "#a9d5c9", textAlign: "center" }}>
        <Typography variant="label">Successful</Typography>
      </div>
    ),
    content: (
      <Typography variant="body" align="center">
        This is success modal content.
      </Typography>
    ),
    button: (
      <Button name="success-close" title="Close" type="secondary" onClick={() => undefined} />
    ),
  },
};
