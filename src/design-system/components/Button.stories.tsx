import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Button } from "./Button";

//  lucide-react icons
import { Search, ArrowRight, Save, Check } from "lucide-react";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "danger"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    type: {
      control: "select",
      options: ["button", "submit", "reset"],
    },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    fullWidth: { control: "boolean" },
    ariaLabel: { control: "text" },
    onClick: { action: "clicked" },

    leftIcon: { control: false },
    rightIcon: { control: false },
  },
  args: {
    children: "Button",
    variant: "primary",
    size: "md",
    type: "button",
    disabled: false,
    loading: false,
    fullWidth: false,
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

/* -------------------------
   Variants
-------------------------- */
export const Primary: Story = {
  args: { variant: "primary", children: "Primary" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Secondary" },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Ghost" },
};

export const Danger: Story = {
  args: { variant: "danger", children: "Delete" },
};

/* -------------------------
   Sizes
-------------------------- */
export const SizeSmall: Story = {
  args: { size: "sm", children: "Small" },
};

export const SizeMedium: Story = {
  args: { size: "md", children: "Medium" },
};

export const SizeLarge: Story = {
  args: { size: "lg", children: "Large" },
};

/* -------------------------
   States
-------------------------- */
export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
};

export const Loading: Story = {
  args: { loading: true, children: "Loading..." },
};

/* -------------------------
   Full width
-------------------------- */
export const FullWidth: Story = {
  parameters: { layout: "padded" },
  args: { fullWidth: true, children: "Full width button" },
};

/* -------------------------
   Icons (lucide-react)
-------------------------- */
export const WithLeftIcon: Story = {
  args: {
    children: "Search",
    leftIcon: <Search size={16} aria-hidden />,
  },
};

export const WithRightIcon: Story = {
  args: {
    children: "Continue",
    rightIcon: <ArrowRight size={16} aria-hidden />,
  },
};

export const WithBothIcons: Story = {
  args: {
    children: "Save",
    leftIcon: <Save size={16} aria-hidden />,
    rightIcon: <Check size={16} aria-hidden />,
  },
};

/* -------------------------
   Icon-only (accessibility)
   IMPORTANT: ariaLabel is required.
-------------------------- */
export const IconOnly: Story = {
  args: {
    children: null,
    leftIcon: <Search size={16} aria-hidden />,
    ariaLabel: "Search",
    variant: "ghost",
  },
};

/* -------------------------
   Matrix view (optional)
-------------------------- */
export const Matrix: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button {...args} variant="primary">
          Primary
        </Button>
        <Button {...args} variant="secondary">
          Secondary
        </Button>
        <Button {...args} variant="ghost">
          Ghost
        </Button>
        <Button {...args} variant="danger">
          Danger
        </Button>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button {...args} size="sm">
          Small
        </Button>
        <Button {...args} size="md">
          Medium
        </Button>
        <Button {...args} size="lg">
          Large
        </Button>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button {...args} disabled>
          Disabled
        </Button>
        <Button {...args} loading>
          Loading
        </Button>
        <Button {...args} leftIcon={<Search size={16} aria-hidden />}>
          Left Icon
        </Button>
        <Button {...args} rightIcon={<ArrowRight size={16} aria-hidden />}>
          Right Icon
        </Button>
      </div>
    </div>
  ),
};
