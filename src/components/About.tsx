import {
  BadgeCheck,
  BriefcaseBusiness,
  FileCheck2,
  Handshake,
} from "lucide-react";

import { siteData } from "../data/siteData";
import AnimatedSection from "./AnimatedSection";

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <AnimatedSection>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                About Me
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                Professional Assistance You Can Rely On
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                {siteData.personal.about}
              </p>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-3 gap-4">

                <div className="rounded-xl bg-blue-50 p-4 text-center">
                  <p className="text-2xl font-bold text-blue-700">
                    {siteData.personal.experience}
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Experience
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-4 text-center">
                  <p className="text-2xl font-bold text-blue-700">
                    {siteData.personal.clients}
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Clients Assisted
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-4 text-center">
                  <p className="text-2xl font-bold text-blue-700">
                    {siteData.personal.servicesCompleted}
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Services Completed
                  </p>
                </div>

              </div>

              {/* CTA */}
              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg"
                >
                  <Handshake size={20} />

                  Get in Touch
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Cards */}
          <div className="grid gap-5 sm:grid-cols-2">

            {/* Experience */}
            <AnimatedSection delay={0.1}>
              <div className="group h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition duration-300 group-hover:bg-blue-700 group-hover:text-white">
                  <BriefcaseBusiness size={26} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  Experienced
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Experience handling various documentation and
                  property-related processes.
                </p>

              </div>
            </AnimatedSection>

            {/* Documentation */}
            <AnimatedSection delay={0.2}>
              <div className="group h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition duration-300 group-hover:bg-blue-700 group-hover:text-white">
                  <FileCheck2 size={26} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  Documentation Support
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Assistance with documentation, paperwork, and other
                  administrative requirements.
                </p>

              </div>
            </AnimatedSection>

            {/* Reliable */}
            <AnimatedSection delay={0.3}>
              <div className="group h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition duration-300 group-hover:bg-blue-700 group-hover:text-white">
                  <BadgeCheck size={26} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  Reliable Assistance
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Clear communication and professional assistance throughout
                  the documentation process.
                </p>

              </div>
            </AnimatedSection>

            {/* Client Focused */}
            <AnimatedSection delay={0.4}>
              <div className="group h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition duration-300 group-hover:bg-blue-700 group-hover:text-white">
                  <Handshake size={26} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  Client Focused
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Helping clients understand their requirements and navigate
                  documentation processes more conveniently.
                </p>

              </div>
            </AnimatedSection>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;