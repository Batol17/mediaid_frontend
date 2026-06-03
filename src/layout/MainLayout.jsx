import Sidebar from "../components/Sidebar/Sidebar.jsx"
import Header from "../components/Header/Header.jsx"
import { Outlet, useLocation } from "react-router-dom"

export default function MainLayout() {
  const location = useLocation()

  const hideHeader =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/ensure-login" ||
    location.pathname === "/data-pharmacy" ||
    location.pathname === "/success-verification"

  return (
    <div className="flex h-screen bg-[#ffff] font-tajawal" dir="rtl">
      {/* Sidebar */}
      <div className="w-72 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {!hideHeader && <Header />}

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}