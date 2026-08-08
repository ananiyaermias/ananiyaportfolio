import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export const FloatingCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.querySelector("#contact");
      const scrolled = window.scrollY > 500;
      const nearContact = contact
        ? contact.getBoundingClientRect().top < window.innerHeight - 120
        : false;
      setVisible(scrolled && !nearContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={scrollToContact}
          aria-label="Get in Touch"
          className="fixed bottom-6 right-6 z-50 group flex items-center gap-2 rounded-full pl-4 pr-4 py-2.5 bg-black/70 backdrop-blur-md border border-primary/50 text-primary font-medium text-xs uppercase tracking-[0.25em] shadow-glow hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
        >
          <span className="hidden sm:inline">Get in Touch</span>
          <span className="sm:hidden">Contact</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
