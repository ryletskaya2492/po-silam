import { useEffect, useRef } from "react";
import gsap from "gsap";
import { asset } from "../assets";

const equipment = [
  "imgImage495.webp", "basketball.webp", "gear-skate.webp", "gloves.webp",
  "gear-rope.webp", "dumbbell.webp", "gear-helmet.webp", "volleyball.webp",
  "gear-goggles.webp", "yoga.webp",
];

export function Equipment() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = cursor.current!;
    const section = element.closest("section")!;
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const x = gsap.quickTo(element, "x", { duration: .14, ease: "power2.out" });
      const y = gsap.quickTo(element, "y", { duration: .14, ease: "power2.out" });
      let previous: PointerEvent | undefined;
      let distance = 0;
      let lastChange = 0;
      let index = 0;
      let speed = 0;

      function hide() {
        delete section.dataset.equipmentCursor;
        previous = undefined;
        distance = 0;
        speed = 0;
      }

      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse" || (event.target as Element).closest("a, button, input, textarea, select, [tabindex]:not(section), [contenteditable]")) {
          hide();
          return;
        }
        const parent = element.parentElement!;
        const bounds = parent.getBoundingClientRect();
        const scale = bounds.width / parent.offsetWidth;
        const nextX = (event.clientX - bounds.left) / scale;
        const nextY = (event.clientY - bounds.top) / scale;
        if (!previous) {
          x(nextX, nextX);
          y(nextY, nextY);
          section.dataset.equipmentCursor = "true";
        } else {
          x(nextX);
          y(nextY);
          const elapsed = event.timeStamp - previous.timeStamp;
          const movement = Math.hypot(event.clientX - previous.clientX, event.clientY - previous.clientY);
          speed = speed * .65 + Math.min(3, movement / Math.max(elapsed, 8)) * .35;
          distance += movement;
          if (elapsed < 250 && distance >= 100 - speed * 22 && event.timeStamp - lastChange >= 100) {
            element.children[index].removeAttribute("data-current");
            index = (index + 1) % equipment.length;
            element.children[index].setAttribute("data-current", "");
            distance = 0;
            lastChange = event.timeStamp;
          }
        }
        previous = event;
      }

      section.addEventListener("pointermove", move);
      section.addEventListener("pointerleave", hide);
      section.addEventListener("pointercancel", hide);
      return () => {
        hide();
        section.removeEventListener("pointermove", move);
        section.removeEventListener("pointerleave", hide);
        section.removeEventListener("pointercancel", hide);
      };
    });
    return () => media.revert();
  }, []);

  return (
    <>
      <div className="equipment-stage" aria-hidden="true">
        <img src={asset(equipment[0])} alt="" data-current="true" />
      </div>
      <div className="equipment-cursor" ref={cursor} aria-hidden="true">
        {equipment.map((filename, index) => (
          <img key={filename} src={asset(filename)} data-current={index === 0 ? "" : undefined} alt="" />
        ))}
      </div>
    </>
  );
}
