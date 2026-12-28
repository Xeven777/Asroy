"use client";

import dynamic from "next/dynamic";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  Handshake,
  HeartPulse,
  MessageCircle,
  Sprout,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";

const ServiceInquiryDialog = dynamic(
  () => import("@/components/ServiceInquiryDialog"),
  { ssr: false }
);

const WHATSAPP_LINK =
  "https://wa.me/919732643449?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Asroy%20Welfare%20Trust%27s%20consultancy%20services.";

const services = [
  {
    icon: FileCheck2,
    title: "NGO Registration & Compliance",
    summary:
      "Registration, 12A, 80G, CSR registration, NGO Darpan, FCRA guidance and statutory documentation.",
    points: ["Society, Trust, Section 8", "PAN, TAN, NGO Darpan", "Audit and annual returns"],
  },
  {
    icon: ClipboardList,
    title: "Proposal Development & Fundraising",
    summary:
      "Concept notes, DPRs, LogFrames, theory of change models and donor-ready funding applications.",
    points: ["CSR and donor proposals", "M&E frameworks", "SDG-aligned project design"],
  },
  {
    icon: Building2,
    title: "Strategic Planning",
    summary:
      "Institutional development support for NGOs moving from informal work to managed organizations.",
    points: ["Vision and mission planning", "Policies and SOPs", "Governance systems"],
  },
  {
    icon: BarChart3,
    title: "Research & Impact Assessment",
    summary:
      "Baseline surveys, need assessments, social audits, impact evaluation and documentation.",
    points: ["Qualitative and quantitative studies", "Data analysis", "Report writing"],
  },
  {
    icon: Handshake,
    title: "CSR Consulting",
    summary:
      "CSR strategy, NGO due diligence, partnership development, monitoring and impact reporting.",
    points: ["CSR planning", "ESG alignment", "Impact measurement"],
  },
  {
    icon: GraduationCap,
    title: "Training & Capacity Building",
    summary:
      "Practical workshops for NGO professionals, community leaders, youth groups and development teams.",
    points: ["Project management", "Proposal writing", "Leadership and communication"],
  },
  {
    icon: HeartPulse,
    title: "Public Health Consultancy",
    summary:
      "Community-based public health, WASH, nutrition, adolescent health and wellness interventions.",
    points: ["Health program design", "Community mobilization", "Rights-based approach"],
  },
  {
    icon: Sprout,
    title: "Livelihood & Social Enterprise",
    summary:
      "Skill development, SHG strengthening, FPO support, value chains and rural enterprise models.",
    points: ["Women economic empowerment", "Market linkage", "Enterprise development"],
  },
];

const serviceTitles = services.map((service) => service.title);

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-trust-blue-pale/45 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Our Services"
          title="Professional support for social impact work"
          subtitle="We help NGOs, CSR teams, donor agencies, academic institutions and social entrepreneurs build compliant, fundable and measurable development programs."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group flex h-full flex-col rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-trust-navy/10 hover:ring-trust-green/25"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-trust-green-pale text-trust-green transition group-hover:bg-trust-green group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-trust-blue-pale px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-trust-navy">
                    Service
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold leading-tight text-trust-navy">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {service.summary}
                </p>

                <div className="mt-5 space-y-2">
                  {service.points.map((point) => (
                    <div key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-trust-green" />
                      <span className="text-sm font-semibold leading-relaxed text-trust-navy">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <ServiceInquiryDialog
                    initialService={service.title}
                    serviceTitles={serviceTitles}
                    trigger={
                      <Button variant="outline" size="sm" className="w-full">
                        Get this service
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    }
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl bg-trust-navy p-5 text-white shadow-xl shadow-trust-navy/15 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-trust-green-light">
                How to get a service
              </p>
              <p className="mt-2 text-lg font-extrabold text-white">
                Choose a service, send your details, then our team will guide
                you on documents, scope, timeline and next steps.
              </p>
            </div>
            <Button asChild variant="secondary" size="lg">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 fill-white stroke-0" />
                WhatsApp us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
