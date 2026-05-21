import { NavLink, useLocation } from "react-router-dom"
import { LayoutDashboard, Warehouse, ClipboardList, Package, MessageSquare } from "lucide-react"
import logo from "../../assets/logo.png"

const menu = [
  { to: "/", icon: LayoutDashboard, label: "لوحة التحكم" },
  { to: "/orders", icon: ClipboardList, label: "مدير الطلبات" },
  { to: "/inventory", icon: Warehouse, label: "مدير المخزن" },
  { to: "/products", icon: Package, label: "مدير المنتجات" },
  { to: "/chats", icon: MessageSquare, label: "الدردشات" },
]

export default function Sidebar() {
  const location = useLocation()

  const isHiddenPage =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/ensure-login" ||
    location.pathname === "/data-pharmacy" ||
    location.pathname === "/success-verification"

  if (isHiddenPage) return null

  return (
    <aside className="h-screen bg-white shadow-sm border-l border-gray-100 flex flex-col sticky top-0">
      {/* Logo */}
      <div className="p-5 border-b border-gray-100">
        <NavLink to="/" className="flex items-center gap-3 no-underline">
          <img src={logo} className="w-10 h-10" alt="MediAid logo" />
          <span className="text-xl font-bold text-gray-800">MediAid</span>
        </NavLink>
        <p className="text-xs text-gray-400 mt-2 leading-relaxed">
          منصة رقمية ذكية تجمع كل ما تقدمه الصيدليات في تجربة واحدة آمنة وسلسة
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {menu.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 no-underline ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center m-0">© MediAid 2026</p>
      </div>
    </aside>
  )
}
