import type { ReactNode } from "react";
import type { Work } from "@/lib/works";
import { useElementWidth } from "@/lib/useElementWidth";

type TabletFrameProps = {
  work?: Work; // сайт, который показать на экране
  children?: ReactNode; // или своё содержимое экрана вместо сайта (рисуется на 1180px)
  overlay?: ReactNode; // слой поверх сайта: чат, уведомления (рисуется на 1180px)
  width?: number; // МАКСИМАЛЬНАЯ ширина планшета, px
  viewport?: number; // ширина «сцены» экрана, px: 1180 для сайта, меньше — для крупных превью
  className?: string;
};

// Размер картинки рамки и где в ней «окно» экрана (в процентах)
const FRAME_W = 1687;
const FRAME_H = 1155;
const SCREEN = { left: 1.84, top: 2.94, width: 96.5, height: 94.81 };

const VIEWPORT = 1180; // ширина iPad в горизонтальном положении (по умолчанию)

export function TabletFrame({
  work,
  children,
  overlay,
  width = 640,
  viewport = VIEWPORT,
  className = "",
}: TabletFrameProps) {
  const { ref, width: measured } = useElementWidth<HTMLDivElement>();

  // пока ширина ещё не измерена (первый кадр) — берём максимальную
  const realW = measured || width;
  const realH = (realW * FRAME_H) / FRAME_W;
  const screenW = (realW * SCREEN.width) / 100;
  const screenH = (realH * SCREEN.height) / 100;
  const scale = screenW / viewport;

  // «сцена» размером с экран iPad, уменьшенная под реальный планшет
  const stage = {
    width: viewport,
    height: screenH / scale,
    transform: `scale(${scale})`,
  };

  return (
    <div
      ref={ref}
      className={`relative w-full ${className}`}
      style={{ maxWidth: width, aspectRatio: `${FRAME_W} / ${FRAME_H}` }}
    >
      {/* экран — лежит ПОД рамкой */}
      <div
        className="absolute overflow-hidden bg-white"
        style={{
          left: `${SCREEN.left}%`,
          top: `${SCREEN.top}%`,
          width: `${SCREEN.width}%`,
          height: `${SCREEN.height}%`,
          borderRadius: "4% / 6%",
        }}
      >
        {children ? (
          <div className="absolute left-0 top-0 origin-top-left" style={stage}>
            {children}
          </div>
        ) : work?.previewSrc ? (
          <iframe
            src={work.previewSrc}
            title={`Превью: ${work.title}`}
            tabIndex={-1}
            loading="lazy"
            scrolling="no"
            className="pointer-events-none origin-top-left border-0"
            style={stage}
          />
        ) : work?.image ? (
          <img
            src={work.image}
            alt={`Скриншот: ${work.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="h-full w-full bg-[#f5f5f7]" />
        )}

        {/* слой поверх сайта */}
        {overlay && (
          <div
            className="pointer-events-none absolute left-0 top-0 origin-top-left"
            style={stage}
          >
            {overlay}
          </div>
        )}
      </div>

      {/* рамка планшета — сверху */}
      <img
        src="/mockups/tablet.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
}