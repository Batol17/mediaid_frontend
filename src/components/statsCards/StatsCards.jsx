import { ClipboardList, AlertTriangle, Clock } from "lucide-react"

export default function StatsCards() {
  const stats = [
    {
      title: "الطلبات الجديدة",
      value: 15,
      icon: ClipboardList,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      textColor: "text-blue-900",
    },
    {
      title: "منتجات شارفت على النفاذ",
      value: 10,
      icon: AlertTriangle,
      bgColor: "bg-orange-100",
      iconColor: "text-red-700",
      textColor: "text-red-800",
    },
    {
      title: "طلبات قيد التنفيذ",
      value: 8,
      icon: Clock,
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      textColor: "text-green-800",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={index}
            className={`${stat.bgColor} rounded-xl p-5 shadow-lg transition-all duration-300 hover:shadow-xl`}
          >
            <div className="flex items-center justify-between">
              <div className={stat.textColor}>
                <p className="text-base font-bold m-0">{stat.title}</p>
                <h2 className="text-2xl font-bold mt-1 mb-0">{stat.value}</h2>
              </div>
              <div className={`${stat.bgColor} rounded-lg p-2`}>
                <Icon className={`w-10 h-10 ${stat.iconColor}`} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
