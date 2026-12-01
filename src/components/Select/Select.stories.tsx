
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const sampleOptions = [
  { label: "Malaysia", value: "malaysia" },
  { label: "Singapore", value: "singapore" },
  { label: "Indonesia", value: "indonesia" },
  { label: "Thailand", value: "thailand" },
];

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A reusable dropdown selection component with customizable options, sizes and disabled states.",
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
    placeholder: {
      control: "text",
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Country",
    options: sampleOptions,
    placeholder: "Select your country",
  },
};

export const Small: Story = {
  args: {
    label: "Small Select",
    options: sampleOptions,
    size: "sm",
  },
};

export const Medium: Story = {
  args: {
    label: "Medium Select",
    options: sampleOptions,
    size: "md",
  },
};

export const Large: Story = {
  args: {
    label: "Large Select",
    options: sampleOptions,
    size: "lg",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Select",
    options: sampleOptions,
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: "Full Width Select",
    options: sampleOptions,
    fullWidth: true,
  },
};

export const WithPreselectedValue: Story = {
  args: {
    label: "Selected Country",
    options: sampleOptions,
    defaultValue: "malaysia",
  },
};

export const WithDisabledOption: Story = {
  args: {
    label: "Choose a country",
    options: [
      ...sampleOptions,
      { label: "Brunei (Unavailable)", value: "brunei", disabled: true },
    ],
  },
};
