import { useState, type ReactNode } from "react";
import { asset } from "../assets";

const steps = [
  { title: "ИНТЕРЕСЫ", description: "Понимаем, что вам важно в спорте и зачем вы хотите начать.", heading: "Что вам интересно?", options: ["Двигаться", "Найти компанию", "Сменить обстановку"] },
  { title: "ПОДБОР", description: "Предлагаем направления, которые подходят именно вам.", heading: "Подходит вам", options: ["Теннис · на улице", "Пилатес · в студии"] },
  { title: "СТАРТ", description: "Находим, где попробовать и с чего удобнее начать.", heading: "", options: [] },
  { title: "ПОДГОТОВКА", description: "Объясняем, как все устроено,чтобы идти было спокойнее.", heading: "На первое занятие", options: ["Взять воду", "Выбрать удобную одежду", "Прийти на 10 минут раньше"] },
];

export function StepCards({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<number | null>(2);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? selected;
  return (
    <div className="step-cards" style={{ "--step-divider": `url(${asset("imgVector110.svg")})` } as React.CSSProperties}>
      {steps.map(({ title, description, heading, options }, index) => (
        <button type="button" className="step-card" key={title} aria-pressed={selected === index}
          data-active={active === index} onClick={() => setSelected(value => value === index ? null : index)}
          onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(index); }}
          onPointerLeave={() => setHovered(null)}
          onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setHovered(index); }}
          onBlur={() => setHovered(null)}>
          <span className="step-title">{title}</span>
          <span className="step-description">{description}</span>
          <span className="step-preview" aria-hidden={active !== index}>
            {index === 2 ? <span className="start-preview">{children}<span className="start-meta">Для новичков · сб, 11:00</span></span> : (
              <span className="example-preview">
                <strong>{heading}</strong>
                <span>{options.map(option => <span key={option}>{index === 3 ? "□ " : ""}{option}</span>)}</span>
              </span>
            )}
          </span>
          <span className="step-number" aria-hidden="true">{index + 1}</span>
        </button>
      ))}
    </div>
  );
}
