import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

type ContactInfo = {
  icon: React.ReactNode;
  title: string;
  value: string;
  subValue?: string;
};

type ContactInfoCardsProps = {
  items?: ContactInfo[];
};

const defaultItems: ContactInfo[] = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Our Location",
    value: "123 Health Street, New Delhi",
    subValue: "Delhi NCR, India 110001",
  },
  {
    icon: <FaPhoneAlt />,
    title: "Phone Number",
    value: "+91 98765 43210",
    subValue: "Mon-Sat, 8am - 8pm",
  },
  {
    icon: <FaEnvelope />,
    title: "Email Address",
    value: "info@careclinic.com",
    subValue: "We reply within 24 hours",
  },
  {
    icon: <FaClock />,
    title: "Working Hours",
    value: "Mon - Sat: 8:00 - 20:00",
    subValue: "Sunday: Emergency Only",
  },
];

const ContactInfoCards: React.FC<ContactInfoCardsProps> = ({
  items = defaultItems,
}) => {
  return (
    <section className="bg-white px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.title}
            className="group bg-[#ffffff] hover:bg-white rounded-3xl p-7 border border-transparent hover:border-[#dddddd] hover:shadow-[0_20px_45px_-15px_rgba(30,58,138,0.15)] transition-all duration-300 hover:-translate-y-1.5"
          >
            <div className="relative w-14 h-14 mb-5">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2E7D5C] to-[#25664B] opacity-90 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" />
              <span className="relative w-14 h-14 flex items-center justify-center text-white text-[20px]">
                {item.icon}
              </span>
            </div>
            <h3 className="text-[13px] font-bold uppercase tracking-wide text-green-600 mb-2">
              {item.title}
            </h3>
            {item.value.startsWith("+") || item.value.includes("@") ? (
              <a
                href={item.value.startsWith("+") ? `tel:${item.value.replace(/[^+\d]/g, "")}` : `mailto:${item.value}`}
                className="text-[15px] font-semibold leading-snug text-slate-900 hover:text-green-600"
              >
                {item.value}
              </a>
            ) : (
              <p className="text-[15px] font-semibold leading-snug text-slate-900">{item.value}</p>
            )}
            {item.subValue && (
              <p className="text-[13px] text-slate-500 mt-1">
                {item.subValue}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactInfoCards;
