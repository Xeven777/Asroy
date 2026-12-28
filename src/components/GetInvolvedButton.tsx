"use client";

import { useState, type ComponentProps } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";

const GetInvolvedDialog = dynamic(
  () => import("@/components/GetInvolvedDialog"),
  { ssr: false }
);

export default function GetInvolvedButton({
  defaultTab = "donate",
  children,
  ...buttonProps
}: { defaultTab?: "donate" | "join" } & ComponentProps<typeof Button>) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  return (
    <>
      <Button
        {...buttonProps}
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
      >
        {children}
      </Button>
      {mounted && (
        <GetInvolvedDialog
          open={open}
          onOpenChange={setOpen}
          defaultTab={defaultTab}
        />
      )}
    </>
  );
}
