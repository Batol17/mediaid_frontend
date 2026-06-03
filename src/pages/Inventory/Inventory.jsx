import {
  BoxSeam,
  PlusLg,
  PencilSquare,
  Trash,
} from "react-bootstrap-icons";
import TitleHeader from "../../components/titleHeader/TitleHeader";
import icon from "../../assets/icons/inv.svg";
export default function Inventory() {
  const medicines = [
    {
      id: 1,
      name: "بانادول 1000",
      company: "ابن سينا",
      category: "المضغفات وحالات المخاط",
      form: "أقراص مضغوطة",
      batch: "750",
      expiry: "2026/10/23",
      price: "30 ألف ل.س",
      quantity: "15 علبة",
    },
    {
      id: 2,
      name: "أمبروكسول 1000",
      company: "ابن سينا",
      category: "مثبطات السعال المركزية",
      form: "شراب",
      batch: "750",
      expiry: "2026/10/23",
      price: "30 ألف ل.س",
      quantity: "15 علبة",
    },
    {
      id: 3,
      name: "بانادول 1000",
      company: "ابن سينا",
      category: "المضغفات وحالات المخاط",
      form: "أقراص مضغوطة",
      batch: "750",
      expiry: "2026/10/23",
      price: "30 ألف ل.س",
      quantity: "15 علبة",
    },
    {
      id: 4,
      name: "أمبروكسول 1000",
      company: "ابن سينا",
      category: "مثبطات السعال المركزية",
      form: "شراب",
      batch: "750",
      expiry: "2026/10/23",
      price: "30 ألف ل.س",
      quantity: "15 علبة",
    },
  ];

  return (
    <div className="p-6 font-tajawal" dir="rtl">
      {/* Header */}
      <TitleHeader
  text="إضافة / تعديل الدواء"
  icon={icon}
/>

      {/* Actions */}
      <div className="flex justify-between items-center mb-10">
        <select
          className="
            w-[220px]
            h-[48px]
            border
            border-gray-400
            rounded-xl
            px-4
            bg-white
            text-gray-700
            outline-none
          "
        >
          <option>فرز حسب</option>
        </select>

        <button
          className="
            bg-[#0066C9]
            hover:bg-[#0055aa]
            text-white
            px-8
            py-3
            rounded-lg
            flex
            items-center
            gap-3
            font-bold
          "
        >
          <PlusLg size={24} />
          إضافة دواء
        </button>
      </div>

      {/* Table Title */}
      <div className="flex items-center gap-3 mb-6">
        <BoxSeam
          size={30}
          className="text-[#003B78]"
        />

        <h2 className="text-[30px] font-bold text-[#003B78] m-0">
          جدول الأدوية
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-center">
          <thead>
            <tr className="text-black font-bold text-xl">
              <th className="pb-5">اسم الدواء</th>
              <th className="pb-5">الشركة المصنعة</th>
              <th className="pb-5">التصنيف</th>
              <th className="pb-5">الاستطباب</th>
              <th className="pb-5">رقم الطبخة</th>
              <th className="pb-5">تاريخ الصلاحية</th>
              <th className="pb-5">السعر</th>
              <th className="pb-5">الكمية</th>
              <th className="pb-5">الإجراءات</th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((item) => (
              <tr
                key={item.id}
                className="text-gray-800"
              >
                <td className="py-5">{item.name}</td>
                <td>{item.company}</td>
                <td>{item.category}</td>
                <td>{item.form}</td>
                <td>{item.batch}</td>
                <td>{item.expiry}</td>
                <td>{item.price}</td>
                <td>{item.quantity}</td>

                <td>
                  <div className="flex flex-col items-center gap-3">
                    <button className="flex items-center gap-1 text-blue-600">
                      <PencilSquare size={18} />
                      <span className="text-sm">
                        تعديل
                      </span>
                    </button>

                    <button className="flex items-center gap-1 text-red-600">
                      <Trash size={18} />
                      <span className="text-sm">
                        حذف
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}