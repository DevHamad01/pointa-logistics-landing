import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import TrafficDots from "@/components/ui/TrafficDots";
import VehicleSelector from "@/components/mockups/VehicleSelector";
import CargoSections from "@/components/mockups/CargoSections";
import AxleLoad from "@/components/mockups/AxleLoad";
import { coreFeatures } from "@/lib/content";

const mockups = [VehicleSelector, CargoSections, AxleLoad];

export default function CoreFeatures() {
  return (
    <section id="features" className="bg-white pb-24 lg:pb-36">
      <div className="container-x">
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal y={12} className="eyebrow">
            {coreFeatures.eyebrow}
          </Reveal>
          <SplitHeading className="h-display mt-5 text-[clamp(32px,3.6vw,52px)] leading-[1.04]">
            {coreFeatures.title}
          </SplitHeading>
          <Reveal delay={0.15} className="mx-auto mt-5 max-w-[440px] text-[14px] leading-[1.55] text-muted">
            {coreFeatures.sub}
          </Reveal>
        </div>

        <Reveal stagger={0.12} y={60} className="mt-16 grid gap-6 md:grid-cols-3 lg:mt-20 lg:gap-7">
          {coreFeatures.items.map((f, i) => {
            const Mockup = mockups[i];
            return (
              <article key={f.title} className="group">
                <div className="relative h-[260px] overflow-hidden rounded-[20px] border border-line bg-card p-3 transition-[box-shadow,transform] duration-700 ease-(--ease-expo) group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.3)] lg:h-[280px]">
                  <TrafficDots className="absolute top-4 left-4 z-10" />
                  <div className="h-full rounded-[14px] bg-[#fafafa] ring-1 ring-black/[0.04]">
                    <Mockup />
                  </div>
                </div>
                <h3 className="mt-6 font-display text-[19px] font-medium tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-2 max-w-[320px] text-[13.5px] leading-[1.55] text-muted">{f.body}</p>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
