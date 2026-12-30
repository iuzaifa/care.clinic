import { FaChevronUp } from "react-icons/fa";
import Paragraph from "../ui/Paragraph";

const FooterBottomBar = () => {
  return (
    <>
      <div className="py-2 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <Paragraph size="xs" variant="muted">
              &copy; Copyright 2021. Design by Abu Huzaifa
            </Paragraph>
            <button type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="bg-green-800 text-white p-3 rounded-full cursor-pointer">
              <FaChevronUp />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterBottomBar;
