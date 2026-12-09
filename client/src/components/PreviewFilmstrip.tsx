import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PreviewFilmstripProps {
  images: string[];
  currentIndex: number;
  onSelect: (index: number) => void;
}

export default function PreviewFilmstrip({ images, currentIndex, onSelect }: PreviewFilmstripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const active = itemRefs.current[currentIndex];
    active?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [currentIndex, images.length]);

  if (images.length <= 1) return null;

  const scrollStrip = (direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: direction * 240, behavior: "smooth" });
  };

  return (
    <div className="absolute bottom-4 left-1/2 z-50 w-[min(760px,calc(100%-1.5rem))] -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-950/75 p-2 shadow-2xl backdrop-blur-md">
        <button
          type="button"
          aria-label="Scroll previews backward"
          onClick={() => scrollStrip(-1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/15"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={scrollerRef}
          className="preview-scroll flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 pb-2 pt-1"
        >
          {images.map((src, index) => {
            const active = index === currentIndex;
            return (
              <button
                key={`${src}-${index}`}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                type="button"
                aria-label={`Show preview ${index + 1}`}
                aria-current={active}
                onClick={() => onSelect(index)}
                className={`relative h-16 w-[5.5rem] shrink-0 snap-center overflow-hidden rounded-lg border-2 bg-white transition duration-200 ${
                  active
                    ? "border-white shadow-[0_0_0_3px_rgba(255,255,255,0.25)]"
                    : "border-white/20 opacity-70 hover:border-white/60 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    const target = event.target as HTMLImageElement;
                    target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iNjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2UxZTVlOSIvPjwvc3ZnPg==";
                  }}
                />
                <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium leading-none text-white">
                  {index + 1}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Scroll previews forward"
          onClick={() => scrollStrip(1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/15"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="shrink-0 rounded-full bg-white px-3 py-1 text-sm font-semibold tabular-nums text-slate-900">
          {currentIndex + 1}/{images.length}
        </div>
      </div>
    </div>
  );
}
