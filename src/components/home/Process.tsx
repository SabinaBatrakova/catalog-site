import { useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { Sticker } from "@/components/ui/Sticker";
import type { StickerShape, StickerTone } from "@/components/ui/Sticker";
import { useHome } from "@/lib/useContent";
import type { ProcessStep } from "@/content/home";

// оформление карточек по порядку: 1-я, 2-я, 3-я
type StepStyle = {
  tilt: string;
  tone: StickerTone;
  shape: StickerShape;
  stickerTilt: string;
};

const STYLES: StepStyle[] = [
  {
    tilt: "-rotate-2",
    tone: "steel",
    shape: "c",
    stickerTilt: "-rotate-[8deg]",
  },
  {
    tilt: "rotate-[1.5deg]",
    tone: "line",
    shape: "b",
    stickerTilt: "rotate-[5deg]",
  },
  { tilt: "-rotate-1", tone: "accent", shape: "a", stickerTilt: "-rotate-6" },
];

// тексты из home.ts + оформление по номеру карточки
type Step = ProcessStep & StepStyle;

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 30"
      className={`h-[30px] w-[60px] text-ink ${className}`}
    >
      <path
        d="M2,22 C16,4 36,4 56,16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
      <path
        d="M47,16 L56,16 L51.6,8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function StepCard({ step }: { step: Step }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative border-[1.5px] border-ink bg-paper p-4 transition-all duration-300 ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0 ${step.tilt}`}
    >
      <div className="absolute -left-3 -top-4 z-10">
        <Sticker
          tone={step.tone}
          shape={step.shape}
          tilt={step.stickerTilt}
          active={hovered}
        >
          {step.sticker}
        </Sticker>
      </div>
      <h3 className="mt-2 font-display text-lg font-semibold uppercase leading-none">
        {step.title}
      </h3>
      <p className="mt-3 font-serif text-[15px] leading-[1.55]">{step.text}</p>
    </div>
  );
}

export function Process() {
  const t = useHome().process;
  const steps: Step[] = t.steps.map((text, i) => ({
    ...text,
    ...STYLES[i % STYLES.length],
  }));

  return (
    <section id="process" className="scroll-mt-16 px-7 py-24 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <Reveal className="text-center">
          <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[46px] font-semibold uppercase leading-[0.92] md:text-[64px]">
            {t.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] font-lead text-[18px] leading-[1.45] text-muted">
            {t.intro}
          </p>
        </Reveal>

        <ol className="mt-16 grid gap-0 md:grid-cols-3 md:gap-12">
          {steps.map((step, i) => (
            <li key={step.sticker} className="relative">
              <Reveal delay={i * 150}>
                <StepCard step={step} />
              </Reveal>

              {i < steps.length - 1 && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[54px] top-24 hidden md:block"
                  >
                    <Arrow />
                  </div>
                  <div className="flex justify-center py-6 md:hidden">
                    <Arrow className="rotate-90" />
                  </div>
                </>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-14 -rotate-1 whitespace-pre-line text-center font-hand text-[24px] font-medium text-steel">
          {t.after}
        </p>
      </div>
    </section>
  );
}
