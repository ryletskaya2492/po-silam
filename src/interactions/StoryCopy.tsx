import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

type Copy = { title: string; text: string; activity: string };
const firstLineDelay = 140;

export function StoryCopy({ current, previous, animate }: { current: Copy; previous?: Copy; animate: boolean }) {
  const review = useRef<HTMLParagraphElement>(null);
  const words = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<{ top: number; bottom: number }[]>([]);
  const [finished, setFinished] = useState(false);
  const [fading, setFading] = useState(Boolean(previous));
  const entering = animate && !finished;
  const stagger = lines.length > 8 ? 40 : 50;
  // On narrow screens, share beats between nearby lines if needed to stay in sync with the photo.
  const beats = Math.min(lines.length, 1 + Math.floor(360 / stagger));

  useLayoutEffect(() => {
    if (!entering) return;
    const element = review.current!;
    const range = document.createRange();
    range.selectNodeContents(words.current!);
    const measure = () => {
      const bounds = element.getBoundingClientRect();
      if (!element.offsetWidth) return;
      const style = getComputedStyle(element);
      const scale = bounds.width / parseFloat(style.width);
      const lineHeight = parseFloat(style.lineHeight);
      const rects = [...range.getClientRects()];
      if (!rects.length) return;
      const firstTop = (rects[0].top - bounds.top) / scale;
      // Use the browser's real wraps. Half-leading keeps adjacent glyphs on separate layers.
      const firstEdge = Math.max(0, firstTop - (lineHeight - rects[0].height / scale) / 2);
      const next = rects.map((_, index) => ({
        top: index ? firstEdge + lineHeight * index : -4,
        bottom: index === rects.length - 1 ? -4 : bounds.height / scale - firstEdge - lineHeight * (index + 1),
      }));
      setLines(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [entering]);

  return (
    <div className="story-copy">
      {previous && fading && (
        <div className="story-copy-content story-copy-outgoing" aria-hidden="true"
          onAnimationEnd={() => setFading(false)}>
          <h3>{previous.title}</h3>
          <p className="story-review">{previous.text}</p>
          <p className="story-activity">{previous.activity}</p>
        </div>
      )}
      <div className="story-copy-content" data-animate={entering}>
        <h3>{current.title}</h3>
        <p className="story-review story-review-animated" ref={review} data-split={entering && lines.length > 0}>
          <span ref={words}>{current.text}</span>
          {entering && lines.map(({ top, bottom }, index) => (
            <span className="story-review-line" aria-hidden="true" key={index} style={{
              clipPath: `inset(${top}px -6px ${bottom}px)`,
              animationDelay: `${firstLineDelay + Math.floor(index * beats / lines.length) * stagger}ms`,
            } as CSSProperties}>{current.text}</span>
          ))}
        </p>
        <div className="story-activity-entry" style={entering ? {
          animationDelay: `${firstLineDelay + Math.max(0, beats - 1) * stagger + 60}ms`,
        } : undefined} onAnimationEnd={event => {
          if (event.animationName === "about-intro") setFinished(true);
        }}><p className="story-activity">{current.activity}</p></div>
      </div>
    </div>
  );
}
