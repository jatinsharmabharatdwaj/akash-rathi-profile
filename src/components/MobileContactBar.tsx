import {
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteData } from "../data/siteData";

const MobileContactBar = () => {
  const whatsappMessage = encodeURIComponent(
    "Hello Akash, I would like to discuss a documentation service with you."
  );

  return (
    <div className="fixed bottom-0 left-0 z-50 flex w-full border-t border-gray-200 bg-white shadow-lg md:hidden">

      <a
        href={`tel:${siteData.contact.phoneLink}`}
        className="flex flex-1 flex-col items-center justify-center gap-1 py-3 text-xs font-semibold text-blue-700"
      >
        <Phone size={20} />
        Call
      </a>

      <a
        href={`https://wa.me/${siteData.contact.whatsapp}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col items-center justify-center gap-1 bg-green-600 py-3 text-xs font-semibold text-white"
      >
        <MessageCircle size={20} />
        WhatsApp
      </a>

      <a
        href={`mailto:${siteData.contact.email}`}
        className="flex flex-1 flex-col items-center justify-center gap-1 py-3 text-xs font-semibold text-blue-700"
      >
        <Mail size={20} />
        Email
      </a>

    </div>
  );
};

export default MobileContactBar;