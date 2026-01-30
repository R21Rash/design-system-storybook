import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { CommonSheet } from "./CommonSheet";
import { Button } from "./Button";

const meta: Meta<typeof CommonSheet> = {
  title: "Components/CommonSheet",
  component: CommonSheet,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    side: {
      control: "select",
      options: ["right", "left", "top", "bottom"],
    },
    trigger: { control: false },
    footer: { control: false },
    children: { control: false },
    contentClassName: { control: false },
    bodyClassName: { control: false },
  },
  args: {
    title: "Edit profile",
    description: "Update your personal details and profile preferences.",
    side: "right",
  },
};

export default meta;

type Story = StoryObj<typeof CommonSheet>;

const InputField = ({
  label,
  id,
  type = "text",
  defaultValue,
}: {
  label: string;
  id: string;
  type?: string;
  defaultValue?: string;
}) => (
  <div className="grid gap-1.5">
    <label htmlFor={id} className="text-sm font-medium text-foreground">
      {label}
    </label>
    <input
      id={id}
      type={type}
      defaultValue={defaultValue}
      className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    />
  </div>
);

export const EditProfile: Story = {
  render: (args) => (
    <CommonSheet
      {...args}
      trigger={<Button variant="primary" size="md">Edit profile</Button>}
      footer={
        <>
          <Button variant="secondary" size="md">
            Cancel
          </Button>
          <Button variant="primary" size="md">
            Save changes
          </Button>
        </>
      }
      bodyClassName="space-y-4"
    >
      <InputField
        label="Full name"
        id="profile-name"
        defaultValue="Avery Johnson"
      />
      <InputField
        label="Email"
        id="profile-email"
        type="email"
        defaultValue="avery@example.com"
      />
      <InputField
        label="Role"
        id="profile-role"
        defaultValue="Product designer"
      />
      <div className="grid gap-1.5">
        <label htmlFor="profile-bio" className="text-sm font-medium text-foreground">
          Bio
        </label>
        <textarea
          id="profile-bio"
          defaultValue="Designing thoughtful experiences for the team."
          rows={4}
          className="resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      </div>
    </CommonSheet>
  ),
};

