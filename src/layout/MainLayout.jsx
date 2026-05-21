import Sidebar from "../components/Sidebar/Sidebar.jsx"
import Header from "../components/Header/Header.jsx"
import { Outlet } from "react-router-dom"

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-[#F8FAFC] font-tajawal" dir="rtl">
      {/* Sidebar - fixed width */}
      <div className="w-72 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
