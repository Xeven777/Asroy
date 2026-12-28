import { ShieldAlert } from "lucide-react";

const NOTICE =
  "Our Trust has no authorised collection agent to collect donations on behalf of the Trust. Furthermore, our Trust never accepts cash as donation. Always donate, if interested, through bank account.";

export default function NoticeMarquee() {
  return (
    <section aria-label={`Important notice: ${NOTICE}`} className="bg-red-700 text-white">
      <p className="sr-only">{NOTICE}</p>
      <div aria-hidden="true" className="overflow-hidden py-2">
        <div className="notice-marquee-track flex w-max items-center gap-8 pr-8">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-8">
              {[0, 1].map((rep) => (
                <span
                  key={rep}
                  className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold sm:text-sm"
                >
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  {NOTICE}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
