import React from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";

export type CommonSheetProps = {
  title: string;
  description?: string;
  trigger?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showCloseButton?: boolean;
  contentClassName?: string;
  bodyClassName?: string;
};

export const CommonSheet = ({
  title,
  description,
  trigger,
  footer,
  children,
  side = "right",
  open,
  onOpenChange,
  showCloseButton = true,
  contentClassName,
  bodyClassName,
}: CommonSheetProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    {trigger ? <SheetTrigger asChild>{trigger}</SheetTrigger> : null}
    <SheetContent
      side={side}
      showCloseButton={showCloseButton}
      className={contentClassName}
    >
      <SheetHeader>
        <SheetTitle>{title}</SheetTitle>
        {description ? <SheetDescription>{description}</SheetDescription> : null}
      </SheetHeader>

      {children ? (
        <div className={["px-4", bodyClassName ?? ""].filter(Boolean).join(" ")}>
          {children}
        </div>
      ) : null}

      {footer ? <SheetFooter>{footer}</SheetFooter> : null}
    </SheetContent>
  </Sheet>
);

