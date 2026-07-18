import {
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import AnimatedSection from "./AnimatedSection";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Reliable Assistance",
    description:
      "Professional support focused on helping you understand and complete your documentation requirements.",
  },
  {
    icon: CheckCircle2,
    title: "Process Knowledge",
    description:
      "Experience handling various types of documentation and property-related paperwork.",
  },
  {
    icon: MessageCircle,
    title: "Easy Communication",
    description:
      "Get in touch easily through phone, WhatsApp, or email whenever you need assistance.",
  },
  {
    icon: Clock,
    title: "Time Conscious",
    description:
      "A structured approach focused on helping you complete documentation processes efficiently.",
  },
];

const WhyChooseMe = () => {
  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Professional Assistance You Can Depend On
            </h2>

          </div>
        </AnimatedSection>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <AnimatedSection
                key={reason.title}
                delay={index * 0.1}
              >
                <div className="h-full rounded-2xl bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-gray-900">
                    {reason.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {reason.description}
                  </p>

                </div>
              </AnimatedSection>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseMe;