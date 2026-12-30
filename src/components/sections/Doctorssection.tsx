import React, { useRef, useState } from "react";
import { FaStar, FaArrowRight, FaRegBookmark, FaCalendarAlt, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

type Doctor = {
  name: string;
  specialty: string;
  rating: number;
  photo?: string;
  availableDays?: string;
  offDay?: string;
  clinicHours?: string;
  breakTime?: string;
  unavailableDates?: string[];
};

type DoctorsProps = {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  doctors: Doctor[];
  limit?: number;
  hideViewAllText?: boolean
  showViewAll?: boolean;
  viewAllText?: string;
  onViewAllClick?: () => void;
  pageSize?: number;
};

const DoctorsSection: React.FC<DoctorsProps> = ({
  badgeText = "Our Doctors",
  title = "Meet Our Expert Doctors",
  subtitle,
  doctors,
  limit,
  showViewAll = true,
    // viewAllText removed (unused)
  hideViewAllText = false,
  onViewAllClick,
  pageSize = 3,
}) => {
  const doctorsSectionRef = useRef<HTMLElement | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const allDisplayedDoctors = limit ? doctors.slice(0, limit) : doctors;
  const pageCount = Math.ceil(allDisplayedDoctors.length / pageSize);
  const displayedDoctors = allDisplayedDoctors.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const [savedDoctors, setSavedDoctors] = useState<string[]>([]);

  const nextWeek = Array.from({ length: 7 }, (_, offset) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return date;
  });

  const formatDate = (date: Date) =>
    `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;

  const changePage = (nextPage: number) => {
    setCurrentPage(nextPage);
    doctorsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={doctorsSectionRef} id="doctors-directory" className="scroll-mt-20 bg-[#dddddd] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-[1320px] mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-[13px] font-bold tracking-[0.16em] uppercase text-green-600 mb-3">
              {badgeText}
            </span>
            <h2 className="text-[28px] sm:text-[32px] font-extrabold leading-tight text-slate-900">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-3 max-w-xl text-[15px] text-gray-600">
                {subtitle}
              </p>
            )}
          </div>

          {showViewAll && (
  <Link
    to="/doctors"
    onClick={onViewAllClick}
    className="inline-flex items-center gap-2 text-green-600 font-semibold text-[14px] hover:text-green-600 transition-colors duration-200"
  >
    {!hideViewAllText && (<>View All Doctors <FaArrowRight className="text-[12px]" /></>)} 
  </Link>
)}
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayedDoctors.map((doc) => (
            <div
              key={doc.name}
              className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(30,58,138,0.06)]"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="p-5">
                <h3 className="text-[15px] font-bold text-slate-900 mb-1">
                  {doc.name}
                </h3>
                <p className="text-[13px] text-green-600 font-medium mb-3">
                  {doc.specialty}
                </p>
                <div className="mb-4 rounded-xl bg-green-50 p-3 text-xs text-slate-700">
                  <p className="mb-2 flex items-center gap-2 font-bold text-slate-900"><FaCalendarAlt className="text-green-700" /> Next 7 days</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {nextWeek.map((date) => {
                      const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
                      const isAvailable = date.getDay() !== 0 && !doc.unavailableDates?.includes(dateKey);
                      return <p key={dateKey} className={`flex items-center justify-between gap-1 rounded-md px-2 py-1.5 ${isAvailable ? "bg-white/80 text-slate-700" : "bg-red-50 text-red-700"}`}>
                        <span>{date.toLocaleDateString("en-US", { weekday: "short" })} · {formatDate(date)}</span>
                        <span className={`shrink-0 font-semibold ${isAvailable ? "text-green-700" : "text-red-700"}`}>{isAvailable ? "Available" : "Unavailable"}</span>
                      </p>;
                    })}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-500">Usually available Monday–Saturday · Sunday off</p>
                </div>
                <div className="mb-4 grid grid-cols-1 gap-2 rounded-xl bg-green-50 p-3 text-xs text-slate-700 xl:grid-cols-2">
                  <p className="flex items-start gap-2"><FaClock className="mt-0.5 shrink-0 text-green-700" /><span><strong className="block text-slate-900">Clinic hours</strong>{doc.clinicHours ?? "9:00 AM – 5:00 PM"}</span></p>
                  <p className="flex items-start gap-2"><FaClock className="mt-0.5 shrink-0 text-slate-500" /><span><strong className="block text-slate-900">Break</strong>{doc.breakTime ?? "1:00 PM – 2:00 PM"}</span></p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#f5b400] text-[13px]">
                    {Array.from({ length: doc.rating }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-pressed={savedDoctors.includes(doc.name)}
                    aria-label="Save doctor"
                    onClick={() => setSavedDoctors((saved) => saved.includes(doc.name) ? saved.filter((name) => name !== doc.name) : [...saved, doc.name])}
                    className={`${savedDoctors.includes(doc.name) ? "text-green-600" : "text-slate-300"} hover:text-green-600 text-[14px] transition-colors duration-200`}
                  >
                    <FaRegBookmark />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {pageCount > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button type="button" onClick={() => changePage(currentPage - 1)} disabled={currentPage === 0} className="inline-flex items-center gap-2 rounded-full border border-green-700 px-5 py-3 text-sm font-semibold text-green-900 transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-40">
              Previous
            </button>
            <span className="text-sm font-medium text-slate-600">Page {currentPage + 1} of {pageCount}</span>
            <button type="button" onClick={() => changePage(currentPage + 1)} disabled={currentPage >= pageCount - 1} className="inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40">
              Next <FaArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DoctorsSection;
