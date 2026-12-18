import { Container } from "@/components/ui";
import { aggregateMetrics } from "./content";

/**
 * Headline-numbers strip under the hero: three navy figures with labels,
 * hairline-divided from the small breakpoint up, stacked on mobile.
 */
export function AggregateMetrics() {
  return (
    <section className="border-b border-line bg-white px-5 py-14 sm:px-8 sm:py-[60px]">
      <Container className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:gap-8">
        {aggregateMetrics.map((metric) => (
          <div
            key={metric.label}
            className="relative px-4 py-6 sm:not-last:after:absolute sm:not-last:after:top-[20%] sm:not-last:after:-right-4 sm:not-last:after:h-[60%] sm:not-last:after:w-px sm:not-last:after:bg-line sm:not-last:after:content-['']"
          >
            <div className="mb-2 text-[clamp(32px,3.5vw,44px)] leading-none font-bold text-navy">
              {metric.value}
            </div>
            <div className="text-sm leading-normal text-slate">
              {metric.label}
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
