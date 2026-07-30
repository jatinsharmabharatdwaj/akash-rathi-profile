import { CheckCircle2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const expertise = [
  "Land Demarcation",
  "Land Partition",
  "Land NOC",
  "Property Due Diligence",
  "Court Documentation",
  "Property Documentation",
];

const Expertise = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <AnimatedSection>
          <div className="text-center">
            <p className="text-blue-700 font-semibold uppercase">
              Expertise
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Areas of Expertise
            </h2>
          </div>
        </AnimatedSection>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {expertise.map((item, index) => (
            <AnimatedSection
              key={item}
              delay={index * 0.08}
            >
              <div className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm transition hover:shadow-xl">

                <CheckCircle2
                  className="text-green-600"
                  size={24}
                />

                <span className="font-semibold">
                  {item}
                </span>

              </div>
            </AnimatedSection>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Expertise;