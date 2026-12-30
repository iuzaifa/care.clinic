import bgImage from "../../assets/images/hero.jpg";
import type { IconType } from "react-icons";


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
            <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-blue-600 sm:text-sm">
              {badge}
            </p>

            <h1 className="text-[clamp(2.25rem,8vw,3rem)] font-bold leading-[1.08] text-slate-900 sm:text-5xl lg:text-6xl">
              {title}
              <br className="hidden sm:block" />
              <span className="text-blue-600">{highlight}</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-700 sm:text-lg">
              {description}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <button className="w-full rounded-full bg-blue-600 px-6 py-3.5 font-semibold text-white hover:bg-blue-700 sm:w-auto sm:px-8 sm:py-4">
                {primaryBtnText}
              </button>

              <button className="w-full rounded-full border border-blue-600 px-6 py-3.5 font-semibold text-blue-600 hover:bg-blue-50 sm:w-auto sm:px-8 sm:py-4">
                {secondaryBtnText}
              </button>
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
          <div className="w-full max-w-md self-center rounded-2xl bg-white p-5 shadow-2xl sm:p-8 lg:w-[420px] lg:self-auto">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Book Appointment
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-lg border border-slate-200 p-3 focus:border-blue-500 focus:outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-lg border border-slate-200 p-3 focus:border-blue-500 focus:outline-none"
              />

              <select className="w-full rounded-lg border border-slate-200 p-3">
                <option>Select Department</option>
              </select>

              <select className="w-full rounded-lg border border-slate-200 p-3">
                <option>Select Doctor</option>
              </select>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="date"
                  className="rounded-lg border border-slate-200 p-3"
                />

                <input
                  type="time"
                  className="rounded-lg border border-slate-200 p-3"
                />
              </div>

              <button className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
                Book Now
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
