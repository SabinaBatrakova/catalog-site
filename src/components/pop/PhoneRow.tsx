import { getWork } from "@/lib/works";
import { PhoneFrame } from "./PhoneFrame";
import { SoonScreen } from "./SoonScreen";

// Порядок и ширина телефонов: средний самый крупный, к краям меньше
const ROW = [
  { id: "ipodo-expert-lab", width: 170 },
  { id: "tennis-1", width: 190 },
  { id: "coffee-1", width: 220 },
  { id: "rental-1", width: 190 },
  { id: "ipodo", width: 170 },
];

export function PhoneRow() {
  return (
    <div className="flex items-center justify-center gap-5 overflow-hidden py-14">
      {ROW.map(({ id, width }) => {
        const work = getWork(id);
        if (!work) return null; // если id с опечаткой — просто пропускаем

        return work.soon ? (
          <PhoneFrame key={id} width={width}>
            <SoonScreen />
          </PhoneFrame>
        ) : (
          <PhoneFrame key={id} work={work} width={width} />
        );
      })}
    </div>
  );
}