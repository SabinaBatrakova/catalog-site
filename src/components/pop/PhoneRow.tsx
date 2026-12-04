import { getWork } from "@/lib/works";
import { PhoneFrame } from "./PhoneFrame";

// Порядок и ширина телефонов: два средних крупнее, крайние меньше.
// Проекты «в работе» (soon: true) сюда не добавляем, пока они не готовы.
const ROW = [
  { id: "rental-1", width: 180 },
  { id: "coffee-1", width: 215 },
  { id: "tennis-1", width: 215 },
  { id: "ipodo-expert-lab", width: 180 },
];

export function PhoneRow() {
  return (
    <div className="flex items-center justify-center gap-5 overflow-hidden py-14">
      {ROW.map(({ id, width }) => {
        const work = getWork(id);
        if (!work || work.soon) return null; // опечатка в id или проект «в работе» — пропускаем

        return <PhoneFrame key={id} work={work} width={width} />;
      })}
    </div>
  );
}