import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { asset } from "../assets";

import { navigationLinks } from "../navigation";

const [contactsLabel, contactsId] = navigationLinks[navigationLinks.length - 1];

export function Navigation() {
  const [expanded, setExpanded] = useState(false);
  return (
    <nav className="main-navigation" aria-label="Основная навигация" onKeyDown={event => {
      if (event.key === "Escape") setExpanded(false);
    }}>
      <button className="mobile-menu" type="button" aria-expanded={expanded} aria-controls="page-links"
        onClick={() => setExpanded(value => !value)}>{expanded ? "Закрыть" : "Меню"}</button>
      <div id="page-links" className="page-links" data-expanded={expanded}>
        <div className="section-links">
          {navigationLinks.slice(0, -1).map(([label, id], index) => (
            <span key={id}>
              {index > 0 && <span className="navigation-divider" aria-hidden="true"> / </span>}
              <a href={`#${id}`} onClick={() => setExpanded(false)}>{label}</a>
            </span>
          ))}
        </div>
        <a href={`#${contactsId}`} onClick={() => setExpanded(false)}>{contactsLabel}</a>
      </div>
    </nav>
  );
}

export function HeroImage() {
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const target = image.current!;
    const hero = target.closest("section")!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const x = gsap.quickTo(target, "x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(target, "y", { duration: 0.6, ease: "power3.out" });
      let pointerY = 0;
      const scroll = () => y(pointerY + Math.min(window.scrollY * 0.045, 25));
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const bounds = hero.getBoundingClientRect();
        x(((event.clientX - bounds.left) / bounds.width - 0.5) * 28);
        pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 24;
        scroll();
      };
      const reset = () => {
        pointerY = 0;
        x(0);
        scroll();
      };
      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", reset);
      window.addEventListener("scroll", scroll, { passive: true });
      scroll();
      return () => {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", reset);
        window.removeEventListener("scroll", scroll);
        gsap.set(target, { clearProps: "transform" });
      };
    });
    return () => media.revert();
  }, []);

  return <img ref={image} className="hero-athlete" src={asset("imgImage801.webp")} alt="Теннисистка с ракеткой в прыжке" fetchPriority="high" />;
}
