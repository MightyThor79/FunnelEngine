import { useParallax } from "../lib/useParallax";
import { DuskScene, type SceneVariant } from "./DuskScene";

type Props = {
  index: string;
  title: string;
  caption: string;
  body?: string;
  scene: SceneVariant;
  par?: number;
  sheen?: boolean;
  frame?: "hero" | "hero-solo" | "story";
};

export function WindowStill({
  index,
  title,
  caption,
  body,
  scene,
  par = 0.06,
  sheen = true,
  frame = "story",
}: Props) {
  const ref = useParallax<HTMLDivElement>(par);
  const sample = caption.startsWith("SAMPLE");
  return (
    <figure className="still">
      <div className={`still__frame still__frame--${frame}`}>
        <div ref={ref} className="still__media" data-par={par}>
          <DuskScene variant={scene} />
        </div>
        <div
          className={"still__overlay" + (sheen ? " still__overlay--sheen" : "")}
          aria-hidden="true"
        />
      </div>
      <figcaption>
        <div className="still__label">
          WINDOW {index} — {title}
        </div>
        <div className={"still__caption" + (sample ? " still__caption--sample" : "")}>
          {caption}
        </div>
        {body && <p className="still__body">{body}</p>}
      </figcaption>
    </figure>
  );
}
