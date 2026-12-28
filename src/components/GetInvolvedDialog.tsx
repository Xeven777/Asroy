"use client";

import { useState } from "react";
import { Heart, HandHeart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DonateDetails from "@/components/DonateDetails";
import JoinForm from "@/components/JoinForm";

type Tab = "donate" | "join";

interface GetInvolvedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: Tab;
}

export default function GetInvolvedDialog({
  open,
  onOpenChange,
  defaultTab = "donate",
}: GetInvolvedDialogProps) {
  const [tab, setTab] = useState<Tab>(defaultTab);

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (o) setTab(defaultTab);
      }}
    >
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden rounded-3xl border-0 shadow-2xl shadow-trust-navy/20 max-h-[90vh] overflow-y-auto">
        {/* Decorative header */}
        <div className="relative bg-linear-to-br from-trust-navy via-trust-navy to-trust-navy-dark px-6 pt-7 pb-16 text-white">
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div className="absolute -top-12 -left-10 w-48 h-48 bg-trust-green/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-trust-green-light/20 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15 backdrop-blur-sm">
              <HandHeart className="h-3.5 w-3.5 text-trust-green-light" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-trust-green-light">
                Get Involved
              </span>
            </div>
            <DialogHeader className="mt-3 text-left">
              <DialogTitle className="text-2xl font-extrabold leading-tight text-white">
                Stand with us in changing lives
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-white/70">
                Donate to support our mission, or volunteer your time and
                skills — every action matters.
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        {/* Content */}
        <div className="relative -mt-10 px-5 pb-6 sm:px-7">
          <Tabs
            value={tab}
            onValueChange={(v) => setTab(v as Tab)}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 h-12 rounded-2xl bg-white p-1 shadow-lg shadow-trust-navy/10 ring-1 ring-gray-100">
              <TabsTrigger
                value="donate"
                className="rounded-xl h-full data-[state=active]:bg-trust-green data-[state=active]:text-white data-[state=active]:shadow-md text-trust-navy font-semibold gap-2"
              >
                <Heart className="h-4 w-4" />
                Donate
              </TabsTrigger>
              <TabsTrigger
                value="join"
                className="rounded-xl h-full data-[state=active]:bg-trust-navy data-[state=active]:text-white data-[state=active]:shadow-md text-trust-navy font-semibold gap-2"
              >
                <HandHeart className="h-4 w-4" />
                Join Us
              </TabsTrigger>
            </TabsList>

            <TabsContent value="donate" className="mt-5">
              <DonateDetails />
            </TabsContent>
            <TabsContent value="join" className="mt-5">
              <JoinForm onDone={() => onOpenChange(false)} />
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
