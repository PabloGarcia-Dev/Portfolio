import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig, type Variants } from "motion/react";
import "../styles/mobile-menu.css";

interface NavigationLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  links: NavigationLink[];
}

const panelVariants: Variants = {
  closed: { opacity: 0, y: -12, scale: 0.98 },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.25, ease: "easeOut", staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const linkVariants: Variants = {
  closed: { opacity: 0, x: -10 },
  open: { opacity: 1, x: 0 },
};

export default function MobileMenu({ links }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <button
        className="menu-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu-panel"
      >
        <motion.span className="menu-bar" animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} />
        <motion.span className="menu-bar" animate={{ opacity: isOpen ? 0 : 1 }} />
        <motion.span className="menu-bar" animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-menu-panel"
            className="mobile-menu-panel"
            variants={panelVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {links.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                variants={linkVariants}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}