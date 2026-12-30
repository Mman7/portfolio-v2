import Image from "next/image";
import type { ProjectDetail } from "./types";

type Props = { gallery: NonNullable<ProjectDetail["gallery"]> };

const sectionPad =
  "scroll-mt-[72px] px-[clamp(20px,4vw,64px)] py-[clamp(72px,12vh,140px)] max-[899px]:scroll-mt-[120px]";
const monoLabel = "font-mono text-xs tracking-[.16em] text-muted uppercase";
const h2Class =
  "max-w-[20ch] font-display text-[clamp(30px,4.4vw,60px)] leading-[1.05] font-semibold tracking-[-.03em]";

export function GallerySection({ gallery }: Props) {
  return (
    <section
      id="gallery"
      data-pd-section
      aria-labelledby="gallery-title"
      className={`${sectionPad} border-y border-line bg-surface`}
    >
      <h2 id="gallery-title" data-rv className={`mb-14 ${h2Class}`}>
        Screens.
      </h2>
      <div className="grid grid-cols-2 gap-4 max-[767px]:grid-cols-1">
        {gallery.map((shot, index) => (
          <figure
            key={shot.src}
            data-tile
            className={index === 0 ? "col-span-2 max-[767px]:col-span-1" : ""}
          >
            <div className="relative aspect-video">
              <div
                data-tile-mask
                className="absolute inset-0 overflow-hidden border border-line bg-background"
              >
                <div data-tile-in className="absolute inset-0">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(min-width: 900px) 70vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <figcaption className={`mt-3 ${monoLabel}`}>
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
