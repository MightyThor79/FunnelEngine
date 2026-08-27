import { Hero } from "../components/Hero";
import { PageHeader } from "../components/PageHeader";
import { WindowStill } from "../components/WindowStill";

type Props = { variant: "master" | "solo"; withHeader?: boolean };

export function HookSection({ variant, withHeader = true }: Props) {
  const solo = variant === "solo";
  return (
    <section className={"hook" + (solo ? " hook--solo" : "")} id="hook">
      {withHeader && <PageHeader />}
      <div className="hook__grid shell">
        <Hero showContinue={variant === "master"} />
        <WindowStill
          index="01"
          title="FACADE AT DUSK"
          caption="Quiet glass, after hours."
          scene="facade"
          par={0.06}
          frame={solo ? "hero-solo" : "hero"}
        />
      </div>
    </section>
  );
}
