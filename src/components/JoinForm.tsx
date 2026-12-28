"use client";

import { useForm, ValidationError } from "@formspree/react";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const fieldClass =
  "h-11 rounded-xl border-gray-200 bg-white focus-visible:ring-trust-green focus-visible:ring-2 focus-visible:border-trust-green";

const labelClass = "text-xs font-semibold text-trust-navy uppercase tracking-wide";

function SuccessState({
  title,
  message,
  onClose,
}: {
  title: string;
  message: string;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center py-8 px-2">
      <div className="relative mb-5">
        <div className="absolute inset-0 rounded-full bg-trust-green/20 blur-2xl" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-trust-green to-trust-green-light shadow-lg shadow-trust-green/40">
          <CheckCircle2 className="h-8 w-8 text-white" />
        </div>
      </div>
      <h3 className="text-2xl font-extrabold text-trust-navy">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-600">
        {message}
      </p>
      <Button onClick={onClose} className="mt-6" size="sm">
        Close
      </Button>
    </div>
  );
}

export default function JoinForm({ onDone }: { onDone?: () => void }) {
  const [state, handleSubmit] = useForm("mvzyqzzj");

  if (state.succeeded) {
    return (
      <SuccessState
        title="Welcome to the Asroy family!"
        message="Thanks for stepping forward. A volunteer coordinator will be in touch with you very soon."
        onClose={() => onDone?.()}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="join-name" className={labelClass}>
            Full name
          </Label>
          <Input
            id="join-name"
            name="name"
            required
            placeholder="Your name"
            className={`${fieldClass} mt-2`}
          />
        </div>
        <div>
          <Label htmlFor="join-phone" className={labelClass}>
            Phone
          </Label>
          <Input
            id="join-phone"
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
          <Label htmlFor="join-email" className={labelClass}>
            Email
          </Label>
          <Input
            id="join-email"
            type="email"
            name="email"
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
          <Label htmlFor="join-city" className={labelClass}>
            City
          </Label>
          <Input
            id="join-city"
            name="city"
            placeholder="Where are you based?"
            className={`${fieldClass} mt-2`}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="join-interest" className={labelClass}>
          How would you like to help?
        </Label>
        <Input
          id="join-interest"
          name="interest"
          placeholder="e.g. Teaching, Healthcare, Events, Fundraising..."
          className={`${fieldClass} mt-2`}
        />
      </div>

      <div>
        <Label htmlFor="join-message" className={labelClass}>
          Tell us about yourself
        </Label>
        <Textarea
          id="join-message"
          name="message"
          rows={3}
          placeholder="Skills, experience, availability..."
          className="mt-2 rounded-xl border-gray-200 bg-white focus-visible:ring-trust-green focus-visible:ring-2 focus-visible:border-trust-green"
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
          className="mt-1 text-xs text-red-500"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={state.submitting}
        className="mt-2 w-full"
      >
        {state.submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit application
          </>
        )}
      </Button>
    </form>
  );
}
