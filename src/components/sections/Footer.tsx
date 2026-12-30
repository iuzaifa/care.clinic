import FooterBottomBar from "./FooterBottomBar";
import { Link, NavLink } from "react-router-dom";
import FooterItem from "./FooterItem";
import { linksData, departmentsData, contactsData } from "../sections/footer/data";
import Paragraph from "../ui/Paragraph";
import SocialLinks from "../SocialLinks";

const Footer = () => {
  return (
    <>
      <footer className="pt-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
            <FooterItem title="">
              <NavLink
                to="/"
                className="flex items-center gap-2.5"
              >
                <span className="leading-none">
                  <span className="block text-[19px] font-extrabold text-slate-900">
                    Medi<span className="text-green-600">Care</span>
                  </span>
                  <span className="block text-[9px] font-semibold tracking-[0.18em] uppercase text-slate-400 mt-0.5">
                    Healthcare
                  </span>
                </span>
              </NavLink>
              <Paragraph variant="default" size="sm" leading="normal">
                Lorem ipsum dolor sit consectet adipisicing sed do eiusmod temp incididunt ut labore. Lorem Ipsum is simply dummy.
              </Paragraph>
              <SocialLinks />
            </FooterItem>

            <FooterItem title="Useful Links">
              <div className="w-[150px] border-b-2 border-gray-100 my-3" />
              <ul className="mt-5">
                {linksData.map((item, idx) => {
                  const Icon = item.icon;

                  return (
                    <li key={idx} className="flex items-center gap-1 group cursor-pointer mb-3 text-base">
                      {Icon && (
                        <span className="text-green-800 transition-transform duration-300 group-hover:translate-x-1">
                          <Icon size={16} />
                        </span>
                      )}

                      <Link to={item.href} className="transition-colors duration-300 group-hover:text-green-800">
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </FooterItem>

            <FooterItem title="Departments">
              <div className="w-[150px] border-b-2 border-gray-100 my-3" />
              <ul className="mt-5">
                {departmentsData.map((item, idx) => {
                  const Icon = item.icon;

                  return (
                    <li key={idx} className="flex items-center gap-1 group cursor-pointer mb-3 text-base">
                      {Icon && (
                        <span className="text-green-800 transition-transform duration-300 group-hover:translate-x-1">
                          <Icon size={16} />
                        </span>
                      )}

                      <Link to={item.href} className="transition-colors duration-300 group-hover:text-green-800">
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </FooterItem>
            <FooterItem title="Contacts">
              <div className="w-[150px] border-b-2 border-gray-100 my-3" />
              <div className="mt-5 space-y-4">
                {contactsData.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-[minmax(64px,80px)_minmax(0,1fr)] gap-2 sm:gap-4">
                    <span className="font-semibold text-slate-600">{item.title}:</span>

                    <div className="flex flex-col gap-1">
                      {(Array.isArray(item.value) ? item.value : [item.value]).map((val, i) => {
                        const isPhone = item.title === "Phone";
                        const isEmail = item.title === "Email";
                        const contactHref = isPhone
                          ? `tel:${val.replace(/[^+\d]/g, "")}`
                          : isEmail ? `mailto:${val}` : undefined;

                        return contactHref ? (
                          <a key={i} href={contactHref} className="hover:text-green-800">
                            <Paragraph variant="default" leading="normal" size="sm">{val}</Paragraph>
                          </a>
                        ) : (
                          <Paragraph key={i} variant="default" leading="normal" size="sm">{val}</Paragraph>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </FooterItem>
          </div>
        </div>
        <FooterBottomBar />
      </footer>
    </>
  );
};

export default Footer;
