import { Fragment } from "react";
import type { ProjectDetail } from "./types";

type Props = {
  architecture: NonNullable<ProjectDetail["architecture"]>;
};

const sectionPad =
  "scroll-mt-[72px] px-[clamp(20px,4vw,64px)] py-[clamp(72px,12vh,140px)] max-[899px]:scroll-mt-[120px]";
const h2Class =
  "max-w-[20ch] font-display text-[clamp(30px,4.4vw,60px)] leading-[1.05] font-semibold tracking-[-.03em]";
const monoLabel = "font-mono text-xs tracking-[.16em] text-muted uppercase";

export function ArchitectureSection({ architecture }: Props) {
  return (
    <section
      id="architecture"
      data-pd-section
      aria-labelledby="architecture-title"
      className={`${sectionPad} border-y border-line bg-surface`}
    >
      <h2 id="architecture-title" data-rv className={`mb-14 ${h2Class}`}>
        {architecture.title}
      </h2>
      <div data-arch className="flex flex-col md:flex-row md:items-center">
        {architecture.columns.map((column, index, all) => (
          <Fragment key={column.label}>
            <div data-arch-col className="min-w-0 flex-1">
              <p className={`mb-4 ${monoLabel}`}>{column.label}</p>
              <div className="flex flex-col gap-3">
                {column.nodes.map((node) => (
                  <div
                    key={node.title}
                    className="border border-line bg-background p-5"
                  >
                    <p className="font-display text-xl font-semibold tracking-[-.02em]">
                      {node.title}
                    </p>
                    <p className="mt-1 text-sm text-muted">{node.sub}</p>
                  </div>
                ))}
              </div>
            </div>
            {index < all.length - 1 && (
              <div
                aria-hidden="true"
                data-arch-link
                className="my-3 h-10 w-px shrink-0 self-center bg-(--pd-accent) md:mx-3 md:my-0 md:mt-9 md:h-px md:w-[clamp(24px,4vw,72px)]"
              />
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
