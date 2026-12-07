import { useEffect, useRef, useState, type PointerEvent } from "react";
import { asset } from "../assets";
import { categories, stories, type Category } from "../storyData";
import { FlipGlyph } from "./FlipGlyph";

const thumbnailCrops: Record<number, [string, string, string, string]> = {
  242: ["209.9%", "201.09%", "-69.7%", "-41.57%"],
  244: ["160.6%", "144.29%", "-23.26%", "-19.29%"],
  245: ["209.55%", "227.89%", "-54.85%", "-53.19%"],
};

const photoUrl = (photo: number) => asset(`imgRectangle${photo}.webp`);

export function Gallery() {
  const [category, setCategory] = useState<Category>("Все");
  const [index, setIndex] = useState(3);
  const swipe = useRef<{ pointer: number; x: number; y: number } | null>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const selection = category === "Все" ? stories : stories.filter(story => story.category === category);
  const current = selection[index];
  const format = (value: number) => String(value).padStart(2, "0");

  useEffect(() => {
    const strip = thumbnails.current!;
    const active = strip.querySelector<HTMLElement>('[aria-current="true"]');
    if (!active) return;
    if (active.offsetLeft < strip.scrollLeft) strip.scrollLeft = active.offsetLeft;
    const overflow = active.offsetLeft + active.offsetWidth - strip.scrollLeft - strip.clientWidth;
    if (overflow > 0) strip.scrollLeft += overflow;
  }, [category, index]);

  function move(direction: number) {
    if (!selection.length) return;
    setIndex(value => (value + direction + selection.length) % selection.length);
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    swipe.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || start.pointer !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 38 && Math.abs(x) > Math.abs(y) * 1.4) move(x < 0 ? 1 : -1);
  }

  return (
    <div className="gallery" onKeyDown={event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }}>
      {current ? <div className="story-slide" key={current.photo} aria-live="polite">
        <div className="story-photo" data-sasha={current.photo === 244}
          onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={() => { swipe.current = null; }}>
          <img src={photoUrl(current.photo)} alt={current.category} />
        </div>
        <div className="story-copy">
          {current.demo && <p className="demo-label">Демонстрационная история · {current.category}</p>}
          <h3>{current.title}</h3>
          <p className="story-review">{current.text}</p>
          <p className="story-activity">{current.activity}</p>
        </div>
        <p className="story-name">{current.name.slice(0, -1)}<FlipGlyph>{current.name.slice(-1)}</FlipGlyph><sup>{current.age}</sup></p>
      </div> : <p className="story-empty" role="status">В этой категории пока нет историй.</p>}
      <div className="story-arrows" hidden={!current}>
        <button type="button" aria-label="Предыдущая история" onClick={() => move(-1)}><img alt="" src={asset("imgVector90.svg")} /></button>
        <button type="button" aria-label="Следующая история" onClick={() => move(1)}><img alt="" src={asset("imgVector49.svg")} /></button>
      </div>
      <div className="story-categories" aria-label="Виды спорта">
        {categories.map((name, value) => (
          <span key={name}>
            {value > 0 && <span aria-hidden="true" className="story-separator"> / </span>}
            <button type="button" aria-pressed={category === name} data-current={category === name}
              onClick={() => {
                if (category !== name) {
                  setCategory(name);
                  setIndex(0);
                }
              }}>{name}</button>
          </span>
        ))}
      </div>
      <p className="story-counter" aria-live="polite">(<i>{format(current ? index + 1 : 0)}/{format(selection.length)}</i>)</p>
      <div className="story-thumbnails" ref={thumbnails} aria-label="Миниатюры историй">
        {selection.map((story, position) => {
          const [width, height, left, top] = thumbnailCrops[story.photo] ?? [];
          const figmaWidth = [243, 245, 252, 250].includes(story.photo) ? "88px" : "87px";
          return (
            <button type="button" key={story.photo} aria-label={`История ${position + 1}: ${story.name}`}
              aria-current={position === index ? "true" : undefined}
              style={{ "--thumbnail-width": figmaWidth } as React.CSSProperties} onClick={() => setIndex(position)}>
              <img src={photoUrl(story.photo)} alt="" loading="lazy"
                style={width ? { width, height, left, top, position: "absolute" } : undefined} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
