import React from "react";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";

type CtaSectionProps = {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
};

const CtaSection: React.FC<CtaSectionProps> = ({
  title = "Need Medical Consultation?",
  subtitle = "Book your appointment today and take the first step towards a healthier life.",
  buttonText = "Book Appointment",
  onButtonClick,
}) => {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-stretch justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-7 shadow-xl sm:px-8 md:flex-row md:items-center md:gap-8 md:px-12">
          {/* Left */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white shadow-lg sm:h-20 sm:w-20">
              <FaCalendarAlt className="text-3xl text-blue-600 sm:text-4xl" />
            </div>

            <div className="text-center md:text-left">
              <h2 className="text-center text-xl font-bold text-white sm:text-2xl md:text-left">
                {title}
              </h2>

              <p className="mt-2 max-w-lg text-center text-sm leading-7 text-blue-100 md:text-left">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Right */}
          <button
            onClick={onButtonClick}
            className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-blue-700 transition hover:bg-slate-100 md:w-auto md:px-8 md:py-4"
          >
            {buttonText}
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
