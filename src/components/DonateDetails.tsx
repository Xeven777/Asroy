"use client";

import { useState } from "react";
import {
  Building2,
  Copy,
  Check,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const bankDetails: { label: string; value: string; copyable?: boolean }[] = [
  { label: "Account Holder", value: "Asroy Welfare Trust" },
  { label: "Account Number", value: "08170110213490", copyable: true },
  { label: "Bank", value: "UCO Bank" },
  { label: "Branch", value: "Berhampore-Salt Lake" },
  { label: "IFSC Code", value: "UCBA0000817", copyable: true },
  { label: "MICR Code", value: "742028002" },
];

const WHATSAPP_LINK =
  "https://wa.me/919732643449?text=Hi%2C%20I%27d%20like%20to%20donate%20to%20Asroy%20Welfare%20Trust.%20Please%20share%20the%20details.";

export default function DonateDetails() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800">
        <ShieldAlert className="h-5 w-5 shrink-0" />
        <p className="text-sm leading-relaxed">
          <span className="font-bold">Please note:</span> Our Trust has no
          authorised collection agent to collect donations on behalf of the
          Trust. Furthermore, our Trust never accepts cash as donation.
          Always donate, if interested, through bank account.
        </p>
      </div>

      <div className="rounded-2xl border border-trust-green/15 bg-linear-to-br from-trust-green-pale/60 to-white p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-trust-green/15 text-trust-green">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-trust-green">
              Bank Transfer / NEFT
            </p>
            <p className="text-sm font-bold text-trust-navy leading-tight">
              UCO Bank · Berhampore-Salt Lake
            </p>
          </div>
        </div>

        <div className="mt-4 divide-y divide-trust-green/10 rounded-xl bg-white ring-1 ring-trust-green/10 overflow-hidden">
          {bankDetails.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  {row.label}
                </p>
                <p className="text-sm font-semibold text-trust-navy truncate">
                  {row.value}
                </p>
              </div>
              {row.copyable && (
                <button
                  type="button"
                  onClick={() => copy(row.value)}
                  className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-trust-green-pale px-2.5 py-1.5 text-[11px] font-semibold text-trust-green hover:bg-trust-green/15 transition active:scale-95"
                  aria-label={`Copy ${row.label}`}
                >
                  {copied === row.value ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>
          ))}
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-gray-500">
          Branch: 5-5/1, B Gupta Road, PO-Khagrag, Dist-Murshidabad, Berhampur
          742103
        </p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 shadow-sm">
        <p className="text-sm font-semibold text-trust-navy">
          Need help with the transfer or want an 80G receipt?
        </p>
        <p className="mt-1 text-xs leading-relaxed text-gray-600">
          Reach out on WhatsApp — we&apos;ll guide you through the donation and
          send you a confirmation.
        </p>
        <Button
          asChild
          variant="secondary"
          className="mt-4 md:w-full text-sm md:text-base"
        >
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-3 md:size-4 fill-white stroke-0" />
            Contact us on WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
