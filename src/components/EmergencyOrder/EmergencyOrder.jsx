import { Siren, Zap } from "lucide-react"

export default function EmergencyOrder() {
  const emergencyOrders = [
    {
      id: 1,
      text: "طلب طارئ : حالة حرجة من فادي_66",
    },
    {
      id: 2,
      text: "طلب طارئ : حالة حرجة من فادي_66",
    },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 p-4 border-b border-gray-100">
        <Siren className="w-6 h-6 text-red-700" />
        <h3 className="text-lg font-bold text-gray-800 m-0">الطلبات الطارئة</h3>
      </div>

      <div className="p-4 space-y-3">
        {emergencyOrders.length > 0 ? (
          emergencyOrders.map((order, index) => (
            <div
              key={order.id}
              className="bg-red-100 rounded-xl p-3 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-white bg-red-800 px-3 py-1 rounded-full flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  استجابة فورية
                </span>
                <span className="text-sm font-semibold text-red-800">
                  {order.text}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 mx-auto rounded-full bg-green-50 flex items-center justify-center mb-3">
              <Siren className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-gray-500 text-sm m-0">لا يوجد طلبات طارئة حالياً</p>
          </div>
        )}
      </div>
    </div>
  )
}
