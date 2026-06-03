import { FileTextIcon, NotifyIcon, HourIcon } from "../icons/CustomIcons";

import {
  useGetLowAmountProductsQuery,
  useGetInProgressOrdersQuery,
  useGetNewOrdersQuery,
} from "../../redux/features/products/productsApi";

const cardStyles = [
  { color: "var(--title-color)", bg: "#DCECFB" },
  { color: "#8F0404", bg: "#FFE7C3" },
  { color: "#00B55D", bg: "#CDFFE6" },
];

export default function StatsCards() {
  const {
    data: newOrders,
    isLoading: newOrdersLoading,
    error: newOrdersError,
  } = useGetNewOrdersQuery();

  const {
    data: lowAmountProducts,
    isLoading: lowAmountLoading,
    error: lowAmountError,
  } = useGetLowAmountProductsQuery();

  const {
    data: inProgressOrders,
    isFetching,
    isLoading: inProgressLoading,
    error: inProgressError,
  } = useGetInProgressOrdersQuery();
 
  console.log({
    data: newOrders,
    isLoading: newOrdersLoading,
    error: newOrdersError,
  });
  const stats = [
    {
      title: "الطلبات الجديدة",
      value: newOrders?.data?.length ?? 0,
      loading: newOrdersLoading,
      error: newOrdersError,
      icon: FileTextIcon,
    },
    {
      title: "منتجات شارفت على النفاذ",
      value: lowAmountProducts?.data?.count ?? 0,
      loading: lowAmountLoading,
      error: lowAmountError,
      icon: NotifyIcon,
    },
    {
      title: "طلبات قيد التنفيذ",
      value: inProgressOrders?.data?.count ?? 0,
      loading: inProgressLoading,
      error: inProgressError,
      icon: HourIcon,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const style = cardStyles[index];

        return (
          <div
            key={index}
            className="rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-lg"
            style={{ background: style.bg }}
          >
            <div className="flex flex-row-reverse items-center justify-center gap-6 text-center">
              <div
                className="text-center"
                style={{ color: style.color }}
              >
                <p className="text-base font-bold m-0">
                  {stat.title}
                </p>

                <h2 className="text-3xl font-bold mt-2 mb-0">
                  {stat.loading &&  !stat.value 
                    ? "..."
                    : stat.error
                    ? "0"
                    : stat.value}
                </h2>
              </div>

              <div
                className="rounded-xl p-3 flex items-center justify-center"
                style={{
                  color: style.color,
                  width: "65px",
                  height: "65px",
                }}
              >
                <Icon />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}