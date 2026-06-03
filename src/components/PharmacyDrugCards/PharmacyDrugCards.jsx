import { ManagOrderIcon } from "../icons/CustomIcons"
import { CheckCircle2, XCircle } from "lucide-react"

const pharmacies = [
  {
    name: "صيدلية النهضة",
    address: "شارع الجمهورية",
    drugs: [
      { name: "باراسيتامول", available: true },
      { name: "أموكسيسيلين", available: true },
      { name: "فيتامين د", available: false },
    ],
  },
  {
    name: "صيدلية الأقصى",
    address: "شارع التحرير",
    drugs: [
      { name: "إيبوبروفين", available: true },
      { name: "أوميغا 3", available: false },
      { name: "مضاد حيوي", available: true },
    ],
  },
  {
    name: "صيدلية الشفاء",
    address: "شارع البساتين",
    drugs: [
      { name: "بانتوبرازول", available: true },
      { name: "كريم حروق", available: true },
      { name: "شراب كحة", available: true },
    ],
  },
]

export default function PharmacyDrugCards() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 p-5 border-b border-gray-100">
        <ManagOrderIcon className="w-5 h-5 text-[#003366]" />
        <h3 className="text-base font-bold text-gray-800 m-0">حالة الأدوية في الصيدليات</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5">
        {pharmacies.map((pharmacy, idx) => (
          <div key={idx} className="border border-gray-100 rounded-xl p-4">
            <div className="mb-3">
              <h4 className="text-sm font-bold text-gray-800 m-0">{pharmacy.name}</h4>
              <p className="text-xs text-gray-400 mt-0.5 m-0">{pharmacy.address}</p>
            </div>
            <div className="space-y-2">
              {pharmacy.drugs.map((drug, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{drug.name}</span>
                  {drug.available ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      متوفر
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                      <XCircle className="w-3 h-3" />
                      غير متوفر
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
