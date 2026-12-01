import { getWork } from "@/lib/works";
import { Sticker } from "@/components/ui/Sticker";
import { PhoneFrame } from "./PhoneFrame";

// Порядок и ширина телефонов: средний самый крупный, к краям меньше.
// id: "soon" — заглушка «В работе» вместо недоделанного проекта
const ROW = [
  { id: "ipodo-expert-lab", width: 200 },
  { id: "tennis-1", width: 225 },
  { id: "coffee-1", width: 260 },
  { id: "rental-1", width: 225 },
  { id: "soon", width: 200 },
];

function SoonScreen() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-5 bg-paper p-4 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-[14px] border-[1.5px] border-dashed border-steel"
      />
      <Sticker tone="accent" shape="a" tilt="-rotate-6">
        В работе
      </Sticker>
      <p className="relative font-hand text-[22px] font-medium leading-[1.05]">
        скоро здесь
        <br />
        новый проект
      </p>
    </div>
  );
}

export function PhoneRow() {
  return (
    <div className="flex items-center justify-center gap-6 overflow-hidden py-16">
      {ROW.map(({ id, width }) => {
        if (id === "soon") {
          return (
            <PhoneFrame key={id} width={width}>
              <SoonScreen />
            </PhoneFrame>
          );
        }

        const work = getWork(id);
        if (!work) return null; // если id с опечаткой — просто пропускаем

        return <PhoneFrame key={id} work={work} width={width} />;
      })}
    </div>
  );
}