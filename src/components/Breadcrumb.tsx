import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaChevronRight, FaSearch } from "react-icons/fa";

type BreadcrumbProps = {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt?: string;
  currentPage?: string;
  showSearch?: boolean;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  title,
  subtitle,
  imageSrc,
  imageAlt = "Page banner",
  currentPage,
  showSearch = false,
  searchPlaceholder = "Search...",
  onSearch,
}) => {
  const resolvedCurrentPage = currentPage ?? title;
  const [query, setQuery] = useState("");

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <section className="relative overflow-hidden border-b-2 border-green-900/5 bg-slate-100">
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-2">
          {/* Left: Text Content */}
          <div className="min-w-0 lg:pl-8 xl:pl-12">
            {/* Breadcrumb trail */}
            <div className="mb-4 flex flex-wrap items-center gap-2 text-[13px] font-medium sm:mb-5">
              <NavLink
                to="/"
                className="text-green-600 hover:text-green-600 transition-colors duration-200"
              >
                Home
              </NavLink>
              <FaChevronRight className="text-[9px] text-slate-400" />
              <span className="text-slate-500">{resolvedCurrentPage}</span>
            </div>

            <h1 className="mb-3 text-[clamp(1.9rem,7vw,2.6rem)] font-extrabold leading-tight text-slate-900 sm:mb-4 lg:text-[46px]">
              {title}
            </h1>

            {subtitle && (
              <p className="text-[15px] leading-relaxed text-slate-500 max-w-[440px] mb-7">
                {subtitle}
              </p>
            )}

            {showSearch && (
              <form onSubmit={submitSearch} className="flex w-full max-w-[420px] items-center overflow-hidden rounded-full border border-slate-200 bg-white shadow-[0_10px_30px_rgba(30,58,138,0.08)]">
                <input
                  type="text"
                  value={query}
                  placeholder={searchPlaceholder}
                  onChange={(e) => setQuery(e.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-[13.5px] outline-none sm:px-6"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="flex items-center justify-center w-12 h-12 m-1 rounded-full bg-[#2E7D5C] hover:bg-[#25664B] text-white transition-colors duration-200 flex-shrink-0"
                >
                  <FaSearch className="text-[14px]" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Circular Image */}
          <div className="relative hidden lg:flex justify-end">
            <div className="relative w-full max-w-[560px] aspect-[16/11] rounded-l-full rounded-r-3xl overflow-hidden">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Mobile Image */}
          <div className="aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-3xl lg:hidden">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;


// // Blog page — search bar ke saath
// <Breadcrumb
//   title="Our Blog"
//   subtitle="Stay informed with the latest health tips, medical insights, and wellness advice from our healthcare experts."
//   imageSrc="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=80"
//   currentPage="Blog"
//   showSearch
//   onSearch={(q) => console.log(q)}
// />

// // About page — search ke bina
// <Breadcrumb
//   title="About CareClinic"
//   subtitle="Caring for the health and well-being of your family since 1990."
//   imageSrc="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80"
//   currentPage="About Us"
// />

// // Contact page
// <Breadcrumb
//   title="Contact Us"
//   subtitle="Reach out to our team for appointments, questions, or support."
//   imageSrc="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1000&q=80"
//   currentPage="Contact"
// />
