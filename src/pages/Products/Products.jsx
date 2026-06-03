import { useState } from "react";
import {
  PlusLg,
  PencilSquare,
  Trash,
} from "react-bootstrap-icons";

import TitleHeader from "../../components/titleHeader/TitleHeader";
import icon from "../../assets/icons/inv.svg";
import med from "../../assets/icons/medicines.svg";

export default function Products() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalPosition, setModalPosition] = useState({ top: 0, left: 0 });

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
    <div className="p-4 md:p-6 font-tajawal relative" dir="rtl">
      {/* Header */}
      <TitleHeader text="إضافة / تعديل الدواء" icon={icon} />

      {/* Actions */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 mt-6">
        <select className="w-full md:w-[220px] h-[48px] border border-gray-400 rounded-xl px-4 bg-white text-gray-700 outline-none">
          <option>فرز حسب</option>
        </select>

        <button className="w-full md:w-auto bg-[#0066C9] hover:bg-[#0055aa] text-white px-8 py-3 rounded-lg flex justify-center items-center gap-3 font-bold transition-all">
          <PlusLg size={22} />
          إضافة دواء
        </button>
      </div>

      {/* Table Title */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <img src={med} alt="Medicines" className="w-8 h-8" />

        <h2 className="text-2xl md:text-[30px] font-bold text-[#003B78] m-0">
          جدول الأدوية
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl">
        <table className="min-w-[1000px] w-full text-center">
          <thead>
            <tr className="text-black font-bold text-lg md:text-xl">
              <th className="pb-3">اسم الدواء</th>
              <th className="pb-3">الشركة المصنعة</th>
              <th className="pb-3">التصنيف</th>
              <th className="pb-3">الاستطباب</th>
              <th className="pb-3">رقم الطبخة</th>
              <th className="pb-3">تاريخ الصلاحية</th>
              <th className="pb-3">السعر</th>
              <th className="pb-3">الكمية</th>
              <th className="pb-3">الإجراءات</th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((item) => (
              <tr key={item.id} className="text-gray-800">
                <td className="py-4">{item.name}</td>
                <td>{item.company}</td>
                <td>{item.category}</td>
                <td>{item.form}</td>
                <td>{item.batch}</td>
                <td>{item.expiry}</td>
                <td>{item.price}</td>
                <td>{item.quantity}</td>

                <td>
                  <div className="flex items-center justify-center gap-6">
                    <button className="flex flex-col items-center text-blue-600 hover:text-blue-800 transition-colors">
                      <PencilSquare size={20} />
                      <span className="text-xs mt-1">تعديل</span>
                    </button>

                    <button
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();

                        setModalPosition({
                          top: rect.bottom + window.scrollY + 8,
                          left: rect.left + window.scrollX,
                        });

                        setSelectedItem(item);
                        setShowDeleteModal(true);
                      }}
                      className="flex flex-col items-center text-red-600 hover:text-red-800 transition-colors"
                    >
                      <Trash size={20} />
                      <span className="text-xs mt-1">حذف</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div
          className="fixed z-50 bg-[#D9D9D9] rounded-lg shadow-lg w-[420px] p-3"
          style={{
            top: modalPosition.top,
            left: modalPosition.left,
          }}
        >
          <p className="text-center text-sm leading-7 text-gray-800 mb-4">
          هل أنت متأكد من أنك تريد حذف بيانات هذا السجل بالكامل علماً أنّه ستوجب عليك إدخال البيانات كاملةً من جديد المتعلقة بهذا السجل 
          </p>

          <div className="flex justify-around items-center">
          <button
              onClick={() => {
                console.log("Delete:", selectedItem);
                setShowDeleteModal(false);
                setSelectedItem(null);
              }}
              className="bg-[#D80000] text-white px-8 py-1 rounded-lg text-sm"
            >
              حذف
            </button>
            <button
              onClick={() => setShowDeleteModal(false)}
              className="bg-[#9E9E9E] text-white px-8 py-1 rounded-lg text-sm"
            >
              تراجع
            </button>

           
          </div>
        </div>
      )}
    </div>
  );
}