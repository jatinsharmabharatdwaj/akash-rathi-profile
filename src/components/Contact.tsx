import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteData } from "../data/siteData";
import AnimatedSection from "./AnimatedSection";

const Contact = () => {
  const whatsappMessage = encodeURIComponent(
    "Hello Akash, I would like to discuss a documentation service with you."
  );

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <AnimatedSection>
          <div className="overflow-hidden rounded-3xl bg-blue-700 px-6 py-12 text-white sm:px-10 lg:px-16 lg:py-16">

            <div className="grid items-center gap-12 lg:grid-cols-2">

              {/* Left Content */}
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                  Get In Touch
                </p>

                <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
                  Need Help With Your Documentation?
                </h2>

                <p className="mt-5 max-w-lg leading-7 text-blue-100">
                  Contact Akash Rathi to discuss your documentation,
                  property paperwork, registration, or other related
                  requirements.
                </p>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-4">

                  {/* Call */}
                  <a
                    href={`tel:${siteData.contact.phoneLink}`}
                    className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-blue-700 transition duration-300 hover:-translate-y-1 hover:bg-gray-100"
                  >
                    <Phone size={20} />
                    Call Now
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${siteData.contact.whatsapp}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-green-700"
                  >
                    <MessageCircle size={20} />
                    WhatsApp
                  </a>

                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">

                {/* Phone */}
                <a
                  href={`tel:${siteData.contact.phoneLink}`}
                  className="group flex items-center gap-4 rounded-xl bg-white/10 p-5 transition duration-300 hover:translate-x-1 hover:bg-white/20"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                    <Phone size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">
                      Phone
                    </p>

                    <p className="font-semibold">
                      {siteData.contact.phone}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteData.contact.email}`}
                  className="group flex items-center gap-4 rounded-xl bg-white/10 p-5 transition duration-300 hover:translate-x-1 hover:bg-white/20"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                    <Mail size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">
                      Email
                    </p>

                    <p className="break-all font-semibold">
                      {siteData.contact.email}
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">
                      Office Location
                    </p>

                    <p className="font-semibold">
                      {siteData.contact.address}
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                    <Clock size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">
                      Working Hours
                    </p>

                    <p className="font-semibold">
                      {siteData.contact.workingHours}
                    </p>

                    <p className="text-sm text-blue-100">
                      {siteData.contact.workingTime}
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </AnimatedSection>

      </div>
    </section>
  );
};

export default Contact;