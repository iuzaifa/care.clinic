import React, { useState } from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

type ContactFormSectionProps = {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  defaultSubject?: string;
  mapEmbedUrl?: string;
  onSubmit?: (data: Record<string, string>) => void;
};

const ContactFormSection: React.FC<ContactFormSectionProps> = ({
  badgeText = "Get In Touch",
  title = "Send Us A Message",
  subtitle = "Have a question or need to schedule a visit? Fill out the form and our team will get back to you shortly.",
  defaultSubject = "",
  mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.3!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1",
  onSubmit,
}) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as Record <string, string>;
    if (onSubmit) {
      onSubmit(data);
    } else {
      const subject = encodeURIComponent(data.subject || "Clinic inquiry");
      const body = encodeURIComponent(Object.entries(data).map(([key, value]) => `${key}: ${value}`).join("\n"));
      window.location.href = `mailto:info@careclinic.com?subject=${subject}&body=${body}`;
    }
    setSubmitted(true);
  };

  return (
    <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left: Form */}
        <div>
          <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] uppercase text-green-600 mb-4 px-4 py-1.5 rounded-full bg-[#dddddd] border border-[#dddddd]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D5C]" />
            {badgeText}
          </span>
          <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-tight text-slate-900 mb-3">
            {title}
          </h2>
          <p className="text-[14.5px] leading-relaxed text-slate-500 mb-8 max-w-[480px]">
            {subtitle}
          </p>

          {submitted ? (
            <div className="rounded-2xl bg-[#dddddd] border border-[#dddddd] p-8 text-center">
              <span className="inline-flex w-14 h-14 items-center justify-center rounded-full bg-[#2E7D5C] text-slate-900 text-[22px] mb-4">
                <FaCheckCircle />
              </span>
              <h3 className="text-[17px] font-bold text-slate-900 mb-2">
                Request ready to send
              </h3>
              <p className="text-[13.5px] text-slate-500">
                Your email app should open with your message ready to send. If it does not, email info@careclinic.com.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-slate-200 p-3.5 text-[13.5px] outline-none focus:border-[#2E7D5C]"
                />
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-slate-200 p-3.5 text-[13.5px] outline-none focus:border-[#2E7D5C]"
                />
              </div>

              <input
                name="email"
                type="email"
                required
                placeholder="Email Address"
                className="w-full rounded-xl border border-slate-200 p-3.5 text-[13.5px] outline-none focus:border-[#2E7D5C]"
              />

              <select
                name="subject"
                required
                defaultValue={defaultSubject}
                className="w-full rounded-xl border border-slate-200 p-3.5 text-[13.5px] text-slate-500 outline-none focus:border-[#2E7D5C]"
              >
                <option value="" disabled>
                  Select Subject
                </option>
                <option>General Inquiry</option>
                <option>Book Appointment</option>
                <option>Billing Question</option>
                <option>Feedback / Complaint</option>
                <option>Weekly Schedule</option>
                <option>Terms &amp; Conditions</option>
              </select>

              <textarea
                name="message"
                required
                rows={5}
                placeholder="Your Message"
                className="w-full rounded-xl border border-slate-200 p-3.5 text-[13.5px] outline-none focus:border-[#2E7D5C] resize-none"
              />

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#2E7D5C] hover:bg-[#25664B] text-white font-semibold text-[14px] py-4 px-8 transition-colors duration-200 sm:w-fit"
              >
                Send Message <FaArrowRight className="text-[12px]" />
              </button>
            </form>
          )}
        </div>

        {/* Right: Map */}
        <div className="min-h-[300px] overflow-hidden rounded-2xl shadow-[0_20px_50px_-15px_rgba(30,58,138,0.15)] sm:min-h-[360px] sm:rounded-3xl lg:min-h-[420px]">
          <iframe
            src={mapEmbedUrl}
            width="100%"
            className="h-[300px] w-full border-0 sm:h-[360px] lg:h-[420px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinic Location"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
