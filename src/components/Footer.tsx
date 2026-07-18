import {
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteData } from "../data/siteData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const whatsappMessage = encodeURIComponent(
    "Hello Akash, I would like to discuss a documentation service with you."
  );

  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        {/* Main Footer */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {/* Profile */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                {siteData.personal.shortName}
              </div>

              <div>
                <h3 className="text-lg font-bold">
                  {siteData.personal.name}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {siteData.personal.title}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Professional assistance with documentation, property paperwork,
              registrations, and other related requirements.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <nav className="mt-5 flex flex-col gap-3">
              {siteData.navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-fit text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold">
              Contact
            </h3>

            <div className="mt-5 flex flex-col gap-4">

              {/* Phone */}
              <a
                href={`tel:${siteData.contact.phoneLink}`}
                className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-white"
              >
                <Phone
                  size={18}
                  className="text-blue-500"
                />

                {siteData.contact.phone}
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteData.contact.email}`}
                className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-white"
              >
                <Mail
                  size={18}
                  className="text-blue-500"
                />

                {siteData.contact.email}
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${siteData.contact.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-white"
              >
                <MessageCircle
                  size={18}
                  className="text-green-500"
                />

                Chat on WhatsApp
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 text-center md:flex-row">

          <p className="text-sm text-gray-500">
            © {currentYear} {siteData.personal.name}. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-sm font-medium text-gray-400 transition hover:text-white"
          >
            Back to Top ↑
          </a>

        </div>

      </div>

      {/* Extra spacing on mobile because of fixed MobileContactBar */}
      <div className="h-16 md:hidden" />
    </footer>
  );
};

export default Footer;