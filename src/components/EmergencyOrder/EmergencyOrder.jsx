import { RestFastIcon } from "../icons/CustomIcons"
import { useGetPharmacyEmergencyOrdersQuery } from "../../redux/features/pharmacy/pharmacyApi"

export default function EmergencyOrder() {
  const { data, isLoading, isError } = useGetPharmacyEmergencyOrdersQuery()
  const emergencyOrders = data?.data ?? []

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="flex items-center gap-2 p-5 border-b border-gray-100">
          <RestFastIcon className="w-5 h-5 text-[#8F0404]" />
          <h3 className="text-lg font-bold text-[#8F0404] m-0">الطلبات الطارئة</h3>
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
          <RestFastIcon className="w-5 h-5 text-[#8F0404]" />
          <h3 className="text-lg font-bold text-[#8F0404] m-0">الطلبات الطارئة</h3>
        </div>
        <div className="p-4 text-center py-8">
          <p className="text-red-500 text-sm m-0">فشل في تحميل الطلبات الطارئة</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <div className="flex items-center gap-2 p-5 border-b border-gray-100">
        <RestFastIcon className="w-5 h-5 text-[#8F0404]" />
        <h3 className="text-lg font-bold text-[#8F0404] m-0">الطلبات الطارئة</h3>
      </div>

      <div className="p-4 space-y-3">
        {emergencyOrders.length > 0 ? (
          emergencyOrders.map((order) => (
            <div
              key={order.orderId}
              className="bg-[#FFE7C3] rounded-xl p-4 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#8F0404] m-0">
                  طلب طارئ من {order.userName}
                </p>
                <span className="text-xs font-bold text-white bg-[#8F0404] px-3 py-1 rounded-full flex items-center gap-1 whitespace-nowrap">
                  <RestFastIcon className="w-3 h-3" />
                  استجابة فورية
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 mx-auto rounded-full bg-green-50 flex items-center justify-center mb-3">
              <RestFastIcon className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-gray-500 text-sm m-0">لا يوجد طلبات طارئة حالياً</p>
          </div>
        )}
      </div>
    </div>
  )
}
