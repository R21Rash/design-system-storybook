import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { CommonCard } from "./CommonCard";
import { Button } from "../Button";

const meta: Meta<typeof CommonCard> = {
  title: "Components/Molecules/CommonCard",
  component: CommonCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "elevated", "ghost"],
    },
    padding: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    headerActions: { control: false },
    footer: { control: false },
    children: { control: false },
    className: { control: false },
    headerClassName: { control: false },
    bodyClassName: { control: false },
    footerClassName: { control: false },
  },
  args: {
    title: "Billing summary",
    description: "Review the latest charges and upcoming invoices.",
    variant: "outlined",
    padding: "md",
  },
};

export default meta;

type Story = StoryObj<typeof CommonCard>;

export const Playground: Story = {
  render: (args) => (
    <div style={{ width: 420 }}>
      <CommonCard
        {...args}
        headerActions={
          <Button variant="secondary" size="sm">
            Manage
          </Button>
        }
        footer={
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Next billing date: Aug 12</span>
            <Button variant="primary" size="sm">
              Pay now
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>Pro plan · 12 seats</p>
          <p>Usage this month: 8.4k events</p>
          <p>Estimated total: $240.00</p>
        </div>
      </CommonCard>
    </div>
  ),
};

export const Elevated: Story = {
  args: { variant: "elevated" },
  render: (args) => (
    <div style={{ width: 420 }}>
      <CommonCard {...args}>
        <p className="text-sm text-muted-foreground">
          This card uses the elevated variant for emphasis.
        </p>
      </CommonCard>
    </div>
  ),
};

export const Ghost: Story = {
  args: { variant: "ghost" },
  render: (args) => (
    <div style={{ width: 420 }}>
      <CommonCard {...args}>
        <p className="text-sm text-muted-foreground">
          Ghost cards are great when you need lightweight framing.
        </p>
      </CommonCard>
    </div>
  ),
};

