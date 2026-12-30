import React from "react";
import { FaHeartbeat, FaArrowRight, FaChild } from "react-icons/fa";
import { FaBrain, FaBone, FaTooth } from "react-icons/fa6";
import { Link } from "react-router-dom";

type ServiceData = {
  icon: string;
  title: string;
  description: string;
};

type ServicesSectionProps = {
  badgeText?: string;
  title?: React.ReactNode;
  subtitle?: string;
  services: ServiceData[];
  limit?: number;
  columns?: 2 | 3 | 4 | 5;
  showViewAll?: boolean;
  viewAllText?: string;
  onViewAllClick?: () => void;
};

// Map icon keys (from JSON) to actual icon components
const iconMap: Record<string, React.ReactNode> = {
  heartbeat: <FaHeartbeat />,
  brain: <FaBrain />,
  bone: <FaBone />,
  child: <FaChild />,
  tooth: <FaTooth />,
};

const columnClasses: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
};

const ServicesSection: React.FC<ServicesSectionProps> = ({
  badgeText = "Our Services",
  title = (
    <>
      Quality Care
      <br />
      For Everyone
    </>
  ),
  subtitle = "We offer a wide range of healthcare services to meet your needs.",
  services,
  limit,
  columns = 5,
  showViewAll = true,
  viewAllText = "View All Services",
  onViewAllClick,
}) => {
  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[0.8fr_2fr]">
        <div>
          <span className="inline-block text-[13px] font-bold tracking-[0.16em] uppercase text-green-600 mb-3">
            {badgeText}
          </span>
          <h2 className="text-[30px] sm:text-[34px] font-extrabold leading-tight text-slate-900 mb-4">
            {title}
          </h2>
          <p className="text-[14.5px] leading-relaxed text-slate-500 mb-7 max-w-[280px]">
            {subtitle}
          </p>
          {showViewAll && (
            <Link
              to="/service"
              onClick={onViewAllClick}
              className="inline-flex items-center gap-2 py-3 px-6 rounded-full border border-[#dddddd] hover:border-[#2E7D5C] text-slate-800 hover:text-green-600 font-semibold text-[14px] transition-colors duration-200"
            >
              {viewAllText} <FaArrowRight className="text-[12px]" />
            </Link>
          )}
        </div>

        <div
          className={`grid grid-cols-1 min-[420px]:grid-cols-2 ${columnClasses[columns]} gap-4 sm:gap-5`}
        >
          {displayedServices.map((s) => (
            <div
              key={s.title}
              className="bg-[#ffffff] hover:bg-[#dddddd] rounded-2xl p-6 text-center transition-colors duration-200 border border-green-200/50 hover:border-[#dddddd]"
            >
              <span className="w-14 h-14 mx-auto rounded-full bg-[#dddddd] text-green-600 flex items-center justify-center text-[22px] mb-4">
                {iconMap[s.icon] ?? <FaHeartbeat />}
              </span>
              <h3 className="text-[15px] font-bold text-slate-900 mb-2">
                {s.title}
              </h3>
              <p className="text-[12.5px] leading-relaxed text-slate-500">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;


// uses
// // Home page — sirf 5 dikhao
// <ServicesSection services={servicesData} limit={5} />

// // About page — 4 dikhao, 4 columns
// <ServicesSection services={servicesData} limit={4} columns={4} />

// // Services page — sab dikhao (8), view all button hide
// <ServicesSection services={servicesData} showViewAll={false} columns={4} />

// // Custom title/subtitle
// <ServicesSection
//   services={servicesData}
//   limit={6}
//   title="Departments We Cover"
//   subtitle="Specialized treatment across every major medical field."
// />
