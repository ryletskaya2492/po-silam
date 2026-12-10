import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { asset } from "../assets";
import { usePointTrails } from "./PointTrails";
import { originalPoints } from "../pointsData";

const blocked = "a, button, input, textarea, select, label, summary, [role=button], [contenteditable], [data-no-point]";
const referenceSize: Record<string, [number, number]> = {
  nachalo: [1440, 930], "o-nas": [1440, 1154], preimushchestva: [1440, 969],
  "kak-rabotaem": [1440, 1014], istorii: [1440, 859], voprosy: [1447, 861],
  kontakt: [1449, 1053], kontakty: [1440, 298],
};

interface Point {
  id: string;
  section: string;
  x: number;
  y: number;
  image?: string;
  originalNumber?: number;
}

// The source frame is desktop-only. These positions keep the same markers near their
// corresponding content in the reflowed layout without covering links or form inputs.
const mobilePositions: Record<string, [number, number][]> = {
  nachalo: [[.23, .22], [.38, .49], [.68, .69], [.83, .31]],
  "o-nas": [[.18, .066], [.80, .28], [.60, .75], [.095, .87], [.047, .72], [.91, .78], [.95, .76]],
  "kak-rabotaem": [[.24, .093]],
  istorii: [[.30, .11], [.977, .29], [.96, .67], [.029, .72]],
  voprosy: [[.25, .085], [.97, .35], [.026, .69], [.974, .81], [.027, .94]],
  kontakt: [[.92, .30], [.81, .428], [.86, .94], [.91, .927]],
  kontakty: [[.45, .226], [.55, .045], [.45, .38], [.92, .305]],
};

// The poster numbers some markers in a different order than their vertical positions.
const figmaNumbers: Record<string, (number | undefined)[]> = {
  nachalo: [1, 2, 3, 4], "o-nas": [5, 6, 7, 8], "kak-rabotaem": [9],
  istorii: [10, 11, 13, 12], voprosy: [14, 15, 16, 17, 18],
  kontakt: [19, 20, 22, 21], kontakty: [23, 24, 25, 26],
};

const originals: Point[] = Object.entries(originalPoints).flatMap(([section, points]) =>
  points.map(({ x, y, image, numbered }, index) => ({
    id: `${section}-${index}`, section, x: x / referenceSize[section][0],
    y: y / referenceSize[section][1], image,
    originalNumber: numbered ? figmaNumbers[section]?.[index] : undefined,
  })),
);

export function Points({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const trails = usePointTrails();
  const lastPoint = useRef<Point | null>(null);
  const gesture = useRef<{ id: number; x: number; y: number; scrollX: number; scrollY: number } | null>(null);
  const [custom, setCustom] = useState<Point[]>([]);
  const [cursor, setCursor] = useState<{ section: string; x: number; y: number } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [heroArt, setHeroArt] = useState({ offset: 0, scale: 1 });
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [bounds, setBounds] = useState<Record<string, DOMRect>>({});

  useLayoutEffect(() => {
    const root = page.current!;
    const elements = [...root.querySelectorAll<HTMLElement>(".design-section")];
    const heroVisual = root.querySelector(".hero-visual");
    const measure = () => {
      const next = Object.fromEntries(elements.map(element => [element.id, element.getBoundingClientRect()]));
      setBounds(next);
      if (heroVisual && next.nachalo?.height) {
        const visual = heroVisual.getBoundingClientRect();
        setHeroArt({ offset: (visual.top - next.nachalo.top) / next.nachalo.height, scale: visual.height / next.nachalo.height });
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    for (const element of elements) {
      observer.observe(element);
      element.tabIndex = 0;
      element.setAttribute("aria-describedby", "points-instructions");
    }
    setSections(elements);
    measure();
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  function begin(event: PointerEvent<HTMLDivElement>) {
    gesture.current = null;
    trails.clearPreview.current();
    if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element) || event.target.closest(blocked)) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, scrollX, scrollY };
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId || start.scrollX !== scrollX || start.scrollY !== scrollY ||
      Math.hypot(event.clientX - start.x, event.clientY - start.y) > 7 || getSelection()?.toString()) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const section = target?.closest<HTMLElement>(".design-section");
    if (!section || target?.closest(blocked)) return;
    place(section, event.clientX, event.clientY);
  }

  function place(section: HTMLElement, clientX: number, clientY: number) {
    const box = section.getBoundingClientRect();
    const radius = 9.5 * (box.width / section.offsetWidth);
    const overlapsControl = [...section.querySelectorAll(blocked)].some(control => {
      const style = getComputedStyle(control);
      const rect = control.getBoundingClientRect();
      return style.visibility === "visible" && rect.width && rect.height &&
        clientX + radius >= rect.left && clientX - radius <= rect.right &&
        clientY + radius >= rect.top && clientY - radius <= rect.bottom;
    });
    const overlapsPoint = points.some(point => point.section === section.id &&
      Math.hypot(clientX - box.left - point.x * box.width, clientY - box.top - point.y * box.height) < radius * 2);
    if (overlapsControl || overlapsPoint || clientX < box.left + radius || clientX > box.right - radius ||
      clientY < box.top + radius || clientY > box.bottom - radius) return false;
    const next = {
      id: crypto.randomUUID(), section: section.id,
      x: (clientX - box.left) / box.width, y: (clientY - box.top) / box.height,
    };
    if (lastPoint.current) trails.connect.current(lastPoint.current, next);
    lastPoint.current = next;
    setCustom(previous => [...previous, next]);
    return true;
  }

  function handleKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const section = event.target;
    if (!(section instanceof HTMLElement) || !section.matches(".design-section")) return;
    if (event.key === "Escape" && cursor) {
      setCursor(null);
      setAnnouncement("");
      return;
    }
    const box = section.getBoundingClientRect();
    if (event.key === "Enter") {
      event.preventDefault();
      if (cursor?.section === section.id) {
        const placed = place(section, box.left + cursor.x * box.width, box.top + cursor.y * box.height);
        setAnnouncement(placed ? "Точка добавлена." : "Выберите свободное место стрелками.");
        if (placed) setCursor(null);
      } else {
        const visibleMiddle = (Math.max(0, box.top) + Math.min(innerHeight, box.bottom)) / 2;
        setCursor({ section: section.id, x: .5, y: (visibleMiddle - box.top) / box.height });
        setAnnouncement("Переместите точку стрелками и нажмите Enter.");
      }
      return;
    }
    if (!cursor || cursor.section !== section.id || !event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const step = event.shiftKey ? 60 : 16;
    const dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
    const dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
    const x = Math.max(.035, Math.min(.965, cursor.x + dx / box.width));
    const y = Math.max(.02, Math.min(.98, cursor.y + dy / box.height));
    const screenY = box.top + y * box.height;
    if (screenY < 40 || screenY > innerHeight - 40) window.scrollBy({ top: dy, behavior: "instant" });
    setCursor({ ...cursor, x, y });
  }

  const defaultPoints = window.innerWidth <= 900 ? originals.map(point => {
    const index = Number(point.id.slice(point.id.lastIndexOf("-") + 1));
    const mobile = mobilePositions[point.section]?.[index];
    if (!mobile) return point;
    const y = point.section === "nachalo" ? heroArt.offset + mobile[1] * heroArt.scale : mobile[1];
    return { ...point, x: mobile[0], y };
  }) : originals;
  const points = [...defaultPoints, ...custom].filter(point => bounds[point.section]);
  const position = (point: Point, axis: "x" | "y") => (
    axis === "x" ? bounds[point.section].left + bounds[point.section].width * point.x
      : bounds[point.section].top + bounds[point.section].height * point.y
  );
  const numbered = points.filter(point => !point.image || point.originalNumber !== undefined).sort((a, b) => (
    position(a, "y") - position(b, "y") || position(a, "x") - position(b, "x") || a.id.localeCompare(b.id)
  ));
  const numbers = new Map(numbered.map((point, index) => [point.id, custom.length ? index + 1 : point.originalNumber]));

  return (
    <div className="site-page" ref={page} onPointerDown={begin} onPointerUp={finish}
      onKeyDown={handleKeyboard} onBlur={event => {
        if (event.target instanceof HTMLElement && event.target.matches(".design-section")) setCursor(null);
      }}
      onPointerLeave={() => trails.clearPreview.current()}
      onPointerMove={event => {
        if (lastPoint.current && event.target instanceof Node && page.current?.contains(event.target)) {
          trails.preview.current(lastPoint.current, event.nativeEvent);
        }
        const start = gesture.current;
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 7) gesture.current = null;
      }} onPointerCancel={() => {
        gesture.current = null;
        trails.clearPreview.current();
      }}>
      {createPortal(
        <svg ref={trails.layer} className="point-trails" aria-hidden="true">
          <line visibility="hidden" />
        </svg>,
        document.body,
      )}
      <p className="visually-hidden" id="points-instructions">Нажмите Enter, чтобы выбрать место для новой точки.</p>
      <p className="visually-hidden" role="status">{announcement}</p>
      {children}
      {sections.map(section => createPortal(
        <div className="point-layer" aria-hidden="true">
          {cursor?.section === section.id && (
            <span className="point-cursor" style={{ left: `${cursor.x * 100}%`, top: `${cursor.y * 100}%` }} />
          )}
          {points.filter(point => point.section === section.id).map(point => (
            <span className="page-point" key={point.id} data-personal={!point.image}
              style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%` }}>
              <img src={asset(point.image ?? "imgEllipse81.svg")} alt="" />
              {numbers.has(point.id) && <span className="point-number" key={numbers.get(point.id)}>{numbers.get(point.id)}</span>}
            </span>
          ))}
        </div>,
        section,
        section.id,
      ))}
    </div>
  );
}
