import bgImage from "../../assets/images/hero.jpg";
import type { IconType } from "react-icons";
import { Link } from "react-router-dom";
import { useState } from "react";
import AppointmentModal from "../AppointmentModal";


type Feature = {
  title: string;
  subtitle: string;
};

type HeroSectionProps = {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  primaryBtnText: string;
  secondaryBtnText: string;
  features: Feature[];
  BadgeIcon?: IconType;
};


const HeroSection = ({ badge, title, highlight, description, primaryBtnText, secondaryBtnText, features,} : HeroSectionProps) => {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/70"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col items-stretch gap-8 sm:gap-12 lg:flex-row lg:items-center lg:justify-between">

          {/* Left Content */}
          <div className="w-full lg:w-1/2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-green-800 sm:text-sm">
              {badge}
            </p>

            <h1 className="text-[clamp(2.25rem,8vw,3rem)] font-bold leading-[1.08] text-slate-900 sm:text-5xl lg:text-6xl">
              {title}
              <br className="hidden sm:block" />
              <span className="text-green-800">{highlight}</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-700 sm:text-lg">
              {description}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <button type="button" onClick={() => setAppointmentOpen(true)} className="w-full rounded-full bg-green-600 px-6 py-3.5 text-center font-semibold text-white hover:bg-green-700 sm:w-auto sm:px-8 sm:py-4">
                {primaryBtnText}
              </button>

              <Link to="/about" className="w-full rounded-full border border-green-600 px-6 py-3.5 text-center font-semibold text-green-800 hover:bg-green-50 sm:w-auto sm:px-8 sm:py-4">
                {secondaryBtnText}
              </Link>
            </div>

            {/* Features */}
            <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-5 sm:mt-12 sm:grid-cols-4 sm:gap-6">
              {features.map((feature, index) => (
                <div key={index}>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-sm text-gray-600">
                    {feature.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="w-full max-w-md self-center rounded-2xl bg-white p-6 shadow-2xl sm:p-8 lg:w-[420px] lg:self-auto">
            <h2 className="text-2xl font-bold text-slate-900">Care when you need it</h2>
            <p className="mt-3 leading-7 text-slate-600">Choose a department and doctor, then send an appointment request through your email app.</p>
            <button type="button" onClick={() => setAppointmentOpen(true)} className="mt-6 w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700">
              Book an Appointment
            </button>
          </div>

        </div>
      </div>
      <AppointmentModal open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
    </section>
  );
};

export default HeroSection;
