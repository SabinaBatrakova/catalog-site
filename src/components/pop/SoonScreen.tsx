import { Sticker } from "@/components/ui/Sticker";

export function SoonScreen() {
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