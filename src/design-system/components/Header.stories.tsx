import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Header } from "./Header";
import { Button } from "./Button";

const meta: Meta<typeof Header> = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "subtle", "transparent"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    sticky: { control: "boolean" },
    logo: { control: false },
    navigation: { control: false },
    navigationAriaLabel: { control: "text" },
    actions: { control: false },
    className: { control: false },
    containerClassName: { control: false },
  },
  args: {
    title: "Workspace",
    subtitle: "Design System",
    variant: "default",
    size: "md",
    sticky: false,
    navigationAriaLabel: "Primary navigation",
    logo: (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-semibold text-white">
        DS
      </div>
    ),
    navigation: (
      <>
        <a className="hover:text-[var(--color-text)]" href="#">
          Overview
        </a>
        <a className="hover:text-[var(--color-text)]" href="#">
          Projects
        </a>
        <a className="hover:text-[var(--color-text)]" href="#">
          Team
        </a>
      </>
    ),
    actions: (
      <>
        <Button size="sm" variant="secondary">
          Invite
        </Button>
        <Button size="sm" variant="primary">
          Upgrade
        </Button>
      </>
    ),
  },
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Playground: Story = {};

export const Subtle: Story = {
  args: { variant: "subtle" },
};

export const Transparent: Story = {
  args: { variant: "transparent" },
};

export const Small: Story = {
  args: { size: "sm" },
};

export const Large: Story = {
  args: { size: "lg" },
};

