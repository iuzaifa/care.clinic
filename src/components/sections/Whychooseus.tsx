import React from "react";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

type WhyChooseUsProps = {
  badgeText?: string;
  title?: string;
  image: string;
  imageAlt?: string;
  points: string[];
  limit?: number;
  showButton?: boolean;
  buttonText?: string;
  buttonHref?: string;
  onButtonClick?: () => void;
  reverse?: boolean;
};

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  badgeText = "Why Choose Us",
  title = "We Are Here For Your Care",
  image,
  imageAlt = "Healthcare team caring for a patient",
  points,
  limit,
  showButton = true,
  buttonText = "Learn More",
  buttonHref = "/about",
  onButtonClick,
  reverse = false,
}) => {
  const displayedPoints = limit ? points.slice(0, limit) : points;

  return (
    <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div
        className={`mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="rounded-2xl overflow-hidden aspect-[4/3.1]">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover block"
          />
        </div>

        <div>
          <span className="inline-block text-[13px] font-bold tracking-[0.16em] uppercase text-green-600 mb-3">
            {badgeText}
          </span>
          <h2 className="text-[28px] sm:text-[32px] font-extrabold leading-tight text-slate-900 mb-6">
            {title}
          </h2>

          <ul className="flex flex-col gap-4 mb-8">
            {displayedPoints.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span className="text-green-600 text-[17px] flex-shrink-0">
                  <FaCheckCircle />
                </span>
                <span className="text-[14.5px] text-slate-700">{point}</span>
              </li>
            ))}
          </ul>

          {showButton && (
            <Link
              to={buttonHref}
              onClick={onButtonClick}
              className="inline-flex items-center gap-2 py-3 px-6 rounded-full border border-[#dddddd] hover:border-[#2E7D5C] text-slate-800 hover:text-green-600 font-semibold text-[14px] transition-colors duration-200"
            >
              {buttonText} <FaArrowRight className="text-[12px]" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


// how to use
// // Home page — saare 5 points, default image
// <WhyChooseUs
//   image={whyChooseUsData.image}
//   imageAlt={whyChooseUsData.imageAlt}
//   points={whyChooseUsData.points}
// />

// // About page — sirf 3 points dikhao, custom title
// <WhyChooseUs
//   image={whyChooseUsData.image}
//   points={whyChooseUsData.points}
//   limit={3}
//   title="What Sets Us Apart"
// />

// // Image ko right side, text ko left side karna ho
// <WhyChooseUs
//   image={whyChooseUsData.image}
//   points={whyChooseUsData.points}
//   reverse
// />

// // Button hide karna ho
// <WhyChooseUs
//   image={whyChooseUsData.image}
//   points={whyChooseUsData.points}
//   showButton={false}
// />
