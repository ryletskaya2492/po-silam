import { useEffect, useRef, useState } from "react";
import { asset } from "../assets";

const equipment = [
  "imgImage495.webp", "basketball.webp", "gear-skate.webp", "gloves.webp",
  "gear-rope.webp", "dumbbell.webp", "gear-helmet.webp", "volleyball.webp",
  "gear-goggles.webp", "yoga.webp",
];

export function Equipment() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (paused) return;
    const timer = window.setInterval(() => {
      const bounds = stage.current?.getBoundingClientRect();
      if (!motion.matches && !document.hidden && bounds && bounds.top < innerHeight && bounds.bottom > 0) {
        setActive(current => (current + 1) % equipment.length);
      }
    }, 700);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="equipment-stage" ref={stage}>
      {equipment.map((filename, index) => (
        <img key={filename} src={asset(filename)} data-current={active === index} alt="" loading="lazy" />
      ))}
      <button type="button" className="equipment-toggle" onClick={() => setPaused(value => !value)}>
        {paused ? "Возобновить смену инвентаря" : "Приостановить смену инвентаря"}
      </button>
    </div>
  );
}
