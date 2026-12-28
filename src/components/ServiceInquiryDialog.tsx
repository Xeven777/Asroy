"use client";

import { useState, type ReactNode } from "react";
import { useForm, ValidationError } from "@formspree/react";
import {
  CheckCircle2,
  ClipboardList,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const WHATSAPP_LINK =
  "https://wa.me/919732643449?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Asroy%20Welfare%20Trust%27s%20consultancy%20services.";

const fieldClass =
  "h-11 rounded-xl border-gray-200 bg-white focus-visible:ring-trust-green focus-visible:ring-2 focus-visible:border-trust-green";

const labelClass = "text-xs font-semibold text-trust-navy uppercase tracking-wide";

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center px-2 py-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-trust-green-pale text-trust-green ring-8 ring-trust-green-pale/50">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <h3 className="mt-5 text-2xl font-extrabold text-trust-navy">
        Request received
      </h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-600">
        Thank you for sharing the details. Our team will review your requirement
        and contact you with the next steps.
      </p>
      <Button onClick={onClose} className="mt-6" size="sm">
        Close
      </Button>
    </div>
  );
}

export default function ServiceInquiryDialog({
  trigger,
  initialService,
  serviceTitles,
}: {
  trigger: ReactNode;
  initialService: string;
  serviceTitles: string[];
}) {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(initialService);
  const [state, handleSubmit] = useForm("mvzyqzzj");

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) setSelectedService(initialService);
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl border-0 p-0 shadow-2xl shadow-trust-navy/20 sm:max-w-2xl">
        <div className="bg-trust-navy px-5 pb-8 pt-7 text-white sm:px-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
            <ClipboardList className="h-3.5 w-3.5 text-trust-green-light" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-trust-green-light">
              Service Request
            </span>
          </div>
          <DialogHeader className="mt-3 text-left">
            <DialogTitle className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Tell us what support you need
            </DialogTitle>
            <DialogDescription className="max-w-xl text-sm leading-relaxed text-white/70">
              Share your organization details and the service you are looking
              for. We will respond with a clear way forward.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-5 pb-6 pt-5 sm:px-7">
          {state.succeeded ? (
            <SuccessState onClose={() => setOpen(false)} />
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="hidden"
                name="service"
                value={selectedService}
                readOnly
              />

              <div>
                <Label className={labelClass}>Service needed</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {serviceTitles.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`rounded-full border px-3 py-2 text-left text-xs font-semibold transition ${
                        selectedService === service
                          ? "border-trust-green bg-trust-green text-white shadow-md shadow-trust-green/20"
                          : "border-gray-200 bg-white text-trust-navy hover:border-trust-green/40 hover:bg-trust-green-pale/50"
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="service-name" className={labelClass}>
                    Full name
                  </Label>
                  <Input
                    id="service-name"
                    name="name"
                    required
                    placeholder="Your name"
                    className={`${fieldClass} mt-2`}
                  />
                </div>
                <div>
                  <Label htmlFor="service-phone" className={labelClass}>
                    Phone
                  </Label>
                  <Input
                    id="service-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 ..."
                    className={`${fieldClass} mt-2`}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="service-email" className={labelClass}>
                    Email
                  </Label>
                  <Input
                    id="service-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={`${fieldClass} mt-2`}
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="mt-1 text-xs text-red-500"
                  />
                </div>
                <div>
                  <Label htmlFor="service-organization" className={labelClass}>
                    Organization
                  </Label>
                  <Input
                    id="service-organization"
                    name="organization"
                    placeholder="NGO, CSR, institution..."
                    className={`${fieldClass} mt-2`}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="service-location" className={labelClass}>
                    Location
                  </Label>
                  <Input
                    id="service-location"
                    name="location"
                    placeholder="City / district"
                    className={`${fieldClass} mt-2`}
                  />
                </div>
                <div>
                  <Label htmlFor="service-timeline" className={labelClass}>
                    Expected timeline
                  </Label>
                  <Input
                    id="service-timeline"
                    name="timeline"
                    placeholder="Urgent, this month, planning stage..."
                    className={`${fieldClass} mt-2`}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="service-message" className={labelClass}>
                  Requirement details
                </Label>
                <Textarea
                  id="service-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Briefly describe what you need, current status, deadlines and any documents already available."
                  className="mt-2 rounded-xl border-gray-200 bg-white focus-visible:border-trust-green focus-visible:ring-2 focus-visible:border-trust-green"
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="mt-1 text-xs text-red-500"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Button
                  type="submit"
                  size="lg"
                  disabled={state.submitting}
                  className="w-full sm:flex-1"
                >
                  {state.submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send request
                    </>
                  )}
                </Button>
                <Button
                  asChild
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:flex-1"
                >
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4 fill-white stroke-0" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
