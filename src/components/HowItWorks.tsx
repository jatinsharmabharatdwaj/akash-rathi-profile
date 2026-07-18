import { ArrowRight } from "lucide-react";
import { siteData } from "../data/siteData";
import AnimatedSection from "./AnimatedSection";

const HowItWorks = () => {
  return (
    <section
      id="process"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Simple Process
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              How It Works
            </h2>

            <p className="mt-5 text-lg text-gray-600">
              Getting assistance with your documentation requirements is
              simple and straightforward.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {siteData.process.map((step, index) => (
            <AnimatedSection
              key={step.number}
              delay={index * 0.1}
            >
              <div className="relative h-full rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                <span className="text-5xl font-bold text-blue-100">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>

                {index < siteData.process.length - 1 && (
                  <ArrowRight
                    className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-blue-700 lg:block"
                    size={24}
                  />
                )}

              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;