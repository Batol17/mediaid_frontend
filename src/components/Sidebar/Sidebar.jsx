import { NavLink, useLocation } from "react-router-dom";
import {
  HouseIcon,
  HouseIconActive,
  InventoryIcon,
  InventoryIconActive,
  ManagOrderIcon,
  ManagOrderIconActive,
  ProductIcon,
  ProductIconActive,
  ChatIcon,
  ChatIconActive,
} from "../icons/CustomIcons";

import logo from "../../assets/logo.png";

const menu = [
  {
    to: "/",
    icon: HouseIcon,
    iconActive: HouseIconActive,
    label: "لوحة التحكم",
  },
  {
    to: "/inventory",
    icon: InventoryIcon,
    iconActive: InventoryIconActive,
    label: "مدير المخزن",
  },
  {
    to: "/orders",
    icon: ManagOrderIcon,
    iconActive: ManagOrderIconActive,
    label: "مدير الطلبات",
  },
  {
    to: "/products",
    icon: ProductIcon,
    iconActive: ProductIconActive,
    label: "مدير المنتجات",
  },
  {
    to: "/chats",
    icon: ChatIcon,
    iconActive: ChatIconActive,
    label: "الدردشات",
  },
];

function NavItem({ item, isActive }) {
  const Icon = isActive ? item.iconActive : item.icon;

  return (
    <NavLink
    dir="ltr"
      to={item.to}
      end={item.to === "/"}
      className={
        isActive
          ? "flex flex-row-reverse items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 no-underline bg-[#003366] text-white shadow-md"
          : "flex flex-row-reverse items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 no-underline text-gray-500 hover:bg-gray-100 hover:text-gray-700"
      }
      
    >
      <Icon className="w-5 h-5 flex-shrink-0" />

      <span className="flex-1 text-right">
        {item.label}
      </span>
    </NavLink>
  );
}

export default function Sidebar() {
  const location = useLocation();

  const hideNavigation =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/ensure-login" ||
    location.pathname === "/data-pharmacy" ||
    location.pathname === "/success-verification";

  return (
    <aside
      className=" h-screen bg-[#F2F2F2] border-l border-gray-100 flex flex-col sticky top-0"
      
    >
      {/* Logo */}
      <div className="p-6 border-b border-gray-100" dir="ltr">
        <NavLink
          to="/"
          className="flex items-center justify-center gap-3 no-underline"
        >
          <img
            src={logo}
            alt="MediAid Logo"
            className="w-12 h-12 object-contain"
          />

          <span className="text-xl font-bold text-[#003366]">
            MediAid
          </span>
        </NavLink>

        <p className="text-xs text-gray-400 mt-3 leading-relaxed text-center">
          منصة رقمية ذكية تجمع كل ما تقدمه الصيدليات في تجربة واحدة آمنة وسلسة
        </p>
      </div>

      {/* Navigation */}
      {!hideNavigation && (
        <nav className="flex-1 p-3 space-y-1 mt-2" dir="rtl">
          {menu.map((item) => {
            const isActive =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.to);

            return (
              <NavItem
                key={item.to}
                item={item}
                isActive={isActive}
              />
            );
          })}
        </nav>
      )}

      {/* Footer */}
      <div className="p-5 border-t border-gray-100 mt-auto">
        <p className="text-xs text-gray-400 text-center m-0">
          © MediAid 2026
        </p>
      </div>
    </aside>
  );
}