import {
  Building2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  HelpCircle,
  House,
} from "lucide-react";

import { siteData } from "../data/siteData";
import AnimatedSection from "./AnimatedSection";

// Map icon names from siteData to actual Lucide icons
const iconMap: Record<string, React.ElementType> = {
  file: FileText,
  building: Building2,
  clipboard: ClipboardCheck,
  document: FileCheck2,
  home: House,
  help: HelpCircle,
};

const Services = () => {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-gray-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Our Services
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              How We Can Assist You
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Professional assistance with documentation, property paperwork,
              registrations, and other related requirements.
            </p>
          </div>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {siteData.services.map((service, index) => {
            const Icon = iconMap[service.icon] || FileText;

            return (
              <AnimatedSection
                key={service.title}
                delay={index * 0.08}
              >
                <div className="group h-full rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl">

                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition duration-300 group-hover:bg-blue-700 group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  {/* Service Title */}
                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 leading-7 text-gray-600">
                    {service.description}
                  </p>

                  {/* Contact Link */}
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center font-semibold text-blue-700 transition duration-300 group-hover:translate-x-1"
                  >
                    Get Assistance →
                  </a>

                </div>
              </AnimatedSection>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Services;