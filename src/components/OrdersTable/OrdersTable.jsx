import { Clock } from "lucide-react"

export default function OrdersTable() {
  const orders = [
    { id: 45689, customer: "فادي الأحمد", time: "5 دقائق", status: "جديد" },
    { id: 45689, customer: "فادي الأحمد", time: "5 دقائق", status: "جديد" },
    { id: 45690, customer: "علي الحسن", time: "15 دقيقة", status: "قيد المعالجة" },
    { id: 45691, customer: "فادي الأحمد", time: "15 دقيقة", status: "قيد المعالجة" },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 p-4 border-b border-gray-200">
        <Clock className="w-6 h-6 text-blue-900" />
        <h3 className="text-lg font-bold text-gray-800 m-0">جدول الطلبات النشطة</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-right p-3 font-semibold text-gray-700">رقم الطلب</th>
              <th className="text-right p-3 font-semibold text-gray-700">الزبون</th>
              <th className="text-right p-3 font-semibold text-gray-700">الوقت المنقضي</th>
              <th className="text-right p-3 font-semibold text-gray-700">الحالة</th>
              <th className="text-center p-3 font-semibold text-gray-700">عرض</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="p-3 font-medium text-gray-800">{order.id}</td>
                <td className="p-3 text-gray-600">{order.customer}</td>
                <td className="p-3 text-gray-600">{order.time}</td>
                <td className="p-3 text-gray-700">{order.status}</td>
                <td className="p-3 text-center">
                  <button className="px-6 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 font-medium cursor-pointer">
                    عرض
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
