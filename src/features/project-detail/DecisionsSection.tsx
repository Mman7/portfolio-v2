import type { ProjectDetail } from "./types";

type Props = { decisions: NonNullable<ProjectDetail["decisions"]> };

const sectionPad =
  "scroll-mt-[72px] px-[clamp(20px,4vw,64px)] py-[clamp(72px,12vh,140px)] max-[899px]:scroll-mt-[120px]";
const h2Class =
  "max-w-[20ch] font-display text-[clamp(30px,4.4vw,60px)] leading-[1.05] font-semibold tracking-[-.03em]";

export function DecisionsSection({ decisions }: Props) {
  return (
    <section
      id="decisions"
      data-pd-section
      aria-labelledby="decisions-title"
      className={`${sectionPad} border-t border-line`}
    >
      <h2 id="decisions-title" data-rv className={`mb-14 ${h2Class}`}>
        {decisions.title}
      </h2>
      {decisions.items.map((item, index) => (
        <div
          key={item.title}
          data-rv
          className="grid grid-cols-[clamp(80px,12vw,180px)_1fr] gap-6 border-t border-line py-9 max-[767px]:block max-[767px]:py-7"
        >
          <p className="pt-2 font-mono text-xs text-(--pd-accent) max-[767px]:pb-3">
            {String(index + 1).padStart(2, "0")}
          </p>
          <div>
            <h3 className="font-display text-[clamp(24px,3vw,40px)] leading-[1.1] font-medium tracking-[-.03em]">
              {item.title}
            </h3>
            <p className="mt-3 max-w-[58ch] text-lg text-[#aaa]">
              {item.body}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
