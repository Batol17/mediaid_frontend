import StatsCards from "../../components/statsCards/StatsCards"
import EmergencyOrder from "../../components/EmergencyOrder/EmergencyOrder"
import OrdersTable from "../../components/OrdersTable/OrdersTable"
import { LayoutDashboard } from "lucide-react"

export default function ControlPanel() {
  return (
    <div className="p-6 font-tajawal" dir="rtl">
      <div className="flex items-center gap-3 mb-6">
        <LayoutDashboard className="w-8 h-8 text-blue-900" />
        <h1 className="text-2xl font-bold text-blue-900 m-0">لوحة التحكم</h1>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        <div className="lg:col-span-8">
          <OrdersTable />
        </div>
        <div className="lg:col-span-4">
          <EmergencyOrder />
        </div>
      </div>
    </div>
  )
}
