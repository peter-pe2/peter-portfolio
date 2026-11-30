import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import GlassSurface from "./ui components/GlassSurface.jsx";
import "./Nav.css";

const NAV_ITEMS = [
  { label: "Home", href: "/home" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const { pathname } = useLocation();
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const [pillRect, setPillRect] = useState(null);
  const [hasMeasured, setHasMeasured] = useState(false);

  const activeIndex = NAV_ITEMS.findIndex((item) => {
    if (item.href === "/home" || item.href === "/") {
      return pathname === "/" || pathname === "/home";
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  });

  const measurePill = useCallback(() => {
    const list = listRef.current;
    const activeEl = activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
    if (!list || !activeEl) {
      setPillRect(null);
      return;
    }
    const listRect = list.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    setPillRect({
      x: itemRect.left - listRect.left,
      width: itemRect.width,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill, pathname]);

  useEffect(() => {
    measurePill();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measurePill);
    }
    window.addEventListener("resize", measurePill);
    return () => window.removeEventListener("resize", measurePill);
  }, [measurePill]);

  useEffect(() => {
    if (!pillRect) return;
    const id = requestAnimationFrame(() => setHasMeasured(true));
    return () => cancelAnimationFrame(id);
  }, [pillRect]);

  return (
    <nav aria-label="Primary" className="site-nav">
      <GlassSurface
        width="auto"
        height="auto"
        borderRadius={9999}
        borderWidth={0.08}
        brightness={50}
        opacity={0.98}
        blur={18}
        distortionScale={-180}
        displace={0.5}
        backgroundOpacity={0.65}
        saturation={1.2}
        className="site-nav__glass"
      >
        <ul ref={listRef} className="site-nav__list">
          {pillRect && (
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ x: pillRect.x, width: pillRect.width }}
              transition={
                hasMeasured
                  ? { type: "spring", stiffness: 380, damping: 32 }
                  : { duration: 0 }
              }
              className="site-nav__pill"
            />
          )}
          {NAV_ITEMS.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={item.href}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="site-nav__item"
              >
                <Link
                  to={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="site-nav__link focus-ring"
                >
                  <span
                    className={`site-nav__label ${
                      isActive ? "site-nav__label--active" : ""
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </GlassSurface>
    </nav>
  );
}

export default Nav;
