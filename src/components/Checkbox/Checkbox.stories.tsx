
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A reusable checkbox component with customizable sizes, descriptions, validation messages and disabled states.",
      },
    },
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    checked: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Accept terms and conditions",
  },
};

export const Small: Story = {
  args: {
    label: "Small Checkbox",
    size: "sm",
  },
};

export const Medium: Story = {
  args: {
    label: "Medium Checkbox",
    size: "md",
  },
};

export const Large: Story = {
  args: {
    label: "Large Checkbox",
    size: "lg",
  },
};

export const Checked: Story = {
  args: {
    label: "Checked Checkbox",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Checkbox",
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "Disabled and Checked",
    disabled: true,
    defaultChecked: true,
  },
};

export const WithDescription: Story = {
  args: {
    label: "Subscribe to newsletter",
    description: "Receive updates about new features and announcements.",
  },
};

export const WithError: Story = {
  args: {
    label: "Accept terms and conditions",
    errorMessage: "You must accept the terms before continuing.",
  },
};

export const FullWidth: Story = {
  args: {
    label: "Full Width Checkbox",
    description: "This checkbox container takes the full available width.",
    fullWidth: true,
  },
};
