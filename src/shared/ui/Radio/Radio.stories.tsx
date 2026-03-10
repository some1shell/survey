import { useRef, type ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Radio } from "./Radio";

const meta: Meta<typeof Radio> = {
  title: "Shared/Radio",
  component: Radio,
  args: {
    label: "Dedicate this donation",
    name: "donation",
  },
  argTypes: {
    checked: {
      control: "boolean",
      defaultValue: false,
    },
  },
};

export default meta;

type Story = StoryObj<typeof Radio>;

export const Playground: Story = {};

export const Checked: Story = {
  args: {
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    checked: true,
  },
};

export const Invalid: Story = {
  render: (args) => <InvalidGroup {...args} />,
  args: {
    required: true,
    name: "donation",
  },
};

const InvalidGroup = (args: ComponentProps<typeof Radio>) => {
  const formRef = useRef<HTMLFormElement | null>(null);

  return (
    <form
      ref={formRef}
      onSubmit={(event) => event.preventDefault()}
      style={{ display: "flex", flexDirection: "column", gap: "8px" }}
    >
      <Radio {...args} label="Dedicate this donation" />
      <Radio {...args} label="Make it recurring" />
      <button type="button" onClick={() => formRef.current?.reportValidity()}>
        Validate
      </button>
    </form>
  );
};
