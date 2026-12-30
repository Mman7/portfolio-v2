import type { ProjectDetail } from "./types";

type Props = { flow: NonNullable<ProjectDetail["flow"]> };

const sectionPad =
  "scroll-mt-[72px] px-[clamp(20px,4vw,64px)] py-[clamp(72px,12vh,140px)] max-[899px]:scroll-mt-[120px]";
const h2Class =
  "max-w-[20ch] font-display text-[clamp(30px,4.4vw,60px)] leading-[1.05] font-semibold tracking-[-.03em]";

export function FlowSection({ flow }: Props) {
  return (
    <section
      id="flow"
      data-pd-section
      aria-labelledby="flow-title"
      className={sectionPad}
    >
      <h2 id="flow-title" data-rv className={`mb-14 ${h2Class}`}>
        {flow.title}
      </h2>
      <div data-flow className="relative">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-3.75 w-0.5 bg-line"
        >
          <b
            data-flow-fill
            className="absolute inset-0 origin-top bg-(--pd-accent)"
          />
        </div>
        <ol className="list-none pl-14">
          {flow.steps.map((step, index) => (
            <li
              key={step.title}
              data-step
              className="group relative max-w-[60ch] py-6"
            >
              <span className="absolute top-7 -left-14 grid size-8 place-items-center rounded-full border border-line bg-surface font-mono text-[11px] text-muted transition-colors duration-300 group-data-on:border-transparent group-data-on:bg-(--pd-accent) group-data-on:text-background">
                {index + 1}
              </span>
              <h3 className="font-display text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-.02em]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
