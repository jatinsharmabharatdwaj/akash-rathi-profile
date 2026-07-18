import {
  ArrowRight,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { siteData } from "../data/siteData";

const Hero = () => {
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to know more about your documentation services."
  );

  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-gradient-to-br from-blue-50 via-white to-gray-50 pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8">
        
        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            <ShieldCheck size={18} />

            {siteData.personal.experience}
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {siteData.personal.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            {siteData.personal.description}
          </p>

          {/* Contact Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            
            <a
              href={`tel:${siteData.contact.phoneLink}`}
              className="flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              <Phone size={20} />
              Call Now
            </a>

            <a
              href={`https://wa.me/${siteData.contact.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>

            <a
              href={`mailto:${siteData.contact.email}`}
              className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:border-blue-700 hover:text-blue-700"
            >
              <Mail size={20} />
              Email
            </a>
          </div>

          {/* Additional Info */}
          <div className="mt-10 flex items-center gap-3 text-gray-600">
            <ArrowRight className="text-blue-700" size={20} />

            <p>
              Contact us today to discuss your documentation requirements.
            </p>
          </div>
        </div>

        {/* Right Profile Area */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative flex h-[450px] w-full max-w-md items-center justify-center overflow-hidden rounded-3xl bg-blue-100">
            
            {/* Temporary Profile Placeholder */}
            <div className="text-center">
              <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-blue-700 text-5xl font-bold text-white">
                {siteData.personal.shortName}
              </div>

              <h2 className="mt-6 text-2xl font-bold text-gray-900">
                {siteData.personal.name}
              </h2>

              <p className="mt-2 px-6 text-gray-600">
                {siteData.personal.title}
              </p>
            </div>

            {/* Experience Card */}
            <div className="absolute bottom-6 left-6 rounded-xl bg-white p-4 shadow-lg">
              <p className="text-sm text-gray-500">Professional Experience</p>

              <p className="mt-1 font-bold text-blue-700">
                {siteData.personal.experience}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;