import type { IconType } from "react-icons";
import icons from "../../ui/icons";

type NavItem = {
  title: string;
  href: string;
  icon?: IconType;
};

type ContactItem = {
  title: string;
  value: string | string[];
};

const linksData: NavItem[] = [
  {
    title: "FAQs",
    href: "/contact?subject=General%20Inquiry",
    icon: icons.chevronRight,
  },
  {
    title: "Blog",
    href: "/blog",
    icon: icons.chevronRight,
  },
  {
    title: "Weekly timetable",
    href: "/contact?subject=Weekly%20Schedule",
    icon: icons.chevronRight,
  },
  {
    title: "Terms & Conditions",
    href: "/contact?subject=Terms%20%26%20Conditions",
    icon: icons.chevronRight,
  },
];

const departmentsData: NavItem[] = [
  {
    title: "Cardiology",
    href: "/service?department=Cardiology",
    icon: icons.chevronRight,
  },
  {
    title: "Migraine Treatment",
    href: "/service?department=Migraine%20Treatment",
    icon: icons.chevronRight,
  },
  {
    title: "General Consultation",
    href: "/service?department=General%20Consultation",
    icon: icons.chevronRight,
  },
  {
    title: "Injection Therapy",
    href: "/service?department=Injection%20Therapy",
    icon: icons.chevronRight,
  },
];

const contactsData: ContactItem[] = [
  {
    title: "Phone",
    value: ["+91 9876543210", "+91 9876543210"],
  },
  {
    title: "Email",
    value: ["info@careclinic.com"],
  },
  {
    title: "Address",
    value: "1223 Fulton Street San Diego CA 941-23 USA",
  },
];

export { linksData, departmentsData, contactsData };
