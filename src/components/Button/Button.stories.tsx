
import type { Meta, StoryObj } from "@storybook/react-vite";
<<<<<<< HEAD
import { Button } from "./Button";
=======

import { Button } from "./Button";
import { themeClass } from "../../styles/theme.css";
>>>>>>> origin/main

const meta = {
  title: "Components/Button",
  component: Button,
<<<<<<< HEAD
  tags: ["autodocs"],
=======

  decorators: [
    (Story) => (
      <div
        className={themeClass}
        style={{ padding: "24px" }}
      >
        <Story />
      </div>
    ),
  ],
>>>>>>> origin/main

  parameters: {
    docs: {
      description: {
        component:
<<<<<<< HEAD
          "A reusable button component with multiple visual variants, sizes and flexible layout options.",
=======
          "A reusable button component with Radix Slot support, multiple variants and sizes.",
>>>>>>> origin/main
      },
    },
  },

<<<<<<< HEAD
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "outline",
        "destructive",
        "ghost",
      ],
    },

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
  },
=======
  tags: ["autodocs"],
>>>>>>> origin/main
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

<<<<<<< HEAD
export const Default: Story = {
  args: {
    children: "Click Me",
    variant: "primary",
    size: "md",
  },
};

=======
>>>>>>> origin/main
export const Primary: Story = {
  args: {
    children: "Primary Button",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    children: "Secondary Button",
    variant: "secondary",
  },
};

export const Outline: Story = {
  args: {
    children: "Outline Button",
    variant: "outline",
  },
};

export const Destructive: Story = {
  args: {
    children: "Delete",
    variant: "destructive",
  },
};

export const Ghost: Story = {
  args: {
    children: "Ghost Button",
    variant: "ghost",
  },
};

export const Small: Story = {
  args: {
    children: "Small Button",
    size: "sm",
  },
};

export const Medium: Story = {
  args: {
    children: "Medium Button",
    size: "md",
  },
};

export const Large: Story = {
  args: {
    children: "Large Button",
    size: "lg",
  },
};

export const FullWidth: Story = {
  args: {
    children: "Full Width Button",
    fullWidth: true,
  },
};

export const Disabled: Story = {
  args: {
    children: "Disabled Button",
    disabled: true,
  },
};

export const AsLink: Story = {
  args: {
    asChild: true,
<<<<<<< HEAD
    children: <a href="https://example.com">Visit Website</a>,
=======
    children: <a href="/dashboard">Go to Dashboard</a>,
    size: "sm"
>>>>>>> origin/main
  },
};
