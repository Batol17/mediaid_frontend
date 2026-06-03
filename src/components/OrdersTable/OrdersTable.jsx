import { OrderIcon } from "../icons/CustomIcons"
import { Eye } from "lucide-react"
import { useGetPharmacyOrdersQuery } from "../../redux/features/pharmacy/pharmacyApi"

const statusMap = {
  pending: { label: "جديد", className: "bg-white text-gray-700 border border-gray-200" },
  preparing: { label: "قيد المعالجة", className: "bg-white text-gray-700 border border-gray-200" },
  confirmed: { label: "تم التأكيد", className: "bg-white text-gray-700 border border-gray-200" },
  ready: { label: "جاهز", className: "bg-white text-gray-700 border border-gray-200" },
}

export default function OrdersTable() {
  const { data, isLoading, isError } = useGetPharmacyOrdersQuery()
  const orders = data?.data ?? []

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="flex items-center gap-2 p-5 border-b border-gray-100">
          <OrderIcon className="w-5 h-5 text-[#003366]" />
          <h3 className="text-lg font-bold text-[#003366] m-0">جدول الطلبات النشطة</h3>
        </div>
        <div className="p-4 text-center py-8">
          <p className="text-gray-500 text-sm m-0">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="flex items-center gap-2 p-5 border-b border-gray-100">
          <OrderIcon className="w-5 h-5 text-[#003366]" />
          <h3 className="text-lg font-bold text-[#003366] m-0">جدول الطلبات النشطة</h3>
        </div>
        <div className="p-4 text-center py-8">
          <p className="text-red-500 text-sm m-0">فشل في تحميل الطلبات</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <div className="flex items-center gap-2 p-5 border-b border-gray-100">
        <OrderIcon className="w-5 h-5 text-[#003366]" />
        <h3 className="text-lg font-bold text-[#003366] m-0">جدول الطلبات النشطة</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-right p-4 font-bold text-gray-700 text-sm">رقم الطلب</th>
              <th className="text-right p-4 font-bold text-gray-700 text-sm">الزبون</th>
              <th className="text-right p-4 font-bold text-gray-700 text-sm">الوقت المنقضي</th>
              <th className="text-right p-4 font-bold text-gray-700 text-sm">الحالة</th>
              <th className="text-center p-4 font-bold text-gray-700 text-sm">عرض</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const statusInfo = statusMap[order.status] || { label: order.status, className: "bg-white text-gray-700 border border-gray-200" }
              return (
                <tr
                  key={order.orderId}
                  className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="p-4 font-medium text-gray-800">{order.orderId.slice(0, 8)}</td>
                  <td className="p-4 text-gray-700">{order.customerName}</td>
                  <td className="p-4 text-gray-700">{order.elapsedTime}</td>
                  <td className="p-4">
                    <span className={`inline-block px-4 py-1.5 rounded-lg text-sm font-medium ${statusInfo.className}`}>
                      {statusInfo.label}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button className="inline-flex items-center gap-1.5 px-6 py-2 bg-[#0066CC] text-white text-sm rounded-full hover:bg-[#045CB3] active:bg-[#003366] transition-all duration-200 font-medium cursor-pointer">
                      عرض
                    </button>
                  </td>
                </tr>
              )}
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
